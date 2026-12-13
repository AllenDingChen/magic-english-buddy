import { test, expect, type Page } from '@playwright/test';

const root = '/magic-english-buddy';
async function start(page: Page) {
  await page.goto(`${root}/`);
  await page.getByRole('button', { name: '直接开始，一起学英语' }).click();
  await expect(page.getByRole('heading', { name: '一起学英语', exact: true })).toBeVisible();
}

async function records(page: Page, table: string) {
  return page.evaluate(async tableName => {
    const request = indexedDB.open('MagicEnglishBuddy');
    const database = await new Promise<IDBDatabase>((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    try {
      return await new Promise<Array<Record<string, any>>>((resolve, reject) => {
        const query = database.transaction(tableName).objectStore(tableName).getAll();
        query.onsuccess = () => resolve(query.result);
        query.onerror = () => reject(query.error);
      });
    } finally {
      database.close();
    }
  }, table);
}

async function finishAppleQuiz(page: Page) {
  for (const answer of ['Red', 'Rabbit', 'Happy']) {
    await page.getByRole('button', { name: new RegExp(`^${answer}$`) }).click();
    await page.getByRole('button', { name: /继续/ }).click();
  }
  await expect(page.getByRole('heading', { name: '太厉害了！' })).toBeVisible();
  await page.getByRole('button', { name: /完成/ }).click();
  await expect(page).toHaveURL(/\/map$/);
}

test('deep links respect missing profiles and locked lessons', async ({ page }) => {
  await page.goto(`${root}/quiz/l7_001`);
  await expect(page.getByRole('button', { name: '直接开始，一起学英语' })).toBeVisible();
  await page.getByRole('button', { name: '直接开始，一起学英语' }).click();
  await expect(page).toHaveURL(/\/map$/);
  for (const kind of ['reader', 'quiz']) {
    await page.goto(`${root}/${kind}/l7_001`);
    await expect(page.getByRole('heading', { name: '这个关卡还不能开始' })).toBeVisible();
  }
  expect(await records(page, 'quizHistory')).toHaveLength(0);
});

test('first pass grants cards and achievements; replay preserves history without extra rewards', async ({
  page,
}) => {
  await start(page);
  await page.getByRole('button', { name: '开始第一个故事' }).click();
  await page.getByRole('button', { name: /读完了，去练一练/ }).click();
  await finishAppleQuiz(page);
  const firstPower = (await records(page, 'userProgress'))[0].magicPower;
  expect(firstPower).toBe(19);
  expect((await records(page, 'userVocabulary')).length).toBeGreaterThan(0);
  expect((await records(page, 'achievements')).some(a => a.achievementId === 'first_story')).toBe(
    true
  );
  await page.goto(`${root}/quiz/l1_001`);
  await finishAppleQuiz(page);
  expect((await records(page, 'userProgress'))[0].magicPower).toBe(firstPower);
  expect(await records(page, 'quizHistory')).toHaveLength(2);
  await page.goto(`${root}/scroll`);
  await page.getByRole('button', { name: /成就/ }).click();
  await page.getByRole('button', { name: '领取 10 魔力值', exact: true }).click();
  const claimedPower = (await records(page, 'userProgress'))[0].magicPower;
  expect(claimedPower).toBeGreaterThan(firstPower);
  await page.reload();
  await page.getByRole('button', { name: /成就/ }).click();
  await expect(page.getByRole('button', { name: '领取 10 魔力值', exact: true })).toHaveCount(0);
  expect((await records(page, 'userProgress'))[0].magicPower).toBe(claimedPower);
});

test('legacy image questions display useful illustrations instead of missing file paths', async ({
  page,
}) => {
  await start(page);
  // Fixture: unlock a later lesson to inspect the original affected L2 content.
  await page.evaluate(async () => {
    const request = indexedDB.open('MagicEnglishBuddy');
    const database = await new Promise<IDBDatabase>(resolve => {
      request.onsuccess = () => resolve(request.result);
    });
    await new Promise<void>((resolve, reject) => {
      const tx = database.transaction(['mapNodes', 'userProgress'], 'readwrite');
      const lookup = tx.objectStore('mapNodes').index('storyId').get('l2_001');
      lookup.onsuccess = () => {
        const cursor = tx.objectStore('userProgress').openCursor();
        cursor.onsuccess = () => {
          const item = cursor.result;
          if (!item) return;
          item.update({ ...item.value, unlockedNodes: [...item.value.unlockedNodes, lookup.result.id] });
          item.continue();
        };
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    database.close();
  });
  await page.goto(`${root}/quiz/l2_001`);
  await expect(page.getByRole('button', { name: 'sings', exact: true })).toBeVisible();
  await expect(page.locator('body')).not.toContainText('/assets/quiz/');
  await page.getByRole('button', { name: 'sings', exact: true }).click();
  await page.getByRole('button', { name: /继续/ }).click();
  await page.getByRole('button', { name: /beautiful/ }).click();
  await page.getByRole('button', { name: /继续/ }).click();
  await expect(page.getByText('排列句子顺序', { exact: true })).toBeVisible();
});

test('lesson reader supports direct per-line playback, single-line loop, visual guides, and contextual word meanings', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await start(page);
  await page.getByRole('button', { name: '开始第一个故事' }).click();
  await expect(page.getByTestId('scene-illustration-l1_001_p1')).toBeVisible();
  await expect(page.getByTestId('english-guide-l1_001_p2')).toContainText('super large');
  await expect(page.getByRole('button', { name: /跟读/ })).toHaveCount(0);

  // Direct per-line play & pause on line 2
  await page.getByRole('button', { name: '播放第 2 句', exact: true }).click();
  await expect(page.getByRole('button', { name: '暂停第 2 句', exact: true })).toBeVisible();
  await page.getByRole('button', { name: '暂停第 2 句', exact: true }).click();
  await expect(page.getByRole('button', { name: '继续第 2 句', exact: true })).toBeVisible();

  // Single-line loop toggle on line 3 starts looping that line directly
  const loopLine3 = page.getByRole('button', { name: '循环第 3 句', exact: true });
  await loopLine3.click();
  await expect(loopLine3).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: '暂停第 3 句', exact: true })).toBeVisible();
  await page.getByRole('button', { name: /停止$/ }).click();

  // Inline contextual word meaning explains in-sentence sense for children
  await page.getByRole('button', { name: '查询单词 there', exact: true }).click();
  const card = page.getByTestId('inline-word-meaning');
  await expect(card).toContainText('there was');
  await expect(card).toContainText('有（和 was 连用）');
  expect(errors).toEqual([]);
});

test('bundled narration works without Web Speech, including per-line play, continuous pause, and word audio', async ({
  page,
  context,
  browserName,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined });
  });
  await start(page);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  // Optional recordings are not part of the app's automatic precache.
  expect(
    await page.evaluate(async () => {
      const names = await caches.keys();
      const keys = await Promise.all(names.map(async name => (await caches.open(name)).keys()));
      return keys.flat().filter(request => /\/audio\/.+\.mp3/.test(request.url)).length;
    })
  ).toBe(0);
  await page.getByRole('link', { name: '设置', exact: true }).click();
  const l1Pack = page.getByRole('listitem', { name: 'L1 音频包', exact: true });
  await page.getByRole('button', { name: '下载 L1 音频', exact: true }).click();
  await expect(l1Pack.getByText('可离线使用', { exact: true })).toBeVisible({ timeout: 30_000 });
  await page.getByRole('link', { name: '魔法地图', exact: true }).click();
  // Chromium covers full offline reload. WebKit 26's automation reload fails
  // internally with a controlling SW; its run covers real decoding/activation.
  // https://github.com/microsoft/playwright/issues/42273
  if (browserName === 'chromium') {
    await context.setOffline(true);
    await page.reload();
  }
  await page.getByRole('button', { name: '开始第一个故事' }).click();
  // Lesson auto-plays immediately on open without needing an extra click
  await expect(page.getByRole('button', { name: /暂停$/ })).toBeVisible();
  await page.getByRole('button', { name: '全文循环', exact: true }).click();
  await expect(page.getByRole('button', { name: '全文循环', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  await page.getByRole('button', { name: /暂停$/ }).click();
  await expect(page.getByRole('button', { name: /继续$/ })).toBeVisible();
  await page.getByRole('button', { name: /继续$/ }).click();
  await expect(page.getByRole('button', { name: /暂停$/ })).toBeVisible();
  await page.getByRole('button', { name: /停止$/ }).click();
  await page.getByRole('button', { name: '播放第 2 句', exact: true }).click();
  await expect(page.getByRole('button', { name: '暂停第 2 句', exact: true })).toBeVisible();
  await page.getByRole('button', { name: /停止$/ }).click();
  await page.getByRole('button', { name: '查询单词 apple', exact: true }).first().click();
  await page.getByRole('button', { name: '播放 apple 的发音', exact: true }).click();
  await expect(page.getByRole('button', { name: '正在播放发音' })).toBeVisible();
  await expect(page.getByText(/播放没有开始|示范暂时不可用/)).toHaveCount(0);
  await context.setOffline(false);
});

test('challenge lessons like 听力达人 open their passage first, quiz has no giant 听题目 button, and 5-lesson story upgrades render vivid guides', async ({
  page,
}) => {
  await start(page);
  await expect(page.getByTestId('current-lesson-spotlight')).toBeInViewport();

  // Unlock l1_b01 (Lesson 5 Story Upgrade) and l1_c04 (听力达人) to verify both flows end-to-end
  await page.evaluate(async () => {
    const request = indexedDB.open('MagicEnglishBuddy');
    const database = await new Promise<IDBDatabase>(resolve => {
      request.onsuccess = () => resolve(request.result);
    });
    await new Promise<void>((resolve, reject) => {
      const tx = database.transaction(['mapNodes', 'userProgress'], 'readwrite');
      const nodesReq = tx.objectStore('mapNodes').getAll();
      nodesReq.onsuccess = () => {
        const targetIds = nodesReq.result
          .filter((n: { storyId?: string }) => n.storyId === 'l1_b01' || n.storyId === 'l1_c04')
          .map((n: { id: string }) => n.id);
        const cursor = tx.objectStore('userProgress').openCursor();
        cursor.onsuccess = () => {
          const row = cursor.result;
          if (!row) return;
          row.update({
            ...row.value,
            unlockedNodes: [...new Set([...row.value.unlockedNodes, ...targetIds])],
          });
          row.continue();
        };
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    database.close();
  });
  await page.reload();

  // Clicking 听力达人 on MapPage MUST open /reader/l1_c04 with full passage (正文) first
  await page.getByRole('button', { name: '听力达人，可以开始' }).click();
  await expect(page).toHaveURL(/\/reader\/l1_c04$/);
  await expect(page.getByRole('heading', { name: 'Listening Pro' })).toBeVisible();
  await expect(page.getByTestId('scene-illustration-l1_c04_l1_c04_p1')).toBeVisible();
  await expect(page.locator('#story-content')).toContainText('Lily');

  // Proceeding to quiz: no giant "听题目" button, and "查看课文正文" modal works anytime
  await page.getByRole('button', { name: /读完了，去练一练/ }).click();
  await expect(page).toHaveURL(/\/quiz\/l1_c04$/);
  await expect(page.getByRole('button', { name: /听题目/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Replay question' })).toBeVisible();
  await page.getByRole('button', { name: '查看课文正文' }).click();
  await expect(page.getByTestId('quiz-story-passage')).toContainText('She is five years old.');
  await page.getByRole('button', { name: /继续答题/ }).click();

  // Lesson 5 Story Upgrade (Sunny Garden Picnic) connects Lessons 1–4 with bespoke illustrations
  await page.goto(`${root}/reader/l1_b01`);
  await expect(page.getByRole('heading', { name: 'Sunny Garden Picnic' })).toBeVisible();
  await expect(page.getByTestId('chapter-story-banner')).toContainText('STORY UPGRADE');
  await expect(page.getByTestId('scene-illustration-l1_b01_p1')).toBeVisible();
});
