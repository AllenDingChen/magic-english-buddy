/**
 * Vivid picture-book visual guides, 7-year-old Easy English explanations,
 * and exact in-sentence word meanings for the early L1 lessons (l1_001 - l1_006).
 */

export type LessonSceneId =
  | 'l1_001_p1'
  | 'l1_001_p2'
  | 'l1_001_p3'
  | 'l1_001_p4'
  | 'l1_002_p1'
  | 'l1_002_p2'
  | 'l1_002_p3'
  | 'l1_002_p4'
  | 'l1_003_p1'
  | 'l1_003_p2'
  | 'l1_003_p3'
  | 'l1_003_p4'
  | 'l1_004_p1'
  | 'l1_004_p2'
  | 'l1_004_p3'
  | 'l1_004_p4'
  | 'l1_005_p1'
  | 'l1_005_p2'
  | 'l1_005_p3'
  | 'l1_005_p4'
  | 'l1_006_p1'
  | 'l1_006_p2'
  | 'l1_006_p3'
  | 'l1_006_p4';

export interface VisualCueChip {
  icon: string;
  term: string;
  meaningEn: string;
}

export interface WordContextGuide {
  emoji: string;
  /** Optional multi-word expression in this sentence that this word belongs to. */
  phraseEn?: string;
  /** Simple, concrete English explanation tailored for a 7-year-old. */
  contextEn: string;
  /** Concise, child-friendly meaning in this specific sentence. */
  contextCn: string;
  /** Gentle one-line tip helping a child picture or connect the word in context. */
  kidTipCn?: string;
}

export interface ParagraphVisualGuide {
  paragraphId: LessonSceneId;
  sceneId: LessonSceneId;
  /** Short English label shown directly with the illustration. */
  sceneCaptionEn: string;
  /** Kid-friendly simple English explanation of the whole line. */
  easyEnglish: string;
  /** Visual equation chips pairing key words with simple pictures & English. */
  visualCues: VisualCueChip[];
  /** Per-word contextual guides keyed by 0-based word index in the paragraph. */
  wordsByIndex: Record<number, WordContextGuide>;
}

