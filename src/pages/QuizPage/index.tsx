/**
 * QuizPage 练习页面
 */

import { useEffect, useState, useCallback, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { QuizItem, Story } from '@/db';
import { QuizContainer, type QuizResultData } from '@/components/quiz';
import { completeStoryQuiz, getLessonAccess } from '@/services/learningCompletionService';
import {
  loadQuizDraft,
  saveQuizDraft,
  type LoadedQuizDraft,
  type QuizDraftSnapshot,
} from '@/services/quizDraftService';
import { getLearningRevision } from '@/services/learningRevisionService';
import { ttsService } from '@/services/ttsService';
import { Modal } from '@/components/common/Modal';
import { Loading } from '@/components/common';
import { useAppStore } from '@/stores/useAppStore';
import styles from './QuizPage.module.css';

const QuizPage: React.FC = () => {
  const navigate = useNavigate();
  const { storyId } = useParams<{ storyId: string }>();
  const currentUserId = useAppStore(state => state.currentUserId);

  const [loading, setLoading] = useState(true);
  const [loadedStory, setLoadedStory] = useState<Story | null>(null);
  const [questions, setQuestions] = useState<QuizItem[]>([]);
  const [isReview, setIsReview] = useState(false);
  const [storyRewardMagicPower, setStoryRewardMagicPower] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [exitConfirmationOpen, setExitConfirmationOpen] = useState(false);
  const [storyModalOpen, setStoryModalOpen] = useState(false);
  const [initialDraft, setInitialDraft] = useState<LoadedQuizDraft | null>(null);
  const [attemptStartedAt, setAttemptStartedAt] = useState<number | null>(null);
  const [databaseRevision, setDatabaseRevision] = useState<string | null>(null);
  const saveInFlightRef = useRef(false);
  const completionInFlightRef = useRef(false);

  // 加载题目
  useEffect(() => {
    let cancelled = false;
    const loadQuestions = async () => {
      setLoading(true);
      setLoadError(null);
      try {
        if (!storyId) {
          setLoadError('没有找到这篇故事，暂时不能开始练习。');
          return;
        }
        if (!currentUserId) {
          setLoadError('请先创建学习档案，再开始练习。');
          return;
        }
        const access = await getLessonAccess(currentUserId, storyId);
        if (!access.allowed || !access.story) {
          setLoadError(
            access.reason === 'locked'
              ? '这篇故事还没有解锁。请从地图上的下一关开始。'
              : '这篇故事暂时不可用。'
          );
          return;
        }
        const story = access.story;
        if (!story.quiz?.length) {
          setLoadError('这篇故事的练习正在准备中。');
          return;
        }
        let draft: LoadedQuizDraft | null = null;
        const revision = await getLearningRevision();
        try {
          draft = await loadQuizDraft(currentUserId, storyId, story.quiz);
        } catch (error) {
          console.error('Failed to load quiz draft:', error);
        }
        if (cancelled) return;
        setLoadedStory(story);
        setQuestions(story.quiz);
        setInitialDraft(draft);
        setAttemptStartedAt(draft?.startedAt ?? Date.now());
        setDatabaseRevision(revision);
        setIsReview(access.isReview);
        setStoryRewardMagicPower(story.rewards.magicPower);
      } catch (error) {
        console.error('Failed to load questions:', error);
        setLoadError('练习加载失败，请重试。');
      } finally {
        setLoading(false);
      }
    };

    void loadQuestions();
    return () => {
      cancelled = true;
    };
  }, [currentUserId, storyId]);

  const retryLoad = useCallback(() => {
    window.location.reload();
  }, []);

  const handleComplete = useCallback(
    async (result: QuizResultData) => {
      if (saveInFlightRef.current) return;
      saveInFlightRef.current = true;
      completionInFlightRef.current = true;
      try {
        if (!currentUserId || !storyId || databaseRevision === null) {
          throw new Error('Missing learning profile');
        }
        await completeStoryQuiz({
          userId: currentUserId,
          storyId,
          answers: result.answers.map(({ questionId, userAnswer }) => ({ questionId, userAnswer })),
          hintsUsed: result.hintsUsed,
          databaseRevision,
        });
        navigate('/map');
      } catch (error) {
        console.error('Failed to save quiz result:', error);
        completionInFlightRef.current = false;
        throw error;
      } finally {
        saveInFlightRef.current = false;
      }
    },
    [currentUserId, databaseRevision, storyId, navigate]
  );

  const handleDraftChange = useCallback(
    async (snapshot: QuizDraftSnapshot) => {
      if (
        !currentUserId ||
        !storyId ||
        !attemptStartedAt ||
        databaseRevision === null ||
        completionInFlightRef.current
      )
        return;
      await saveQuizDraft(
        currentUserId,
        storyId,
        questions,
        snapshot,
        attemptStartedAt,
        databaseRevision
      );
    },
    [attemptStartedAt, currentUserId, databaseRevision, questions, storyId]
  );

  const handleExit = useCallback(() => setExitConfirmationOpen(true), []);

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <Loading />
      </div>
    );
  }

  if (loadError) {
    return (
      <main className={styles.statusPage} aria-live="polite">
        <div className={styles.statusCard}>
          <span aria-hidden="true" className={styles.statusIcon}>
            📚
          </span>
          <h1>暂时不能开始练习</h1>
          <p>{loadError}</p>
          <div className={styles.statusActions}>
            <button
              className={styles.secondaryAction}
              onClick={() => navigate(`/reader/${storyId}`)}
            >
              Back to Story · 返回阅读
            </button>
            <button className={styles.primaryAction} onClick={retryLoad}>
              Reload · 重新加载
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className={styles.container}>
      <QuizContainer
        questions={questions}
        storyId={storyId || 'unknown'}
        isReview={isReview}
        storyRewardMagicPower={storyRewardMagicPower}
        initialDraft={initialDraft}
        attemptStartedAt={attemptStartedAt ?? undefined}
        onDraftChange={handleDraftChange}
        onComplete={handleComplete}
        onExit={handleExit}
        onViewStory={loadedStory?.content?.length ? () => setStoryModalOpen(true) : undefined}
      />

      {/* 课文正文随时回顾弹窗 */}
      <Modal
        open={storyModalOpen}
        onClose={() => {
          ttsService.stop('quiz');
          setStoryModalOpen(false);
        }}
        title={loadedStory ? `${loadedStory.title} · 课文正文` : 'Story Text · 课文正文'}
        size="md"
      >
        {loadedStory && (
          <div className={styles.storyPassageModal} data-testid="quiz-story-passage">
            <ul className={styles.passageList}>
              {loadedStory.content.map((p, idx) => (
                <li key={p.paragraphId} className={styles.passageItem}>
                  <button
                    type="button"
                    className={styles.passageSpeakBtn}
                    onClick={() => void ttsService.speak(p.text, { owner: 'quiz' }).catch(() => undefined)}
                    aria-label={`Play line ${idx + 1}`}
                  >
                    ▶
                  </button>
                  <div className={styles.passageTexts}>
                    <p className={styles.passageEn} lang="en">
                      {p.text}
                    </p>
                    <p className={styles.passageCn}>{p.translation}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className={styles.statusActions}>
              <button
                type="button"
                className={styles.secondaryAction}
                onClick={() => {
                  ttsService.stop('quiz');
                  setStoryModalOpen(false);
                  navigate(`/reader/${storyId}`);
                }}
              >
                Open Full Lesson · 打开完整课文页
              </button>
              <button
                type="button"
                className={styles.primaryAction}
                onClick={() => {
                  ttsService.stop('quiz');
                  setStoryModalOpen(false);
                }}
              >
                Back to Quiz · 继续答题
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={exitConfirmationOpen}
        onClose={() => setExitConfirmationOpen(false)}
        title="Leave Quiz? · 要退出练习吗？"
        size="sm"
      >
        <p>这次未完成的答题会保留，下次可以从当前进度继续。</p>
        <div className={styles.statusActions}>
          <button
            className={styles.secondaryAction}
            autoFocus
            onClick={() => setExitConfirmationOpen(false)}
          >
            Keep Practicing · 继续练习
          </button>
          <button className={styles.dangerAction} onClick={() => navigate('/map')}>
            Exit · 退出练习
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default QuizPage;
