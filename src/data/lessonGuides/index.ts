/**
 * Unified lookup for vivid picture-book illustrations and Easy English guides
 * across all 90 stories (315 paragraphs, Levels 1–7).
 */

import type { ParagraphVisualGuide } from './types';
import { earlyLessonParagraphGuides } from './earlyLessons';
import { l1l2ParagraphGuides } from './l1l2Guides';
import { l3l4ParagraphGuides } from './l3l4Guides';
import { l5l6l7ParagraphGuides } from './l5l6l7Guides';

export * from './types';
export { earlyLessonParagraphGuides } from './earlyLessons';

export const allLessonParagraphGuides: Record<string, ParagraphVisualGuide> = {
  ...earlyLessonParagraphGuides,
  ...l1l2ParagraphGuides,
  ...l3l4ParagraphGuides,
  ...l5l6l7ParagraphGuides,
};

/**
 * Resolve a paragraph's picture-book visual guide across all 90 stories.
 * Supports both composite `${storyId}:${paragraphId}` keys (needed for L2–L7
 * where paragraphId is `p1`..`p6`) and prefixed L1 paragraphIds (`l1_001_p1`).
 */
export function getParagraphVisualGuide(
  paragraphId: string,
  storyId?: string
): ParagraphVisualGuide | null {
  if (storyId) {
    const composite = allLessonParagraphGuides[`${storyId}:${paragraphId}`];
    if (composite) return composite;
  }
  return allLessonParagraphGuides[paragraphId] ?? null;
}