export const earlyLessonParagraphGuides: Record<string, ParagraphVisualGuide> = {
  // ==================== Lesson 1: The Magic Apple ====================
  l1_001_p1: {
    paragraphId: 'l1_001_p1',
    sceneId: 'l1_001_p1',
    sceneCaptionEn: 'Story start: 1 red apple on the hill',
    easyEnglish: 'Story time! Long, long ago, one red apple was on the green grass.',
    visualCues: [
      { icon: '📖', term: 'Once upon a time', meaningEn: 'long ago (starts a story)' },
      { icon: '🍎', term: 'a red apple', meaningEn: '1 apple, color red' },
    ],
    wordsByIndex: {
      0: {
        emoji: '📖',
        phraseEn: 'Once upon a time',
        contextEn: '"Once upon a time" starts a fairy tale — it means long, long ago!',
        contextCn: '从前（故事开头语）',
        kidTipCn: '和后面的 upon a time 手拉手，专门用在童话故事第一句，表示“很久以前”。',
      },
      1: {
        emoji: '📖',
        phraseEn: 'Once upon a time',
        contextEn: 'Works together in "Once upon a time" to say: long ago in a story.',
        contextCn: '从前（固定搭配的一部分）',
        kidTipCn: '这里不用单独翻成“在……上面”，它和 Once upon a time 合起来就是“从前”。',
      },
      2: {
        emoji: '📖',
        phraseEn: 'Once upon a time',
        contextEn: 'Part of the story opener "Once upon a time" — one time long ago.',
        contextCn: '一段（固定搭配的一部分）',
        kidTipCn: '在 Once upon a time 里表示“曾经有那么一段时间”。',
      },
      3: {
        emoji: '🕰️',
        phraseEn: 'Once upon a time',
        contextEn: 'A time long ago when our apple story begins!',
        contextCn: '时光、时候',
        kidTipCn: 'Once upon a time 四个词合在一起，就是讲故事时的“从前”。',
      },
      4: {
        emoji: '✨',
        phraseEn: 'there was',
        contextEn: '"There was" goes together to say something was here in the story!',
        contextCn: '有（和 was 连用）',
        kidTipCn: '注意哦！there was 连在一起表示“有一个……”，在这句话里不是“那里”的意思。',
      },
      5: {
        emoji: '✨',
        phraseEn: 'there was',
        contextEn: 'Tells us the apple existed in our story ("there was" = had / existed).',
        contextCn: '有（表示过去存在）',
        kidTipCn: '和前面的 there 搭档，告诉我们故事里以前“有”一颗红苹果。',
      },
      6: {
        emoji: '1️⃣',
        phraseEn: 'a red apple',
        contextEn: 'Means ONE — just one red apple!',
        contextCn: '一个',
        kidTipCn: '放在单数物品前面表示“一”，这里就是“一个红苹果”。',
      },
      7: {
        emoji: '🔴',
        contextEn: 'A bright color like a strawberry or fire truck!',
        contextCn: '红色的',
        kidTipCn: '告诉我们这颗苹果是红彤彤的。',
      },
      8: {
        emoji: '🍎',
        contextEn: 'A round, sweet fruit that grows on trees.',
        contextCn: '苹果',
        kidTipCn: '这篇故事的主角——草地上那颗红彤彤的魔法苹果！',
      },
    },
  },
  l1_001_p2: {
    paragraphId: 'l1_001_p2',
    sceneId: 'l1_001_p2',
    sceneCaptionEn: 'Small apple → BIG, sparkling magic apple!',
    easyEnglish: 'It was not a tiny apple. It was super large, and bright like a little star!',
    visualCues: [
      { icon: '🐘', term: 'very big', meaningEn: 'super large' },
      { icon: '✨', term: 'shiny', meaningEn: 'bright & sparkling' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👉',
        phraseEn: 'The apple',
        contextEn: 'Points right back to the red apple we just met!',
        contextCn: '这个',
        kidTipCn: '特指上一句刚刚出现的那颗红苹果。',
      },
      1: {
        emoji: '🍎',
        contextEn: 'Our special red fruit from the first line.',
        contextCn: '苹果',
        kidTipCn: '就是草地上那颗神奇的红苹果。',
      },
      2: {
        emoji: '🔗',
        contextEn: 'Links "the apple" to how it looked: big and shiny!',
        contextCn: '是（描述当时的样子）',
        kidTipCn: '连接“苹果”和它后面的两个特点：又大又闪亮。',
      },
      3: {
        emoji: '🌟',
        phraseEn: 'very big',
        contextEn: 'Makes the next word stronger — not just big, SUPER big!',
        contextCn: '非常、特别',
        kidTipCn: '给后面的 big 加满能量——不是一般的大，是非常大！',
      },
      4: {
        emoji: '🐘',
        contextEn: 'Large in size — much bigger than a normal apple!',
        contextCn: '大的',
        kidTipCn: '看图里对比的小苹果，这颗魔法苹果个头超大！',
      },
      5: {
        emoji: '➕',
        contextEn: 'Joins two things together: big PLUS shiny!',
        contextCn: '而且、又',
        kidTipCn: '像小桥一样把 big（大）和 shiny（闪亮）连在一起。',
      },
      6: {
        emoji: '✨',
        contextEn: 'Bright and glowing when light bounces off it, like a star!',
        contextCn: '闪闪发亮的',
        kidTipCn: '苹果表皮亮晶晶的，好像会发光一样！',
      },
    },
  },
  l1_001_p3: {
    paragraphId: 'l1_001_p3',
    sceneId: 'l1_001_p3',
    sceneCaptionEn: 'Hop, hop! Little bunny spots the apple',
    easyEnglish: 'Hop, hop! A small bunny came along and saw the big red apple.',
    visualCues: [
      { icon: '🐰', term: 'little rabbit', meaningEn: 'small bunny with long ears' },
      { icon: '👀', term: 'found', meaningEn: 'saw it on the grass' },
    ],
    wordsByIndex: {
      0: {
        emoji: '1️⃣',
        phraseEn: 'A little rabbit',
        contextEn: 'One new friend enters the story — one little rabbit!',
        contextCn: '一只',
        kidTipCn: '故事里新出场了“一只”小动物。',
      },
      1: {
        emoji: '🐣',
        contextEn: 'Small and cute in size (the opposite of big!).',
        contextCn: '小小的、可爱的',
        kidTipCn: '形容兔子小小的个头，和大大的苹果正好形成对比。',
      },
      2: {
        emoji: '🐰',
        contextEn: 'A cute furry animal with long ears that loves to hop!',
        contextCn: '小兔子',
        kidTipCn: '蹦蹦跳跳的长耳朵小兔子出场啦！',
      },
      3: {
        emoji: '👀',
        contextEn: 'Past form of "find" — the bunny looked down and saw the apple!',
        contextCn: '发现了、找到了',
        kidTipCn: 'find（找到）的过去式，表示小兔子在草地上看到了这颗大苹果。',
      },
      4: {
        emoji: '👉',
        phraseEn: 'the apple',
        contextEn: 'Points to that same big, shiny red apple!',
        contextCn: '这个',
        kidTipCn: '指前面提到的那颗又大又亮的红苹果。',
      },
      5: {
        emoji: '🍎',
        contextEn: 'The big, shiny red apple waiting on the grass.',
        contextCn: '苹果',
        kidTipCn: '被小兔子幸运发现的那颗魔法苹果。',
      },
    },
  },
  l1_001_p4: {
    paragraphId: 'l1_001_p4',
    sceneId: 'l1_001_p4',
    sceneCaptionEn: 'Big smile! One super happy bunny',
    easyEnglish: 'Look at that big smile! Finding the magic apple made the bunny feel great!',
    visualCues: [{ icon: '😄', term: 'very happy', meaningEn: 'big smile, feeling great!' }],
    wordsByIndex: {
      0: {
        emoji: '👉',
        phraseEn: 'The rabbit',
        contextEn: 'Means the little bunny who just found the apple!',
        contextCn: '这只',
        kidTipCn: '指刚刚找到大苹果的那只小兔子。',
      },
      1: {
        emoji: '🐰',
        contextEn: 'Our lucky long-eared bunny friend!',
        contextCn: '小兔子',
        kidTipCn: '抱着大苹果笑眯眯的小兔子。',
      },
      2: {
        emoji: '💛',
        contextEn: 'Tells us how the rabbit felt at that moment.',
        contextCn: '是、感到',
        kidTipCn: '连接小兔子和它开心的心情。',
      },
      3: {
        emoji: '🌟',
        phraseEn: 'very happy',
        contextEn: 'Makes "happy" extra strong — super, super happy!',
        contextCn: '非常、超级',
        kidTipCn: '表示开心的程度特别高！',
      },
      4: {
        emoji: '😊',
        contextEn: 'Feeling joyful inside with a big bright smile!',
        contextCn: '高兴的、开心的',
        kidTipCn: '看到小兔子弯弯的笑眼了吗？那就是 happy！',
      },
    },
  },

  // ==================== Lesson 2: A Little Cat ====================
  l1_002_p1: {
    paragraphId: 'l1_002_p1',
    sceneId: 'l1_002_p1',
    sceneCaptionEn: 'My pet: 1 small kitten',
    easyEnglish: 'Meet my pet! A small, cute kitten lives with me.',
    visualCues: [
      { icon: '🙋', term: 'I have', meaningEn: 'it belongs to me' },
      { icon: '🐱', term: 'little cat', meaningEn: 'small kitten' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'The speaker talking about themselves — me!',
        contextCn: '我',
        kidTipCn: '故事里的小主人自我介绍时说的“我”。',
      },
      1: {
        emoji: '🤲',
        contextEn: 'Means something is yours or with you — my pet!',
        contextCn: '有、养着',
        kidTipCn: '在这里表示家里“有 / 养着”一只小宠物。',
      },
      2: {
        emoji: '1️⃣',
        contextEn: 'One single kitten!',
        contextCn: '一只',
        kidTipCn: '表示数量是一只。',
      },
      3: {
        emoji: '🐣',
        contextEn: 'Small and young, like a tiny kitten.',
        contextCn: '小小的',
        kidTipCn: '形容小猫咪娇小可爱的样子。',
      },
      4: {
        emoji: '🐱',
        contextEn: 'A furry pet with whiskers that says "meow"!',
        contextCn: '小猫',
        kidTipCn: '长着胡须、会喵喵叫的可爱小动物。',
      },
    },
  },
  l1_002_p2: {
    paragraphId: 'l1_002_p2',
    sceneId: 'l1_002_p2',
    sceneCaptionEn: 'White like snow + soft like a cloud',
    easyEnglish: 'Its fur is snowy white, and touching it feels like a fluffy cloud!',
    visualCues: [
      { icon: '⬜', term: 'white', meaningEn: 'color of snow & milk' },
      { icon: '☁️', term: 'soft', meaningEn: 'fluffy & gentle to touch' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👉',
        contextEn: 'Points to my little cat from the first line.',
        contextCn: '这只',
        kidTipCn: '指我的那只小猫咪。',
      },
      1: {
        emoji: '🐱',
        contextEn: 'My cute furry kitten.',
        contextCn: '小猫',
        kidTipCn: '小主人的宝贝猫咪。',
      },
      2: {
        emoji: '✨',
        contextEn: 'Describes what the cat is like right now.',
        contextCn: '是',
        kidTipCn: '用来介绍小猫的颜色和摸起来的感觉。',
      },
      3: {
        emoji: '⬜',
        contextEn: 'Bright, clean color like snow, clouds, or milk!',
        contextCn: '白色的',
        kidTipCn: '小猫全身雪白雪白的。',
      },
      4: {
        emoji: '➕',
        contextEn: 'Adds another nice thing about the cat: white AND soft!',
        contextCn: '而且、又',
        kidTipCn: '把“白色的”和“软软的”两个特点连起来。',
      },
      5: {
        emoji: '☁️',
        contextEn: 'Fluffy and gentle to touch, like a pillow or a cloud!',
        contextCn: '毛茸茸的、软软的',
        kidTipCn: '摸一摸小猫的毛，像棉花糖和云朵一样软乎乎！',
      },
    },
  },
  l1_002_p3: {
    paragraphId: 'l1_002_p3',
    sceneId: 'l1_002_p3',
    sceneCaptionEn: 'Kitten paws batting a bouncy ball!',
    easyEnglish: 'Rolling a ball is so fun! The kitten enjoys chasing and batting it.',
    visualCues: [
      { icon: '💛', term: 'likes to play', meaningEn: 'enjoys having fun' },
      { icon: '⚽', term: 'with a ball', meaningEn: 'using 1 round ball' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🐱',
        contextEn: 'Stands for "the little cat" so we don\'t repeat it.',
        contextCn: '它（指小猫）',
        kidTipCn: '这里的 It 就是指前面那只白色小猫。',
      },
      1: {
        emoji: '💛',
        phraseEn: 'likes to play',
        contextEn: 'Enjoys doing something because it feels fun!',
        contextCn: '喜欢',
        kidTipCn: '因为主角是单数 It（它），所以 like 后面戴上了小尾巴 s。',
      },
      2: {
        emoji: '➡️',
        phraseEn: 'likes to play',
        contextEn: 'Connects "likes" to the action "play".',
        contextCn: '去（连接喜欢做的动作）',
        kidTipCn: '架在 likes 和 play 中间的小桥，合起来表示“喜欢玩”。',
      },
      3: {
        emoji: '🎮',
        phraseEn: 'play with',
        contextEn: 'Have fun running, jumping, and batting toys!',
        contextCn: '玩、玩耍',
        kidTipCn: '小猫咪最开心做的事——扑来扑去地玩耍！',
      },
      4: {
        emoji: '🐾',
        phraseEn: 'play with a ball',
        contextEn: '"Play with" tells us WHICH toy the cat uses for fun.',
        contextCn: '拿着、和……一起（玩）',
        kidTipCn: 'play with a ball 连在一起，就是“玩球”。',
      },
      5: {
        emoji: '1️⃣',
        contextEn: 'One round toy ball.',
        contextCn: '一个',
        kidTipCn: '指一个圆溜溜的小球。',
      },
      6: {
        emoji: '⚽',
        contextEn: 'A round toy that rolls and bounces!',
        contextCn: '球',
        kidTipCn: '一滚起来小猫就会追着跑的小球。',
      },
    },
  },
  l1_002_p4: {
    paragraphId: 'l1_002_p4',
    sceneId: 'l1_002_p4',
    sceneCaptionEn: 'Big heart hug for my kitten!',
    easyEnglish: 'My kitten is my best furry friend — I care for it with all my heart!',
    visualCues: [{ icon: '❤️', term: 'love my cat', meaningEn: 'care so much about my pet' }],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'Me, the kitten\'s happy owner!',
        contextCn: '我',
        kidTipCn: '照顾小猫咪的小主人“我”。',
      },
      1: {
        emoji: '❤️',
        contextEn: 'Care about someone very, very much with a warm heart!',
        contextCn: '爱、超喜欢',
        kidTipCn: '比 like 更深的喜欢，心里满满都是爱！',
      },
      2: {
        emoji: '🏠',
        phraseEn: 'my cat',
        contextEn: 'Belonging to me!',
        contextCn: '我的',
        kidTipCn: '表示这只小猫是属于“我的”家人和伙伴。',
      },
      3: {
        emoji: '🐱',
        contextEn: 'My white, soft, playful kitten!',
        contextCn: '小猫',
        kidTipCn: '我最心爱的那只白色小猫咪！',
      },
    },
  },

  // ==================== Lesson 3: Colors ====================
  l1_003_p1: {
    paragraphId: 'l1_003_p1',
    sceneId: 'l1_003_p1',
    sceneCaptionEn: 'Look up! Sky = BLUE',
    easyEnglish: 'Use your eyes and look up high — the daytime sky has a bright blue color!',
    visualCues: [
      { icon: '👀', term: 'Look at', meaningEn: 'turn your eyes to see' },
      { icon: '🔵', term: 'sky → blue', meaningEn: 'bright blue above us' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👀',
        phraseEn: 'Look at',
        contextEn: 'Turn your eyes this way to see something!',
        contextCn: '看、瞧一瞧',
        kidTipCn: '提醒你抬起头用眼睛去观察。',
      },
      1: {
        emoji: '🎯',
        phraseEn: 'Look at',
        contextEn: 'Points your eyes right toward "the sky"!',
        contextCn: '向着、对着（和 Look 连用）',
        kidTipCn: 'Look at 连在一起，就像手指一指：“快看那个！”',
      },
      2: {
        emoji: '🌤️',
        contextEn: 'The big open sky above all of us.',
        contextCn: '这片（特指天空）',
        kidTipCn: '像天空、太阳这种大家都知道的唯一事物前，常加上 the。',
      },
      3: {
        emoji: '🌤️',
        contextEn: 'The wide space high above the ground where clouds float!',
        contextCn: '天空',
        kidTipCn: '抬头就能看见的广阔天空。',
      },
      4: {
        emoji: '🌤️',
        contextEn: 'Means "the sky" we are looking at!',
        contextCn: '它（指天空）',
        kidTipCn: '代替前一句刚说的 the sky（天空）。',
      },
      5: {
        emoji: '🎨',
        contextEn: 'Tells us the color of the sky.',
        contextCn: '是',
        kidTipCn: '告诉我们天空“是”什么颜色的。',
      },
      6: {
        emoji: '🔵',
        contextEn: 'The clear, cool color of a sunny sky or the ocean!',
        contextCn: '蓝色的',
        kidTipCn: '晴朗天空那种清爽好看的蓝色！',
      },
    },
  },
  l1_003_p2: {
    paragraphId: 'l1_003_p2',
    sceneId: 'l1_003_p2',
    sceneCaptionEn: 'Look down! Grass = GREEN',
    easyEnglish: 'Now look down at the ground — fresh grass grows in a bright green color!',
    visualCues: [
      { icon: '🌿', term: 'grass', meaningEn: 'soft plants covering the ground' },
      { icon: '🟢', term: 'green', meaningEn: 'color of leaves & grass' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👀',
        phraseEn: 'Look at',
        contextEn: 'Turn your eyes to check the ground!',
        contextCn: '看、瞧一瞧',
        kidTipCn: '刚刚看了天上，现在低头看地上吧！',
      },
      1: {
        emoji: '🎯',
        phraseEn: 'Look at',
        contextEn: 'Points your eyes right to the grass.',
        contextCn: '看着（和 Look 连用）',
        kidTipCn: 'Look at the grass 就是“看看草地”。',
      },
      2: {
        emoji: '🌱',
        contextEn: 'Points to the grass under our feet.',
        contextCn: '这片',
        kidTipCn: '指我们眼前看到的草地。',
      },
      3: {
        emoji: '🌿',
        contextEn: 'The short green plants covering a park or lawn!',
        contextCn: '草、草地',
        kidTipCn: '公园地上长满的一片小草。',
      },
      4: {
        emoji: '🌿',
        contextEn: 'Stands for "the grass"!',
        contextCn: '它（指草地）',
        kidTipCn: '这里的 It 指的就是前面的 grass（草地）。',
      },
      5: {
        emoji: '🎨',
        contextEn: 'Tells us what color the grass has.',
        contextCn: '是',
        kidTipCn: '连接“草地”和它的颜色。',
      },
      6: {
        emoji: '🟢',
        contextEn: 'The fresh color of leaves, frogs, and spring grass!',
        contextCn: '绿色的',
        kidTipCn: '像春天嫩叶和小青蛙一样的生机绿色！',
      },
    },
  },
  l1_003_p3: {
    paragraphId: 'l1_003_p3',
    sceneId: 'l1_003_p3',
    sceneCaptionEn: 'Warm & bright! Sun = YELLOW',
    easyEnglish: 'Shining in the sky, the warm sun glows bright yellow!',
    visualCues: [
      { icon: '☀️', term: 'the sun', meaningEn: 'warm light in the daytime sky' },
      { icon: '🟡', term: 'yellow', meaningEn: 'color of bananas & sunshine' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👀',
        phraseEn: 'Look at',
        contextEn: 'Notice the bright sun shining above!',
        contextCn: '看、瞧一瞧',
        kidTipCn: '用眼睛去发现天空中的太阳（现实中别直视强光哦）。',
      },
      1: {
        emoji: '🎯',
        phraseEn: 'Look at',
        contextEn: 'Points toward the sun.',
        contextCn: '看着（和 Look 连用）',
        kidTipCn: 'Look at the sun = 看看太阳。',
      },
      2: {
        emoji: '☀️',
        phraseEn: 'the sun',
        contextEn: 'Used before "sun" because there is one special sun in our sky!',
        contextCn: '这个（独一无二的）',
        kidTipCn: '天上的太阳只有一个，所以前面总带着 the。',
      },
      3: {
        emoji: '☀️',
        contextEn: 'The big bright star that gives us daylight and warmth!',
        contextCn: '太阳',
        kidTipCn: '白天挂在天上，给我们带来光明和温暖的太阳公公。',
      },
      4: {
        emoji: '☀️',
        contextEn: 'Means "the sun"!',
        contextCn: '它（指太阳）',
        kidTipCn: '指代前一句刚说的太阳。',
      },
      5: {
        emoji: '🎨',
        contextEn: 'Tells us the sun\'s color.',
        contextCn: '是',
        kidTipCn: '说明太阳的颜色“是”黄色的。',
      },
      6: {
        emoji: '🟡',
        contextEn: 'A cheerful, bright color like lemons, bananas, and sunshine!',
        contextCn: '黄色的',
        kidTipCn: '像柠檬、香蕉和阳光一样明亮的黄色！',
      },
    },
  },
  l1_003_p4: {
    paragraphId: 'l1_003_p4',
    sceneId: 'l1_003_p4',
    sceneCaptionEn: 'Blue + Green + Yellow = Beautiful rainbow world!',
    easyEnglish: 'Blue, green, and yellow all together make our world look wonderful!',
    visualCues: [
      { icon: '🌈', term: 'Colors', meaningEn: 'blue, green, yellow & more' },
      { icon: '✨', term: 'beautiful', meaningEn: 'so pretty and lovely to see' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🎨',
        contextEn: 'Blue, green, yellow, red — more than one color!',
        contextCn: '各种颜色',
        kidTipCn: 'color 后面加了 s，表示蓝、绿、黄等好多颜色在一起！',
      },
      1: {
        emoji: '✨',
        contextEn: 'Used instead of "is" when talking about many things (Colors)!',
        contextCn: '是（用于复数）',
        kidTipCn: '因为前面是好多种颜色（Colors），所以用 are 而不是 is。',
      },
      2: {
        emoji: '🌈',
        contextEn: 'Wonderful and super pretty to look at!',
        contextCn: '美丽的、真好看',
        kidTipCn: '五颜六色的世界放在一起，看起来太美啦！',
      },
    },
  },

  // ==================== Lesson 4: My Family ====================
  l1_004_p1: {
    paragraphId: 'l1_004_p1',
    sceneId: 'l1_004_p1',
    sceneCaptionEn: 'Mom, Dad, and me together!',
    easyEnglish: 'Come look! Here are the people at home who love me.',
    visualCues: [
      { icon: '👆', term: 'This is', meaningEn: 'here is (introducing someone)' },
      { icon: '👨‍👩‍👧', term: 'my family', meaningEn: 'Mom, Dad & me' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👆',
        phraseEn: 'This is',
        contextEn: '"This is..." introduces someone right here or in a photo!',
        contextCn: '这是',
        kidTipCn: '指着照片或身边的人向大家介绍：“这是……”。',
      },
      1: {
        emoji: '✨',
        phraseEn: 'This is',
        contextEn: 'Connects "This" to who we are introducing.',
        contextCn: '是',
        kidTipCn: 'This is 连在一起就是介绍时最常用的“这是……”。',
      },
      2: {
        emoji: '🙋',
        contextEn: 'Belonging to me!',
        contextCn: '我的',
        kidTipCn: '表示这是“我的”一家人。',
      },
      3: {
        emoji: '👨‍👩‍👧',
        contextEn: 'Parents and children living and caring for each other together!',
        contextCn: '家人、家庭',
        kidTipCn: '爸爸、妈妈和我组成的温暖一家人。',
      },
    },
  },
  l1_004_p2: {
    paragraphId: 'l1_004_p2',
    sceneId: 'l1_004_p2',
    sceneCaptionEn: 'Mom = gentle, warm, and kind',
    easyEnglish: 'Here is my mother! She smiles warmly and helps others with a gentle heart.',
    visualCues: [
      { icon: '👩', term: 'my mom', meaningEn: 'my mother' },
      { icon: '💕', term: 'She is kind', meaningEn: 'gentle, caring & nice' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👆',
        phraseEn: 'This is',
        contextEn: 'Pointing to introduce Mom!',
        contextCn: '这是',
        kidTipCn: '指着妈妈向大家介绍。',
      },
      1: {
        emoji: '✨',
        phraseEn: 'This is',
        contextEn: 'Part of "This is my mom."',
        contextCn: '是',
        kidTipCn: '和 This 连起来表示“这是”。',
      },
      2: {
        emoji: '🙋',
        contextEn: 'My own dear mom!',
        contextCn: '我的',
        kidTipCn: '我的妈妈。',
      },
      3: {
        emoji: '👩',
        contextEn: 'Mother — the loving parent who takes care of me!',
        contextCn: '妈妈',
        kidTipCn: '亲切又温暖的妈妈！',
      },
      4: {
        emoji: '👩',
        contextEn: 'Used for a girl or woman — here "She" means my mom!',
        contextCn: '她（指妈妈）',
        kidTipCn: '女生、妈妈、奶奶都用女字旁的“她”（She）来表示。',
      },
      5: {
        emoji: '✨',
        contextEn: 'Describes what Mom is like.',
        contextCn: '是、很',
        kidTipCn: '在英语里连接形容词 kind（善良的），中文常说“她很善良”。',
      },
      6: {
        emoji: '💕',
        contextEn: 'Gentle, caring, and friendly to people (not "type" here!).',
        contextCn: '善良的、温柔亲切的',
        kidTipCn: 'kind 有“种类”和“善良的”两个意思，形容妈妈时当然是“温柔善良的”！',
      },
    },
  },
  l1_004_p3: {
    paragraphId: 'l1_004_p3',
    sceneId: 'l1_004_p3',
    sceneCaptionEn: 'Dad = big muscles, super strong!',
    easyEnglish: 'And here is my father! He has lots of power and can lift heavy things.',
    visualCues: [
      { icon: '👨', term: 'my dad', meaningEn: 'my father' },
      { icon: '💪', term: 'He is strong', meaningEn: 'powerful & full of energy' },
    ],
    wordsByIndex: {
      0: {
        emoji: '👆',
        phraseEn: 'This is',
        contextEn: 'Pointing to introduce Dad!',
        contextCn: '这是',
        kidTipCn: '接着指着爸爸来介绍。',
      },
      1: {
        emoji: '✨',
        phraseEn: 'This is',
        contextEn: 'Part of "This is my dad."',
        contextCn: '是',
        kidTipCn: '和 This 连在一起表示“这是”。',
      },
      2: {
        emoji: '🙋',
        contextEn: 'Belonging to me!',
        contextCn: '我的',
        kidTipCn: '我的爸爸。',
      },
      3: {
        emoji: '👨',
        contextEn: 'Father — my dad!',
        contextCn: '爸爸',
        kidTipCn: '守护家人的爸爸！',
      },
      4: {
        emoji: '👨',
        contextEn: 'Used for a boy or man — here "He" means my dad!',
        contextCn: '他（指爸爸）',
        kidTipCn: '男生、爸爸、爷爷都用单人旁的“他”（He）来表示。',
      },
      5: {
        emoji: '✨',
        contextEn: 'Describes what Dad is like.',
        contextCn: '是、很',
        kidTipCn: '连接 He 和 strong，表示“他很强壮”。',
      },
      6: {
        emoji: '💪',
        contextEn: 'Having lots of power in your body — able to carry heavy things!',
        contextCn: '强壮的、力气大的',
        kidTipCn: '爸爸力气很大，一下子就能把小朋友抱起来！',
      },
    },
  },
  l1_004_p4: {
    paragraphId: 'l1_004_p4',
    sceneId: 'l1_004_p4',
    sceneCaptionEn: 'Warm family hug full of love!',
    easyEnglish: 'Mom and Dad are the best — my heart is full of love for my family!',
    visualCues: [{ icon: '❤️', term: 'love my family', meaningEn: 'big warm love for Mom & Dad' }],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'Me, the happy child in this family!',
        contextCn: '我',
        kidTipCn: '爱着爸爸妈妈的“我”。',
      },
      1: {
        emoji: '❤️',
        contextEn: 'Feel deep, warm affection in your heart!',
        contextCn: '爱',
        kidTipCn: '发自内心地爱着家人！',
      },
      2: {
        emoji: '🏠',
        contextEn: 'Belonging to me!',
        contextCn: '我的',
        kidTipCn: '我的家人。',
      },
      3: {
        emoji: '👨‍👩‍👧',
        contextEn: 'My mom, my dad, and me all together!',
        contextCn: '家人',
        kidTipCn: '在这句话里指爸爸妈妈和家里所有的亲人。',
      },
    },
  },

  // ==================== Lesson 5: Good Morning ====================
  l1_005_p1: {
    paragraphId: 'l1_005_p1',
    sceneId: 'l1_005_p1',
    sceneCaptionEn: 'Morning greeting! Sun rises UP in the sky',
    easyEnglish: 'Hello, new day! Night is over, and the bright sun has risen into the sky.',
    visualCues: [
      { icon: '🌅', term: 'Good morning', meaningEn: 'happy hello when day starts' },
      { icon: '☀️', term: 'sun is up', meaningEn: 'sun rose into the sky' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🌅',
        phraseEn: 'Good morning',
        contextEn: 'Wishing someone a happy, nice morning!',
        contextCn: '好的（组成问候语“早上好”）',
        kidTipCn: 'Good morning 连在一起是每天早上见面第一句礼貌问候：“早上好！”',
      },
      1: {
        emoji: '🌅',
        phraseEn: 'Good morning',
        contextEn: 'The early part of the day when we wake up!',
        contextCn: '早晨（Good morning = 早上好）',
        kidTipCn: '刚睡醒、太阳刚升起来的这段时间就是 morning。',
      },
      2: {
        emoji: '☀️',
        contextEn: 'Our one bright sun in the sky.',
        contextCn: '这个（指太阳）',
        kidTipCn: '指天上独一无二的太阳。',
      },
      3: {
        emoji: '☀️',
        contextEn: 'The warm golden ball of light in the daytime sky!',
        contextCn: '太阳',
        kidTipCn: '每天早晨准时起床的太阳公公。',
      },
      4: {
        emoji: '✨',
        contextEn: 'Tells us where the sun is right now.',
        contextCn: '已经（在天上了）',
        kidTipCn: '连接 the sun 和 up，说明太阳现在的状态。',
      },
      5: {
        emoji: '⬆️',
        phraseEn: 'is up',
        contextEn: 'High up in the sky — the sun has risen for the new day!',
        contextCn: '升起来了',
        kidTipCn: '看图里向上的箭头：太阳从地平线“升上来”啦！',
      },
    },
  },
  l1_005_p2: {
    paragraphId: 'l1_005_p2',
    sceneId: 'l1_005_p2',
    sceneCaptionEn: 'Open eyes → scrub teeth clean!',
    easyEnglish: 'First, I open my eyes from sleep. Next, I scrub my teeth clean and shiny!',
    visualCues: [
      { icon: '⏰', term: 'wake up', meaningEn: 'stop sleeping & open eyes' },
      { icon: '🪥', term: 'brush my teeth', meaningEn: 'clean teeth with a toothbrush' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'Me, starting my morning routine!',
        contextCn: '我',
        kidTipCn: '早起做准备的“我”。',
      },
      1: {
        emoji: '⏰',
        phraseEn: 'wake up',
        contextEn: 'Stop sleeping and open your eyes!',
        contextCn: '醒来',
        kidTipCn: '和后面的 up 组成好朋友词组 wake up（睡醒啦）。',
      },
      2: {
        emoji: '⏰',
        phraseEn: 'wake up',
        contextEn: 'Goes with "wake" — wake up means get awake from sleep!',
        contextCn: '醒来（和 wake 连用）',
        kidTipCn: '上一句 sun is up 是“升起来”，这句 wake up 连用表示“彻底睡醒起床”！',
      },
      3: {
        emoji: '➕',
        contextEn: 'Connects action 1 (wake up) and action 2 (brush my teeth)!',
        contextCn: '然后、并且',
        kidTipCn: '表示先醒来，接着再去做刷牙这个动作。',
      },
      4: {
        emoji: '🪥',
        phraseEn: 'brush my teeth',
        contextEn: 'Here "brush" is an ACTION: scrub clean with a toothbrush!',
        contextCn: '刷（牙）',
        kidTipCn: 'brush 既能指“刷子”，也能当动作“刷”——这里就是拿着牙刷“刷”牙！',
      },
      5: {
        emoji: '🙋',
        contextEn: 'My own teeth!',
        contextCn: '我的',
        kidTipCn: '刷我自己的小牙齿。',
      },
      6: {
        emoji: '🦷',
        contextEn: 'All the white teeth in your mouth (more than one tooth!).',
        contextCn: '牙齿（复数）',
        kidTipCn: '一颗牙叫 tooth，嘴里一排牙齿就变成 teeth 啦！',
      },
    },
  },
  l1_005_p3: {
    paragraphId: 'l1_005_p3',
    sceneId: 'l1_005_p3',
    sceneCaptionEn: 'Morning meal = Yummy!',
    easyEnglish: 'I have my morning meal — mmm, it tastes so delicious!',
    visualCues: [
      { icon: '🍳', term: 'eat breakfast', meaningEn: 'have morning food' },
      { icon: '😋', term: 'Yummy!', meaningEn: 'tastes super good!' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'Me at the breakfast table!',
        contextCn: '我',
        kidTipCn: '刷完牙坐下来吃饭的“我”。',
      },
      1: {
        emoji: '🍽️',
        phraseEn: 'eat breakfast',
        contextEn: 'Put food in your mouth and chew!',
        contextCn: '吃',
        kidTipCn: '张大嘴巴享美食的动作就是 eat。',
      },
      2: {
        emoji: '🍳',
        contextEn: 'The first meal of the day in the morning!',
        contextCn: '早餐、早饭',
        kidTipCn: '早上吃的那顿营养满满的饭。',
      },
      3: {
        emoji: '😋',
        contextEn: 'What kids say when food tastes super good — mmm, delicious!',
        contextCn: '真好吃！太美味啦！',
        kidTipCn: '吃到好吃的东西时，小朋友开心地赞叹“真香、真好吃！”',
      },
    },
  },
  l1_005_p4: {
    paragraphId: 'l1_005_p4',
    sceneId: 'l1_005_p4',
    sceneCaptionEn: 'Clock says: off to school we go!',
    easyEnglish: 'Look at the clock — now is the moment to walk to school and learn!',
    visualCues: [
      { icon: '🕗', term: 'Time to...', meaningEn: 'now is the moment to do it' },
      { icon: '🏫', term: 'go to school', meaningEn: 'head to our school' },
    ],
    wordsByIndex: {
      0: {
        emoji: '🕗',
        phraseEn: 'Time to go',
        contextEn: '"Time to..." means the clock says now is the right moment!',
        contextCn: '到时间了、该……了',
        kidTipCn: 'Time to... 是超好用的日常口语，表示“到时间该做某事啦！”',
      },
      1: {
        emoji: '➡️',
        phraseEn: 'Time to go',
        contextEn: 'Connects "Time" to the action "go" (Time to do what? To go!).',
        contextCn: '去做（接动作 go）',
        kidTipCn: '第一个 to 后面接动作 go，告诉我们“该出发去……”。',
      },
      2: {
        emoji: '🎒',
        phraseEn: 'go to school',
        contextEn: 'Walk or travel from home toward another place!',
        contextCn: '去、出发',
        kidTipCn: '背上小书包出门“去”上学。',
      },
      3: {
        emoji: '📍',
        phraseEn: 'go to school',
        contextEn: 'Points toward the destination place: school!',
        contextCn: '到、往（接地点 school）',
        kidTipCn: '注意看！这句里第二个 to 后面接地点 school，像箭头一样指向要去的地方。',
      },
      4: {
        emoji: '🏫',
        contextEn: 'The place where children meet teachers, friends, and learn!',
        contextCn: '学校（go to school = 上学）',
        kidTipCn: 'go to school 合起来就是每天开开心心“去上学”！',
      },
    },
  },

  // ==================== Lesson 6: Numbers ====================
  l1_006_p1: {
    paragraphId: 'l1_006_p1',
    sceneId: 'l1_006_p1',
    sceneCaptionEn: 'Count fruit: [ 1 ] apple · [ 2 ] oranges',
    easyEnglish: 'Let us count fruit! First, 1 red apple. Next, 2 round oranges.',
    visualCues: [
      { icon: '🍎', term: 'One apple', meaningEn: '1 apple' },
      { icon: '🍊', term: 'Two oranges', meaningEn: '2 oranges (more than 1 → +s)' },
    ],
    wordsByIndex: {
      0: {
        emoji: '1️⃣',
        contextEn: 'Number 1 — just a single thing!',
        contextCn: '一、一个',
        kidTipCn: '数数排第一的数字 1，后面跟单个苹果 apple。',
      },
      1: {
        emoji: '🍎',
        contextEn: 'One sweet red apple (no -s because there is only 1!).',
        contextCn: '苹果',
        kidTipCn: '只有一个苹果，所以 apple 后面不加 s。',
      },
      2: {
        emoji: '2️⃣',
        contextEn: 'Number 2 — one and one more!',
        contextCn: '二、两个',
        kidTipCn: '1 加 1 等于 2，图里有两颗圆圆的橙子。',
      },
      3: {
        emoji: '🍊',
        contextEn: 'Here "oranges" is the juicy FRUIT (not the color), and +s means more than one!',
        contextCn: '橙子（复数，指水果）',
        kidTipCn: 'orange 既能表示“橙色”，也能表示水果“橙子”；这里有两颗，所以加上 s！',
      },
    },
  },
  l1_006_p2: {
    paragraphId: 'l1_006_p2',
    sceneId: 'l1_006_p2',
    sceneCaptionEn: 'Keep counting: [ 3 ] bananas · [ 4 ] grapes',
    easyEnglish: 'Keep counting up! Here are 3 curved yellow bananas and 4 sweet purple grapes.',
    visualCues: [
      { icon: '🍌', term: 'Three bananas', meaningEn: '1, 2, 3 yellow bananas' },
      { icon: '🍇', term: 'Four grapes', meaningEn: '1, 2, 3, 4 purple grapes' },
    ],
    wordsByIndex: {
      0: {
        emoji: '3️⃣',
        contextEn: 'Number 3 — count 1, 2, 3!',
        contextCn: '三、三根',
        kidTipCn: '跟着图里数一数：1、2、3，三根香蕉！',
      },
      1: {
        emoji: '🍌',
        contextEn: 'Long, curved yellow fruits that monkeys love (+s for 3 of them!).',
        contextCn: '香蕉（复数）',
        kidTipCn: '有三根香蕉（不止一根），所以 banana 后面加了 s。',
      },
      2: {
        emoji: '4️⃣',
        contextEn: 'Number 4 — one more after three!',
        contextCn: '四、四颗（串）',
        kidTipCn: '3 往后再数一个就是 4！',
      },
      3: {
        emoji: '🍇',
        contextEn: 'Small, round, sweet purple or green fruits that grow in bunches!',
        contextCn: '葡萄（复数）',
        kidTipCn: '酸酸甜甜的紫色葡萄，因为有四个所以 grape 后面加上 s。',
      },
    },
  },
  l1_006_p3: {
    paragraphId: 'l1_006_p3',
    sceneId: 'l1_006_p3',
    sceneCaptionEn: 'Count all 5 red strawberries: 1 · 2 · 3 · 4 · 5!',
    easyEnglish: 'Count all the fingers on one hand: 1, 2, 3, 4, 5 juicy red strawberries!',
    visualCues: [
      { icon: '🖐️', term: 'Five', meaningEn: '5 (like 5 fingers on 1 hand)' },
      { icon: '🍓', term: 'strawberries', meaningEn: 'strawberry → ies for more than 1' },
    ],
    wordsByIndex: {
      0: {
        emoji: '5️⃣',
        contextEn: 'Number 5 — just like the 5 fingers on your hand!',
        contextCn: '五、五颗',
        kidTipCn: '伸出一只小手，正好有 5 根手指——图里也有 5 颗红草莓！',
      },
      1: {
        emoji: '🍓',
        contextEn: 'Sweet red berries with tiny seeds and green leafy tops!',
        contextCn: '草莓（复数）',
        kidTipCn: '一颗草莓是 strawberry，好多颗草莓时把末尾 y 变成 ies！',
      },
    },
  },
  l1_006_p4: {
    paragraphId: 'l1_006_p4',
    sceneId: 'l1_006_p4',
    sceneCaptionEn: 'Yummy fruit basket! Apples, oranges, bananas, grapes & strawberries',
    easyEnglish: 'Apples, oranges, bananas, grapes, and strawberries — they are all delicious fruit!',
    visualCues: [{ icon: '🧺', term: 'fruit', meaningEn: 'all sweet fruits together!' }],
    wordsByIndex: {
      0: {
        emoji: '🙋',
        contextEn: 'Me, a big fan of yummy healthy snacks!',
        contextCn: '我',
        kidTipCn: '爱吃健康水果的“我”。',
      },
      1: {
        emoji: '❤️',
        contextEn: 'Really, really enjoy eating!',
        contextCn: '超喜欢、爱吃',
        kidTipCn: '表达自己超级喜欢吃水果！',
      },
      2: {
        emoji: '🍎',
        contextEn: 'One big family word for apples, bananas, oranges, grapes, and berries!',
        contextCn: '水果（总称）',
        kidTipCn: '刚刚数的苹果、橙子、香蕉、葡萄、草莓，它们统统都叫 fruit（水果）！',
      },
    },
  },
};

export function getParagraphVisualGuide(paragraphId: string): ParagraphVisualGuide | null {
  return earlyLessonParagraphGuides[paragraphId] ?? null;
}
