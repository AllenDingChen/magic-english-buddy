/**
 * Contextual Word Meaning Service
 * Resolves any clicked word inside a story sentence into a child-friendly
 * explanation with visual emoji cue, simple English explanation, and in-sentence Chinese meaning.
 */

import { allDictionary } from '@/data';
import { getDictionaryLookupForms, normalizeDictionaryWord } from '@/data/dictionary/wordForms';
import { getParagraphVisualGuide } from '@/data/lessonGuides';
import type { DictionaryEntry } from '@/db';
import { dictionaryService } from './dictionaryService';

export interface ParagraphContextInput {
  paragraphId: string;
  text: string;
  translation: string;
  words: Array<{ word: string }>;
}

export interface ContextualWordMeaning {
  /** Clean clicked word without outer punctuation (e.g. "found", "apple"). */
  cleanWord: string;
  /** Canonical dictionary headword used when saving to wordbook (e.g. "find", "apple"). */
  headword: string;
  /** Phonetic transcription when available. */
  phonetic: string;
  /** Part of speech badge when available. */
  partOfSpeech: string;
  /** Visual icon illustrating the word in this sentence. */
  emoji: string;
  /** Optional multi-word phrase this word belongs to in the sentence. */
  phraseEn?: string;
  /** Kid-friendly simple English explanation of what the word means right here. */
  contextEn: string;
  /** Concise child-friendly Chinese meaning in this specific sentence. */
  contextCn: string;
  /** Optional extra tip connecting the word to the sentence for young learners. */
  kidTipCn?: string;
  /** Meaning string stored when the child saves this word to their wordbook. */
  wordbookMeaningCn: string;
}

const bundledDictionaryMap = new Map<string, DictionaryEntry>();
for (const entry of allDictionary) {
  const key = normalizeDictionaryWord(entry.word);
  if (key && !bundledDictionaryMap.has(key)) {
    bundledDictionaryMap.set(key, entry);
  }
}

/** Child-friendly overrides for raw dictionary glosses that had adult/ambiguous senses. */
const CHILD_FRIENDLY_OVERRIDES: Record<
  string,
  { meaningCn: string; meaningEn: string; emoji?: string }
