import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  Flame,
  LockKeyhole,
  Sparkles,
} from 'lucide-react';
import { db, type User, type UserProgress } from '@/db';
import { initializeAppData, needsInitialization } from '@/services/dataInitService';
import { getUserMapNodes } from '@/services/mapProgressService';
import { getEffectiveStreak } from '@/services/learningActivityService';
import { getStoryById } from '@/data';
import { getLessonArcInfo } from '@/data/storyChapters';
import { findActiveNode, generateUnifiedMapData, type UnifiedMapNode } from '@/data/unifiedMap';
import { useAppStore } from '@/stores/useAppStore';
import AppShell from '@/components/common/AppShell';
import { Button, Modal } from '@/components/common';
import styles from './MapPage.module.css';

const mapData = generateUnifiedMapData();
const regionIcons = ['🌲', '⛰️', '🌊', '☁️', '⭐', '⏳', '💎'];

const typeLabelsEn: Record<string, string> = {
  story: 'Story',
  boss: 'Boss Finale',
  challenge: 'Challenge',
  bonus: 'Bonus',
};

const typeLabelsCn: Record<string, string> = {
  story: '故事阅读',
  boss: '区域终章',
  challenge: '趣味练习',
  bonus: '奖励关卡',
};

interface ChapterGroup {
  chapterNumber: number;
  titleEn: string;
  titleCn: string;
  lessons: Array<{
    node: UnifiedMapNode;
    indexInRegion: number;
    isStoryUpgrade: boolean;
    hookEn: string;
    hookCn: string;
  }>;
}

