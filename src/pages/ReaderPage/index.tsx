/**
 * Story reader: direct per-line audio, single-line & full-story loop,
 * continuous playback, picture-book visual guides, and inline contextual word meanings.
 */

import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppStore } from '@/stores/useAppStore';
import { db, type Story } from '@/db';
import { isTTSAbortError, ttsService } from '@/services/ttsService';
import { readingProgressService } from '@/services/readingProgressService';
import { convertToCard } from '@/services/cardCollectionService';
import { resolveContextualWordMeaning } from '@/services/contextualMeaningService';
import { StoryContent, ReaderControls } from '@/components/reader';
import type { SelectedWordState } from '@/components/reader/StoryContent';
import styles from './ReaderPage.module.css';

type SpeedOption = 0.8 | 1.0 | 1.2;
type PendingAction = 'back' | 'complete' | null;
type PlaybackMode = 'line' | 'continuous' | null;

const ReaderPage: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const { currentUserId, settings } = useAppStore();

  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackMode, setPlaybackMode] = useState<PlaybackMode>(null);
  const [playingParagraphIndex, setPlayingParagraphIndex] = useState<number | null>(null);
  const [loopParagraphIndex, setLoopParagraphIndex] = useState<number | null>(null);
  const [isStoryLoop, setIsStoryLoop] = useState(false);
  const [playingGuideParagraphIndex, setPlayingGuideParagraphIndex] = useState<number | null>(null);

  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [speed, setSpeed] = useState<SpeedOption>(settings.ttsSpeed);
  const [showTranslation, setShowTranslation] = useState(settings.showTranslation);

  const [selectedWord, setSelectedWord] = useState<SelectedWordState | null>(null);
  const [learnedWords] = useState<Set<string>>(new Set());
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const savingRef = useRef(false);
  const mainRef = useRef<HTMLElement | null>(null);
  const playbackModeRef = useRef<PlaybackMode>(null);
  const activeLineRef = useRef<number>(0);

  useEffect(() => setSpeed(settings.ttsSpeed), [settings.ttsSpeed]);
  useEffect(() => setShowTranslation(settings.showTranslation), [settings.showTranslation]);

  const paragraphWordOffsets = useMemo(() => {
    const offsets: number[] = [];
    let total = 0;
    for (const paragraph of story?.content ?? []) {
      offsets.push(total);
      total += paragraph.words.length;
    }
    return offsets;
  }, [story]);

  const loadStory = useCallback(async () => {
    if (!storyId) {
      setLoadError('没有找到要阅读的故事。');
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(null);
    setSelectedWord(null);
    try {
      const storyData = await db.stories.get(storyId);
      if (!storyData) {
        setStory(null);
        setLoadError('这个故事暂时不可用。');
        return;
      }
      setStory(storyData);
      readingProgressService.startSession(storyId, storyData.content?.length || 1);
    } catch {
      setLoadError('故事没有加载成功，请检查后重试。');
    } finally {
      setLoading(false);
    }
  }, [storyId]);

  useEffect(() => {
    void loadStory();
    return () => {
      ttsService.stop();
    };
  }, [loadStory]);

  const scrollParagraphIntoViewIfNeeded = useCallback((index: number) => {
    const container = mainRef.current;
    if (!container) return;
    const card = container.querySelector<HTMLElement>(`[data-paragraph-index="${index}"]`);
    if (!card) return;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    if (cardRect.top < containerRect.top || cardRect.bottom > containerRect.bottom) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  useEffect(() => {
    const unsubscribe = ttsService.subscribe(event => {
      if (event.owner === 'guide') {
        if (event.type === 'end' || event.type === 'error') {
          setPlayingGuideParagraphIndex(null);
        }
        return;
      }
      if (event.owner !== 'reader') return;

      switch (event.type) {
        case 'start':
          setPlaybackError(null);
          setIsPlaying(true);
          setIsPaused(false);
          break;
        case 'segment': {
          if (event.segmentIndex === undefined) break;
          const targetIdx =
            playbackModeRef.current === 'continuous'
              ? event.segmentIndex
              : activeLineRef.current;
          setCurrentParagraphIndex(targetIdx);
          setPlayingParagraphIndex(targetIdx);
          readingProgressService.updateParagraph(targetIdx);
          if (playbackModeRef.current === 'continuous') {
            scrollParagraphIntoViewIfNeeded(targetIdx);
          }
          break;
        }
        case 'end':
          setIsPlaying(false);
          setIsPaused(false);
          setPlaybackMode(null);
          playbackModeRef.current = null;
          setPlayingParagraphIndex(null);
          setCurrentWordIndex(-1);
          break;
        case 'pause':
          setIsPaused(true);
          break;
        case 'resume':
          setIsPaused(false);
          break;
        case 'error':
          setIsPlaying(false);
          setIsPaused(false);
          setPlaybackMode(null);
          playbackModeRef.current = null;
          setPlayingParagraphIndex(null);
          setPlaybackError('播放没有开始，请确认设备允许语音播放后重试。');
          break;
        case 'word': {
          if (event.wordIndex === undefined || !story?.content) break;
          setCurrentWordIndex(event.wordIndex);
          let count = 0;
          for (let i = 0; i < story.content.length; i += 1) {
            count += story.content[i]!.words.length;
            if (event.wordIndex < count) {
              setCurrentParagraphIndex(i);
              setPlayingParagraphIndex(i);
              readingProgressService.updateParagraph(i);
              break;
            }
          }
          break;
        }
      }
    });
    return unsubscribe;
  }, [scrollParagraphIntoViewIfNeeded, story]);

  const handleStop = useCallback(() => {
    ttsService.stop('reader');
    ttsService.stop('guide');
    setIsPlaying(false);
    setIsPaused(false);
    setPlaybackMode(null);
    playbackModeRef.current = null;
    setPlayingParagraphIndex(null);
    setPlayingGuideParagraphIndex(null);
    setCurrentWordIndex(-1);
  }, []);

  /** Start playing a single line (optionally with single-line loop enabled). */
  const startLinePlayback = useCallback(
    async (paragraphIndex: number, loopLine: boolean) => {
      const paragraph = story?.content?.[paragraphIndex];
      if (!paragraph) return;

      ttsService.stop('guide');
      setPlayingGuideParagraphIndex(null);
      setPlaybackError(null);

      playbackModeRef.current = 'line';
      activeLineRef.current = paragraphIndex;
      setPlaybackMode('line');
      setCurrentParagraphIndex(paragraphIndex);
      setPlayingParagraphIndex(paragraphIndex);
      setCurrentWordIndex(-1);
      readingProgressService.updateParagraph(paragraphIndex);

      try {
        ttsService.setRate(speed);
        await ttsService.speakSegments([paragraph.text], {
          owner: 'reader',
          loop: loopLine,
          wordIndexOffset: paragraphWordOffsets[paragraphIndex] ?? 0,
        });
      } catch (error) {
        if (!isTTSAbortError(error)) {
          setIsPlaying(false);
          setIsPaused(false);
          setPlaybackMode(null);
          playbackModeRef.current = null;
          setPlayingParagraphIndex(null);
          setPlaybackError('播放没有开始，请确认设备允许语音播放后重试。');
        }
      }
    },
    [paragraphWordOffsets, speed, story]
  );

  /** Click a line's Play/Pause button: directly plays that line, or toggles pause/resume if already on it. */
  const handleLinePlayToggle = useCallback(
    (paragraphIndex: number) => {
      if (isPlaying && playingParagraphIndex === paragraphIndex) {
        if (isPaused) ttsService.resume();
        else ttsService.pause();
        return;
      }
      const shouldLoopThisLine = loopParagraphIndex === paragraphIndex;
      void startLinePlayback(paragraphIndex, shouldLoopThisLine);
    },
    [isPaused, isPlaying, loopParagraphIndex, playingParagraphIndex, startLinePlayback]
  );

  /** Click a line's Loop button: toggles single-line loop and starts playing that line immediately if not already playing it. */
  const handleLineLoopToggle = useCallback(
    (paragraphIndex: number) => {
      const isCurrentlyLoopingThisLine = loopParagraphIndex === paragraphIndex;
      if (isCurrentlyLoopingThisLine) {
        setLoopParagraphIndex(null);
        if (isPlaying && playbackMode === 'line' && playingParagraphIndex === paragraphIndex) {
          ttsService.setLoop(false);
        }
        return;
      }

      // Turning on single-line loop disables full-story loop so loop intent is unambiguous.
      setIsStoryLoop(false);
      setLoopParagraphIndex(paragraphIndex);

      if (isPlaying && playbackMode === 'line' && playingParagraphIndex === paragraphIndex) {
        ttsService.setLoop(true);
        if (isPaused) ttsService.resume();
        return;
      }

      void startLinePlayback(paragraphIndex, true);
    },
    [isPaused, isPlaying, loopParagraphIndex, playbackMode, playingParagraphIndex, startLinePlayback]
  );

  /** Click bottom Continuous Play / Pause / Resume. */
  const handleContinuousPlayPause = useCallback(async () => {
    if (!story?.content?.length) return;
    setPlaybackError(null);
    ttsService.stop('guide');
    setPlayingGuideParagraphIndex(null);

    if (isPlaying && playbackMode === 'continuous') {
      if (isPaused) ttsService.resume();
      else ttsService.pause();
      return;
    }

    // Clear single-line loop when entering continuous multi-line playback.
    setLoopParagraphIndex(null);
    const startIdx =
      isPlaying && playingParagraphIndex !== null ? playingParagraphIndex : 0;

    playbackModeRef.current = 'continuous';
    activeLineRef.current = startIdx;
    setPlaybackMode('continuous');
    setCurrentParagraphIndex(startIdx);
    setPlayingParagraphIndex(startIdx);
    setCurrentWordIndex(-1);

    try {
      ttsService.setRate(speed);
      await ttsService.speakSegments(
        story.content.map(paragraph => paragraph.text),
        {
          owner: 'reader',
          loop: isStoryLoop,
          startIndex: startIdx,
        }
      );
    } catch (error) {
      if (!isTTSAbortError(error)) {
        setIsPlaying(false);
        setIsPaused(false);
        setPlaybackMode(null);
        playbackModeRef.current = null;
        setPlayingParagraphIndex(null);
        setPlaybackError('播放没有开始，请确认设备允许语音播放后重试。');
      }
    }
  }, [isPaused, isPlaying, isStoryLoop, playbackMode, playingParagraphIndex, speed, story]);

  /** Toggle full-story loop without interrupting active continuous playback. */
  const handleStoryLoopToggle = useCallback(() => {
    const next = !isStoryLoop;
    setIsStoryLoop(next);
    if (next) {
      setLoopParagraphIndex(null);
    }
    if (isPlaying && playbackMode === 'continuous') {
      ttsService.setLoop(next);
    }
  }, [isPlaying, isStoryLoop, playbackMode]);

  /** Speak or stop the kid-friendly Easy English guide for a line. */
  const handleGuideSpeakToggle = useCallback(
    async (paragraphIndex: number, easyEnglish: string) => {
      if (playingGuideParagraphIndex === paragraphIndex) {
        ttsService.stop('guide');
        setPlayingGuideParagraphIndex(null);
        return;
      }
      handleStop();
      setPlayingGuideParagraphIndex(paragraphIndex);
      try {
        ttsService.setRate(Math.max(0.75, speed * 0.92));
        await ttsService.speak(easyEnglish, { owner: 'guide' });
      } catch {
        /* Guide audio is optional scaffolding; silent failure never blocks reading. */
      } finally {
        ttsService.setRate(speed);
        setPlayingGuideParagraphIndex(current => (current === paragraphIndex ? null : current));
      }
    },
    [handleStop, playingGuideParagraphIndex, speed]
  );

  const handleSpeedChange = useCallback((newSpeed: SpeedOption) => {
    setSpeed(newSpeed);
    ttsService.setRate(newSpeed);
  }, []);

  /** Tap a single word: show inline contextual meaning right below that sentence and pronounce the word. */
  const handleWordSelect = useCallback(
    async (word: string, _globalIndex: number, paragraphIndex: number, localIndex: number) => {
      if (
        selectedWord &&
        selectedWord.paragraphIndex === paragraphIndex &&
        selectedWord.localIndex === localIndex
      ) {
        setSelectedWord(null);
        ttsService.stop('dictionary');
        return;
      }

      if (isPlaying || isPaused || playingGuideParagraphIndex !== null) {
        handleStop();
      }

      setCurrentParagraphIndex(paragraphIndex);
      readingProgressService.addLookedUpWord(word);

      const paragraph = story?.content?.[paragraphIndex];
      const meaning = await resolveContextualWordMeaning(word, localIndex, paragraph);
      if (!meaning) return;

      setSelectedWord({
        paragraphIndex,
        localIndex,
        meaning,
      });

      void ttsService.speakWord(meaning.cleanWord).catch(() => undefined);
    },
    [handleStop, isPaused, isPlaying, playingGuideParagraphIndex, selectedWord, story]
  );

  const saveWord = useCallback(
    async (entry: { word: string; meaningCn: string; emoji?: string }) => {
      if (!currentUserId) throw new Error('No current user');
      await convertToCard(
        currentUserId,
        entry.word.toLowerCase(),
        entry.meaningCn,
        entry.emoji || '📝'
      );
    },
    [currentUserId]
  );

  const finishReading = useCallback(
    async (action: Exclude<PendingAction, null>) => {
      if (savingRef.current) return;
      if (!currentUserId) {
        navigate('/map');
        return;
      }
      savingRef.current = true;
      setSaving(true);
      setActionError(null);
      setPendingAction(null);
      handleStop();
      ttsService.stop();
      try {
        const record = await readingProgressService.endSession(
          currentUserId,
          action === 'complete'
        );
        if (!record) throw new Error('save failed');
        navigate(action === 'complete' ? `/quiz/${storyId}` : '/map');
      } catch {
        setPendingAction(action);
        setActionError('阅读进度没有保存成功。请重试，避免丢失本次记录。');
      } finally {
        savingRef.current = false;
        setSaving(false);
      }
    },
    [currentUserId, navigate, storyId, handleStop]
  );

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <p>正在打开故事…</p>
      </div>
    );
  }

  if (!story || loadError) {
    return (
      <main className={styles.errorContainer} aria-live="polite">
        <span className={styles.errorIcon}>📚</span>
        <h1>故事还没准备好</h1>
        <p>{loadError || '故事暂时不可用。'}</p>
        <div className={styles.errorActions}>
          <button onClick={() => void loadStory()}>重试</button>
          <button className={styles.secondaryBtn} onClick={() => navigate('/map')}>
            返回地图
          </button>
        </div>
      </main>
    );
  }

  const canSpeakGuide = ttsService.isSupported();

  return (
    <div className={styles.container} data-testid="reader-page">
      <header className={styles.header}>
        <button
          type="button"
          className={styles.backBtn}
          disabled={saving}
          onClick={() => void finishReading('back')}
        >
          ← <span>返回</span>
        </button>

        <div className={styles.heading}>
          <h1 className={styles.title}>{story.title}</h1>
          <p className={styles.titleMeta}>
            {story.titleCn} · 第 {story.level} 级
          </p>
        </div>

        <button
          type="button"
          className={styles.speedBtn}
          onClick={() => handleSpeedChange(speed === 1.2 ? 0.8 : speed === 0.8 ? 1.0 : 1.2)}
          aria-label={`语速 ${speed} 倍，点击切换`}
        >
          {speed}×
        </button>
      </header>

      <main ref={mainRef} id="story-content" className={styles.main} tabIndex={-1}>
        <p className={styles.readingHint}>点每行 ▶ 直接听 · 点单词看在这句话里的意思</p>

        <StoryContent
          paragraphs={story.content || []}
          currentWordIndex={currentWordIndex}
          currentParagraphIndex={currentParagraphIndex}
          playingParagraphIndex={isPlaying ? playingParagraphIndex : null}
          isPaused={isPaused}
          loopParagraphIndex={loopParagraphIndex}
          showTranslation={showTranslation}
          learnedWords={learnedWords}
          selectedWord={selectedWord}
          canSpeakGuide={canSpeakGuide}
          playingGuideParagraphIndex={playingGuideParagraphIndex}
          onLinePlayToggle={handleLinePlayToggle}
          onLineLoopToggle={handleLineLoopToggle}
          onGuideSpeakToggle={(idx, text) => void handleGuideSpeakToggle(idx, text)}
          onWordClick={(word, globalIdx, pIdx, localIdx) =>
            void handleWordSelect(word, globalIdx, pIdx, localIdx)
          }
          onWordLongPress={(word, globalIdx, pIdx, localIdx) =>
            void handleWordSelect(word, globalIdx, pIdx, localIdx)
          }
          onCloseWordMeaning={() => {
            setSelectedWord(null);
            ttsService.stop('dictionary');
          }}
          onAddToWordbook={currentUserId ? saveWord : undefined}
        />
      </main>

      <footer className={styles.footer}>
        {playbackError && (
          <p className={styles.statusError} role="status">
            {playbackError}
          </p>
        )}
        {actionError && (
          <div className={styles.actionError} role="alert">
            <span>{actionError}</span>
            <button onClick={() => pendingAction && void finishReading(pendingAction)}>重试</button>
          </div>
        )}

        <ReaderControls
          isContinuousPlaying={isPlaying && playbackMode === 'continuous'}
          isAnyPlaying={isPlaying}
          isPaused={isPaused}
          isStoryLoop={isStoryLoop}
          showTranslation={showTranslation}
          onContinuousPlayPause={() => void handleContinuousPlayPause()}
          onStop={handleStop}
          onStoryLoopToggle={handleStoryLoopToggle}
          onTranslationToggle={() => setShowTranslation(value => !value)}
        />

        <button
          type="button"
          className={styles.completeBtn}
          disabled={saving}
          onClick={() => void finishReading('complete')}
        >
          {saving ? '正在保存…' : '读完了，去练一练'}
        </button>
      </footer>
    </div>
  );
};

export default ReaderPage;
