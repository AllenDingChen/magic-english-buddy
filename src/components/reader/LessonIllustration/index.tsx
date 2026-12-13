/**
 * Picture-book vector scene diagrams for all 90 stories (L1–L7).
 * Combines bespoke hand-crafted SVG scenes (Chapters 1–2) with compositional SVG scenes.
 */

import { memo } from 'react';
import clsx from 'clsx';
import type { LessonSceneId, StorySceneSpec } from '@/data/lessonGuides/types';
import { DynamicStoryScene } from './DynamicStoryScene';
import styles from './LessonIllustration.module.css';

interface LessonIllustrationProps {
  sceneId: LessonSceneId;
  scene?: StorySceneSpec;
  captionEn: string;
  isActive?: boolean;
}

function RedApple({ cx, cy, scale = 1, shiny = false }: { cx: number; cy: number; scale?: number; shiny?: boolean }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx="0" cy="31" rx="24" ry="5" fill="#4A7A4C" opacity="0.22" />
      <path
        d="M0 -18C-10 -24 -26 -16 -26 2C-26 20 -13 30 -3 30C0 30 0 28 3 30C13 30 26 20 26 2C26 -16 10 -24 0 -18Z"
        fill="#E94B59"
      />
      <path
        d="M-15 -10C-19 -2 -18 10 -12 18"
        stroke="#FF9AA2"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path d="M0 -17Q2 -27 7 -31" stroke="#6E473B" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M3 -24C11 -31 21 -27 19 -19C13 -16 6 -18 3 -24Z" fill="#5EBB63" />
      {shiny && (
        <g fill="#FFE169">
          <path d="M34 -20L37 -12L45 -9L37 -6L34 2L31 -6L23 -9L31 -12Z" />
          <path d="M-36 -14L-34 -8L-28 -6L-34 -4L-36 2L-38 -4L-44 -6L-38 -8Z" />
          <circle cx="31" cy="16" r="3.5" />
        </g>
      )}
    </g>
  );
}

function CuteRabbit({ cx, cy, happy = false }: { cx: number; cy: number; happy?: boolean }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <ellipse cx="0" cy="34" rx="24" ry="5" fill="#4A7A4C" opacity="0.2" />
      {/* Long ears */}
      <ellipse cx="-9" cy="-26" rx="6.5" ry="18" transform="rotate(-10 -9 -26)" fill="#FFFDF9" stroke="#E4D9CE" strokeWidth="2" />
      <ellipse cx="-9" cy="-26" rx="3.2" ry="12" transform="rotate(-10 -9 -26)" fill="#F7B7C4" />
      <ellipse cx="9" cy="-26" rx="6.5" ry="18" transform="rotate(10 9 -26)" fill="#FFFDF9" stroke="#E4D9CE" strokeWidth="2" />
      <ellipse cx="9" cy="-26" rx="3.2" ry="12" transform="rotate(10 9 -26)" fill="#F7B7C4" />
      {/* Body & Head */}
      <ellipse cx="0" cy="17" rx="19" ry="16" fill="#FFFDF9" stroke="#E4D9CE" strokeWidth="2" />
      <circle cx="-18" cy="21" r="6" fill="#FFFDF9" stroke="#E4D9CE" strokeWidth="1.5" />
      <circle cx="0" cy="-4" r="16" fill="#FFFDF9" stroke="#E4D9CE" strokeWidth="2" />
      {/* Eyes & Cheeks */}
      {happy ? (
        <>
          <path d="M-9 -6Q-6 -10 -3 -6" stroke="#3B3148" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M3 -6Q6 -10 9 -6" stroke="#3B3148" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-5 2Q0 8 5 2" stroke="#D95B72" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="-6" cy="-6" r="2.6" fill="#3B3148" />
          <circle cx="6" cy="-6" r="2.6" fill="#3B3148" />
          <path d="M-3 2Q0 5 3 2" stroke="#8C6D79" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      <circle cx="0" cy="-1.5" r="2.2" fill="#F28FA4" />
      <ellipse cx="-10" cy="-1" rx="3.5" ry="2" fill="#F9B4C2" opacity="0.75" />
      <ellipse cx="10" cy="-1" rx="3.5" ry="2" fill="#F9B4C2" opacity="0.75" />
    </g>
  );
}

function WhiteKitten({ cx, cy, playful = false }: { cx: number; cy: number; playful?: boolean }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <ellipse cx="0" cy="30" rx="26" ry="5" fill="#6F6588" opacity="0.16" />
      {/* Tail */}
      <path
        d={playful ? 'M18 18C34 10 38 -4 29 -9' : 'M18 20C33 20 35 6 26 4'}
        stroke="#FFFFFF"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <ellipse cx="0" cy="15" rx="20" ry="14" fill="#FFFFFF" stroke="#DDD6EA" strokeWidth="2" />
      {/* Ears */}
      <path d="M-15 -8L-19 -24L-4 -15Z" fill="#FFFFFF" stroke="#DDD6EA" strokeWidth="2" />
      <path d="M15 -8L19 -24L4 -15Z" fill="#FFFFFF" stroke="#DDD6EA" strokeWidth="2" />
      <path d="M-14 -10L-16 -20L-7 -14Z" fill="#FAD" opacity="0.65" />
      <path d="M14 -10L16 -20L7 -14Z" fill="#FAD" opacity="0.65" />
      {/* Head */}
      <ellipse cx="0" cy="-4" rx="18" ry="15" fill="#FFFFFF" stroke="#DDD6EA" strokeWidth="2" />
      <circle cx="-6.5" cy="-5" r="2.5" fill="#3B3148" />
      <circle cx="6.5" cy="-5" r="2.5" fill="#3B3148" />
      <polygon points="0,-1 -2.5,-3 2.5,-3" fill="#F28FA4" />
      <path d="M-4 2Q0 5 4 2" stroke="#6E5A7A" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M-14 -3L-23 -5M-14 0L-23 1M14 -3L23 -5M14 0L23 1" stroke="#B7AEC8" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function BrownDog({
  cx,
  cy,
  scale = 1,
  running = false,
  barking = false,
}: {
  cx: number;
  cy: number;
  scale?: number;
  running?: boolean;
  barking?: boolean;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx="0" cy="30" rx="28" ry="5" fill="#4A7A4C" opacity="0.2" />
      {/* Tail */}
      <path
        d={running ? 'M-22 8Q-38 -2 -34 -14' : 'M-20 12Q-34 2 -28 -10'}
        stroke="#A2673B"
        strokeWidth="6.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Legs */}
      {running ? (
        <>
          <path d="M-14 22L-26 30M14 22L28 28" stroke="#8C5630" strokeWidth="6" strokeLinecap="round" />
          <path d="M-6 22L-14 31M8 22L18 31" stroke="#A2673B" strokeWidth="6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <rect x="-15" y="18" width="6.5" height="14" rx="3" fill="#8C5630" />
          <rect x="-4" y="19" width="6.5" height="14" rx="3" fill="#A2673B" />
          <rect x="8" y="19" width="6.5" height="14" rx="3" fill="#A2673B" />
        </>
      )}
      {/* Body */}
      <ellipse cx="0" cy="13" rx="23" ry="14" fill="#B57647" />
      <ellipse cx="5" cy="15" rx="12" ry="8" fill="#E3B58D" opacity="0.7" />
      {/* Head & Floppy Ears */}
      <ellipse cx="18" cy="-4" rx="15" ry="14" fill="#B57647" />
      <ellipse cx="8" cy="-2" rx="5.5" ry="11" transform="rotate(14 8 -2)" fill="#7D4A27" />
      <ellipse cx="28" cy="-2" rx="5" ry="10" transform="rotate(-12 28 -2)" fill="#7D4A27" />
      {/* Snout & Face */}
      <ellipse cx="22" cy="1" rx="8" ry="6" fill="#F0CCA8" />
      <circle cx="15" cy="-7" r="2.4" fill="#2E2532" />
      <circle cx="23" cy="-7" r="2.4" fill="#2E2532" />
      <ellipse cx="24" cy="-1.5" rx="3.2" ry="2.3" fill="#3B2820" />
      {barking ? (
        <ellipse cx="23" cy="4" rx="3.5" ry="3" fill="#D94E5A" />
      ) : (
        <path d="M19 3Q23 6.5 27 3" stroke="#5A3A29" strokeWidth="2" strokeLinecap="round" fill="none" />
      )}
    </g>
  );
}

