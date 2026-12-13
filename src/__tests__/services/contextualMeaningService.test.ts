import { describe, expect, it } from 'vitest';
import { l1Stories } from '@/data/stories/l1';
import { getParagraphVisualGuide } from '@/data/lessonGuides/earlyLessons';
import { resolveContextualWordMeaning } from '@/services/contextualMeaningService';

describe('early lessons visual guides and contextual word meanings', () => {
  it('provides picture-book illustrations, Easy English guides, and exact per-word meanings for every word in lessons 1-6', async () => {
    const earlyStories = l1Stories.slice(0, 6);
    expect(earlyStories.map(story => story.id)).toEqual([
      'l1_001',
      'l1_002',
      'l1_003',
      'l1_004',
      'l1_005',
      'l1_006',
    ]);

    for (const story of earlyStories) {
      for (const paragraph of story.content) {
        const guide = getParagraphVisualGuide(paragraph.paragraphId);
        expect(guide, paragraph.paragraphId).not.toBeNull();
        expect(guide!.easyEnglish.length, paragraph.paragraphId).toBeGreaterThan(10);
        expect(guide!.sceneCaptionEn.length, paragraph.paragraphId).toBeGreaterThan(4);
        expect(guide!.visualCues.length, paragraph.paragraphId).toBeGreaterThan(0);

        for (const [index, wordItem] of paragraph.words.entries()) {
          expect(guide!.wordsByIndex[index], `${paragraph.paragraphId}#${index}`).toBeDefined();
          const resolved = await resolveContextualWordMeaning(wordItem.word, index, paragraph);
          expect(resolved, `${paragraph.paragraphId}:${wordItem.word}`).not.toBeNull();
          expect(resolved!.contextEn.length).toBeGreaterThan(5);
          expect(resolved!.contextCn.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('distinguishes context-dependent meanings for children within and across sentences', async () => {
    const appleStory = l1Stories[0]!;
    const p1 = appleStory.content[0]!; // "Once upon a time, there was a red apple."

    // "there" in "there was" means existential "有", not spatial "那里"
    const thereMeaning = await resolveContextualWordMeaning('there', 4, p1);
    expect(thereMeaning?.phraseEn).toBe('there was');
    expect(thereMeaning?.contextCn).toContain('有');

    // First "a" (Once upon a time) vs second "a" (a red apple)
    const firstA = await resolveContextualWordMeaning('a', 2, p1);
    const secondA = await resolveContextualWordMeaning('a', 6, p1);
    expect(firstA?.phraseEn).toBe('Once upon a time');
    expect(secondA?.contextCn).toBe('一个');

    // "up" in "The sun is up." vs "I wake up and brush my teeth."
    const morningStory = l1Stories[4]!;
    const sunUp = await resolveContextualWordMeaning('up.', 5, morningStory.content[0]!);
    const wakeUp = await resolveContextualWordMeaning('up', 2, morningStory.content[1]!);
    expect(sunUp?.contextCn).toContain('升起来');
    expect(wakeUp?.phraseEn).toBe('wake up');
    expect(wakeUp?.contextCn).toContain('醒来');
  });

  it('resolves previously mis-lemmatized pronouns and child-safe overrides accurately', async () => {
    const her = await resolveContextualWordMeaning('her');
    const his = await resolveContextualWordMeaning('his');
    const courses = await resolveContextualWordMeaning('courses');
    const woof = await resolveContextualWordMeaning('woof!');

    expect(her?.headword).toBe('her');
    expect(her?.contextCn).toContain('她的');
    expect(his?.headword).toBe('his');
    expect(his?.contextCn).toContain('他的');
    expect(courses?.contextCn).toContain('赛道');
    expect(woof?.contextCn).toContain('汪汪');
  });
});
