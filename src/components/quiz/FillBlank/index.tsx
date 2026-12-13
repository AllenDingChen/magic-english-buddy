/**
 * FillBlank 组件
 * 填空题型 - 选择正确的单词填入空白处
 */

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { QuizItem } from '@/db';
import { ttsService } from '@/services/ttsService';
import styles from './FillBlank.module.css';

interface FillBlankProps {
  /** 题目数据 */
  question: QuizItem;
  /** 提交答案回调 */
  onAnswer: (answer: string, isCorrect: boolean) => void;
  /** 是否已回答 */
  isAnswered?: boolean;
}

export const FillBlank: React.FC<FillBlankProps> = ({ question, onAnswer, isAnswered = false }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const submittedRef = useRef(false);
  const answerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSpokenIdRef = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (answerTimerRef.current) clearTimeout(answerTimerRef.current);
      ttsService.stop('quiz');
    },
    []
  );

  const hasEnglishPrompt = /[A-Za-z]/.test(question.question);

  const speakPrompt = useCallback(async () => {
    if (!hasEnglishPrompt) return;
    const spoken = question.question.replace(/_{2,}/g, ' ... ').trim();
    if (!spoken) return;
    try {
      setIsSpeaking(true);
      ttsService.setRate(0.85);
      await ttsService.speak(spoken, { owner: 'quiz' });
    } catch {
      /* Auto-reading is supportive; never block answering. */
    } finally {
      setIsSpeaking(false);
    }
  }, [hasEnglishPrompt, question.question]);

  useEffect(() => {
    submittedRef.current = false;
    setSelectedOption(null);
    setShowFeedback(false);
    setSubmitted(false);
    if (!hasEnglishPrompt || autoSpokenIdRef.current === question.id) return;
    autoSpokenIdRef.current = question.id;
    void speakPrompt();
  }, [hasEnglishPrompt, question.id, speakPrompt]);

  const handleSelect = useCallback(
    (value: string) => {
      if (isAnswered || submittedRef.current) return;
      submittedRef.current = true;
      ttsService.stop('quiz');

      setSelectedOption(value);
      setShowFeedback(true);
      setSubmitted(true);

      const isCorrect = value === question.correctAnswer;

      answerTimerRef.current = setTimeout(() => {
        onAnswer(value, isCorrect);
      }, 800);
    },
    [isAnswered, question.correctAnswer, onAnswer]
  );

  const renderQuestion = () => {
    const text = question.question;
    const parts = text.split('_____');

    return (
      <div className={styles.questionRow}>
        <div className={styles.questionText}>
          {parts.map((part, index) => (
            <React.Fragment key={index}>
              <span>{part}</span>
              {index < parts.length - 1 && (
                <span className={`${styles.blank} ${selectedOption ? styles.filled : ''}`}>
                  {selectedOption || '______'}
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
        {hasEnglishPrompt && (
          <button
            type="button"
            className={styles.replayBtn}
            onClick={() => void speakPrompt()}
            disabled={isSpeaking}
            aria-label="Replay question"
            title="Listen again · 再听一遍"
          >
            <span aria-hidden="true">{isSpeaking ? '🔊' : '🔈'}</span>
          </button>
        )}
      </div>
    );
  };

  const getOptionState = (value: string) => {
    if (!showFeedback) return '';
    if (value === question.correctAnswer) return styles.correct;
    if (value === selectedOption) return styles.wrong;
    return '';
  };

  return (
    <div className={styles.container}>
      <div className={styles.questionSection}>
        <div className={styles.headingRow}>
          <strong className={styles.headingEn}>Fill in the Blank</strong>
          <span className={styles.headingCn}>选词填空</span>
        </div>
        {renderQuestion()}
      </div>

      <div className={styles.options}>
        {question.options?.map((option, index) => (
          <motion.button
            key={option.value}
            type="button"
            className={`${styles.option} ${
              selectedOption === option.value ? styles.selected : ''
            } ${getOptionState(option.value)}`}
            onClick={() => handleSelect(option.value)}
            disabled={isAnswered || submitted}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: isAnswered || submitted ? 1 : 1.02 }}
            whileTap={{ scale: isAnswered || submitted ? 1 : 0.98 }}
          >
            <span className={styles.optionLetter}>{String.fromCharCode(65 + index)}</span>
            <span className={styles.optionText}>{option.text}</span>

            <AnimatePresence>
              {showFeedback && option.value === question.correctAnswer && (
                <motion.span
                  className={styles.correctIcon}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  ✓
                </motion.span>
              )}
              {showFeedback &&
                option.value === selectedOption &&
                option.value !== question.correctAnswer && (
                  <motion.span
                    className={styles.wrongIcon}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                  >
                    ✗
                  </motion.span>
                )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      {!isAnswered && !submitted && (
        <p className={styles.hint}>
          <strong className={styles.hintEn}>Choose the best word to complete the sentence</strong>
          <span className={styles.hintCn}>选择正确的单词填入空白处</span>
        </p>
      )}
    </div>
  );
};

export default FillBlank;