> = {
  asked: { meaningCn: '被问到；询问（ask 的过去式）', meaningEn: 'questioned or requested', emoji: '❓' },
  asks: { meaningCn: '询问；问', meaningEn: 'questions someone to get an answer', emoji: '❓' },
  bends: { meaningCn: '弯曲；弯下', meaningEn: 'curves or turns gently', emoji: '〰️' },
  blew: { meaningCn: '吹拂（blow 的过去式）', meaningEn: 'moved through the air like wind', emoji: '🌬️' },
  built: { meaningCn: '建造（build 的过去式）', meaningEn: 'made by putting parts together', emoji: '🏰' },
  chosen: { meaningCn: '精心挑选的（choose 的过去分词）', meaningEn: 'carefully picked out', emoji: '✨' },
  colors: { meaningCn: '各种颜色', meaningEn: 'red, blue, green, yellow, and more', emoji: '🎨' },
  courses: { meaningCn: '赛道；路线', meaningEn: 'paths or tracks in a race or game', emoji: '🏁' },
  diamonds: { meaningCn: '钻石（复数）', meaningEn: 'bright, sparkling gems', emoji: '💎' },
  got: { meaningCn: '变得；得到（get 的过去式）', meaningEn: 'became or received', emoji: '✨' },
  granted: { meaningCn: '实现；准许', meaningEn: 'made a wish come true', emoji: '🌠' },
  held: { meaningCn: '举办；握住（hold 的过去式）', meaningEn: 'organized an event or kept in hand', emoji: '🎉' },
  hid: { meaningCn: '躲藏（hide 的过去式）', meaningEn: 'stayed out of sight to be safe', emoji: '🙈' },
  hops: { meaningCn: '蹦蹦跳', meaningEn: 'jumps lightly on little feet', emoji: '🐸' },
  hung: { meaningCn: '悬挂（hang 的过去式）', meaningEn: 'stayed up high from above', emoji: '🍇' },
  kept: { meaningCn: '继续；保持（keep 的过去式）', meaningEn: 'continued doing without stopping', emoji: '🐢' },
  lily: { meaningCn: '莉莉（女孩名字）；百合花', meaningEn: 'Lily, a girl’s name (also a white flower)', emoji: '🌸' },
  mean: { meaningCn: '意味着；表示', meaningEn: 'to show or stand for an idea', emoji: '💡' },
  nobody: { meaningCn: '没有人', meaningEn: 'no person at all', emoji: '🙅' },
  oranges: { meaningCn: '橙子（复数）', meaningEn: 'round, sweet, juicy orange fruits', emoji: '🍊' },
  proven: { meaningCn: '证明（prove 的过去分词）', meaningEn: 'shown clearly to be true', emoji: '🏅' },
  sharp: { meaningCn: '锋利的；尖的', meaningEn: 'pointed or able to cut easily', emoji: '🦈' },
  spoke: { meaningCn: '说话（speak 的过去式）', meaningEn: 'talked or said words', emoji: '💬' },
  stays: { meaningCn: '留在；保持在', meaningEn: 'remains in the same place', emoji: '⭐' },
  still: { meaningCn: '仍然；还是', meaningEn: 'continuing even now', emoji: '⏳' },
  studied: { meaningCn: '仔细研究；学习', meaningEn: 'looked at carefully to learn', emoji: '🔭' },
  teddy: { meaningCn: '泰迪玩具熊', meaningEn: 'a soft toy bear for children', emoji: '🧸' },
  told: { meaningCn: '讲述；告诉（tell 的过去式）', meaningEn: 'shared a story or message', emoji: '📖' },
  tonight: { meaningCn: '今晚', meaningEn: 'this evening or night', emoji: '🌙' },
  weeks: { meaningCn: '星期；周（复数）', meaningEn: 'groups of seven days', emoji: '📅' },
  whispered: { meaningCn: '轻声低语', meaningEn: 'spoke in a very soft, quiet voice', emoji: '🤫' },
  wins: { meaningCn: '赢得；获胜', meaningEn: 'comes first in a race or game', emoji: '🏆' },
  woof: { meaningCn: '汪汪（小狗叫声）', meaningEn: 'the barking sound a dog makes', emoji: '🐶' },
  wore: { meaningCn: '戴着；穿着（wear 的过去式）', meaningEn: 'had on clothes or jewelry', emoji: '📿' },
};

interface PhraseRule {
  tokens: string[];
  phraseEn: string;
  emoji: string;
  contextEn: string;
  contextCn: string;
  kidTipCn: string;
}

