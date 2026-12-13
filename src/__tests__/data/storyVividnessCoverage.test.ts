import { describe, expect, it } from 'vitest';
import { allStories } from '@/data';
import { generateL1MapNodes } from '@/data/maps/l1-forest';
import { getLessonArcInfo } from '@/data/storyChapters';
import { getParagraphVisualGuide } from '@/data/lessonGuides';

describe('All 90 stories vividness & 5-lesson connected chapter upgrades', () => {
  it('provides picture-book illustrations, Easy English guides, and visual cues for every paragraph of all 90 stories', () => {
    expect(allStories).toHaveLength(90);
    let totalParagraphs = 0;

    for (const story of allStories) {
      for (const paragraph of story.content) {
        totalParagraphs += 1;
        const guide = getParagraphVisualGuide(paragraph.paragraphId, story.id);
        expect(guide, `Missing guide for ${story.id}:${paragraph.paragraphId}`).not.toBeNull();
        expect(guide!.sceneCaptionEn.trim().length, `${story.id}:${paragraph.paragraphId} caption`).toBeGreaterThan(4);
        expect(guide!.easyEnglish.trim().length, `${story.id}:${paragraph.paragraphId} easyEnglish`).toBeGreaterThan(10);
        expect(guide!.visualCues.length, `${story.id}:${paragraph.paragraphId} visualCues`).toBeGreaterThanOrEqual(1);
      }
    }

    expect(totalParagraphs).toBe(315);
  });

  it('organizes Level 1 into 5-lesson connected story chapters with Lesson 5 and Lesson 10 upgraded to full synthesis stories', () => {
    const l1Nodes = generateL1MapNodes();
    expect(l1Nodes).toHaveLength(20);

    // Chapter 1: Lessons 1–4 + Lesson 5 Story Upgrade (Sunny Garden Picnic)
    expect(l1Nodes.slice(0, 5).map(n => n.storyId)).toEqual([
      'l1_001',
      'l1_002',
      'l1_003',
      'l1_004',
      'l1_b01',
    ]);
    expect(l1Nodes[4]?.type).toBe('story');
    expect(l1Nodes[4]?.title).toBe('Sunny Garden Picnic');

    // Chapter 2: Lessons 6–9 + Lesson 10 Story Upgrade (Fun Day at the Park)
    expect(l1Nodes.slice(5, 10).map(n => n.storyId)).toEqual([
      'l1_005',
      'l1_006',
      'l1_007',
      'l1_008',
      'l1_b02',
    ]);
    expect(l1Nodes[9]?.type).toBe('story');
    expect(l1Nodes[9]?.title).toBe('Fun Day at the Park');

    const ch1Upgrade = allStories.find(s => s.id === 'l1_b01')!;
    const ch2Upgrade = allStories.find(s => s.id === 'l1_b02')!;
    expect(ch1Upgrade.content).toHaveLength(5);
    expect(ch2Upgrade.content).toHaveLength(5);

    const arc5 = getLessonArcInfo('l1_b01');
    const arc10 = getLessonArcInfo('l1_b02');
    expect(arc5?.isStoryUpgrade).toBe(true);
    expect(arc5?.connectedFrom).toHaveLength(4);
    expect(arc10?.isStoryUpgrade).toBe(true);
    expect(arc10?.connectedFrom).toHaveLength(4);
  });
});
