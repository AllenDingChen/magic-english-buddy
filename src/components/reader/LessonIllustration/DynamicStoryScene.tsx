/**
 * Compositional picture-book vector scene renderer for L1–L7 stories.
 * Combines layered world backdrops, expressive vector characters/props,
 * atmospheric effects, and inline English callout badges (100% offline SVG).
 */

import type { SceneActor, SceneBackdrop, StorySceneSpec } from '@/data/lessonGuides/types';

function renderBackdrop(backdrop: SceneBackdrop) {
  switch (backdrop) {
    case 'forest_day':
      return (
        <>
          <rect width="360" height="140" fill="#DDF3FF" />
          <circle cx="312" cy="28" r="19" fill="#FFD43B" />
          <circle cx="52" cy="64" r="32" fill="#8CD47E" opacity="0.7" />
          <circle cx="314" cy="68" r="34" fill="#7EC970" opacity="0.75" />
          <path d="M0 94Q130 76 240 90T360 88V140H0Z" fill="#79CC6E" />
          <path d="M0 112Q180 98 360 112V140H0Z" fill="#5FB855" />
        </>
      );
    case 'forest_night':
      return (
        <>
          <rect width="360" height="140" fill="#1A2342" />
          <circle cx="300" cy="32" r="18" fill="#FFF3BF" />
          <circle cx="307" cy="28" r="15" fill="#1A2342" />
          <circle cx="64" cy="26" r="2" fill="#FFE066" />
          <circle cx="132" cy="20" r="2.4" fill="#FFE066" />
          <circle cx="218" cy="30" r="1.8" fill="#FFF9DB" />
          <path d="M0 96Q150 80 360 96V140H0Z" fill="#274046" />
        </>
      );
    case 'cozy_room':
      return (
        <>
          <rect width="360" height="102" fill="#FFF4E6" />
          <rect y="102" width="360" height="38" fill="#E6B98A" />
          <rect x="24" y="20" width="54" height="46" rx="6" fill="#D0EBFF" stroke="#D9A773" strokeWidth="3" />
          <line x1="51" y1="20" x2="51" y2="66" stroke="#D9A773" strokeWidth="2.5" />
          <line x1="24" y1="43" x2="78" y2="43" stroke="#D9A773" strokeWidth="2.5" />
          <ellipse cx="180" cy="120" rx="88" ry="12" fill="#FFD8A8" />
        </>
      );
    case 'valley_morning':
      return (
        <>
          <rect width="360" height="140" fill="#FFE8CC" />
          <circle cx="180" cy="52" r="26" fill="#FFD43B" opacity="0.85" />
          <polygon points="0,104 92,48 188,104" fill="#74B892" />
          <polygon points="150,104 262,42 360,104" fill="#5CA37D" />
          <path d="M0 98Q180 84 360 98V140H0Z" fill="#8CE08A" />
        </>
      );
    case 'rainbow_sky':
      return (
        <>
          <rect width="360" height="140" fill="#DFF4FF" />
          <path d="M56 108A124 88 0 0 1 304 108" stroke="#FF6B6B" strokeWidth="7" fill="none" opacity="0.85" />
          <path d="M64 108A116 80 0 0 1 296 108" stroke="#FFD43B" strokeWidth="7" fill="none" opacity="0.85" />
          <path d="M72 108A108 72 0 0 1 288 108" stroke="#51CF66" strokeWidth="7" fill="none" opacity="0.85" />
          <path d="M80 108A100 64 0 0 1 280 108" stroke="#4DABF7" strokeWidth="7" fill="none" opacity="0.85" />
          <path d="M0 102Q180 90 360 102V140H0Z" fill="#7BD172" />
        </>
      );
    case 'magic_garden':
      return (
        <>
          <rect width="360" height="140" fill="#F3E8FF" />
          <circle cx="52" cy="34" r="22" fill="#E5DBFF" />
          <circle cx="308" cy="38" r="26" fill="#D0BFFF" opacity="0.6" />
          <path d="M0 92Q180 76 360 92V140H0Z" fill="#6EC87A" />
          <circle cx="46" cy="96" r="6" fill="#FF85C0" />
          <circle cx="316" cy="96" r="6" fill="#FFD43B" />
          <circle cx="294" cy="104" r="5" fill="#74C0FC" />
        </>
      );
    case 'windy_hill':
      return (
        <>
          <rect width="360" height="140" fill="#CFEFFF" />
          <path d="M24 34Q78 22 126 36M196 26Q256 14 316 30" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.85" />
          <path d="M0 106Q140 64 360 98V140H0Z" fill="#7CD175" />
        </>
      );
    case 'snowy_cave':
      return (
        <>
          <rect width="360" height="140" fill="#DCEEFB" />
          <path d="M0 96Q180 84 360 96V140H0Z" fill="#F1F7FC" />
          <path d="M210 106C210 56 326 56 326 106Z" fill="#7B6B63" />
          <path d="M234 106C234 74 302 74 302 106Z" fill="#3D312C" />
          <circle cx="52" cy="30" r="3" fill="#FFFFFF" />
          <circle cx="116" cy="42" r="2.5" fill="#FFFFFF" />
          <circle cx="164" cy="24" r="3" fill="#FFFFFF" />
        </>
      );
    case 'sunny_farm':
      return (
        <>
          <rect width="360" height="140" fill="#E3F5FF" />
          <circle cx="310" cy="28" r="18" fill="#FFD43B" />
          <rect x="28" y="56" width="48" height="40" fill="#E05A47" />
          <polygon points="22,58 52,36 82,58" fill="#A63A2B" />
          <path d="M0 94Q180 82 360 94V140H0Z" fill="#88CE67" />
          <path d="M90 112H340M105 126H330" stroke="#6EB34F" strokeWidth="3" strokeLinecap="round" />
        </>
      );
    case 'moonlit_earth':
      return (
        <>
          <rect width="360" height="140" fill="#16203D" />
          <circle cx="96" cy="44" r="28" fill="#FFF3BF" />
          <circle cx="278" cy="126" r="56" fill="#339AF0" />
          <path d="M248 104Q272 94 294 110Q276 124 252 118Z" fill="#51CF66" />
        </>
      );
    case 'ocean_reef':
      return (
        <>
          <rect width="360" height="140" fill="#4CC9F0" />
          <path d="M0 24Q90 12 180 24T360 24V140H0Z" fill="#229ED9" opacity="0.65" />
          <path d="M0 108Q180 96 360 108V140H0Z" fill="#F6D799" />
          {/* Coral silhouettes */}
          <path d="M36 112C30 88 46 82 44 110M44 110C52 86 64 92 54 112" stroke="#FF6B8B" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M316 112C310 90 326 84 324 110" stroke="#B197FC" strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      );
    case 'deep_sea':
      return (
        <>
          <rect width="360" height="140" fill="#0B2545" />
          <rect y="36" width="360" height="104" fill="#081C36" opacity="0.7" />
          <path d="M0 112Q180 100 360 112V140H0Z" fill="#2A3D56" />
        </>
      );
    case 'ocean_storm':
      return (
        <>
          <rect width="360" height="140" fill="#3A4A5E" />
          <ellipse cx="90" cy="26" rx="46" ry="16" fill="#526175" />
          <ellipse cx="250" cy="24" rx="54" ry="18" fill="#465568" />
          <path d="M0 88Q45 68 90 88T180 88T270 88T360 88V140H0Z" fill="#1D5B8C" />
          <path d="M0 108Q60 92 120 108T240 108T360 108V140H0Z" fill="#144266" />
        </>
      );
    case 'rocky_coast':
      return (
        <>
          <rect width="360" height="140" fill="#1E3557" />
          <path d="M0 96H360V140H0Z" fill="#1B6CA8" />
          <polygon points="0,140 0,74 78,66 112,140" fill="#6C757D" />
        </>
      );
    case 'cloud_city':
      return (
        <>
          <rect width="360" height="140" fill="#BDE0FE" />
          <circle cx="308" cy="30" r="20" fill="#FFE066" />
          <ellipse cx="70" cy="112" rx="68" ry="24" fill="#FFFFFF" />
          <ellipse cx="184" cy="116" rx="82" ry="26" fill="#FFFDF9" />
          <ellipse cx="298" cy="112" rx="66" ry="24" fill="#FFFFFF" />
        </>
      );
    case 'golden_palace':
      return (
        <>
          <rect width="360" height="140" fill="#FFF3D6" />
          <rect x="34" y="42" width="38" height="62" rx="4" fill="#FFD43B" opacity="0.55" />
          <polygon points="30,42 53,22 76,42" fill="#FAB005" opacity="0.7" />
          <rect x="288" y="42" width="38" height="62" rx="4" fill="#FFD43B" opacity="0.55" />
          <polygon points="284,42 307,22 330,42" fill="#FAB005" opacity="0.7" />
          <ellipse cx="180" cy="120" rx="170" ry="24" fill="#FFFFFF" />
        </>
      );
    case 'starry_cosmos':
      return (
        <>
          <rect width="360" height="140" fill="#121638" />
          <circle cx="48" cy="28" r="2" fill="#FFE066" />
          <circle cx="104" cy="44" r="1.8" fill="#FFFFFF" />
          <circle cx="172" cy="22" r="2.5" fill="#FFE066" />
          <circle cx="246" cy="34" r="2" fill="#FFFFFF" />
          <circle cx="316" cy="24" r="2.2" fill="#FFE066" />
          <path d="M0 106Q180 88 360 106V140H0Z" fill="#252B5C" />
        </>
      );
    case 'milky_way':
      return (
        <>
          <rect width="360" height="140" fill="#0F102E" />
          <path d="M-10 116Q170 28 370 42" stroke="#7950F2" strokeWidth="28" opacity="0.32" fill="none" />
          <path d="M-10 116Q170 28 370 42" stroke="#F783AC" strokeWidth="12" opacity="0.3" fill="none" />
          <circle cx="72" cy="32" r="2.2" fill="#FFE066" />
          <circle cx="212" cy="26" r="2.4" fill="#74C0FC" />
          <circle cx="298" cy="78" r="9" fill="#FF922B" opacity="0.8" />
        </>
      );
    case 'clockwork_city':
      return (
        <>
          <rect width="360" height="140" fill="#F8EAD8" />
          <circle cx="58" cy="48" r="26" stroke="#D99B52" strokeWidth="7" strokeDasharray="8 5" fill="none" opacity="0.55" />
          <circle cx="306" cy="44" r="22" stroke="#C97E3A" strokeWidth="6" strokeDasharray="7 5" fill="none" opacity="0.55" />
          <rect y="102" width="360" height="38" fill="#D8B48E" />
        </>
      );
    case 'future_sky':
      return (
        <>
          <rect width="360" height="140" fill="#D8F3FF" />
          <rect x="34" y="42" width="30" height="64" rx="12" fill="#74C0FC" opacity="0.55" />
          <rect x="74" y="28" width="26" height="78" rx="10" fill="#4DABF7" opacity="0.5" />
          <rect x="286" y="34" width="34" height="72" rx="12" fill="#66D9E8" opacity="0.55" />
          <path d="M0 104Q180 94 360 104V140H0Z" fill="#A5D8FF" />
        </>
      );
    case 'crystal_origin':
      return (
        <>
          <rect width="360" height="140" fill="#1F1B4D" />
          <circle cx="180" cy="68" r="56" fill="#7950F2" opacity="0.24" />
          <circle cx="180" cy="68" r="34" fill="#F783AC" opacity="0.24" />
          <polygon points="36,112 52,66 68,112" fill="#66D9E8" opacity="0.45" />
          <polygon points="292,112 310,60 328,112" fill="#B197FC" opacity="0.45" />
          <path d="M0 108Q180 96 360 108V140H0Z" fill="#312A6E" />
        </>
      );
  }
}

function renderActor(actor: SceneActor, cx: number, cy: number, scale = 1) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {(() => {
        switch (actor) {
          case 'kid':
            return (
              <>
                <rect x="-13" y="8" width="26" height="26" rx="10" fill="#5C9CE6" />
                <circle cx="0" cy="-6" r="13" fill="#FFD8B8" />
                <path d="M-13 -8C-11 -20 11 -20 13 -8Z" fill="#4A3525" />
                <circle cx="-4.5" cy="-6" r="2" fill="#2E2532" />
                <circle cx="4.5" cy="-6" r="2" fill="#2E2532" />
                <path d="M-4 0Q0 4 4 0" stroke="#D65A6F" strokeWidth="2" strokeLinecap="round" fill="none" />
              </>
            );
          case 'family':
            return (
              <>
                <rect x="-32" y="6" width="20" height="26" rx="8" fill="#4D8FE0" />
                <circle cx="-22" cy="-6" r="10" fill="#FFD8B8" />
                <rect x="-8" y="8" width="18" height="24" rx="8" fill="#FF8FA3" />
                <circle cx="1" cy="-4" r="9.5" fill="#FFD8B8" />
                <rect x="14" y="14" width="16" height="18" rx="7" fill="#FFB84D" />
                <circle cx="22" cy="4" r="8" fill="#FFD8B8" />
              </>
            );
          case 'toy_car':
            return (
              <>
                <path d="M-28 8H28L22 -8H-16Z" fill="#FA5252" />
                <rect x="-32" y="6" width="64" height="16" rx="7" fill="#E03131" />
                <rect x="-12" y="-5" width="24" height="10" rx="3" fill="#D0EBFF" />
                <circle cx="-18" cy="22" r="8" fill="#2B2D42" />
                <circle cx="18" cy="22" r="8" fill="#2B2D42" />
                <circle cx="-18" cy="22" r="3.5" fill="#EDF2F4" />
                <circle cx="18" cy="22" r="3.5" fill="#EDF2F4" />
              </>
            );
          case 'teddy_bear':
            return (
              <>
                <circle cx="-13" cy="-18" r="7" fill="#B57647" />
                <circle cx="13" cy="-18" r="7" fill="#B57647" />
                <ellipse cx="0" cy="14" rx="18" ry="16" fill="#C68652" />
                <circle cx="0" cy="-6" r="15" fill="#C68652" />
                <ellipse cx="0" cy="-2" rx="7" ry="5.5" fill="#F3D5B5" />
                <circle cx="-5" cy="-8" r="2.2" fill="#2E2532" />
                <circle cx="5" cy="-8" r="2.2" fill="#2E2532" />
                <circle cx="0" cy="-4" r="2.4" fill="#4A2F1D" />
              </>
            );
          case 'moon_stars':
            return (
              <>
                <circle cx="-4" cy="0" r="22" fill="#FFE066" />
                <circle cx="6" cy="-6" r="18" fill="#1A2342" />
                <path d="M22 -14L25 -7L32 -4L25 -1L22 6L19 -1L12 -4L19 -7Z" fill="#FFF3BF" />
                <circle cx="-26" cy="-16" r="3" fill="#FFF3BF" />
              </>
            );
          case 'owl':
            return (
              <>
                <ellipse cx="0" cy="8" rx="20" ry="22" fill="#9C6644" />
                <ellipse cx="0" cy="13" rx="13" ry="14" fill="#E6CCB2" />
                <polygon points="-16,-10 -20,-22 -8,-14" fill="#7F5539" />
                <polygon points="16,-10 20,-22 8,-14" fill="#7F5539" />
                <circle cx="-7" cy="-4" r="7" fill="#FFF9DB" />
                <circle cx="7" cy="-4" r="7" fill="#FFF9DB" />
                <circle cx="-7" cy="-4" r="3.2" fill="#2B2D42" />
                <circle cx="7" cy="-4" r="3.2" fill="#2B2D42" />
                <polygon points="0,0 -4,6 4,6" fill="#FFA94D" />
              </>
            );
          case 'singing_bird':
            return (
              <>
                <ellipse cx="0" cy="6" rx="19" ry="14" fill="#4DABF7" />
                <circle cx="12" cy="-6" r="11" fill="#74C0FC" />
                <polygon points="22,-7 31,-3 22,1" fill="#FFA94D" />
                <circle cx="15" cy="-8" r="2.2" fill="#1D2733" />
                <path d="M-8 4Q-2 14 8 8" stroke="#228BE6" strokeWidth="4" strokeLinecap="round" fill="none" />
              </>
            );
          case 'kitten':
          case 'cat':
            return (
              <>
                <ellipse cx="0" cy="12" rx="18" ry="13" fill={actor === 'kitten' ? '#FFFDF9' : '#FFA94D'} stroke="#E4D4C8" strokeWidth="1.5" />
                <polygon points="-13,-8 -17,-22 -4,-13" fill={actor === 'kitten' ? '#FFFDF9' : '#FFA94D'} />
                <polygon points="13,-8 17,-22 4,-13" fill={actor === 'kitten' ? '#FFFDF9' : '#FFA94D'} />
                <circle cx="0" cy="-4" r="14" fill={actor === 'kitten' ? '#FFFDF9' : '#FFA94D'} stroke="#E4D4C8" strokeWidth="1.5" />
                <circle cx="-5" cy="-5" r="2.2" fill="#2E2532" />
                <circle cx="5" cy="-5" r="2.2" fill="#2E2532" />
                <circle cx="0" cy="-1" r="2" fill="#F06595" />
              </>
            );
          case 'mouse':
            return (
              <>
                <circle cx="-11" cy="-12" r="8" fill="#ADB5BD" />
                <circle cx="11" cy="-12" r="8" fill="#ADB5BD" />
                <circle cx="-11" cy="-12" r="4.5" fill="#F8C2CC" />
                <circle cx="11" cy="-12" r="4.5" fill="#F8C2CC" />
                <ellipse cx="0" cy="12" rx="15" ry="12" fill="#CED4DA" />
                <circle cx="0" cy="-2" r="11" fill="#CED4DA" />
                <circle cx="-4" cy="-3" r="2" fill="#212529" />
                <circle cx="4" cy="-3" r="2" fill="#212529" />
                <circle cx="0" cy="2" r="2.2" fill="#F06595" />
              </>
            );
          case 'dog':
            return (
              <>
                <ellipse cx="0" cy="12" rx="20" ry="13" fill="#B57647" />
                <circle cx="14" cy="-4" r="12" fill="#B57647" />
                <ellipse cx="6" cy="-2" rx="4.5" ry="9" fill="#7D4A27" />
                <circle cx="17" cy="-6" r="2.2" fill="#212529" />
                <circle cx="23" cy="-2" r="2.5" fill="#3B2820" />
              </>
            );
          case 'frog_fish':
            return (
              <>
                <ellipse cx="-12" cy="6" rx="14" ry="10" fill="#51CF66" />
                <circle cx="-18" cy="-4" r="4.5" fill="#51CF66" />
                <circle cx="-6" cy="-4" r="4.5" fill="#51CF66" />
                <circle cx="-18" cy="-4" r="2" fill="#212529" />
                <circle cx="-6" cy="-4" r="2" fill="#212529" />
                <ellipse cx="18" cy="10" rx="13" ry="8" fill="#FF922B" />
                <polygon points="30,10 38,4 38,16" fill="#FF922B" />
                <circle cx="12" cy="8" r="1.8" fill="#212529" />
              </>
            );
          case 'bear':
            return (
              <>
                <circle cx="-14" cy="-16" r="7" fill="#7F5539" />
                <circle cx="14" cy="-16" r="7" fill="#7F5539" />
                <ellipse cx="0" cy="13" rx="22" ry="17" fill="#8D5B3C" />
                <circle cx="0" cy="-4" r="16" fill="#8D5B3C" />
                <ellipse cx="0" cy="1" rx="7" ry="5" fill="#DDB892" />
                <path d="M-7 -6Q-4 -3 -1 -6M2 -6Q5 -3 8 -6" stroke="#2E2532" strokeWidth="2" strokeLinecap="round" fill="none" />
              </>
            );
          case 'farmer':
            return (
              <>
                <rect x="-14" y="8" width="28" height="26" rx="9" fill="#37B24D" />
                <circle cx="0" cy="-5" r="12" fill="#FFD8B8" />
                <ellipse cx="0" cy="-15" rx="20" ry="4.5" fill="#F0B429" />
                <rect x="-11" y="-23" width="22" height="9" rx="4" fill="#F0B429" />
                <circle cx="-4" cy="-5" r="2" fill="#2E2532" />
                <circle cx="4" cy="-5" r="2" fill="#2E2532" />
              </>
            );
          case 'princess':
          case 'king_queen':
            return (
              <>
                <path d="M-16 32L-10 6H10L16 32Z" fill="#F783AC" />
                <circle cx="0" cy="-5" r="12" fill="#FFD8B8" />
                <polygon points="-9,-15 -5,-24 0,-17 5,-24 9,-15" fill="#FFD43B" />
                <circle cx="-4" cy="-5" r="2" fill="#2E2532" />
                <circle cx="4" cy="-5" r="2" fill="#2E2532" />
                <path d="M-3 1Q0 4 3 1" stroke="#D6336C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </>
            );
          case 'spirit':
          case 'light_orb':
            return (
              <>
                <circle cx="0" cy="2" r="26" fill="#74C0FC" opacity="0.28" />
                <circle cx="0" cy="2" r="17" fill="#E7F5FF" />
                <circle cx="-5" cy="0" r="2.2" fill="#1971C2" />
                <circle cx="5" cy="0" r="2.2" fill="#1971C2" />
                <path d="M-4 6Q0 9 4 6" stroke="#1971C2" strokeWidth="1.8" strokeLinecap="round" fill="none" />
              </>
            );
          case 'mermaid':
            return (
              <>
                <path d="M-4 12Q4 28 20 24L28 30L24 18Z" fill="#20C997" />
                <rect x="-10" y="2" width="20" height="16" rx="8" fill="#63E6BE" />
                <path d="M-14 -8C-20 8 -14 18 -8 12" stroke="#FFD43B" strokeWidth="7" strokeLinecap="round" fill="none" />
                <circle cx="0" cy="-7" r="11" fill="#FFD8B8" />
                <circle cx="-4" cy="-7" r="1.9" fill="#2E2532" />
                <circle cx="4" cy="-7" r="1.9" fill="#2E2532" />
              </>
            );
          case 'dolphin':
            return (
              <>
                <path d="M-26 10C-16 -14 16 -14 26 4C14 6 -6 12 -22 22Z" fill="#74C0FC" />
                <polygon points="-2,-10 4,-20 9,-8" fill="#4DABF7" />
                <polygon points="-24,20 -34,15 -30,27" fill="#4DABF7" />
                <circle cx="16" cy="-1" r="2.2" fill="#1B263B" />
              </>
            );
          case 'whale':
            return (
              <>
                <ellipse cx="-2" cy="8" rx="30" ry="17" fill="#339AF0" />
                <path d="M-28 8L-40 -2L-36 16Z" fill="#228BE6" />
                <path d="M8 -10Q6 -22 0 -25M8 -10Q12 -22 18 -25" stroke="#D0EBFF" strokeWidth="3" strokeLinecap="round" fill="none" />
                <circle cx="16" cy="5" r="2.4" fill="#0B2545" />
              </>
            );
          case 'starfish':
            return (
              <polygon
                points="0,-22 6,-7 22,-6 10,4 14,20 0,11 -14,20 -10,4 -22,-6 -6,-7"
                fill="#FF922B"
                stroke="#FFD8A8"
                strokeWidth="2"
              />
            );
          case 'turtle':
            return (
              <>
                <ellipse cx="0" cy="8" rx="22" ry="15" fill="#2F9E44" />
                <circle cx="24" cy="4" r="8" fill="#69DB7C" />
                <circle cx="26" cy="2" r="1.8" fill="#1B4332" />
                <ellipse cx="-12" cy="22" rx="6" ry="4" fill="#69DB7C" />
                <ellipse cx="12" cy="22" rx="6" ry="4" fill="#69DB7C" />
              </>
            );
          case 'octopus':
            return (
              <>
                <circle cx="0" cy="-2" r="16" fill="#F06595" />
                <path d="M-16 10Q-24 24 -14 26M-6 12Q-10 26 -2 26M6 12Q10 26 2 26M16 10Q24 24 14 26" stroke="#F06595" strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cx="-5" cy="-4" r="2.3" fill="#212529" />
                <circle cx="5" cy="-4" r="2.3" fill="#212529" />
              </>
            );
          case 'ship':
            return (
              <>
                <polygon points="-28,8 28,8 18,24 -18,24" fill="#8D5B3C" />
                <line x1="0" y1="-22" x2="0" y2="8" stroke="#5C3A21" strokeWidth="3" />
                <polygon points="0,-20 20,-4 0,-4" fill="#FFF9DB" />
              </>
            );
          case 'lighthouse':
            return (
              <>
                <polygon points="-12,28 -7,-16 7,-16 12,28" fill="#FFFFFF" stroke="#E03131" strokeWidth="2" />
                <rect x="-9" y="-2" width="18" height="8" fill="#E03131" />
                <rect x="-8" y="-24" width="16" height="8" fill="#FFD43B" />
                <polygon points="8,-20 46,-32 46,-8" fill="#FFF3BF" opacity="0.55" />
              </>
            );
          case 'submarine':
            return (
              <>
                <ellipse cx="0" cy="8" rx="26" ry="13" fill="#FFD43B" />
                <rect x="-6" y="-12" width="12" height="10" rx="3" fill="#FAB005" />
                <circle cx="-8" cy="8" r="5" fill="#74C0FC" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="8" cy="8" r="5" fill="#74C0FC" stroke="#FFFFFF" strokeWidth="2" />
              </>
            );
          case 'dragon':
            return (
              <>
                <path d="M-24 4Q-8 -22 8 -4Q24 -22 30 4Z" fill="#91A7FF" opacity="0.85" />
                <ellipse cx="0" cy="10" rx="20" ry="12" fill="#748FFC" />
                <circle cx="18" cy="-4" r="10" fill="#748FFC" />
                <circle cx="21" cy="-6" r="2.2" fill="#FFF9DB" />
              </>
            );
          case 'knight':
            return (
              <>
                <rect x="-12" y="6" width="24" height="26" rx="8" fill="#ADB5BD" />
                <circle cx="0" cy="-6" r="12" fill="#CED4DA" />
                <rect x="-7" y="-9" width="14" height="5" rx="2" fill="#495057" />
                <line x1="20" y1="-16" x2="20" y2="20" stroke="#FFD43B" strokeWidth="4" strokeLinecap="round" />
              </>
            );
          case 'kite':
            return (
              <>
                <polygon points="0,-22 16,0 0,22 -16,0" fill="#FF6B6B" stroke="#FFD43B" strokeWidth="2" />
                <path d="M0 22Q-8 32 4 38" stroke="#4DABF7" strokeWidth="2.5" fill="none" />
              </>
            );
          case 'fox':
            return (
              <>
                <ellipse cx="0" cy="12" rx="18" ry="12" fill="#F76707" />
                <polygon points="-14,-6 -18,-22 -4,-12" fill="#F76707" />
                <polygon points="14,-6 18,-22 4,-12" fill="#F76707" />
                <polygon points="-14,-4 14,-4 0,10" fill="#F76707" />
                <circle cx="-5" cy="-4" r="2" fill="#212529" />
                <circle cx="5" cy="-4" r="2" fill="#212529" />
                <circle cx="0" cy="9" r="2.4" fill="#212529" />
              </>
            );
          case 'grapes':
            return (
              <>
                <path d="M0 -22V-12" stroke="#2F9E44" strokeWidth="3" />
                <circle cx="-8" cy="-8" r="7" fill="#845EF7" />
                <circle cx="8" cy="-8" r="7" fill="#845EF7" />
                <circle cx="-12" cy="4" r="7" fill="#7950F2" />
                <circle cx="0" cy="4" r="7" fill="#7950F2" />
                <circle cx="12" cy="4" r="7" fill="#7950F2" />
                <circle cx="-5" cy="15" r="7" fill="#6741D9" />
                <circle cx="6" cy="15" r="7" fill="#6741D9" />
              </>
            );
          case 'hare':
            return (
              <>
                <ellipse cx="-6" cy="-24" rx="4.5" ry="14" fill="#F8F9FA" stroke="#DEE2E6" strokeWidth="1.5" />
                <ellipse cx="6" cy="-24" rx="4.5" ry="14" fill="#F8F9FA" stroke="#DEE2E6" strokeWidth="1.5" />
                <ellipse cx="0" cy="12" rx="16" ry="13" fill="#F8F9FA" stroke="#DEE2E6" strokeWidth="1.5" />
                <circle cx="0" cy="-4" r="12" fill="#F8F9FA" stroke="#DEE2E6" strokeWidth="1.5" />
                <circle cx="-4" cy="-5" r="2" fill="#212529" />
                <circle cx="4" cy="-5" r="2" fill="#212529" />
              </>
            );
          case 'spaceship':
            return (
              <>
                <ellipse cx="0" cy="2" rx="14" ry="24" fill="#F8F9FA" stroke="#4DABF7" strokeWidth="2" />
                <polygon points="0,-24 -10,-10 10,-10" fill="#FA5252" />
                <polygon points="-14,12 -24,24 -10,20" fill="#FA5252" />
                <polygon points="14,12 24,24 10,20" fill="#FA5252" />
                <circle cx="0" cy="0" r="6" fill="#74C0FC" />
              </>
            );
          case 'inventor':
            return (
              <>
                <rect x="-13" y="8" width="26" height="26" rx="9" fill="#495057" />
                <circle cx="0" cy="-5" r="12" fill="#FFD8B8" />
                <circle cx="-4.5" cy="-5" r="4" stroke="#343A40" strokeWidth="1.8" fill="none" />
                <circle cx="4.5" cy="-5" r="4" stroke="#343A40" strokeWidth="1.8" fill="none" />
                <circle cx="22" cy="-12" r="8" fill="#FFE066" />
              </>
            );
          case 'clock_gear':
            return (
              <>
                <circle cx="0" cy="2" r="22" fill="#FFF9DB" stroke="#D99B52" strokeWidth="4" />
                <line x1="0" y1="2" x2="0" y2="-11" stroke="#5C3A21" strokeWidth="3" strokeLinecap="round" />
                <line x1="0" y1="2" x2="10" y2="6" stroke="#5C3A21" strokeWidth="3" strokeLinecap="round" />
              </>
            );
          case 'hourglass':
            return (
              <>
                <rect x="-16" y="-22" width="32" height="5" rx="2" fill="#B57935" />
                <rect x="-16" y="21" width="32" height="5" rx="2" fill="#B57935" />
                <polygon points="-13,-17 13,-17 2,2 -2,2" fill="#D0EBFF" opacity="0.8" />
                <polygon points="-2,2 2,2 13,21 -13,21" fill="#FFD43B" opacity="0.85" />
              </>
            );
          case 'train':
            return (
              <>
                <rect x="-26" y="-4" width="46" height="24" rx="5" fill="#E03131" />
                <rect x="4" y="-16" width="16" height="14" rx="3" fill="#343A40" />
                <circle cx="-14" cy="22" r="7" fill="#212529" />
                <circle cx="8" cy="22" r="7" fill="#212529" />
                <circle cx="-18" cy="-18" r="6" fill="#FFFFFF" opacity="0.8" />
              </>
            );
          case 'robot':
            return (
              <>
                <rect x="-15" y="6" width="30" height="24" rx="7" fill="#74C0FC" />
                <rect x="-13" y="-14" width="26" height="18" rx="6" fill="#A5D8FF" />
                <line x1="0" y1="-14" x2="0" y2="-22" stroke="#339AF0" strokeWidth="3" />
                <circle cx="0" cy="-23" r="3.5" fill="#FF6B6B" />
                <circle cx="-5" cy="-5" r="2.5" fill="#1864AB" />
                <circle cx="5" cy="-5" r="2.5" fill="#1864AB" />
              </>
            );
          case 'magic_book':
            return (
              <>
                <path d="M-24 14L-2 8V-14L-24 -8Z" fill="#FFF9DB" stroke="#D99B52" strokeWidth="2" />
                <path d="M24 14L2 8V-14L24 -8Z" fill="#FFF9DB" stroke="#D99B52" strokeWidth="2" />
                <circle cx="0" cy="-20" r="5" fill="#FFE066" />
              </>
            );
          case 'medal_trophy':
            return (
              <>
                <path d="M-14 -14H14L10 6H-10Z" fill="#FFD43B" />
                <rect x="-5" y="6" width="10" height="10" fill="#FAB005" />
                <rect x="-12" y="16" width="24" height="5" rx="2" fill="#E67700" />
              </>
            );
          case 'treasure_chest':
            return (
              <>
                <rect x="-22" y="-2" width="44" height="24" rx="4" fill="#A2673B" stroke="#FFD43B" strokeWidth="2.5" />
                <path d="M-22 -2Q0 -16 22 -2Z" fill="#B57647" stroke="#FFD43B" strokeWidth="2.5" />
                <circle cx="0" cy="6" r="4" fill="#FFD43B" />
              </>
            );
          case 'mirror':
            return (
              <>
                <ellipse cx="0" cy="2" rx="16" ry="22" fill="#D0EBFF" stroke="#FFD43B" strokeWidth="4" />
                <line x1="-8" y1="-8" x2="4" y2="-16" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              </>
            );
          case 'pearl_shell':
            return (
              <>
                <ellipse cx="0" cy="14" rx="22" ry="10" fill="#F8C2CC" />
                <path d="M-22 8Q0 -16 22 8Z" fill="#FAA2C1" />
                <circle cx="0" cy="8" r="7.5" fill="#FFFDF9" />
              </>
            );
        }
      })()}
    </g>
  );
}

