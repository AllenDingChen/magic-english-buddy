/**
 * Shared types for vivid picture-book visual guides across all 90 stories (L1–L7).
 */

export type BespokeLessonSceneId =
  | 'l1_001_p1'
  | 'l1_001_p2'
  | 'l1_001_p3'
  | 'l1_001_p4'
  | 'l1_002_p1'
  | 'l1_002_p2'
  | 'l1_002_p3'
  | 'l1_002_p4'
  | 'l1_003_p1'
  | 'l1_003_p2'
  | 'l1_003_p3'
  | 'l1_003_p4'
  | 'l1_004_p1'
  | 'l1_004_p2'
  | 'l1_004_p3'
  | 'l1_004_p4'
  | 'l1_b01_p1'
  | 'l1_b01_p2'
  | 'l1_b01_p3'
  | 'l1_b01_p4'
  | 'l1_b01_p5'
  | 'l1_005_p1'
  | 'l1_005_p2'
  | 'l1_005_p3'
  | 'l1_005_p4'
  | 'l1_006_p1'
  | 'l1_006_p2'
  | 'l1_006_p3'
  | 'l1_006_p4'
  | 'l1_007_p1'
  | 'l1_007_p2'
  | 'l1_007_p3'
  | 'l1_007_p4'
  | 'l1_008_p1'
  | 'l1_008_p2'
  | 'l1_008_p3'
  | 'l1_008_p4'
  | 'l1_b02_p1'
  | 'l1_b02_p2'
  | 'l1_b02_p3'
  | 'l1_b02_p4'
  | 'l1_b02_p5';

export type LessonSceneId = BespokeLessonSceneId | string;

export type SceneBackdrop =
  | 'forest_day'
  | 'forest_night'
  | 'cozy_room'
  | 'valley_morning'
  | 'rainbow_sky'
  | 'magic_garden'
  | 'windy_hill'
  | 'snowy_cave'
  | 'sunny_farm'
  | 'moonlit_earth'
  | 'ocean_reef'
  | 'deep_sea'
  | 'ocean_storm'
  | 'rocky_coast'
  | 'cloud_city'
  | 'golden_palace'
  | 'starry_cosmos'
  | 'milky_way'
  | 'clockwork_city'
  | 'future_sky'
  | 'crystal_origin';

export type SceneActor =
  | 'kid'
  | 'family'
  | 'toy_car'
  | 'teddy_bear'
  | 'moon_stars'
  | 'owl'
  | 'singing_bird'
  | 'kitten'
  | 'mouse'
  | 'cat'
  | 'dog'
  | 'frog_fish'
  | 'bear'
  | 'farmer'
  | 'princess'
  | 'spirit'
  | 'mermaid'
  | 'dolphin'
  | 'whale'
  | 'starfish'
  | 'turtle'
  | 'octopus'
  | 'ship'
  | 'lighthouse'
  | 'submarine'
  | 'dragon'
  | 'knight'
  | 'king_queen'
  | 'kite'
  | 'fox'
  | 'grapes'
  | 'hare'
  | 'spaceship'
  | 'inventor'
  | 'clock_gear'
  | 'hourglass'
  | 'train'
  | 'robot'
  | 'magic_book'
  | 'light_orb'
  | 'medal_trophy'
  | 'treasure_chest'
  | 'mirror'
  | 'pearl_shell';

export interface StorySceneSpec {
  backdrop: SceneBackdrop;
  primary: SceneActor;
  secondary?: SceneActor;
  /** Optional short English callout tag drawn directly inside the SVG scene (max ~16 chars). */
  badgeEn?: string;
  /** Optional sparkle / motion / music / rain / stars effect layer. */
  effect?: 'sparkles' | 'music' | 'wind' | 'rain' | 'stars' | 'bubbles' | 'light_rays';
}

export interface VisualCueChip {
  icon: string;
  term: string;
  meaningEn: string;
}

export interface WordContextGuide {
  emoji: string;
  phraseEn?: string;
  contextEn: string;
  contextCn: string;
  kidTipCn?: string;
}

export interface ParagraphVisualGuide {
  /** Key in format `${storyId}:${paragraphId}` (or `${paragraphId}` when globally prefixed). */
  paragraphId: string;
  sceneId: LessonSceneId;
  /** Compositional picture-book SVG specification when not using one of the 42 bespoke sceneIds. */
  scene?: StorySceneSpec;
  /** Short English label shown directly under the picture-book illustration. */
  sceneCaptionEn: string;
  /** Kid-friendly simple English explanation of the whole sentence for a 7-year-old. */
  easyEnglish: string;
  /** 2–3 visual equation chips pairing key words/phrases in the sentence with icons & simple English. */
  visualCues: VisualCueChip[];
  /** Optional per-word contextual guides keyed by 0-based word index in the paragraph. */
  wordsByIndex?: Record<number, WordContextGuide>;
}