const PHRASE_RULES: PhraseRule[] = [
  {
    tokens: ['once', 'upon', 'a', 'time'],
    phraseEn: 'Once upon a time',
    emoji: '📖',
    contextEn: '"Once upon a time" starts a story — it means long, long ago!',
    contextCn: '从前（童话故事开头语）',
    kidTipCn: '四个词手拉手一起用，表示“很久很久以前”。',
  },
  {
    tokens: ['there', 'was'],
    phraseEn: 'there was',
    emoji: '✨',
    contextEn: '"There was" tells us something existed in the story!',
    contextCn: '有（表示过去存在）',
    kidTipCn: 'there was 连在一起表示“有……”，不是“那里”的意思哦。',
  },
  {
    tokens: ['there', 'were'],
    phraseEn: 'there were',
    emoji: '✨',
    contextEn: '"There were" tells us more than one thing existed in the story!',
    contextCn: '有（复数，表示过去存在）',
    kidTipCn: 'there were 连在一起表示以前“有许多……”。',
  },
  {
    tokens: ['there', 'is'],
    phraseEn: 'there is',
    emoji: '✨',
    contextEn: '"There is" tells us something is right here!',
    contextCn: '有',
    kidTipCn: 'there is 连在一起表示“有一个……”。',
  },
  {
    tokens: ['there', 'are'],
    phraseEn: 'there are',
    emoji: '✨',
    contextEn: '"There are" tells us several things are here!',
    contextCn: '有（不止一个）',
    kidTipCn: 'there are 连在一起表示“有许多……”。',
  },
  {
    tokens: ['there', 'lived'],
    phraseEn: 'there lived',
    emoji: '🏡',
    contextEn: '"There lived" introduces who lived in this story place!',
    contextCn: '住着',
    kidTipCn: '故事里常说 there lived...，表示某个地方“住着……”。',
  },
  {
    tokens: ['look', 'at'],
    phraseEn: 'look at',
    emoji: '👀',
    contextEn: 'Turn your eyes toward something to see it clearly!',
    contextCn: '看、瞧一瞧',
    kidTipCn: 'look 和 at 连在一起，就像手指一指：“快看这个！”',
  },
  {
    tokens: ['wake', 'up'],
    phraseEn: 'wake up',
    emoji: '⏰',
    contextEn: 'Stop sleeping and open your eyes for the day!',
    contextCn: '醒来、睡醒',
    kidTipCn: 'wake up 连在一起表示从睡梦中醒过来。',
  },
  {
    tokens: ['woke', 'up'],
    phraseEn: 'woke up',
    emoji: '⏰',
    contextEn: 'Past of "wake up" — opened their eyes after sleeping!',
    contextCn: '醒来了（wake up 的过去式）',
    kidTipCn: '表示故事里的人物睡醒了。',
  },
  {
    tokens: ['give', 'up'],
    phraseEn: 'give up',
    emoji: '🏳️',
    contextEn: 'Stop trying before finishing.',
    contextCn: '放弃',
    kidTipCn: 'give up 合在一起不是“向上给”，而是“放弃不做了”。',
  },
  {
    tokens: ['gave', 'up'],
    phraseEn: 'gave up',
    emoji: '🏳️',
    contextEn: 'Past of "give up" — stopped trying.',
    contextCn: '放弃了（give up 的过去式）',
    kidTipCn: 'gave up 合起来表示“放弃了”。',
  },
  {
    tokens: ['given', 'up'],
    phraseEn: 'given up',
    emoji: '🏳️',
    contextEn: 'Stopped trying when something felt hard.',
    contextCn: '放弃（give up 的完成式）',
    kidTipCn: 'had given up 表示“要是当时放弃了的话”。',
  },
  {
    tokens: ['each', 'other'],
    phraseEn: 'each other',
    emoji: '🤝',
    contextEn: 'Doing something kindly back and forth together!',
    contextCn: '彼此、互相',
    kidTipCn: 'each other 连在一起就是“你对我好、我也对你好”的“互相”。',
  },
  {
    tokens: ['one', 'another'],
    phraseEn: 'one another',
    emoji: '🤝',
    contextEn: 'Helping or sharing with everyone in the group!',
    contextCn: '彼此、互相',
    kidTipCn: '大家互相照顾、互相分享时就用 one another。',
  },
  {
    tokens: ['teddy', 'bear'],
    phraseEn: 'teddy bear',
    emoji: '🧸',
    contextEn: 'A soft, cuddly toy bear that children love to hug!',
    contextCn: '泰迪玩具熊',
    kidTipCn: '毛茸茸、可以抱着玩的小熊布偶！',
  },
  {
    tokens: ['good', 'morning'],
    phraseEn: 'Good morning',
    emoji: '🌅',
    contextEn: 'A friendly hello we say when the day begins!',
    contextCn: '早上好！',
    kidTipCn: '每天早上见到家人、老师和同学时的礼貌问候。',
  },
  {
    tokens: ['good', 'night'],
    phraseEn: 'Good night',
    emoji: '🌙',
    contextEn: 'A warm goodbye we say right before going to sleep!',
    contextCn: '晚安！',
    kidTipCn: '晚上睡觉前对爸爸妈妈说的“晚安”。',
  },
  {
    tokens: ['sweet', 'dreams'],
    phraseEn: 'Sweet dreams',
    emoji: '💤',
    contextEn: 'Wishing someone happy, lovely dreams while sleeping!',
    contextCn: '做个好梦！',
    kidTipCn: '睡前祝福语，祝你晚上梦到甜甜的开心事！',
  },
  {
    tokens: ['looking', 'for'],
    phraseEn: 'looking for',
    emoji: '🔍',
    contextEn: 'Trying to find something with your eyes!',
    contextCn: '寻找',
    kidTipCn: 'look for 连在一起表示“到处找……”。',
  },
  {
    tokens: ['watched', 'over'],
    phraseEn: 'watched over',
    emoji: '🌙',
    contextEn: 'Kept safe and protected kindly from above!',
    contextCn: '守护、照看',
    kidTipCn: 'watch over 连在一起表示温柔地“守护着”。',
  },
  {
    tokens: ['made', 'fun', 'of'],
    phraseEn: 'made fun of',
    emoji: '🙊',
    contextEn: 'Laughed at someone in a teasing, unkind way.',
    contextCn: '嘲笑、取笑',
    kidTipCn: 'make fun of 连在一起不是“制造快乐”，而是“笑话别人”哦。',
  },
  {
    tokens: ['take', 'a', 'nap'],
    phraseEn: 'take a nap',
    emoji: '😴',
    contextEn: 'Have a short little sleep during the day!',
    contextCn: '小睡一会儿、打个盹',
    kidTipCn: '白天睡一小会儿午觉就叫 take a nap。',
  },
  {
    tokens: ['come', 'true'],
    phraseEn: 'come true',
    emoji: '🌠',
    contextEn: 'When a wish or dream really happens in real life!',
    contextCn: '成真、实现',
    kidTipCn: '常和 wish 或 dream 搭配，表示“愿望成真”！',
  },
  {
    tokens: ['passed', 'down'],
    phraseEn: 'passed down',
    emoji: '📜',
    contextEn: 'Shared from grandparents and parents to children over many years!',
    contextCn: '代代相传',
    kidTipCn: '老一辈讲给下一辈听、一代代传下来。',
  },
  {
    tokens: ['far', 'away'],
    phraseEn: 'far away',
    emoji: '🔭',
    contextEn: 'A very long distance from here!',
    contextCn: '遥远的地方',
    kidTipCn: 'far away 连在一起表示离我们很远很远。',
  },
  {
    tokens: ['in', 'the', 'end'],
    phraseEn: 'in the end',
    emoji: '🏁',
    contextEn: 'At last, when the whole story or race finished!',
    contextCn: '最后、最终',
    kidTipCn: '放在句首告诉我们故事“到最后”发生了什么。',
  },
  {
    tokens: ['turn', 'left'],
    phraseEn: 'turn left',
    emoji: '⬅️',
    contextEn: 'Go toward your left-hand side!',
    contextCn: '向左转',
    kidTipCn: '指路常用语：往左手边拐弯。',
  },
  {
    tokens: ['turn', 'right'],
    phraseEn: 'turn right',
    emoji: '➡️',
    contextEn: 'Go toward your right-hand side!',
    contextCn: '向右转',
    kidTipCn: '指路常用语：往右手边拐弯。',
  },
];