function renderEffect(effect?: StorySceneSpec['effect']) {
  switch (effect) {
    case 'sparkles':
      return (
        <g fill="#FFE066">
          <path d="M180 24L183 31L190 34L183 37L180 44L177 37L170 34L177 31Z" />
          <circle cx="146" cy="46" r="3" />
          <circle cx="214" cy="42" r="2.5" />
        </g>
      );
    case 'music':
      return (
        <g fill="#FF6B8B" fontSize="18" fontWeight="800">
          <text x="164" y="42">♪</text>
          <text x="192" y="32">♫</text>
        </g>
      );
    case 'wind':
      return (
        <path
          d="M126 52Q178 38 228 52M138 68Q186 56 234 68"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.82"
        />
      );
    case 'rain':
      return (
        <g stroke="#74C0FC" strokeWidth="2.2" strokeLinecap="round" opacity="0.75">
          <line x1="92" y1="22" x2="84" y2="38" />
          <line x1="154" y1="18" x2="146" y2="34" />
          <line x1="216" y1="22" x2="208" y2="38" />
          <line x1="278" y1="18" x2="270" y2="34" />
        </g>
      );
    case 'stars':
      return (
        <g fill="#FFF3BF">
          <circle cx="96" cy="28" r="2.5" />
          <circle cx="180" cy="20" r="3.2" />
          <circle cx="258" cy="30" r="2.5" />
        </g>
      );
    case 'bubbles':
      return (
        <g fill="none" stroke="#E7F5FF" strokeWidth="2" opacity="0.8">
          <circle cx="172" cy="58" r="5" />
          <circle cx="186" cy="40" r="7" />
          <circle cx="176" cy="24" r="3.5" />
        </g>
      );
    case 'light_rays':
      return (
        <g stroke="#FFF3BF" strokeWidth="3" opacity="0.45" strokeLinecap="round">
          <line x1="180" y1="12" x2="140" y2="62" />
          <line x1="180" y1="12" x2="180" y2="66" />
          <line x1="180" y1="12" x2="220" y2="62" />
        </g>
      );
    default:
      return null;
  }
}

export function DynamicStoryScene({ spec }: { spec: StorySceneSpec }) {
  const hasSecondary = Boolean(spec.secondary);
  return (
    <>
      {renderBackdrop(spec.backdrop)}
      {renderEffect(spec.effect)}
      {renderActor(spec.primary, hasSecondary ? 118 : 180, 82, hasSecondary ? 1.02 : 1.12)}
      {spec.secondary && renderActor(spec.secondary, 244, 82, 0.98)}
      {spec.badgeEn && (
        <g transform="translate(180 22)">
          <rect
            x="-66"
            y="-12"
            width="132"
            height="22"
            rx="11"
            fill="#FFFFFF"
            opacity="0.92"
          />
          <text
            x="0"
            y="3"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="#3B3148"
          >
            {spec.badgeEn}
          </text>
        </g>
      )}
    </>
  );
}

export default DynamicStoryScene;
