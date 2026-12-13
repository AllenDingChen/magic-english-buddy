/**
 * 5-Lesson Connected Story Chapters (每 5 课连贯故事升级体系)
 * Groups lessons into 5-lesson story arcs where Lessons 1–4 introduce characters,
 * scenes, and key ideas, and Lesson 5 upgrades them into one connected story.
 */

export interface ConnectedRecapChip {
  emoji: string;
  labelEn: string;
  labelCn: string;
}

export interface LessonArcInfo {
  storyId: string;
  chapterNumber: number;
  partInChapter: number; // 1..5
  totalParts: number; // 5
  isStoryUpgrade: boolean;
  chapterTitleEn: string;
  chapterTitleCn: string;
  hookEn: string;
  hookCn: string;
  /** Shown on Lesson 5 Story Upgrade to remind kids which previous lessons came together. */
  connectedFrom?: ConnectedRecapChip[];
}

interface ChapterDefinition {
  chapterNumber: number;
  titleEn: string;
  titleCn: string;
  lessons: Array<{
    storyId: string;
    isStoryUpgrade?: boolean;
    hookEn: string;
    hookCn: string;
    connectedFrom?: ConnectedRecapChip[];
  }>;
}

export const L1_STORY_CHAPTERS: ChapterDefinition[] = [
  {
    chapterNumber: 1,
    titleEn: 'Sunny Garden Friends',
    titleCn: '第一章 · 阳光草地好朋友',
    lessons: [
      {
        storyId: 'l1_001',
        hookEn: 'A little rabbit finds a big, shiny red apple!',
        hookCn: '小兔子发现了一颗闪亮的大红苹果',
      },
      {
        storyId: 'l1_002',
        hookEn: 'Meet my soft white cat who loves playing with a ball!',
        hookCn: '认识爱玩球的软软小白猫',
      },
      {
        storyId: 'l1_003',
        hookEn: 'Step outside: blue sky, green grass, and yellow sun!',
        hookCn: '走出门看蓝天、绿草地和黄太阳',
      },
      {
        storyId: 'l1_004',
        hookEn: 'Kind Mom and strong Dad get ready to go outside!',
        hookCn: '温柔的妈妈和强壮的爸爸准备一起出门啦',
      },
      {
        storyId: 'l1_b01',
        isStoryUpgrade: true,
        hookEn: 'Story Upgrade! Mom, Dad, my white cat, and the rabbit share the red apple on the sunny grass!',
        hookCn: '故事升级！把前 4 课连起来：全家人、小白猫和小兔子在阳光草地上分享大红苹果',
        connectedFrom: [
          { emoji: '🍎', labelEn: 'Red Apple & Rabbit', labelCn: '第1课' },
          { emoji: '🐱', labelEn: 'White Cat & Ball', labelCn: '第2课' },
          { emoji: '🌈', labelEn: 'Sky, Grass & Sun', labelCn: '第3课' },
          { emoji: '👨‍👩‍👧', labelEn: 'Mom & Dad', labelCn: '第4课' },
        ],
      },
    ],
  },
  {
    chapterNumber: 2,
    titleEn: 'Happy Park Adventure',
    titleCn: '第二章 · 快乐公园大冒险',
    lessons: [
      {
        storyId: 'l1_005',
        hookEn: 'Good morning! Eat yummy breakfast and head to school!',
        hookCn: '早上起床刷牙、吃美味早餐去上学',
      },
      {
        storyId: 'l1_006',
        hookEn: 'Count yummy fruit for our bag: 1, 2, 3, 4, 5!',
        hookCn: '数一数装进书包的美味水果',
      },
      {
        storyId: 'l1_007',
        hookEn: 'A big brown dog runs fast and says woof woof!',
        hookCn: '遇见跑得飞快、汪汪叫的大棕狗',
      },
      {
        storyId: 'l1_008',
        hookEn: 'Explore the park with pretty flowers and tall trees!',
        hookCn: '走进有漂亮花朵和高大树木的公园',
      },
      {
        storyId: 'l1_b02',
        isStoryUpgrade: true,
        hookEn: 'Story Upgrade! After school, I bring fruit to the park and count them with the big brown dog!',
        hookCn: '故事升级！把第 6–9 课连起来：放学带水果去公园，和大棕狗在树下数水果',
        connectedFrom: [
          { emoji: '🌅', labelEn: 'Morning & School', labelCn: '第6课' },
          { emoji: '🔢', labelEn: '1–3 Yummy Fruit', labelCn: '第7课' },
          { emoji: '🐶', labelEn: 'Big Brown Dog', labelCn: '第8课' },
          { emoji: '🏞️', labelEn: 'Flowers & Tall Trees', labelCn: '第9课' },
        ],
      },
    ],
  },
  {
    chapterNumber: 3,
    titleEn: 'Cozy Home & Dreamtime',
    titleCn: '第三章 · 温馨小屋与梦乡',
    lessons: [
      {
        storyId: 'l1_009',
        hookEn: 'Back home to play with my red car and teddy bear!',
        hookCn: '回到家玩红色小汽车和泰迪熊',
      },
      {
        storyId: 'l1_010',
        hookEn: 'Bright moon and twinkling stars say good night!',
        hookCn: '明亮的月亮和眨眼的星星说晚安',
      },
      {
        storyId: 'l1_c01',
        hookEn: 'Quick reading challenge with our favorite words!',
        hookCn: '用学过的熟悉词句来一场速读小挑战',
      },
      {
        storyId: 'l1_c02',
        hookEn: 'Remember our story friends and colors!',
        hookCn: '回忆故事里的好朋友与缤纷色彩',
      },
      {
        storyId: 'l1_b03',
        isStoryUpgrade: true,
        hookEn: 'Chapter Milestone! Count eyes, nose, and ten fingers together!',
        hookCn: '阶段小结！一起数数眼睛、鼻子和十根手指',
      },
    ],
  },
  {
    chapterNumber: 4,
    titleEn: 'Forest Guardian Trial',
    titleCn: '第四章 · 森林守护者试炼',
    lessons: [
      {
        storyId: 'l1_b04',
        hookEn: 'Warm family moments with tall Dad and kind Mom!',
        hookCn: '和爸爸妈妈在一起的温馨家庭时光',
      },
      {
        storyId: 'l1_c03',
        hookEn: 'Build and spell words from our forest adventures!',
        hookCn: '拼出森林冒险中学到的英语单词',
      },
      {
        storyId: 'l1_b05',
        hookEn: 'Match fun opposites: big & small, happy & sad!',
        hookCn: '趣味反义词配对：大与小、开心与难过',
      },
      {
        storyId: 'l1_c04',
        hookEn: 'Listen closely to our forest friends!',
        hookCn: '竖起耳朵听懂森林伙伴的英文句子',
      },
      {
        storyId: 'l1_boss',
        isStoryUpgrade: true,
        hookEn: 'Grand Finale! Meet the Forest Guardian and complete Level 1!',
        hookCn: '森林终章！遇见森林守护者，完成第一级冒险',
      },
    ],
  },
];