export default function MapPage() {
  const navigate = useNavigate();
  const currentUserId = useAppStore(s => s.currentUserId);
  const [nodes, setNodes] = useState<UnifiedMapNode[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [region, setRegion] = useState(1);
  const [selected, setSelected] = useState<UnifiedMapNode | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      if (needsInitialization()) {
        const result = await initializeAppData();
        if (!result.success) throw new Error('Content initialization failed');
      }
      const activeProfileId = (await db.learningMeta.get('activeProfileId'))?.value;
      const savedUser = activeProfileId
        ? await db.users.get(activeProfileId)
        : currentUserId
          ? await db.users.get(currentUserId)
          : await db.users.orderBy('createdAt').last();
      if (!savedUser) {
        navigate('/onboarding', { replace: true });
        return;
      }
      if (activeProfileId === savedUser.id && currentUserId !== savedUser.id) {
        useAppStore.getState().activateLearningProfile(savedUser);
      }
      const userNodes = await getUserMapNodes(savedUser.id);
      const latestActiveProfileId = (await db.learningMeta.get('activeProfileId'))?.value;
      if (latestActiveProfileId && latestActiveProfileId !== savedUser.id) return;
      const merged = mapData.nodes.map(node => {
        const userNode = userNodes.find(
          saved => saved.id === node.id || saved.storyId === node.storyId
        );
        return userNode
          ? {
              ...node,
              ...userNode,
              level: node.level,
              globalIndex: node.globalIndex,
              levelIndex: node.levelIndex,
              theme: node.theme,
              isLevelStart: node.isLevelStart,
              isLevelEnd: node.isLevelEnd,
            }
          : node;
      });
      setUser(savedUser);
      setProgress((await db.userProgress.get(savedUser.id)) ?? null);
      setNodes(merged);
      setRegion(findActiveNode(merged)?.level ?? 1);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [currentUserId, navigate]);

  useEffect(() => {
    void load();
  }, [load]);

  const activeNode = findActiveNode(nodes);
  const activeStory = activeNode?.storyId ? getStoryById(activeNode.storyId) : null;
  const activeSection = activeNode ? mapData.sections[activeNode.level - 1] : null;
  const activeRegionNodes = useMemo(
    () => (activeNode ? nodes.filter(n => n.level === activeNode.level) : []),
    [activeNode, nodes]
  );
  const activeIndexInRegion = useMemo(
    () => (activeNode ? activeRegionNodes.findIndex(n => n.id === activeNode.id) : -1),
    [activeNode, activeRegionNodes]
  );
  const activeArc = useMemo(
    () =>
      activeNode?.storyId
        ? getLessonArcInfo(
            activeNode.storyId,
            activeIndexInRegion >= 0 ? activeIndexInRegion : 0,
            activeSection?.region.name,
            activeSection?.region.nameCn
          )
        : null,
    [activeIndexInRegion, activeNode, activeSection]
  );

  // 5-lesson strip for the current active chapter right on the first screen
  const activeChapterNodes = useMemo(() => {
    if (!activeNode || activeIndexInRegion < 0) return [];
    const start = Math.floor(activeIndexInRegion / 5) * 5;
    return activeRegionNodes.slice(start, start + 5).map((node, offset) => ({
      node,
      lessonNum: start + offset + 1,
      partNum: offset + 1,
      isUpgrade: offset === 4 || node.storyId === 'l1_b01' || node.storyId === 'l1_b02',
    }));
  }, [activeIndexInRegion, activeNode, activeRegionNodes]);

  const section = mapData.sections[region - 1]!;
  const regionNodes = useMemo(() => nodes.filter(n => n.level === region), [nodes, region]);
  const completed = regionNodes.filter(n => n.completed).length;
  const selectedStory = selected?.storyId ? getStoryById(selected.storyId) : null;

  // Group region lessons into 5-lesson connected story chapters
  const chapterGroups = useMemo<ChapterGroup[]>(() => {
    const groups = new Map<number, ChapterGroup>();
    regionNodes.forEach((node, index) => {
      const arc = getLessonArcInfo(
        node.storyId || node.id,
        index,
        section.region.name,
        section.region.nameCn
      );
      const chapterNum = arc?.chapterNumber ?? Math.floor(index / 5) + 1;
      if (!groups.has(chapterNum)) {
        groups.set(chapterNum, {
          chapterNumber: chapterNum,
          titleEn: arc?.chapterTitleEn ?? `Chapter ${chapterNum}`,
          titleCn: arc?.chapterTitleCn ?? `第 ${chapterNum} 章`,
          lessons: [],
        });
      }
      groups.get(chapterNum)!.lessons.push({
        node,
        indexInRegion: index,
        isStoryUpgrade: Boolean(arc?.isStoryUpgrade),
        hookEn: arc?.hookEn ?? '',
        hookCn: arc?.hookCn ?? '',
      });
    });
    return [...groups.values()];
  }, [regionNodes, section]);

  const startNode = (node: UnifiedMapNode) => {
    if (!node.unlocked || !node.storyId) return;
    const targetStory = getStoryById(node.storyId);
    navigate(`/${targetStory?.content?.length ? 'reader' : 'quiz'}/${node.storyId}`);
  };

  const handleLessonClick = (node: UnifiedMapNode) => {
    if (node.unlocked) {
      startNode(node);
    } else {
      setSelected(node);
    }
  };

  const primaryCtaAriaLabel = activeNode?.completed
    ? '再读一次'
    : progress?.totalStoriesRead
      ? '继续学习'
      : '开始第一个故事';

  const primaryCtaEn = activeNode?.completed
    ? 'Replay Lesson'
    : progress?.totalStoriesRead
      ? `Continue Lesson ${activeIndexInRegion + 1}`
      : 'Start Lesson 1';

  return (
    <AppShell
      title={user?.name === '小小探险队' ? '一起学英语' : user ? `你好，${user.name}` : '魔法地图'}
      subtitle="Tap your current lesson to start listening right away · 首屏直达当前课程"
    >
      {loading ? (
        <div className={styles.status} role="status">
          Opening your lessons… · 正在展开课程
        </div>
      ) : error ? (
        <div className={styles.status} role="alert">
          <h2>Could not load map · 地图暂时没有打开</h2>
          <p>你的学习记录仍在这台设备上，请再试一次。</p>
          <Button onClick={load}>Reload · 重新加载</Button>
        </div>
      ) : (
        <div className={styles.page} data-testid="map-page">
          {/* FIRST SCREEN: Direct Current Lesson Spotlight + Active 5-Lesson Chapter Strip */}
          {activeNode && (
            <section
              className={`${styles.currentSpotlight} ${activeArc?.isStoryUpgrade ? styles.spotlightUpgrade : ''}`}
              data-testid="current-lesson-spotlight"
            >
              <div className={styles.spotlightTopBar}>
                <span className={styles.spotlightBadge}>
                  {activeArc?.isStoryUpgrade
                    ? `🌟 STORY UPGRADE · L${activeNode.level} LESSON ${String(activeIndexInRegion + 1).padStart(2, '0')}`
                    : `CURRENT LESSON · L${activeNode.level} LESSON ${String(activeIndexInRegion + 1).padStart(2, '0')}`}
                </span>

                <Link to="/scroll" className={styles.miniStats} aria-label="本设备的学习记录">
                  <span className={styles.miniStatPill}>
                    <Flame size={13} />
                    <strong>{progress ? getEffectiveStreak(progress) : 0}d</strong>
                  </span>
                  <span className={styles.miniStatPill}>
                    <Sparkles size={13} />
                    <strong>{progress?.magicPower ?? 0}</strong>
                  </span>
                  <span className={styles.miniStatPill}>
                    <BookOpen size={13} />
                    <strong>{progress?.totalStoriesRead ?? 0}</strong>
                  </span>
                </Link>
              </div>

              <div className={styles.spotlightMain}>
                <div className={styles.spotlightIdentity}>
                  <span className={styles.spotlightEmoji} aria-hidden="true">
                    {activeNode.emoji || '📖'}
                  </span>
                  <div className={styles.spotlightTitles}>
                    <h2 className={styles.spotlightTitleEn} lang="en">
                      {activeNode.title}
                    </h2>
                    <p className={styles.spotlightTitleCn}>
                      {activeNode.titleCn}
                      {activeStory && (
                        <span> · ~{activeStory.metadata.estimatedTime} min</span>
                      )}
                    </p>
                    {activeArc && (
                      <p className={styles.spotlightHookEn}>
                        <span className={styles.chapterTag}>
                          Ch.{activeArc.chapterNumber} ({activeArc.partInChapter}/{activeArc.totalParts})
                        </span>
                        {activeArc.hookEn}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className={styles.startNowBtn}
                  aria-label={primaryCtaAriaLabel}
                  onClick={() => startNode(activeNode)}
                >
                  <span className={styles.startNowText}>
                    <span className={styles.startNowEn}>{primaryCtaEn}</span>
                    <span className={styles.startNowCn}>{primaryCtaAriaLabel}</span>
                  </span>
                  <ArrowRight size={19} />
                </button>
              </div>

              {activeChapterNodes.length > 0 && (
                <div className={styles.chapterStrip}>
                  <div className={styles.chapterStripHeader}>
                    <span className={styles.chapterStripTitleEn}>
                      Chapter {activeArc?.chapterNumber ?? 1}: {activeArc?.chapterTitleEn}
                    </span>
                    <span className={styles.chapterStripTitleCn}>
                      每 5 课故事升级 · {activeArc?.chapterTitleCn}
                    </span>
                  </div>
                  <div className={styles.chapterSteps}>
                    {activeChapterNodes.map(step => {
                      const isCurrent = step.node.id === activeNode.id;
                      return (
                        <button
                          key={step.node.id}
                          type="button"
                          className={`${styles.stepPill} ${isCurrent ? styles.stepCurrent : ''} ${step.node.completed ? styles.stepDone : ''} ${step.isUpgrade ? styles.stepUpgrade : ''}`}
                          onClick={() => handleLessonClick(step.node)}
                          aria-label={`Jump to Lesson ${step.lessonNum}: ${step.node.title}`}
                        >
                          <span className={styles.stepEmoji} aria-hidden="true">
                            {step.node.emoji || '📖'}
                          </span>
                          <span className={styles.stepLabelEn}>
                            {step.isUpgrade ? '★5 Story+' : `L${step.lessonNum}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Compact Level Switcher + 5-Lesson Connected Story Chapters */}
          <section className={styles.explore} aria-labelledby="explore-heading">
            <div className={styles.worldBar}>
              <div className={styles.sectionHeading}>
                <h2 id="explore-heading" className={styles.exploreTitleEn}>
                  Story Worlds
                </h2>
                <span className={styles.exploreTitleCn}>课程章节地图</span>
              </div>

              <div className={styles.regions} role="group" aria-label="选择学习区域">
                {mapData.sections.map((s, index) => {
                  const regionUnlocked = nodes.some(n => n.level === s.level && n.unlocked);
                  return (
                    <button
                      key={s.level}
                      type="button"
                      className={`${styles.regionTab} ${region === s.level ? styles.regionActive : ''}`}
                      onClick={() => setRegion(s.level)}
                      aria-pressed={region === s.level}
                    >
                      <span className={styles.regionEmoji} aria-hidden="true">
                        {regionIcons[index]}
                      </span>
                      <span className={styles.regionTabText}>
                        <strong className={styles.regionTabEn}>L{s.level} · {s.region.name}</strong>
                        <span className={styles.regionTabCn}>{s.region.nameCn}</span>
                      </span>
                      {!regionUnlocked && <LockKeyhole size={12} aria-label="未解锁" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.journey}>
              <div className={styles.regionHeading}>
                <span className={styles.forestBadge} aria-hidden="true">
                  {regionIcons[region - 1]}
                </span>
                <div className={styles.regionTitles}>
                  <h3 className={styles.regionNameEn}>
                    Level {region} · {section.region.name}
                  </h3>
                  <span className={styles.regionNameCn}>{section.region.nameCn}</span>
                </div>
                <div className={styles.regionProgress}>
                  <span className={styles.progressLabel}>
                    <strong>{completed}</strong>/{regionNodes.length} Done
                  </span>
                  <progress
                    value={completed}
                    max={regionNodes.length || 1}
                    aria-label={`${section.region.nameCn}完成进度`}
                  />
                </div>
              </div>

              <div className={styles.chaptersContainer}>
                {chapterGroups.map(group => (
                  <div key={group.chapterNumber} className={styles.chapterGroup}>
                    <div className={styles.chapterGroupHeader}>
                      <div>
                        <span className={styles.chapterEyebrow}>
                          CHAPTER {group.chapterNumber} · 5 CONNECTED LESSONS
                        </span>
                        <h4 className={styles.chapterGroupTitleEn}>{group.titleEn}</h4>
                        <span className={styles.chapterGroupTitleCn}>{group.titleCn}</span>
                      </div>
                      <span className={styles.upgradeHintPill}>
                        🌟 Lesson {group.chapterNumber * 5} Story Upgrade
                      </span>
                    </div>

                    <ol className={styles.lessonList}>
                      {group.lessons.map(({ node, indexInRegion, isStoryUpgrade, hookEn }) => (
                        <li
                          key={node.id}
                          className={isStoryUpgrade ? styles.upgradeItemWrap : undefined}
                        >
                          <button
                            type="button"
                            data-testid={`map-node-${node.storyId || node.id}`}
                            className={`${styles.lesson} ${activeNode?.id === node.id ? styles.currentLesson : ''} ${!node.unlocked ? styles.lockedLesson : ''} ${isStoryUpgrade ? styles.upgradeLesson : ''}`}
                            onClick={() => handleLessonClick(node)}
                            aria-label={`${node.titleCn}，${node.completed ? '已完成，可重温' : node.unlocked ? '可以开始' : '未解锁，查看条件'}`}
                          >
                            <span className={styles.lessonNumber}>
                              {String(indexInRegion + 1).padStart(2, '0')}
                            </span>
                            <span className={styles.lessonEmoji} aria-hidden="true">
                              {node.emoji || '📖'}
                            </span>
                            <span className={styles.lessonInfo}>
                              {isStoryUpgrade && (
                                <span className={styles.upgradeBadge}>
                                  🌟 STORY UPGRADE · 故事升级
                                </span>
                              )}
                              <strong className={styles.lessonTitleEn} lang="en">
                                {node.title}
                              </strong>
                              <span className={styles.lessonTitleCn}>{node.titleCn}</span>
                              {isStoryUpgrade && hookEn && (
                                <span className={styles.lessonUpgradeHook}>{hookEn}</span>
                              )}
                            </span>

                            <span className={styles.lessonStatus}>
                              {node.completed ? (
                                <span className={styles.statusAction}>
                                  <Check size={16} />
                                  <span className={styles.statusStack}>
                                    <span className={styles.statusEn}>Replay</span>
                                    <span className={styles.statusCn}>重温</span>
                                  </span>
                                </span>
                              ) : node.unlocked ? (
                                <span className={styles.statusActionPrimary}>
                                  <span className={styles.statusStack}>
                                    <span className={styles.statusEn}>Start</span>
                                    <span className={styles.statusCn}>开始</span>
                                  </span>
                                  <ArrowRight size={15} />
                                </span>
                              ) : (
                                <LockKeyhole size={16} />
                              )}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Locked lesson prerequisite modal */}
          <Modal
            open={!!selected}
            onClose={() => setSelected(null)}
            title={selected?.unlocked ? 'Ready to Start · 准备开始' : 'Locked Lesson · 尚未解锁'}
            size="sm"
          >
            {selected && (
              <div className={styles.preview} data-testid="node-preview">
                <span className={styles.previewEmoji} aria-hidden="true">
                  {selected.emoji}
                </span>
                <span className={styles.overline}>
                  LEVEL {selected.level} · {typeLabelsEn[selected.type] || 'Story'} ({typeLabelsCn[selected.type] || '故事'})
                </span>
                <h2 lang="en">{selected.title}</h2>
                <p className={styles.previewSubCn}>{selected.titleCn}</p>
                {selectedStory && (
                  <div className={styles.previewMeta}>
                    <span>
                      <BookOpen size={15} />
                      {selectedStory.metadata.wordCount} words
                    </span>
                    <span>
                      <Clock3 size={15} />~{selectedStory.metadata.estimatedTime} min
                    </span>
                  </div>
                )}
                {selected.unlocked ? (
                  <Button
                    fullWidth
                    onClick={() => startNode(selected)}
                    rightIcon={<ArrowRight size={17} />}
                  >
                    {selected.completed ? 'Replay · 重温故事' : 'Start Lesson · 开始学习'}
                  </Button>
                ) : (
                  <>
                    <p className={styles.unlockHint}>
                      Finish previous lesson first · 先完成
                      {selected.prerequisites.length
                        ? `「${nodes.find(n => n.id === selected.prerequisites[0])?.titleCn || '前一个关卡'}」`
                        : '前一个关卡'}
                      ，就能解锁这里。
                    </p>
                    <Button
                      fullWidth
                      onClick={() => {
                        setSelected(null);
                        if (activeNode) {
                          startNode(activeNode);
                        }
                      }}
                    >
                      Go to Current Lesson · 进入当前课程
                    </Button>
                  </>
                )}
              </div>
            )}
          </Modal>
        </div>
      )}
    </AppShell>
  );
}
