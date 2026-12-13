/**
 * StoryContent 组件
 * 每行支持一键播放与单句循环，展示绘本图例与简易英文讲解，并在行内直接展开单词语境意思
 */

import { Fragment, memo, useCallback } from 'react';
import clsx from 'clsx';
import { getParagraphVisualGuide } from '@/data/lessonGuides';
import type { ContextualWordMeaning } from '@/services/contextualMeaningService';
import { WordHighlight } from '../WordHighlight';
import { LessonIllustration } from '../LessonIllustration';
import { InlineWordMeaning } from '../InlineWordMeaning';
import styles from './StoryContent.module.css';

interface WordData {
  word: string;
  start: number;
  end: number;
  index: number;
}

interface ParagraphData {
  paragraphId: string;
  text: string;
  translation: string;
  audioStart: number;
  audioEnd: number;
  words: WordData[];
}

export interface SelectedWordState {
  paragraphIndex: number;
  localIndex: number;
  meaning: ContextualWordMeaning;
}

interface StoryContentProps {
  /** 故事 ID（用于解析 L2–L7 段落图例与英文讲解） */
  storyId?: string;
  /** 段落数据 */
  paragraphs: ParagraphData[];
  /** 当前高亮的单词索引 (全局索引) */
  currentWordIndex: number;
  /** 当前焦点段落索引 */
  currentParagraphIndex: number;
  /** 当前正在播放（或暂停）的段落索引 */
  playingParagraphIndex?: number | null;
  /** 当前播放是否处于暂停态 */
  isPaused?: boolean;
  /** 开启单句循环的段落索引 */
  loopParagraphIndex?: number | null;
  /** 是否显示中文翻译 */
  showTranslation: boolean;
  /** 已学习的单词列表 */
  learnedWords?: Set<string>;
  /** 当前点选展示释义的单词 */
  selectedWord?: SelectedWordState | null;
  /** 是否支持朗读简易英文讲解 */
  canSpeakGuide?: boolean;
  /** 正在朗读英文讲解的段落索引 */
  playingGuideParagraphIndex?: number | null;
  /** 点击某一行播放/暂停 */
  onLinePlayToggle?: (paragraphIndex: number) => void;
  /** 点击某一行单句循环 */
  onLineLoopToggle?: (paragraphIndex: number) => void;
  /** 朗读某一行简易英文讲解 */
  onGuideSpeakToggle?: (paragraphIndex: number, easyEnglish: string) => void;
  /** 单词点击回调 */
  onWordClick?: (
    word: string,
    globalIndex: number,
    paragraphIndex: number,
    localIndex: number
  ) => void;
  /** 单词长按回调 */
  onWordLongPress?: (
    word: string,
    globalIndex: number,
    paragraphIndex: number,
    localIndex: number
  ) => void;
  /** 关闭行内单词释义 */
  onCloseWordMeaning?: () => void;
  /** 加入生词本 */
  onAddToWordbook?: (entry: { word: string; meaningCn: string; emoji?: string }) => Promise<void>;
}