const LESSON_ARC_BY_STORY_ID = new Map<string, LessonArcInfo>();

for (const chapter of L1_STORY_CHAPTERS) {
  chapter.lessons.forEach((lesson, idx) => {
    LESSON_ARC_BY_STORY_ID.set(lesson.storyId, {
      storyId: lesson.storyId,
      chapterNumber: chapter.chapterNumber,
      partInChapter: idx + 1,
      totalParts: chapter.lessons.length,
      isStoryUpgrade: Boolean(lesson.isStoryUpgrade),
      chapterTitleEn: chapter.titleEn,
      chapterTitleCn: chapter.titleCn,
      hookEn: lesson.hookEn,
      hookCn: lesson.hookCn,
      connectedFrom: lesson.connectedFrom,
    });
  });
}

/**
 * Look up 5-lesson story arc metadata by storyId, or compute a clean 5-lesson
 * chapter fallback for higher levels (L2–L7) based on 0-based index in region.
 */
export function getLessonArcInfo(
  storyId: string,
  indexInRegion?: number,
  regionNameEn?: string,
  regionNameCn?: string
): LessonArcInfo | null {
  const curated = LESSON_ARC_BY_STORY_ID.get(storyId);
  if (curated) return curated;

  if (typeof indexInRegion !== 'number' || indexInRegion < 0) {
    return null;
  }

  const chapterNumber = Math.floor(indexInRegion / 5) + 1;
  const partInChapter = (indexInRegion % 5) + 1;
  const isStoryUpgrade = partInChapter === 5;
  return {
    storyId,
    chapterNumber,
    partInChapter,
    totalParts: 5,
    isStoryUpgrade,
    chapterTitleEn: `${regionNameEn || 'Adventure'} · Chapter ${chapterNumber}`,
    chapterTitleCn: `${regionNameCn || '冒险'} · 第 ${chapterNumber} 章`,
    hookEn: isStoryUpgrade
      ? `Chapter ${chapterNumber} Milestone — connect what you learned in the last 4 lessons!`
      : `Part ${partInChapter} of 5 in Chapter ${chapterNumber}`,
    hookCn: isStoryUpgrade
      ? `第 ${chapterNumber} 章阶段升级：串联前 4 课所学内容`
      : `第 ${chapterNumber} 章 · 第 ${partInChapter}/5 课`,
  };
}