function ParkTree({ cx, cy, scale = 1 }: { cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <rect x="-9" y="10" width="18" height="44" rx="5" fill="#8D5B3C" />
      <circle cx="-18" cy="2" r="22" fill="#5CC465" />
      <circle cx="18" cy="4" r="21" fill="#4EB558" />
      <circle cx="0" cy="-14" r="26" fill="#6BD174" />
    </g>
  );
}

function PrettyFlower({ cx, cy, petalColor = '#FF7EB6' }: { cx: number; cy: number; petalColor?: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <path d="M0 4V22" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="-5" cy="14" rx="5" ry="2.5" transform="rotate(-25 -5 14)" fill="#66BB6A" />
      <circle cx="0" cy="-6" r="5.5" fill={petalColor} />
      <circle cx="6" cy="-1" r="5.5" fill={petalColor} />
      <circle cx="4" cy="6" r="5.5" fill={petalColor} />
      <circle cx="-4" cy="6" r="5.5" fill={petalColor} />
      <circle cx="-6" cy="-1" r="5.5" fill={petalColor} />
      <circle cx="0" cy="0" r="4.5" fill="#FFD54F" />
    </g>
  );
}

function SmilingPerson({
  cx,
  cy,
  shirtColor,
  hairColor = '#4A3525',
  scale = 1,
}: {
  cx: number;
  cy: number;
  shirtColor: string;
  hairColor?: string;
  scale?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <rect x="-13" y="8" width="26" height="28" rx="10" fill={shirtColor} />
      <circle cx="0" cy="-6" r="13" fill="#FFD9B8" />
      <path d="M-13 -8C-12 -20 12 -20 13 -8C7 -12 -7 -12 -13 -8Z" fill={hairColor} />
      <circle cx="-4.5" cy="-6" r="1.9" fill="#3B3148" />
      <circle cx="4.5" cy="-6" r="1.9" fill="#3B3148" />
      <path d="M-4 0Q0 4 4 0" stroke="#C75C71" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

function renderScene(sceneId: LessonSceneId) {
  switch (sceneId) {
    // -------- Lesson 1: The Magic Apple --------
    case 'l1_001_p1':
      return (
        <>
          <rect width="360" height="140" fill="#EAF6FF" />
          <circle cx="56" cy="34" r="18" fill="#FFE27A" />
          <ellipse cx="290" cy="34" rx="28" ry="11" fill="#FFFFFF" opacity="0.9" />
          <path d="M0 98Q110 72 220 92T360 88V140H0Z" fill="#9BD98C" />
          <path d="M0 112Q160 94 360 110V140H0Z" fill="#77C36B" />
          {/* Storybook badge */}
          <g transform="translate(56 84)">
            <rect x="-34" y="-18" width="68" height="36" rx="10" fill="#FFF8E6" stroke="#E5CE9B" strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7C5E2A">Long ago</text>
          </g>
          <RedApple cx={196} cy={76} scale={1.05} />
        </>
      );
    case 'l1_001_p2':
      return (
        <>
          <rect width="360" height="140" fill="#FFF8EC" />
          <path d="M0 112H360V140H0Z" fill="#BDE5A8" />
          {/* Small normal apple */}
          <RedApple cx={82} cy={88} scale={0.58} />
          <text x="82" y="128" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7A7388">small</text>
          {/* Comparison arrow */}
          <path d="M126 84H168M160 76L170 84L160 92" stroke="#7560C4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Big shiny magic apple */}
          <circle cx="242" cy="72" r="52" fill="#FFEAA0" opacity="0.45" />
          <RedApple cx={242} cy={72} scale={1.32} shiny />
          <text x="242" y="131" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#C93B4B">VERY BIG &amp; SHINY!</text>
        </>
      );
    case 'l1_001_p3':
      return (
        <>
          <rect width="360" height="140" fill="#EDF8FF" />
          <path d="M0 100Q180 82 360 102V140H0Z" fill="#8CD07E" />
          <CuteRabbit cx={112} cy={76} />
          {/* Dotted sightline showing "found!" */}
          <path d="M134 70Q178 58 214 70" stroke="#7560C4" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round" />
          <circle cx="174" cy="52" r="13" fill="#FFF6D6" stroke="#E8C766" strokeWidth="1.8" />
          <text x="174" y="57" textAnchor="middle" fontSize="13" fontWeight="800" fill="#B56A1E">!</text>
          <RedApple cx={248} cy={78} scale={1.05} shiny />
        </>
      );
    case 'l1_001_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF3F6" />
          <path d="M0 104Q180 88 360 104V140H0Z" fill="#92D485" />
          <CuteRabbit cx={154} cy={76} happy />
          <RedApple cx={214} cy={82} scale={0.95} shiny />
          {/* Floating happy hearts */}
          <path d="M108 42C108 37 115 35 118 40C121 35 128 37 128 42C128 49 118 54 118 54C118 54 108 49 108 42Z" fill="#FF6B8B" />
          <path d="M244 36C244 32 250 30 252 34C254 30 260 32 260 36C260 42 252 46 252 46C252 46 244 42 244 36Z" fill="#FF8FA8" />
        </>
      );

    // -------- Lesson 2: A Little Cat --------
    case 'l1_002_p1':
      return (
        <>
          <rect width="360" height="140" fill="#F6F2FF" />
          <ellipse cx="180" cy="112" rx="116" ry="18" fill="#E6DEFA" />
          <WhiteKitten cx={180} cy={78} />
          <rect x="230" y="34" width="84" height="28" rx="14" fill="#FFFFFF" stroke="#D7CCF2" strokeWidth="1.8" />
          <text x="272" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#6B56B8">meow~</text>
        </>
      );
    case 'l1_002_p2':
      return (
        <>
          <rect width="360" height="140" fill="#EEF6FF" />
          <WhiteKitten cx={122} cy={80} />
          <text x="200" y="78" textAnchor="middle" fontSize="18" fontWeight="800" fill="#7560C4">≈</text>
          {/* Fluffy soft cloud comparison */}
          <g transform="translate(264 74)">
            <circle cx="-18" cy="4" r="18" fill="#FFFFFF" />
            <circle cx="4" cy="-4" r="22" fill="#FFFFFF" />
            <circle cx="24" cy="5" r="16" fill="#FFFFFF" />
            <rect x="-20" y="4" width="46" height="18" fill="#FFFFFF" />
            <text x="3" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#5A769E">white &amp; soft</text>
          </g>
        </>
      );
    case 'l1_002_p3':
      return (
        <>
          <rect width="360" height="140" fill="#FFF9EE" />
          <path d="M0 108H360V140H0Z" fill="#F2E4C9" />
          <WhiteKitten cx={136} cy={78} playful />
          {/* Bouncing striped ball */}
          <path d="M182 96Q204 58 228 84" stroke="#FF8B4D" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
          <g transform="translate(236 88)">
            <circle cx="0" cy="0" r="19" fill="#FF6B9D" />
            <path d="M-16 -9Q0 4 16 -9M-16 9Q0 -4 16 9" stroke="#FFE066" strokeWidth="3.5" fill="none" />
          </g>
        </>
      );
    case 'l1_002_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF1F5" />
          <path
            d="M180 124C180 124 106 86 106 46C106 25 125 14 145 20C160 24 172 35 180 46C188 35 200 24 215 20C235 14 254 25 254 46C254 86 180 124 180 124Z"
            fill="#FFD4E0"
          />
          <WhiteKitten cx={180} cy={76} />
        </>
      );

    // -------- Lesson 3: Colors --------
    case 'l1_003_p1':
      return (
        <>
          <rect width="360" height="140" fill="#56AEFF" />
          <ellipse cx="92" cy="48" rx="34" ry="14" fill="#FFFFFF" opacity="0.92" />
          <ellipse cx="268" cy="38" rx="40" ry="15" fill="#FFFFFF" opacity="0.88" />
          <rect x="122" y="76" width="116" height="36" rx="18" fill="#FFFFFF" />
          <circle cx="144" cy="94" r="10" fill="#2A8BF2" />
          <text x="192" y="99" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E6FD0">BLUE SKY</text>
        </>
      );
    case 'l1_003_p2':
      return (
        <>
          <rect width="360" height="140" fill="#E9F9EC" />
          <path d="M0 78Q180 62 360 78V140H0Z" fill="#52C468" />
          <path d="M48 82L40 54M56 82L62 50M148 76L142 48M158 76L166 52M276 80L270 52M286 80L294 56" stroke="#2F9E48" strokeWidth="4" strokeLinecap="round" />
          <rect x="114" y="88" width="132" height="34" rx="17" fill="#FFFFFF" />
          <circle cx="136" cy="105" r="10" fill="#37B24D" />
          <text x="190" y="110" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#237B34">GREEN GRASS</text>
        </>
      );
    case 'l1_003_p3':
      return (
        <>
          <rect width="360" height="140" fill="#FFF9DB" />
          <g transform="translate(116 70)">
            <circle cx="0" cy="0" r="34" fill="#FFD43B" />
            <path d="M0 -48V-40M0 40V48M-48 0H-40M40 0H48M-34 -34L-28 -28M28 28L34 34M34 -34L28 -28M-28 28L-34 34" stroke="#FAB005" strokeWidth="4" strokeLinecap="round" />
            <circle cx="-10" cy="-4" r="3" fill="#5C4400" />
            <circle cx="10" cy="-4" r="3" fill="#5C4400" />
            <path d="M-9 8Q0 16 9 8" stroke="#5C4400" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </g>
          <rect x="184" y="53" width="138" height="36" rx="18" fill="#FFFFFF" stroke="#F5D778" strokeWidth="2" />
          <circle cx="206" cy="71" r="10" fill="#FFD43B" />
          <text x="262" y="76" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#B87D00">YELLOW SUN</text>
        </>
      );
    case 'l1_003_p4':
      return (
        <>
          <rect width="360" height="140" fill="#F7F5FF" />
          <path d="M66 124A114 114 0 0 1 294 124" stroke="#FF6B6B" strokeWidth="12" fill="none" />
          <path d="M80 124A100 100 0 0 1 280 124" stroke="#FFD43B" strokeWidth="12" fill="none" />
          <path d="M94 124A86 86 0 0 1 266 124" stroke="#51CF66" strokeWidth="12" fill="none" />
          <path d="M108 124A72 72 0 0 1 252 124" stroke="#4DABF7" strokeWidth="12" fill="none" />
          <path d="M122 124A58 58 0 0 1 238 124" stroke="#9775FA" strokeWidth="12" fill="none" />
        </>
      );

    // -------- Lesson 4: My Family --------
    case 'l1_004_p1':
      return (
        <>
          <rect width="360" height="140" fill="#FFF7EE" />
          {/* Cozy home roof */}
          <path d="M76 62L180 14L284 62" stroke="#E07A5F" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Dad, Child, Mom */}
          <circle cx="128" cy="72" r="18" fill="#FFD8BE" />
          <path d="M106 126C106 102 150 102 150 126Z" fill="#5B8DEF" />
          <circle cx="180" cy="84" r="14" fill="#FFD8BE" />
          <path d="M162 126C162 108 198 108 198 126Z" fill="#FFB74D" />
          <circle cx="232" cy="74" r="17" fill="#FFD8BE" />
          <path d="M210 126C210 103 254 103 254 126Z" fill="#FF7597" />
        </>
      );
    case 'l1_004_p2':
      return (
        <>
          <rect width="360" height="140" fill="#FFF2F6" />
          <g transform="translate(148 74)">
            <path d="M-24 -6C-26 -28 26 -28 24 -6L26 20H-26Z" fill="#5D4037" />
            <circle cx="0" cy="-2" r="19" fill="#FFD8BE" />
            <path d="M-8 -4Q-5 -7 -2 -4M2 -4Q5 -7 8 -4" stroke="#3B3148" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M-6 6Q0 12 6 6" stroke="#D95B72" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M-24 46C-24 23 24 23 24 46Z" fill="#FF7597" />
          </g>
          <path d="M214 58C214 51 224 48 228 55C232 48 242 51 242 58C242 68 228 76 228 76C228 76 214 68 214 58Z" fill="#FF6B8B" />
          <text x="228" y="98" textAnchor="middle" fontSize="13" fontWeight="800" fill="#C9426B">KIND</text>
        </>
      );
    case 'l1_004_p3':
      return (
        <>
          <rect width="360" height="140" fill="#EEF6FF" />
          <g transform="translate(150 74)">
            <circle cx="0" cy="-4" r="19" fill="#FFD8BE" />
            <path d="M-19 -10C-16 -27 16 -27 19 -10Z" fill="#3E2723" />
            <circle cx="-6" cy="-4" r="2.3" fill="#3B3148" />
            <circle cx="6" cy="-4" r="2.3" fill="#3B3148" />
            <path d="M-6 6Q0 11 6 6" stroke="#3B3148" strokeWidth="2.3" strokeLinecap="round" fill="none" />
            <path d="M-28 48C-28 22 28 22 28 48Z" fill="#4C7FE6" />
            {/* Strong flexed arm */}
            <path d="M24 28Q46 24 42 4" stroke="#FFD8BE" strokeWidth="10" strokeLinecap="round" fill="none" />
          </g>
          <text x="252" y="76" textAnchor="middle" fontSize="13" fontWeight="800" fill="#2B5EC2">STRONG!</text>
        </>
      );
    case 'l1_004_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF4F7" />
          <circle cx="180" cy="72" r="54" fill="#FFDCE6" />
          <circle cx="148" cy="72" r="15" fill="#FFD8BE" />
          <circle cx="180" cy="82" r="12" fill="#FFD8BE" />
          <circle cx="212" cy="72" r="15" fill="#FFD8BE" />
          <path d="M168 34C168 28 176 26 180 32C184 26 192 28 192 34C192 42 180 49 180 49C180 49 168 42 168 34Z" fill="#FF5C82" />
        </>
      );

    // -------- Lesson 5: Good Morning --------
    case 'l1_005_p1':
      return (
        <>
          <rect width="360" height="140" fill="#FFF3D6" />
          <circle cx="180" cy="78" r="34" fill="#FFB830" />
          <path d="M180 28V14M172 22L180 13L188 22" stroke="#E67700" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 98Q180 76 360 98V140H0Z" fill="#7BC47F" />
          <text x="256" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#D96B00">SUN IS UP!</text>
        </>
      );
    case 'l1_005_p2':
      return (
        <>
          <rect width="360" height="140" fill="#ECFAFF" />
          {/* Tooth + toothbrush */}
          <path
            d="M126 42C112 42 104 54 106 70C108 86 114 106 122 106C127 106 129 92 134 92C139 92 141 106 146 106C154 106 160 86 162 70C164 54 156 42 142 42C136 42 132 45 126 42Z"
            fill="#FFFFFF"
            stroke="#9AD0EC"
            strokeWidth="2.5"
          />
          <rect x="174" y="56" width="96" height="10" rx="5" fill="#7560C4" />
          <rect x="168" y="44" width="28" height="13" rx="3" fill="#FFFFFF" stroke="#B7D7EC" strokeWidth="1.5" />
          <circle cx="156" cy="48" r="6" fill="#FFFFFF" opacity="0.9" />
          <circle cx="166" cy="36" r="4.5" fill="#FFFFFF" opacity="0.9" />
        </>
      );
    case 'l1_005_p3':
      return (
        <>
          <rect width="360" height="140" fill="#FFF8EB" />
          {/* Breakfast plate with sunny egg + milk */}
          <ellipse cx="154" cy="84" rx="56" ry="34" fill="#FFFFFF" stroke="#E5D5BC" strokeWidth="3" />
          <ellipse cx="140" cy="84" rx="24" ry="17" fill="#FFFDF7" stroke="#EFE6D5" strokeWidth="1.5" />
          <circle cx="140" cy="84" r="10" fill="#FFB830" />
          <rect x="170" y="70" width="22" height="24" rx="5" fill="#D99B52" />
          <rect x="236" y="50" width="32" height="54" rx="6" fill="#FFFFFF" stroke="#BFD8EC" strokeWidth="2.5" />
          <text x="284" y="42" fontSize="13" fontWeight="800" fill="#E67700">YUMMY!</text>
        </>
      );
    case 'l1_005_p4':
      return (
        <>
          <rect width="360" height="140" fill="#EEF7FF" />
          <path d="M0 108H360V140H0Z" fill="#99D68C" />
          {/* Clock */}
          <circle cx="92" cy="64" r="24" fill="#FFFFFF" stroke="#7560C4" strokeWidth="3" />
          <path d="M92 64V50M92 64L103 64" stroke="#7560C4" strokeWidth="3" strokeLinecap="round" />
          <path d="M130 68H172M164 60L174 68L164 76" stroke="#7560C4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Schoolhouse */}
          <rect x="198" y="56" width="88" height="54" rx="4" fill="#FFF3D9" stroke="#E0B973" strokeWidth="2" />
          <polygon points="190,58 242,26 294,58" fill="#E85D5D" />
          <rect x="232" y="80" width="20" height="30" rx="3" fill="#7560C4" />
        </>
      );

    // -------- Lesson 6: Numbers --------
    case 'l1_006_p1':
      return (
        <>
          <rect width="360" height="140" fill="#FFF9F0" />
          {/* Box 1: 1 apple */}
          <rect x="34" y="20" width="132" height="100" rx="16" fill="#FFFFFF" stroke="#F0E2CE" strokeWidth="2" />
          <circle cx="58" cy="44" r="14" fill="#FFECEE" />
          <text x="58" y="49" textAnchor="middle" fontSize="15" fontWeight="800" fill="#D63B4B">1</text>
          <RedApple cx={112} cy={74} scale={0.72} />
          {/* Box 2: 2 oranges */}
          <rect x="194" y="20" width="132" height="100" rx="16" fill="#FFFFFF" stroke="#F0E2CE" strokeWidth="2" />
          <circle cx="218" cy="44" r="14" fill="#FFF2E0" />
          <text x="218" y="49" textAnchor="middle" fontSize="15" fontWeight="800" fill="#E67700">2</text>
          <circle cx="254" cy="78" r="17" fill="#FF922B" />
          <circle cx="294" cy="78" r="17" fill="#FF922B" />
          <circle cx="258" cy="60" r="3.5" fill="#51CF66" />
          <circle cx="298" cy="60" r="3.5" fill="#51CF66" />
        </>
      );
    case 'l1_006_p2':
      return (
        <>
          <rect width="360" height="140" fill="#F9F7FF" />
          {/* Box 3: 3 bananas */}
          <rect x="28" y="20" width="140" height="100" rx="16" fill="#FFFFFF" stroke="#E5DDF5" strokeWidth="2" />
          <circle cx="50" cy="42" r="13" fill="#FFF9DB" />
          <text x="50" y="47" textAnchor="middle" fontSize="14" fontWeight="800" fill="#C28A00">3</text>
          <path d="M76 92Q90 64 110 56" stroke="#FFD43B" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M98 96Q112 68 132 60" stroke="#FFD43B" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M120 100Q134 72 152 64" stroke="#FFD43B" strokeWidth="9" strokeLinecap="round" fill="none" />
          {/* Box 4: 4 grapes */}
          <rect x="192" y="20" width="140" height="100" rx="16" fill="#FFFFFF" stroke="#E5DDF5" strokeWidth="2" />
          <circle cx="214" cy="42" r="13" fill="#F3ECFF" />
          <text x="214" y="47" textAnchor="middle" fontSize="14" fontWeight="800" fill="#7560C4">4</text>
          <circle cx="252" cy="66" r="12" fill="#9775FA" />
          <circle cx="282" cy="66" r="12" fill="#9775FA" />
          <circle cx="252" cy="92" r="12" fill="#845EF7" />
          <circle cx="282" cy="92" r="12" fill="#845EF7" />
        </>
      );
    case 'l1_006_p3':
      return (
        <>
          <rect width="360" height="140" fill="#FFF4F6" />
          <rect x="36" y="22" width="288" height="96" rx="18" fill="#FFFFFF" stroke="#F5D3DA" strokeWidth="2" />
          {[0, 1, 2, 3, 4].map(i => {
            const x = 80 + i * 50;
            return (
              <g key={i} transform={`translate(${x} 68)`}>
                <path d="M0 -14C-11 -14 -14 0 -8 12C-4 19 4 19 8 12C14 0 11 -14 0 -14Z" fill="#F03E56" />
                <path d="M-7 -13L0 -8L7 -13L2 -17H-2Z" fill="#51CF66" />
                <circle cx="-3" cy="-2" r="1.2" fill="#FFE8CC" />
                <circle cx="3" cy="2" r="1.2" fill="#FFE8CC" />
                <text x="0" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill="#C92A42">
                  {i + 1}
                </text>
              </g>
            );
          })}
        </>
      );
    case 'l1_006_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF8EE" />
          {/* Fruit basket */}
          <RedApple cx={148} cy={66} scale={0.62} />
          <circle cx="182" cy="68" r="15" fill="#FF922B" />
          <circle cx="212" cy="70" r="12" fill="#9775FA" />
          <path d="M158 58Q184 38 214 54" stroke="#FFD43B" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M116 76H244L228 116H132Z" fill="#D99B52" />
          <path d="M128 92H232M134 104H226" stroke="#B57935" strokeWidth="2.5" />
        </>
      );

    // -------- Lesson 5 (🌟 Story Upgrade): Sunny Garden Picnic --------
    case 'l1_b01_p1':
      return (
        <>
          <rect width="360" height="140" fill="#BFE7FF" />
          <circle cx="300" cy="34" r="22" fill="#FFD43B" />
          <ellipse cx="92" cy="30" rx="28" ry="11" fill="#FFFFFF" opacity="0.92" />
          <path d="M0 98Q160 82 360 96V140H0Z" fill="#7FD172" />
          {/* Cozy house on left */}
          <rect x="28" y="54" width="58" height="46" rx="6" fill="#FFF6E8" stroke="#E0C39A" strokeWidth="2" />
          <polygon points="20,56 57,28 94,56" fill="#E86F5C" />
          <rect x="50" y="74" width="16" height="26" rx="3" fill="#B57945" />
          {/* Family stepping out together */}
          <SmilingPerson cx={154} cy={78} shirtColor="#FF8FA3" scale={0.85} />
          <SmilingPerson cx={196} cy={74} shirtColor="#5C9CE6" scale={0.95} />
          <SmilingPerson cx={234} cy={84} shirtColor="#FFB84D" scale={0.72} />
        </>
      );
    case 'l1_b01_p2':
      return (
        <>
          <rect width="360" height="140" fill="#D7F2FF" />
          <circle cx="48" cy="30" r="18" fill="#FFD43B" />
          <path d="M0 86Q180 72 360 88V140H0Z" fill="#6BCB63" />
          <SmilingPerson cx={92} cy={76} shirtColor="#FF8FA3" scale={0.92} />
          <SmilingPerson cx={152} cy={70} shirtColor="#4D8FE0" scale={1} />
          <SmilingPerson cx={206} cy={82} shirtColor="#FFB84D" scale={0.74} />
          <WhiteKitten cx={274} cy={90} playful />
        </>
      );
    case 'l1_b01_p3':
      return (
        <>
          <rect width="360" height="140" fill="#E6F7FF" />
          <path d="M0 92Q180 76 360 92V140H0Z" fill="#77CE6C" />
          <WhiteKitten cx={102} cy={86} playful />
          {/* Rolling colorful ball */}
          <circle cx="176" cy="100" r="15" fill="#FF6B6B" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M142 100H154" stroke="#FFF3BF" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
          <CuteRabbit cx={256} cy={84} happy />
        </>
      );
    case 'l1_b01_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF8E8" />
          <path d="M0 96Q180 82 360 96V140H0Z" fill="#82D476" />
          <CuteRabbit cx={136} cy={82} happy />
          <RedApple cx={218} cy={78} scale={1.15} shiny />
        </>
      );
    case 'l1_b01_p5':
      return (
        <>
          <rect width="360" height="140" fill="#E2F6FF" />
          <circle cx="318" cy="28" r="18" fill="#FFD43B" />
          <path d="M0 86Q180 74 360 86V140H0Z" fill="#73CA68" />
          {/* Checkered picnic mat */}
          <polygon points="74,106 286,106 306,132 54,132" fill="#FFF0F3" stroke="#F08C9E" strokeWidth="2.5" />
          <SmilingPerson cx={96} cy={76} shirtColor="#FF8FA3" scale={0.84} />
          <SmilingPerson cx={140} cy={72} shirtColor="#4D8FE0" scale={0.9} />
          <SmilingPerson cx={182} cy={80} shirtColor="#FFB84D" scale={0.72} />
          <RedApple cx={180} cy={112} scale={0.58} shiny />
          <WhiteKitten cx={230} cy={88} playful />
          <CuteRabbit cx={276} cy={84} happy />
        </>
      );

    // -------- Lesson 8: The Dog --------
    case 'l1_007_p1':
      return (
        <>
          <rect width="360" height="140" fill="#EAF7FF" />
          <path d="M0 96Q180 82 360 96V140H0Z" fill="#88D67C" />
          <SmilingPerson cx={94} cy={80} shirtColor="#5C9CE6" scale={0.86} />
          <BrownDog cx={228} cy={84} scale={1.05} />
        </>
      );
    case 'l1_007_p2':
      return (
        <>
          <rect width="360" height="140" fill="#FFF7EB" />
          <path d="M0 102H360V140H0Z" fill="#94DA88" />
          {/* Brown color swatch + Big dog */}
          <rect x="44" y="34" width="66" height="40" rx="12" fill="#B57647" stroke="#FFFFFF" strokeWidth="3" />
          <text x="77" y="59" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF">BROWN</text>
          <BrownDog cx={216} cy={76} scale={1.26} />
        </>
      );
    case 'l1_007_p3':
      return (
        <>
          <rect width="360" height="140" fill="#E6F8FF" />
          <path d="M0 98Q180 84 360 98V140H0Z" fill="#7ACC70" />
          {/* Speed lines */}
          <path d="M44 74H98M32 88H88M54 102H102" stroke="#5BC0F8" strokeWidth="4" strokeLinecap="round" />
          <BrownDog cx={210} cy={82} scale={1.12} running />
        </>
      );
    case 'l1_007_p4':
      return (
        <>
          <rect width="360" height="140" fill="#FFF5E9" />
          <path d="M0 98H360V140H0Z" fill="#86D47A" />
          <BrownDog cx={142} cy={84} scale={1.1} barking />
          {/* Speech bubble */}
          <rect x="202" y="28" width="122" height="46" rx="16" fill="#FFFFFF" stroke="#E5B887" strokeWidth="2.5" />
          <polygon points="202,58 186,68 208,68" fill="#FFFFFF" />
          <text x="263" y="56" textAnchor="middle" fontSize="15" fontWeight="800" fill="#8C4F27">Woof! Woof!</text>
        </>
      );

    // -------- Lesson 9: The Park --------
    case 'l1_008_p1':
      return (
        <>
          <rect width="360" height="140" fill="#DDF4FF" />
          <circle cx="52" cy="30" r="18" fill="#FFD43B" />
          <path d="M0 88Q180 74 360 88V140H0Z" fill="#77CB6D" />
          {/* Winding park path */}
          <path d="M135 140Q175 104 205 86H235Q212 108 195 140Z" fill="#F2D7A8" />
          <ParkTree cx={82} cy={58} scale={0.9} />
          <ParkTree cx={292} cy={56} scale={0.95} />
          <SmilingPerson cx={176} cy={88} shirtColor="#FF9248" scale={0.82} />
        </>
      );
    case 'l1_008_p2':
      return (
        <>
          <rect width="360" height="140" fill="#EEF9FF" />
          <path d="M0 94Q180 80 360 94V140H0Z" fill="#7DD172" />
          <PrettyFlower cx={86} cy={86} petalColor="#FF7EB6" />
          <PrettyFlower cx={148} cy={80} petalColor="#FFA94D" />
          <PrettyFlower cx={212} cy={84} petalColor="#B197FC" />
          <PrettyFlower cx={274} cy={82} petalColor="#FF6B8B" />
        </>
      );
    case 'l1_008_p3':
      return (
        <>
          <rect width="360" height="140" fill="#DFF5FF" />
          <path d="M0 100H360V140H0Z" fill="#72C667" />
          <ParkTree cx={96} cy={56} scale={1.12} />
          <ParkTree cx={188} cy={48} scale={1.25} />
          <ParkTree cx={278} cy={58} scale={1.08} />
        </>
      );
    case 'l1_008_p4':
      return (
        <>
          <rect width="360" height="140" fill="#E3F7FF" />
          <circle cx="314" cy="28" r="18" fill="#FFD43B" />
          <path d="M0 92Q180 78 360 92V140H0Z" fill="#74CA69" />
          <ParkTree cx={72} cy={56} scale={1.02} />
          <PrettyFlower cx={126} cy={94} petalColor="#FF7EB6" />
          <SmilingPerson cx={184} cy={80} shirtColor="#5C9CE6" scale={0.92} />
          <PrettyFlower cx={240} cy={94} petalColor="#FFA94D" />
          <ParkTree cx={296} cy={56} scale={1.02} />
        </>
      );

    // -------- Lesson 10 (🌟 Story Upgrade): Fun Day at the Park --------
    case 'l1_b02_p1':
      return (
        <>
          <rect width="360" height="140" fill="#FFF6E5" />
          <circle cx="52" cy="32" r="19" fill="#FFD43B" />
          {/* Breakfast plate */}
          <ellipse cx="136" cy="90" rx="34" ry="18" fill="#FFFFFF" stroke="#E4D3BE" strokeWidth="2.5" />
          <circle cx="130" cy="88" r="10" fill="#FFE066" />
          {/* Arrow to school building */}
          <path d="M184 82H214" stroke="#F08C4B" strokeWidth="4" strokeLinecap="round" />
          <rect x="234" y="48" width="88" height="62" rx="6" fill="#FFE3C2" stroke="#D9A875" strokeWidth="2" />
          <polygon points="226,50 278,24 330,50" fill="#E05A47" />
          <rect x="268" y="80" width="20" height="30" rx="3" fill="#6E8ECF" />
        </>
      );
    case 'l1_b02_p2':
      return (
        <>
          <rect width="360" height="140" fill="#E4F6FF" />
          <path d="M0 94Q180 80 360 94V140H0Z" fill="#77CC6C" />
          <SmilingPerson cx={116} cy={80} shirtColor="#FF9248" scale={0.88} />
          {/* Fruit basket */}
          <path d="M150 86H192L185 106H157Z" fill="#D4954A" />
          <circle cx="164" cy="83" r="6.5" fill="#E94B59" />
          <circle cx="177" cy="83" r="6.5" fill="#FF922B" />
          <ParkTree cx={278} cy={56} scale={1.05} />
        </>
      );
    case 'l1_b02_p3':
      return (
        <>
          <rect width="360" height="140" fill="#DFF5FF" />
          <path d="M0 94Q180 78 360 94V140H0Z" fill="#76CB6A" />
          <ParkTree cx={86} cy={52} scale={1.15} />
          <PrettyFlower cx={152} cy={92} petalColor="#FF7EB6" />
          <PrettyFlower cx={188} cy={90} petalColor="#B197FC" />
          <PrettyFlower cx={224} cy={92} petalColor="#FFA94D" />
          <ParkTree cx={284} cy={50} scale={1.18} />
        </>
      );
    case 'l1_b02_p4':
      return (
        <>
          <rect width="360" height="140" fill="#E5F7FF" />
          <path d="M0 96Q180 82 360 96V140H0Z" fill="#78CD6D" />
          <ParkTree cx={64} cy={56} scale={0.95} />
          <path d="M104 82H138M96 94H132" stroke="#5BC0F8" strokeWidth="3.5" strokeLinecap="round" />
          <BrownDog cx={196} cy={84} scale={1.06} running barking />
          <rect x="248" y="32" width="94" height="38" rx="13" fill="#FFFFFF" stroke="#E5B887" strokeWidth="2" />
          <text x="295" y="56" textAnchor="middle" fontSize="13" fontWeight="800" fill="#8C4F27">Woof! Woof!</text>
        </>
      );
    case 'l1_b02_p5':
      return (
        <>
          <rect width="360" height="140" fill="#E3F7FF" />
          <path d="M0 90Q180 78 360 90V140H0Z" fill="#72C867" />
          <ParkTree cx={74} cy={48} scale={1.22} />
          <SmilingPerson cx={128} cy={84} shirtColor="#5C9CE6" scale={0.82} />
          <BrownDog cx={292} cy={86} scale={0.94} />
          {/* Fruit counting mat: 1 apple, 2 oranges, 3 bananas */}
          <rect x="156" y="96" width="108" height="32" rx="10" fill="#FFFDF7" stroke="#E8C99B" strokeWidth="2" />
          <circle cx="174" cy="112" r="7.5" fill="#E94B59" />
          <circle cx="198" cy="112" r="7" fill="#FF922B" />
          <circle cx="214" cy="112" r="7" fill="#FF922B" />
          <path d="M232 117Q242 103 252 115" stroke="#FFD43B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M234 121Q244 108 254 119" stroke="#FCC419" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      );
    default:
      return null;
  }
}

export const LessonIllustration = memo<LessonIllustrationProps>(
  ({ sceneId, scene, captionEn, isActive = false }) => {
    const bespoke = renderScene(sceneId);
    return (
      <figure
        className={clsx(styles.figure, isActive && styles.figurePlaying)}
        data-testid={`scene-illustration-${sceneId}`}
      >
        <div className={styles.artworkWrap}>
          <svg
            className={styles.svg}
            viewBox="0 0 360 140"
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={captionEn}
          >
            {bespoke ?? (
              <DynamicStoryScene
                spec={scene ?? { backdrop: 'forest_day', primary: 'magic_book', effect: 'sparkles' }}
              />
            )}
          </svg>
        </div>
        <figcaption className={styles.caption}>
          <span className={styles.captionBadge}>PICTURE</span>
          <span>{captionEn}</span>
        </figcaption>
      </figure>
    );
  }
);

LessonIllustration.displayName = 'LessonIllustration';

export default LessonIllustration;