/** Clean broken POS prefixes or lengthy multi-sense adult glosses into concise child-friendly Chinese. */
export function sanitizeChildGlossCn(rawGloss: string): string {
  const cleaned = rawGloss
    .replace(/^(?:adv|dv|num|um|aux|ux|vt|vi|abbr|bbr|pl|adj|prep|conj|pron|art|[ti])\.\s*/i, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\([^)]*(?:复数|过去|三单|比较级|最高级)[^)]*\)/g, '')
    .replace(/（[^）]*(?:定冠词|不定冠词)[^）]*）/g, '')
    .trim();

  const parts = cleaned
    .split(/[;,，；]/)
    .map(part => part.trim())
    .filter(Boolean);

  return (parts.slice(0, 2).join('；') || cleaned || rawGloss).trim();
}

function findMatchingPhrase(words: Array<{ word: string }>, targetIndex: number): PhraseRule | null {
  const normalizedTokens = words.map(item => normalizeDictionaryWord(item.word));
  for (const rule of PHRASE_RULES) {
    const len = rule.tokens.length;
    for (let start = Math.max(0, targetIndex - len + 1); start <= targetIndex; start += 1) {
      if (start + len > normalizedTokens.length) continue;
      const matches = rule.tokens.every((token, offset) => normalizedTokens[start + offset] === token);
      if (matches) return rule;
    }
  }
  return null;
}

