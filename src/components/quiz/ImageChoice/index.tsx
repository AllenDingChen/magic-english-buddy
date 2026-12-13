/**
 * ImageChoice 组件
 * 选择题：自动朗读英文题目，无需大按钮“听题目”，仅保留轻量行内重播喇叭图标
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { QuizItem } from '@/db';
import { isTTSAbortError, ttsService } from '@/services/ttsService';
import { getQuizEmoji } from '../quizIllustrations';
import styles from './ImageChoice.module.css';

interface ImageChoiceProps {
  question: QuizItem;
  onAnswer: (answer: string) => void;
  onHint: () => void;
  hintUsed?: boolean;
}

export const ImageChoice: React.FC<ImageChoiceProps> = ({
  question,
  onAnswer,
  onHint,
  hintUsed = false,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const selectedRef = useRef(false);
  const hintUsedRef = useRef(hintUsed);
  const answerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSpokenQuestionIdRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (answerTimerRef.current) clearTimeout(answerTimerRef.current);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      ttsService.stop('quiz');
    },
    []
  );

  const speakQuestion = useCallback(
    async (isAutoStart = false) => {
      if (!question.question) return;
      setAudioError(null);
      try {
        setIsPlaying(true);
        ttsService.setRate(0.85);
        await ttsService.speak(question.question, { owner: 'quiz' });
      } catch (error) {
        if (!isAutoStart && !isTTSAbortError(error)) {
          setAudioError('Audio unavailable — read the English question above · 请直接看英文题目选择');
        }
      } finally {
        setIsPlaying(false);
      }
    },
    [question.question]
  );

  // 题目出现时直接自动朗读，不需要点击大按钮
  useEffect(() => {
    selectedRef.current = false;
    setSelectedOption(null);
    if (autoSpokenQuestionIdRef.current === question.id) return;
    autoSpokenQuestionIdRef.current = question.id;
    void speakQuestion(true);
  }, [question.id, speakQuestion]);

  const handleSelect = useCallback(
    (value: string) => {
      if (selectedRef.current) return;
      selectedRef.current = true;
      ttsService.stop('quiz');
      setSelectedOption(value);

      answerTimerRef.current = setTimeout(() => {
        onAnswer(value);
      }, 300);
    },
    [onAnswer]
  );

  const handleHint = useCallback(() => {
    if (hintUsed || hintUsedRef.current) return;
    hintUsedRef.current = true;
    onHint();
    setHintMessage(`💡 Look for "${question.question}" (-5 MP · 已使用提示)`);
    hintTimerRef.current = setTimeout(() => setHintMessage(null), 3000);
  }, [hintUsed, onHint, question.question]);

  return (
    <div className={styles.container}>
      <div className={styles.questionSection}>
        <div className={styles.headingGroup}>
          <h2 className={styles.title}>Listen &amp; Choose</h2>
          <p className={styles.instruction}>听题目，直接选出正确答案</p>
        </div>

        <div className={styles.questionRow}>
          <p className={styles.questionWord} lang="en">
            {question.question}
          </p>
          <button
            type="button"
            className={`${styles.replayIconBtn} ${isPlaying ? styles.playing : ''}`}
            onClick={() => void speakQuestion(false)}
            disabled={isPlaying}
            aria-label="Replay question"
            title="Listen again · 再听一遍"
          >
            <span aria-hidden="true">{isPlaying ? '🔊' : '🔈'}</span>
          </button>
        </div>

        {audioError && (
          <p className={styles.audioError} role="alert">
            {audioError}
          </p>
        )}
      </div>

      <div className={styles.optionsGrid}>
        {question.options?.map((option, index) => (
          <motion.button
            key={option.value}
            type="button"
            className={`${styles.option} ${selectedOption === option.value ? styles.selected : ''}`}
            onClick={() => handleSelect(option.value)}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {getQuizEmoji(option.image) ? (
              <div className={styles.optionImage}>
                <span className={styles.emoji} aria-hidden="true">
                  {getQuizEmoji(option.image)}
                </span>
                <span className={styles.optionText}>{option.text || option.value}</span>
              </div>
            ) : (
              <div className={styles.optionText}>{option.text || option.value}</div>
            )}
          </motion.button>
        ))}
      </div>

      <div className={styles.hintSection}>
        {hintMessage && (
          <motion.div
            className={styles.hintMessage}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {hintMessage}
          </motion.div>
        )}
        <button
          type="button"
          className={styles.hintBtn}
          onClick={handleHint}
          disabled={hintUsed || hintUsedRef.current}
        >
          <span className={styles.hintEn}>
            {hintUsed || hintUsedRef.current ? '💡 Hint Used' : '💡 Hint (-5 MP)'}
          </span>
          <span className={styles.hintCn}>
            {hintUsed || hintUsedRef.current ? '已使用提示' : '提示'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ImageChoice;
