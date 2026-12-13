/**
 * ReaderControls 组件
 * 极简课程底部栏：连续播放（支持全文循环）+ 中文译文开关
 */

import { memo } from 'react';
import clsx from 'clsx';
import styles from './ReaderControls.module.css';

interface ReaderControlsProps {
  /** 是否正在连续播放模式中播放 */
  isContinuousPlaying: boolean;
  /** 是否有任意播放正在进行（单句或连续） */
  isAnyPlaying: boolean;
  /** 是否暂停 */
  isPaused: boolean;
  /** 是否开启全文循环 */
  isStoryLoop: boolean;
  /** 是否显示中文翻译 */
  showTranslation: boolean;
  /** 连续播放/暂停/继续 */
  onContinuousPlayPause: () => void;
  /** 停止播放 */
  onStop: () => void;
  /** 切换全文循环 */
  onStoryLoopToggle: () => void;
  /** 切换中文翻译 */
  onTranslationToggle: () => void;
}

export const ReaderControls = memo<ReaderControlsProps>(
  ({
    isContinuousPlaying,
    isAnyPlaying,
    isPaused,
    isStoryLoop,
    showTranslation,
    onContinuousPlayPause,
    onStop,
    onStoryLoopToggle,
    onTranslationToggle,
  }) => {
    const isActivelySpeakingContinuous = isContinuousPlaying && !isPaused;
    const playTextEn = isActivelySpeakingContinuous
      ? 'Pause'
      : isContinuousPlaying && isPaused
        ? 'Resume'
        : 'Play All';
    const playTextCn = isActivelySpeakingContinuous
      ? '暂停'
      : isContinuousPlaying && isPaused
        ? '继续'
        : '连续播放';

    return (
      <div className={styles.controls} data-testid="reader-controls">
        <button
          type="button"
          className={clsx(
            styles.controlBtn,
            styles.playBtn,
            isActivelySpeakingContinuous && styles.playing
          )}
          onClick={onContinuousPlayPause}
          aria-label={playTextCn}
        >
          <span className={styles.btnIcon} aria-hidden="true">
            {isActivelySpeakingContinuous ? '⏸' : '▶'}
          </span>
          <span className={styles.labelStack}>
            <span className={styles.labelEn}>{playTextEn}</span>
            <span className={styles.labelCn}>{playTextCn}</span>
          </span>
        </button>

        <button
          type="button"
          className={clsx(
            styles.controlBtn,
            styles.secondaryBtn,
            isStoryLoop && styles.activeToggle
          )}
          onClick={onStoryLoopToggle}
          aria-pressed={isStoryLoop}
          aria-label="全文循环"
          title={isStoryLoop ? 'Turn off story loop · 关闭全文循环' : 'Loop full story · 开启全文循环'}
        >
          <span className={styles.btnIcon} aria-hidden="true">
            🔁
          </span>
          <span className={styles.labelStack}>
            <span className={styles.labelEn}>Loop All</span>
            <span className={styles.labelCn}>全文循环</span>
          </span>
        </button>

        {isAnyPlaying && (
          <button
            type="button"
            className={clsx(styles.controlBtn, styles.stopBtn)}
            onClick={onStop}
            aria-label="停止"
          >
            <span className={styles.btnIcon} aria-hidden="true">
              ⏹
            </span>
            <span className={styles.labelStack}>
              <span className={styles.labelEn}>Stop</span>
              <span className={styles.labelCn}>停止</span>
            </span>
          </button>
        )}

        <button
          type="button"
          className={clsx(
            styles.controlBtn,
            styles.secondaryBtn,
            showTranslation && styles.activeToggle
          )}
          onClick={onTranslationToggle}
          aria-pressed={showTranslation}
          aria-label="译文"
          title={showTranslation ? 'Hide Chinese · 隐藏中文译文' : 'Show Chinese · 显示中文译文'}
        >
          <span className={styles.btnIcon} aria-hidden="true">
            📖
          </span>
          <span className={styles.labelStack}>
            <span className={styles.labelEn}>Chinese</span>
            <span className={styles.labelCn}>译文</span>
          </span>
        </button>
      </div>
    );
  }
);

ReaderControls.displayName = 'ReaderControls';

export default ReaderControls;
