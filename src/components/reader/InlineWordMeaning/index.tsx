/**
 * InlineWordMeaning
 * Expands directly below a story sentence when a child taps a word.
 * Displays visual cue, simple English explanation, and exact in-sentence meaning without covering the sentence.
 */

import { useCallback, useEffect, useState } from 'react';
import type { ContextualWordMeaning } from '@/services/contextualMeaningService';
import { isTTSAbortError, ttsService } from '@/services/ttsService';
import styles from './InlineWordMeaning.module.css';

interface InlineWordMeaningProps {
  meaning: ContextualWordMeaning;
  onClose: () => void;
  onAddToWordbook?: (entry: { word: string; meaningCn: string; emoji?: string }) => Promise<void>;
}

export const InlineWordMeaning: React.FC<InlineWordMeaningProps> = ({
  meaning,
  onClose,
  onAddToWordbook,
}) => {
  const [isReplaying, setIsReplaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setIsReplaying(false);
    setAudioError(null);
    setIsSaving(false);
    setIsSaved(false);
    setSaveError(null);
  }, [meaning.cleanWord, meaning.contextCn]);

  const handlePlayPronunciation = useCallback(async () => {
    setIsReplaying(true);
    setAudioError(null);
    try {
      await ttsService.speakWord(meaning.cleanWord);
    } catch (error) {
      if (!isTTSAbortError(error)) {
        setAudioError('发音暂时不可用，请稍后再试。');
      }
    } finally {
      setIsReplaying(false);
    }
  }, [meaning.cleanWord]);

  const handleSave = useCallback(async () => {
    if (!onAddToWordbook || isSaving || isSaved) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      await onAddToWordbook({
        word: meaning.headword,
        meaningCn: meaning.wordbookMeaningCn,
        emoji: meaning.emoji,
      });
      setIsSaved(true);
    } catch {
      setSaveError('没有保存成功，请重试。');
    } finally {
      setIsSaving(false);
    }
  }, [isSaved, isSaving, meaning.emoji, meaning.headword, meaning.wordbookMeaningCn, onAddToWordbook]);

  const pronounceLabel = meaning.cleanWord.toLowerCase();

  return (
    <section
      className={styles.card}
      aria-label={`单词 ${meaning.cleanWord} 的意思`}
      data-testid="inline-word-meaning"
    >
      <div className={styles.topRow}>
        <div className={styles.wordHeader}>
          <span className={styles.emojiBadge} aria-hidden="true">
            {meaning.emoji}
          </span>
          <div className={styles.wordTitles}>
            <strong className={styles.wordText}>{meaning.cleanWord}</strong>
            {meaning.phonetic && <span className={styles.phonetic}>{meaning.phonetic}</span>}
            {meaning.phraseEn && (
              <span className={styles.phraseChip}>
                <span className={styles.phraseLead}>Phrase:</span> {meaning.phraseEn}
              </span>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.speakBtn}
            onClick={() => void handlePlayPronunciation()}
            aria-label={isReplaying ? '正在播放发音' : `播放 ${pronounceLabel} 的发音`}
          >
            <span aria-hidden="true">{isReplaying ? '🔊' : '🔈'}</span>
            <span className={styles.btnTextStack}>
              <span className={styles.btnTextEn}>Listen</span>
              <span className={styles.btnTextCn}>读音</span>
            </span>
          </button>

          {onAddToWordbook && (
            <button
              type="button"
              className={styles.saveBtn}
              onClick={() => void handleSave()}
              disabled={isSaving || isSaved}
            >
              <span aria-hidden="true">{isSaved ? '✓' : '⭐'}</span>
              <span className={styles.btnTextStack}>
                <span className={styles.btnTextEn}>
                  {isSaved ? 'Saved' : isSaving ? 'Saving…' : 'Save Word'}
                </span>
                <span className={styles.btnTextCn}>
                  {isSaved ? '已加入生词本' : isSaving ? '保存中…' : '加入生词本'}
                </span>
              </span>
            </button>
          )}

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="关闭"
            title="Close · 收起释义"
          >
            ✕
          </button>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.englishExplain}>
          <span className={styles.badgeEn}>MEANING</span>
          <span>{meaning.contextEn}</span>
        </p>

        <p className={styles.contextMeaningRow}>
          <span className={styles.badgeCn}>在这句里</span>
          <strong className={styles.contextMeaningStrong}>{meaning.contextCn}</strong>
        </p>

        {meaning.kidTipCn && <p className={styles.kidTip}>💡 {meaning.kidTipCn}</p>}
      </div>

      {audioError && (
        <p className={styles.inlineError} role="status">
          {audioError}
        </p>
      )}
      {saveError && (
        <p className={styles.inlineError} role="alert">
          {saveError}
        </p>
      )}
    </section>
  );
};

export default InlineWordMeaning;