export const StoryContent = memo<StoryContentProps>(
  ({
    storyId,
    paragraphs,
    currentWordIndex,
    currentParagraphIndex,
    playingParagraphIndex = null,
    isPaused = false,
    loopParagraphIndex = null,
    showTranslation,
    learnedWords = new Set(),
    selectedWord = null,
    canSpeakGuide = false,
    playingGuideParagraphIndex = null,
    onLinePlayToggle,
    onLineLoopToggle,
    onGuideSpeakToggle,
    onWordClick,
    onWordLongPress,
    onCloseWordMeaning,
    onAddToWordbook,
  }) => {
    const getGlobalWordIndex = useCallback(
      (paragraphIndex: number, localWordIndex: number) => {
        let globalIndex = 0;
        for (let i = 0; i < paragraphIndex; i += 1) {
          globalIndex += paragraphs[i]?.words.length || 0;
        }
        return globalIndex + localWordIndex;
      },
      [paragraphs]
    );

    const handleWordClick = useCallback(
      (word: string, localIndex: number, paragraphIndex: number) => {
        const globalIndex = getGlobalWordIndex(paragraphIndex, localIndex);
        onWordClick?.(word, globalIndex, paragraphIndex, localIndex);
      },
      [getGlobalWordIndex, onWordClick]
    );

    const handleWordLongPress = useCallback(
      (word: string, localIndex: number, paragraphIndex: number) => {
        const globalIndex = getGlobalWordIndex(paragraphIndex, localIndex);
        onWordLongPress?.(word, globalIndex, paragraphIndex, localIndex);
      },
      [getGlobalWordIndex, onWordLongPress]
    );

    return (
      <div className={styles.content}>
        {paragraphs.map((paragraph, paragraphIndex) => {
          const paragraphStartIndex = getGlobalWordIndex(paragraphIndex, 0);
          const isThisLineActiveSession = playingParagraphIndex === paragraphIndex;
          const isThisLineSpeaking = isThisLineActiveSession && !isPaused;
          const isThisLineLooping = loopParagraphIndex === paragraphIndex;
          const isHighlightedCard =
            isThisLineActiveSession ||
            (playingParagraphIndex === null && paragraphIndex === currentParagraphIndex);
          const visualGuide = getParagraphVisualGuide(paragraph.paragraphId, storyId);
          const isGuideSpeaking = playingGuideParagraphIndex === paragraphIndex;
          const lineNumber = paragraphIndex + 1;

          const playLabel = isThisLineSpeaking
            ? `暂停第 ${lineNumber} 句`
            : isThisLineActiveSession && isPaused
              ? `继续第 ${lineNumber} 句`
              : `播放第 ${lineNumber} 句`;

          return (
            <article
              key={paragraph.paragraphId}
              data-paragraph-index={paragraphIndex}
              className={clsx(styles.paragraph, isHighlightedCard && styles.active)}
            >
              {visualGuide && (
                <LessonIllustration
                  sceneId={visualGuide.sceneId}
                  scene={visualGuide.scene}
                  captionEn={visualGuide.sceneCaptionEn}
                  isActive={isThisLineSpeaking}
                />
              )}

              <div className={styles.sentenceRow}>
                {onLinePlayToggle && (
                  <div className={styles.lineActions}>
                    <button
                      type="button"
                      className={clsx(
                        styles.linePlayBtn,
                        isThisLineSpeaking && styles.linePlayBtnPlaying
                      )}
                      onClick={() => onLinePlayToggle(paragraphIndex)}
                      aria-label={playLabel}
                    >
                      <span aria-hidden="true">{isThisLineSpeaking ? '⏸' : '▶'}</span>
                    </button>

                    {onLineLoopToggle && (
                      <button
                        type="button"
                        className={clsx(
                          styles.lineLoopBtn,
                          isThisLineLooping && styles.lineLoopBtnActive
                        )}
                        onClick={() => onLineLoopToggle(paragraphIndex)}
                        aria-pressed={isThisLineLooping}
                        aria-label={`循环第 ${lineNumber} 句`}
                        title={isThisLineLooping ? 'Turn off loop · 关闭本句循环' : 'Loop this line · 循环播放这一句'}
                      >
                        <span aria-hidden="true">🔁</span>
                        <span className={styles.loopLabelStack}>
                          <span className={styles.loopLabelEn}>Loop</span>
                          <span className={styles.loopLabelCn}>循环</span>
                        </span>
                      </button>
                    )}
                  </div>
                )}

                <div className={styles.sentenceBody}>
                  <p className={styles.englishText}>
                    {paragraph.words.map((wordData, localIndex) => {
                      const globalIndex = paragraphStartIndex + localIndex;
                      const isHighlighted = globalIndex === currentWordIndex;
                      const isSelected =
                        selectedWord?.paragraphIndex === paragraphIndex &&
                        selectedWord.localIndex === localIndex;
                      const isLearned = learnedWords.has(
                        wordData.word.toLowerCase().replace(/[.,!?]/g, '')
                      );

                      return (
                        <Fragment key={`${paragraph.paragraphId}-${localIndex}`}>
                          <WordHighlight
                            word={wordData.word}
                            index={localIndex}
                            isHighlighted={isHighlighted}
                            isSelected={isSelected}
                            isLearned={isLearned}
                            onClick={word => handleWordClick(word, localIndex, paragraphIndex)}
                            onLongPress={word =>
                              handleWordLongPress(word, localIndex, paragraphIndex)
                            }
                          />
                          {localIndex < paragraph.words.length - 1 ? ' ' : ''}
                        </Fragment>
                      );
                    })}
                  </p>
                </div>
              </div>

              {visualGuide && (
                <div className={styles.englishGuide} data-testid={`english-guide-${paragraph.paragraphId}`}>
                  {visualGuide.visualCues.length > 0 && (
                    <div className={styles.cueList}>
                      {visualGuide.visualCues.map(cue => (
                        <span key={cue.term} className={styles.cueChip}>
                          <span aria-hidden="true">{cue.icon}</span>
                          <span className={styles.cueTerm}>{cue.term}</span>
                          <span className={styles.cueArrow}>=</span>
                          <span>{cue.meaningEn}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  <div className={styles.guideRow}>
                    <p className={styles.easyEnglishText}>
                      <span className={styles.guideTag}>EASY EN</span>
                      <span>{visualGuide.easyEnglish}</span>
                    </p>

                    {canSpeakGuide && onGuideSpeakToggle && (
                      <button
                        type="button"
                        className={clsx(
                          styles.guideSpeakBtn,
                          isGuideSpeaking && styles.guideSpeakBtnActive
                        )}
                        onClick={() => onGuideSpeakToggle(paragraphIndex, visualGuide.easyEnglish)}
                        aria-label={
                          isGuideSpeaking
                            ? `停止第 ${lineNumber} 句英文讲解`
                            : `听第 ${lineNumber} 句英文讲解`
                        }
                      >
                        <span aria-hidden="true">{isGuideSpeaking ? '⏹' : '🔊'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {selectedWord?.paragraphIndex === paragraphIndex && onCloseWordMeaning && (
                <InlineWordMeaning
                  meaning={selectedWord.meaning}
                  onClose={onCloseWordMeaning}
                  onAddToWordbook={onAddToWordbook}
                />
              )}

              <p className={styles.translation} hidden={!showTranslation}>
                {paragraph.translation}
              </p>
            </article>
          );
        })}
      </div>
    );
  }
);

StoryContent.displayName = 'StoryContent';

export default StoryContent;