function findMatchingVisualCue(
  cues: Array<{ icon: string; term: string; meaningEn: string }> | undefined,
  words: Array<{ word: string }>,
  targetIndex: number
): { icon: string; term: string; meaningEn: string; isPhrase: boolean } | null {
  if (!cues?.length) return null;
  const normalizedSentence = words.map(item => normalizeDictionaryWord(item.word));
  const targetNorm = normalizedSentence[targetIndex];
  if (!targetNorm) return null;

  for (const cue of cues) {
    const cueTokens = cue.term
      .split(/\s+/)
      .map(token => normalizeDictionaryWord(token))
      .filter(Boolean);
    if (cueTokens.length === 0) continue;
    if (cueTokens.length === 1 && cueTokens[0] === targetNorm) {
      return { ...cue, isPhrase: false };
    }
    if (cueTokens.length > 1) {
      const len = cueTokens.length;
      for (let start = Math.max(0, targetIndex - len + 1); start <= targetIndex; start += 1) {
        if (start + len > normalizedSentence.length) continue;
        const matches = cueTokens.every((token, offset) => normalizedSentence[start + offset] === token);
        if (matches) {
          return { ...cue, isPhrase: true };
        }
      }
    }
  }
  return null;
}

function lookupBundledOrSync(rawWord: string): DictionaryEntry | null {
  const forms = getDictionaryLookupForms(rawWord);
  for (const form of forms) {
    const found = bundledDictionaryMap.get(form);
    if (found) return found;
  }
  return null;
}

function stripOuterPunctuation(rawWord: string): string {
  return rawWord
    .normalize('NFKC')
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')
    .trim();
}

function buildFallbackInflectionNote(
  normalizedWord: string,
  entry: DictionaryEntry
): { enSuffix: string; cnTip?: string } {
  const base = normalizeDictionaryWord(entry.word);
  if (!base || normalizedWord === base) return { enSuffix: '' };

  if (normalizedWord.endsWith('ing')) {
    return {
      enSuffix: ` (form of "${entry.word}" — happening or ongoing)`,
      cnTip: `这是 ${entry.word} 的 -ing 形式，常表示正在发生或持续的动作。`,
    };
  }
  if (normalizedWord.endsWith('ed')) {
    return {
      enSuffix: ` (past form of "${entry.word}")`,
      cnTip: `这是 ${entry.word} 的过去形式，表示已经发生过的事。`,
    };
  }
  if (normalizedWord.endsWith('est')) {
    return {
      enSuffix: ` ("most ${entry.word}"!)`,
      cnTip: `这是 ${entry.word} 的最高级，表示“最……”。`,
    };
  }
  if (normalizedWord.endsWith('er')) {
    return {
      enSuffix: ` ("more ${entry.word}")`,
      cnTip: `这是 ${entry.word} 的比较级，表示“更……”。`,
    };
  }
  if (normalizedWord.endsWith('s') && entry.partOfSpeech.startsWith('n')) {
    return {
      enSuffix: ` (more than one ${entry.word})`,
      cnTip: `末尾加了 s，表示不止一个“${sanitizeChildGlossCn(entry.meaningCn)}”。`,
    };
  }
  return {
    enSuffix: ` (from "${entry.word}")`,
    cnTip: `来自原形单词 ${entry.word}。`,
  };
}

/**
 * Resolve contextual, child-friendly word meaning for a clicked word inside a paragraph.
 */
