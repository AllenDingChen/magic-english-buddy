/**
 * QuizProgress 组件
 * 进度指示器
 */

import { memo } from 'react';
import { motion } from 'framer-motion';
import styles from './QuizProgress.module.css';

interface QuizProgressProps {
  current: number;
  total: number;
  progress: number;
  onExit: () => void;
  onViewStory?: () => void;
}

export const QuizProgress = memo<QuizProgressProps>(
  ({ current, total, progress, onExit, onViewStory }) => {
    return (
      <div className={styles.container}>
        <button type="button" className={styles.exitBtn} onClick={onExit} aria-label="退出练习">
          ✕
        </button>

        <div className={styles.progressWrapper}>
          <div
            className={styles.progressBar}
            role="progressbar"
            aria-label="练习进度"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={current}
          >
            <motion.div
              className={styles.progressFill}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <span className={styles.progressText}>
            {current} / {total}
          </span>
        </div>

        {onViewStory ? (
          <button
            type="button"
            className={styles.storyBtn}
            onClick={onViewStory}
            aria-label="查看课文正文"
          >
            <span className={styles.storyBtnEn}>📖 Story</span>
            <span className={styles.storyBtnCn}>正文</span>
          </button>
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>
    );
  }
);

QuizProgress.displayName = 'QuizProgress';

export default QuizProgress;