export async function resolveContextualWordMeaning(
  rawWord: string,
  localWordIndex?: number,
  paragraph?: ParagraphContextInput,
  storyId?: string
): Promise<ContextualWordMeaning | null> {
  const cleanWord = stripOuterPunctuation(rawWord) || rawWord.trim();
  const normalized = normalizeDictionaryWord(rawWord);
  if (!normalized) return null;

  const entry = lookupBundledOrSync(rawWord) ?? (await dictionaryService.lookup(rawWord));
  const override = CHILD_FRIENDLY_OVERRIDES[normalized];

  const paragraphGuide = paragraph
    ? getParagraphVisualGuide(paragraph.paragraphId, storyId)
    : null;

  const guide =
    paragraphGuide && localWordIndex !== undefined
      ? paragraphGuide.wordsByIndex?.[localWordIndex]
      : undefined;

  if (guide) {
    const cleanDictCn = override?.meaningCn ?? (entry ? sanitizeChildGlossCn(entry.meaningCn) : guide.contextCn);
    return {
      cleanWord,
      headword: entry?.word ?? normalized,
      phonetic: entry?.phonetic ? (entry.phonetic.startsWith('/') ? entry.phonetic : `/${entry.phonetic}/`) : '',
      partOfSpeech: entry?.partOfSpeech ?? '',
      emoji: guide.emoji || override?.emoji || entry?.emoji || '✨',
      phraseEn: guide.phraseEn,
      contextEn: guide.contextEn,
      contextCn: guide.contextCn,
      kidTipCn: guide.kidTipCn,
      wordbookMeaningCn: cleanDictCn || guide.contextCn,
    };
  }

  const matchedPhrase =
    paragraph && localWordIndex !== undefined
      ? findMatchingPhrase(paragraph.words, localWordIndex)
      : null;

  if (matchedPhrase) {
    const cleanDictCn = override?.meaningCn ?? (entry ? sanitizeChildGlossCn(entry.meaningCn) : matchedPhrase.contextCn);
    return {
      cleanWord,
      headword: entry?.word ?? normalized,
      phonetic: entry?.phonetic ? (entry.phonetic.startsWith('/') ? entry.phonetic : `/${entry.phonetic}/`) : '',
      partOfSpeech: entry?.partOfSpeech ?? '',
      emoji: matchedPhrase.emoji,
      phraseEn: matchedPhrase.phraseEn,
      contextEn: matchedPhrase.contextEn,
      contextCn: matchedPhrase.contextCn,
      kidTipCn: matchedPhrase.kidTipCn,
      wordbookMeaningCn: cleanDictCn,
    };
  }

  const matchedVisualCue =
    paragraph && localWordIndex !== undefined
      ? findMatchingVisualCue(paragraphGuide?.visualCues, paragraph.words, localWordIndex)
      : null;

  if (!entry && !override && !matchedVisualCue) return null;

  const baseMeaningCn =
    override?.meaningCn ?? (entry ? sanitizeChildGlossCn(entry.meaningCn) : cleanWord);
  const baseMeaningEn =
    matchedVisualCue?.meaningEn ?? override?.meaningEn ?? entry?.meaningEn ?? cleanWord;
  const inflection =
    entry && !override && !matchedVisualCue
      ? buildFallbackInflectionNote(normalized, entry)
      : { enSuffix: '' };

  return {
    cleanWord,
    headword: entry?.word ?? normalized,
    phonetic: entry?.phonetic ? (entry.phonetic.startsWith('/') ? entry.phonetic : `/${entry.phonetic}/`) : '',
    partOfSpeech: entry?.partOfSpeech ?? '',
    emoji:
      matchedVisualCue?.icon ||
      override?.emoji ||
      (entry?.emoji && entry.emoji !== '📘' ? entry.emoji : '✨'),
    phraseEn: matchedVisualCue?.isPhrase ? matchedVisualCue.term : undefined,
    contextEn: `${baseMeaningEn}${inflection.enSuffix}`,
    contextCn: baseMeaningCn,
    kidTipCn:
      inflection.cnTip ??
      (paragraph?.translation ? `在这句话「${paragraph.translation}」里帮助表达句意。` : undefined),
    wordbookMeaningCn: baseMeaningCn,
  };
}
