import type { ParagraphVisualGuide } from './types';

/**
 * Curated picture-book visual guides for Level 3 (15 ocean stories, 55 paragraphs)
 * and Level 4 (13 cloud kingdom stories, 53 paragraphs) — 108 paragraphs total.
 */
export const l3l4ParagraphGuides: Record<string, ParagraphVisualGuide> = {
  // === l3_001: The Little Mermaid ===
  'l3_001:p1': {
    paragraphId: 'l3_001:p1',
    sceneId: 'l3_001_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'mermaid',
      secondary: 'frog_fish',
      badgeEn: 'Marina Home',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Marina swims deep under the shining ocean waves.',
    easyEnglish:
      'Far down under the bright ocean water lived a pretty mermaid named Marina.',
    visualCues: [
      { icon: '🌊', term: 'deep beneath', meaningEn: 'far down under the water' },
      { icon: '✨', term: 'shimmering waves', meaningEn: 'water shining with soft light' },
      { icon: '🧜‍♀️', term: 'mermaid', meaningEn: 'a sea girl with a fish tail' },
    ],
  },
  'l3_001:p2': {
    paragraphId: 'l3_001:p2',
    sceneId: 'l3_001_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'mermaid',
      secondary: 'light_orb',
      badgeEn: 'Golden Hair',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Marina’s long hair shines like warm gold sunbeams.',
    easyEnglish:
      'Her hair was very long and waved in the water. It shone bright like yellow sunlight.',
    visualCues: [
      { icon: '💛', term: 'flowing hair', meaningEn: 'long hair moving smoothly' },
      { icon: '✨', term: 'sparkled', meaningEn: 'shone with tiny bright flashes' },
      { icon: '☀️', term: 'golden sunlight', meaningEn: 'warm yellow light from the sun' },
    ],
  },
  'l3_001:p3': {
    paragraphId: 'l3_001:p3',
    sceneId: 'l3_001_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'mermaid',
      secondary: 'frog_fish',
      badgeEn: 'Reef Playtime',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Marina plays tag with little fish around the colorful reef.',
    easyEnglish:
      'Each day, Marina swam past the bright sea rocks and had fun with her fish pals.',
    visualCues: [
      { icon: '🪸', term: 'coral reef', meaningEn: 'colorful sea rocks full of life' },
      { icon: '🐠', term: 'fish friends', meaningEn: 'friendly fish she plays with' },
      { icon: '🏊‍♀️', term: 'swam through', meaningEn: 'moved smoothly right past' },
    ],
  },
  'l3_001:p4': {
    paragraphId: 'l3_001:p4',
    sceneId: 'l3_001_p4',
    scene: {
      backdrop: 'rocky_coast',
      primary: 'mermaid',
      secondary: 'singing_bird',
      badgeEn: 'Big Sky Dream',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Marina looks up at the bright sky above the waves.',
    easyEnglish:
      'She really hoped to visit and see the land and sky above the sea one day.',
    visualCues: [
      { icon: '💭', term: 'dreamed of', meaningEn: 'hoped for something special' },
      { icon: '🧭', term: 'exploring', meaningEn: 'going to see new places' },
      { icon: '🌤️', term: 'above the water', meaningEn: 'up in the air and on land' },
    ],
  },

  // === l3_002: The Clever Dolphin ===
  'l3_002:p1': {
    paragraphId: 'l3_002:p1',
    sceneId: 'l3_002_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'dolphin',
      badgeEn: 'Clever Danny',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Danny the smart dolphin glides across the bright blue sea.',
    easyEnglish:
      'A very smart dolphin named Danny lived in the shiny blue sea.',
    visualCues: [
      { icon: '✨', term: 'sparkling', meaningEn: 'shining with bright little lights' },
      { icon: '🧠', term: 'clever', meaningEn: 'quick to think and solve problems' },
      { icon: '🐬', term: 'dolphin', meaningEn: 'a friendly, smart sea animal' },
    ],
  },
  'l3_002:p2': {
    paragraphId: 'l3_002:p2',
    sceneId: 'l3_002_p2',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'dolphin',
      badgeEn: 'High Spin!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Danny leaps out of the sea and twirls smoothly in the sky.',
    easyEnglish:
      'Danny could leap high out of the water and twirl around in a smooth, pretty way.',
    visualCues: [
      { icon: '⤴️', term: 'jump very high', meaningEn: 'leap far up into the air' },
      { icon: '🌀', term: 'spin', meaningEn: 'turn round and round fast' },
      { icon: '🦢', term: 'gracefully', meaningEn: 'moving in a smooth, pretty way' },
    ],
  },
  'l3_002:p3': {
    paragraphId: 'l3_002:p3',
    sceneId: 'l3_002_p3',
    scene: {
      backdrop: 'deep_sea',
      primary: 'frog_fish',
      secondary: 'dolphin',
      badgeEn: 'Oh No! Net!',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A tiny fish is stuck inside a tangled rope net.',
    easyEnglish:
      'One day, a little fish got stuck in a net and could not swim out.',
    visualCues: [
      { icon: '🐟', term: 'small fish', meaningEn: 'a little swimmer in the sea' },
      { icon: '🕸️', term: 'trapped', meaningEn: 'stuck with no easy way out' },
      { icon: '🪢', term: 'fishing net', meaningEn: 'woven ropes used to catch fish' },
    ],
  },
  'l3_002:p4': {
    paragraphId: 'l3_002:p4',
    sceneId: 'l3_002_p4',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'dolphin',
      secondary: 'frog_fish',
      badgeEn: 'Fish Freed!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Danny nudges the net open with his nose so the fish can swim free.',
    easyEnglish:
      'Danny raced over to help! He poked the net open with his nose so the little fish could escape.',
    visualCues: [
      { icon: '💨', term: 'quickly swam', meaningEn: 'moved fast through the water' },
      { icon: '🐬', term: 'used his nose', meaningEn: 'pushed with his snout' },
      { icon: '🔓', term: 'push the net open', meaningEn: 'make a gap to get free' },
    ],
  },

  // === l3_003: The Coral Kingdom ===
  'l3_003:p1': {
    paragraphId: 'l3_003:p1',
    sceneId: 'l3_003_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'starfish',
      secondary: 'frog_fish',
      badgeEn: 'Coral Magic',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Bright pink, gold, and purple corals glow under the waves.',
    easyEnglish:
      'Under the sea, the coral reef was full of bright colors and felt like magic.',
    visualCues: [
      { icon: '🪸', term: 'coral reef', meaningEn: 'bright underwater coral garden' },
      { icon: '🌈', term: 'colorful', meaningEn: 'full of many bright colors' },
      { icon: '🪄', term: 'magical place', meaningEn: 'a spot full of wonder' },
    ],
  },
  'l3_003:p2': {
    paragraphId: 'l3_003:p2',
    sceneId: 'l3_003_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'octopus',
      secondary: 'turtle',
      badgeEn: 'Sea Home',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Lots of sea animals live happily among the coral towers.',
    easyEnglish:
      'Many kinds of sea animals lived together in this pretty underwater home.',
    visualCues: [
      { icon: '🐙', term: 'creatures', meaningEn: 'living animals big and small' },
      { icon: '👑', term: 'kingdom', meaningEn: 'a big, special shared land' },
      { icon: '🏡', term: 'called ... their home', meaningEn: 'lived there safely' },
    ],
  },
  'l3_003:p3': {
    paragraphId: 'l3_003:p3',
    sceneId: 'l3_003_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'starfish',
      badgeEn: 'Reef Neighbors',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Orange clownfish, purple sea stars, and green turtles share the reef.',
    easyEnglish:
      'You could see bright orange fish, purple starfish, and green sea turtles swimming by.',
    visualCues: [
      { icon: '🐠', term: 'orange clownfish', meaningEn: 'small orange-and-white reef fish' },
      { icon: '⭐', term: 'purple sea stars', meaningEn: 'star-shaped sea animals' },
      { icon: '🐢', term: 'green turtles', meaningEn: 'gentle swimmers with hard shells' },
    ],
  },
  'l3_003:p4': {
    paragraphId: 'l3_003:p4',
    sceneId: 'l3_003_p4',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'frog_fish',
      badgeEn: 'Kind Friends',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'All the reef animals share and help one another in peace.',
    easyEnglish:
      'Nobody fought there. Everyone stayed kind and helped their neighbors every single day.',
    visualCues: [
      { icon: '🕊️', term: 'peacefully', meaningEn: 'calmly, without fighting' },
      { icon: '🤝', term: 'helped each other', meaningEn: 'took care of one another' },
    ],
  },

  // === l3_004: The Pearl Necklace ===
  'l3_004:p1': {
    paragraphId: 'l3_004:p1',
    sceneId: 'l3_004_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'pearl_shell',
      badgeEn: 'Quiet Shell',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A round shell rests peacefully on the deep ocean floor.',
    easyEnglish:
      'Way down on the sea floor, a shell animal called an oyster rested in the quiet water.',
    visualCues: [
      { icon: '🦪', term: 'oyster', meaningEn: 'a sea animal with two hard shells' },
      { icon: '🤫', term: 'quietly', meaningEn: 'making almost no sound' },
      { icon: '🌊', term: 'bottom of the sea', meaningEn: 'the sandy floor far underwater' },
    ],
  },
  'l3_004:p2': {
    paragraphId: 'l3_004:p2',
    sceneId: 'l3_004_p2',
    scene: {
      backdrop: 'deep_sea',
      primary: 'pearl_shell',
      secondary: 'light_orb',
      badgeEn: 'Glowing Pearl',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The shell opens slightly to show a glowing white pearl inside.',
    easyEnglish:
      'Tucked inside the shell sat a smooth white pearl shining with a gentle light.',
    visualCues: [
      { icon: '🤍', term: 'shiny white pearl', meaningEn: 'a smooth, round white gem' },
      { icon: '💡', term: 'glowed softly', meaningEn: 'shone with gentle, warm light' },
    ],
  },
  'l3_004:p3': {
    paragraphId: 'l3_004:p3',
    sceneId: 'l3_004_p3',
    scene: {
      backdrop: 'rocky_coast',
      primary: 'princess',
      secondary: 'pearl_shell',
      badgeEn: 'Pearl Necklace',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A young princess strings the round white pearl onto a necklace.',
    easyEnglish:
      'A young princess spotted the pearl and turned it into a pretty necklace to wear.',
    visualCues: [
      { icon: '👸', term: 'young princess', meaningEn: 'a king or queen’s daughter' },
      { icon: '📿', term: 'necklace', meaningEn: 'jewelry worn around the neck' },
    ],
  },
  'l3_004:p4': {
    paragraphId: 'l3_004:p4',
    sceneId: 'l3_004_p4',
    scene: {
      backdrop: 'golden_palace',
      primary: 'princess',
      secondary: 'pearl_shell',
      badgeEn: 'Ocean Memory',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Wearing her pearl necklace makes the princess think of the sea.',
    easyEnglish:
      'Whenever she wore the necklace, it helped her remember the big, amazing ocean.',
    visualCues: [
      { icon: '📿', term: 'wore the necklace', meaningEn: 'had it on around her neck' },
      { icon: '💭', term: 'reminded her of', meaningEn: 'made her think about' },
      { icon: '🌊', term: 'wonderful ocean', meaningEn: 'the amazing, beautiful sea' },
    ],
  },

  // === l3_005: The Whale Song ===
  'l3_005:p1': {
    paragraphId: 'l3_005:p1',
    sceneId: 'l3_005_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'whale',
      secondary: 'frog_fish',
      badgeEn: 'Giant Whale',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A huge blue whale glides past tiny fish in the open sea.',
    easyEnglish:
      'The blue whale was super huge — bigger than every other animal in the sea!',
    visualCues: [
      { icon: '🐋', term: 'enormous', meaningEn: 'super big, giant' },
      { icon: '🏆', term: 'largest animal', meaningEn: 'bigger than all the others' },
    ],
  },
  'l3_005:p2': {
    paragraphId: 'l3_005:p2',
    sceneId: 'l3_005_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'whale',
      badgeEn: 'Morning Song',
      effect: 'music',
    },
    sceneCaptionEn: 'Soft musical notes float out as the blue whale sings at dawn.',
    easyEnglish:
      'Each morning, the big whale sang a calm, pretty song under the water.',
    visualCues: [
      { icon: '🌅', term: 'every morning', meaningEn: 'at the start of each day' },
      { icon: '🎵', term: 'peaceful song', meaningEn: 'calm music that feels gentle' },
    ],
  },
  'l3_005:p3': {
    paragraphId: 'l3_005:p3',
    sceneId: 'l3_005_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'dolphin',
      badgeEn: 'Quiet Listen',
      effect: 'music',
    },
    sceneCaptionEn: 'Turtles and dolphins pause to enjoy the whale’s soft tune.',
    easyEnglish:
      'All the fish, turtles, and dolphins paused what they were doing to hear the soft tune.',
    visualCues: [
      { icon: '👂', term: 'stop and listen', meaningEn: 'pause quietly to hear' },
      { icon: '🎶', term: 'gentle melody', meaningEn: 'a soft, sweet musical tune' },
    ],
  },
  'l3_005:p4': {
    paragraphId: 'l3_005:p4',
    sceneId: 'l3_005_p4',
    scene: {
      backdrop: 'deep_sea',
      primary: 'whale',
      badgeEn: 'Far Across Sea',
      effect: 'music',
    },
    sceneCaptionEn: 'Ripples of whale music echo for miles through the deep water.',
    easyEnglish:
      'The whale’s music floated a long, long way through the deep blue sea.',
    visualCues: [
      { icon: '🌊', term: 'traveled far', meaningEn: 'went a very long distance' },
      { icon: '💙', term: 'deep blue waters', meaningEn: 'far down in the ocean' },
    ],
  },

  // === l3_006: The Starfish Wish ===
  'l3_006:p1': {
    paragraphId: 'l3_006:p1',
    sceneId: 'l3_006_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'starfish',
      badgeEn: 'Little Star',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A small orange starfish rests quietly on the soft sea sand.',
    easyEnglish:
      'A little orange starfish rested quietly on the sand at the bottom of the sea.',
    visualCues: [
      { icon: '⭐', term: 'tiny orange starfish', meaningEn: 'a small five-armed sea star' },
      { icon: '🏖️', term: 'sandy ocean floor', meaningEn: 'soft sand under the sea' },
    ],
  },
  'l3_006:p2': {
    paragraphId: 'l3_006:p2',
    sceneId: 'l3_006_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'starfish',
      secondary: 'frog_fish',
      badgeEn: 'Swim Fast Wish',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The starfish watches bright reef fish zoom past.',
    easyEnglish:
      'She watched the bright reef fish zoom around and wished she could swim fast too.',
    visualCues: [
      { icon: '🌠', term: 'wished', meaningEn: 'really hoped for something' },
      { icon: '🐠', term: 'tropical fish', meaningEn: 'bright fish from warm seas' },
    ],
  },
  'l3_006:p3': {
    paragraphId: 'l3_006:p3',
    sceneId: 'l3_006_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'starfish',
      badgeEn: 'You Are Special',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A kind sea turtle tells the starfish she is already wonderful.',
    easyEnglish:
      'Her kind turtle friend told her she did not need to change — being herself was already great!',
    visualCues: [
      { icon: '🐢', term: 'friend the turtle', meaningEn: 'her caring sea buddy' },
      { icon: '🌟', term: 'special just the way she was', meaningEn: 'wonderful by being herself' },
    ],
  },
  'l3_006:p4': {
    paragraphId: 'l3_006:p4',
    sceneId: 'l3_006_p4',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'starfish',
      secondary: 'turtle',
      badgeEn: 'Happy Heart',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The little starfish beams with a big, thankful smile.',
    easyEnglish:
      'That made the starfish smile! Her heart felt glad and thankful for her good friend.',
    visualCues: [
      { icon: '😊', term: 'truly happy', meaningEn: 'glad deep inside her heart' },
      { icon: '💛', term: 'grateful', meaningEn: 'thankful for something kind' },
    ],
  },

  // === l3_007: The Ocean Storm ===
  'l3_007:p1': {
    paragraphId: 'l3_007:p1',
    sceneId: 'l3_007_p1',
    scene: {
      backdrop: 'ocean_storm',
      primary: 'ship',
      badgeEn: 'Dark Clouds',
      effect: 'wind',
    },
    sceneCaptionEn: 'Heavy gray clouds roll in over the quiet sea.',
    easyEnglish:
      'The sea is usually quiet, but heavy dark clouds crowded together in the sky.',
    visualCues: [
      { icon: '🌩️', term: 'dark clouds gathered', meaningEn: 'storm clouds came together' },
      { icon: '🌊', term: 'usually calm', meaningEn: 'quiet and gentle most days' },
    ],
  },
  'l3_007:p2': {
    paragraphId: 'l3_007:p2',
    sceneId: 'l3_007_p2',
    scene: {
      backdrop: 'ocean_storm',
      primary: 'ship',
      badgeEn: 'Rough Waves!',
      effect: 'rain',
    },
    sceneCaptionEn: 'Fierce winds whip up tall, crashing ocean waves.',
    easyEnglish:
      'Hard winds blew across the water, making huge, wild waves that were not safe.',
    visualCues: [
      { icon: '💨', term: 'strong winds', meaningEn: 'fast, powerful moving air' },
      { icon: '🌊', term: 'rough and dangerous', meaningEn: 'wild and unsafe' },
    ],
  },
  'l3_007:p3': {
    paragraphId: 'l3_007:p3',
    sceneId: 'l3_007_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'frog_fish',
      secondary: 'turtle',
      badgeEn: 'Safe in Coral',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Little fish tuck themselves safely inside the coral caves.',
    easyEnglish:
      'Down below, the fish tucked into cozy coral spots to stay safe until the storm went away.',
    visualCues: [
      { icon: '🪸', term: 'hid in the coral reef', meaningEn: 'stayed safe inside coral caves' },
      { icon: '⏳', term: 'until the storm passed', meaningEn: 'waiting till bad weather left' },
    ],
  },
  'l3_007:p4': {
    paragraphId: 'l3_007:p4',
    sceneId: 'l3_007_p4',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'dolphin',
      secondary: 'frog_fish',
      badgeEn: 'Sunny Calm',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Warm sunshine returns and the ocean sparkles peacefully.',
    easyEnglish:
      'Soon the bright sun shone again, and the sea turned gentle and pretty once more.',
    visualCues: [
      { icon: '☀️', term: 'sun came out', meaningEn: 'sunlight shone after clouds left' },
      { icon: '🌈', term: 'calm and beautiful', meaningEn: 'still, safe, and lovely' },
    ],
  },

  // === l3_008: The Friendly Octopus ===
  'l3_008:p1': {
    paragraphId: 'l3_008:p1',
    sceneId: 'l3_008_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'octopus',
      badgeEn: 'Eight Arms!',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Oscar waves his eight bendy arms in the water.',
    easyEnglish:
      'Oscar the octopus had eight long arms that could bend and wiggle easily.',
    visualCues: [
      { icon: '🐙', term: 'eight ... tentacles', meaningEn: 'an octopus’s eight long arms' },
      { icon: '〰️', term: 'flexible', meaningEn: 'easy to bend and twist' },
    ],
  },
  'l3_008:p2': {
    paragraphId: 'l3_008:p2',
    sceneId: 'l3_008_p2',
    scene: {
      backdrop: 'rocky_coast',
      primary: 'octopus',
      badgeEn: 'Color Match',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Oscar changes his skin color to blend right in with sea rocks.',
    easyEnglish:
      'Oscar could switch the color of his skin so he looked just like the rocks next to him!',
    visualCues: [
      { icon: '🎨', term: 'change his color', meaningEn: 'turn his skin a new color' },
      { icon: '🪨', term: 'match the rocks', meaningEn: 'look the same as nearby stones' },
    ],
  },
  'l3_008:p3': {
    paragraphId: 'l3_008:p3',
    sceneId: 'l3_008_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'octopus',
      secondary: 'frog_fish',
      badgeEn: 'Way Home',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Oscar points his arms to guide lost little fish back home.',
    easyEnglish:
      'Whenever little sea animals got lost, Oscar happily guided them back to their homes.',
    visualCues: [
      { icon: '🧭', term: 'find their way home', meaningEn: 'get back to where they live' },
      { icon: '🐠', term: 'sea creatures', meaningEn: 'animals living in the ocean' },
    ],
  },
  'l3_008:p4': {
    paragraphId: 'l3_008:p4',
    sceneId: 'l3_008_p4',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'octopus',
      secondary: 'starfish',
      badgeEn: 'Loved by All',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Sea friends gather around smiling Oscar.',
    easyEnglish:
      'All the animals in the sea liked Oscar a lot because he had such a caring heart.',
    visualCues: [
      { icon: '💖', term: 'everyone ... loved Oscar', meaningEn: 'all sea pals cared for him' },
      { icon: '🤗', term: 'so kind', meaningEn: 'very friendly and helpful' },
    ],
  },

  // === l3_009: The Sunken Ship ===
  'l3_009:p1': {
    paragraphId: 'l3_009:p1',
    sceneId: 'l3_009_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'ship',
      badgeEn: 'Old Ship',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A very old wooden boat rests quietly on the deep seabed.',
    easyEnglish:
      'Down on the deep ocean floor rested a very old boat made of wood.',
    visualCues: [
      { icon: '⏳', term: 'ancient', meaningEn: 'from a very, very long time ago' },
      { icon: '🚢', term: 'wooden ship', meaningEn: 'a big boat built from wood' },
    ],
  },
  'l3_009:p2': {
    paragraphId: 'l3_009:p2',
    sceneId: 'l3_009_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'ship',
      secondary: 'frog_fish',
      badgeEn: 'Coral Deck',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Bright coral grows on the old ship while fish swim around it.',
    easyEnglish:
      'Bright coral grew all over the boat, and happy fish swam in and out of it.',
    visualCues: [
      { icon: '🪸', term: 'covered with ... coral', meaningEn: 'coral grew all over it' },
      { icon: '🐠', term: 'swimming fish', meaningEn: 'fish gliding through the water' },
    ],
  },
  'l3_009:p3': {
    paragraphId: 'l3_009:p3',
    sceneId: 'l3_009_p3',
    scene: {
      backdrop: 'deep_sea',
      primary: 'treasure_chest',
      secondary: 'submarine',
      badgeEn: 'Gold Found!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Divers find a chest bursting with shiny gold coins and gems.',
    easyEnglish:
      'Brave divers looked inside the boat and found shiny gold coins and sparkly jewels!',
    visualCues: [
      { icon: '🤿', term: 'explorers discovered', meaningEn: 'brave searchers found' },
      { icon: '🪙', term: 'golden coins and jewelry', meaningEn: 'shiny gold money and gems' },
    ],
  },
  'l3_009:p4': {
    paragraphId: 'l3_009:p4',
    sceneId: 'l3_009_p4',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'treasure_chest',
      secondary: 'octopus',
      badgeEn: 'Reef Treasure',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Octopuses and fish make a cozy home inside the treasure ship.',
    easyEnglish:
      'The old boat under the sea held real treasure and also gave sea animals a cozy house.',
    visualCues: [
      { icon: '⚓', term: 'sunken ship', meaningEn: 'a boat resting underwater' },
      { icon: '🏠', term: 'home for many creatures', meaningEn: 'a safe place for sea life' },
    ],
  },

  // === l3_010: The Light House ===
  'l3_010:p1': {
    paragraphId: 'l3_010:p1',
    sceneId: 'l3_010_p1',
    scene: {
      backdrop: 'rocky_coast',
      primary: 'lighthouse',
      badgeEn: 'Cliff Tower',
      effect: 'wind',
    },
    sceneCaptionEn: 'A tall white lighthouse stands high on rocks beside the waves.',
    easyEnglish:
      'High up on big sea rocks stood a tall white tower with a big lamp on top.',
    visualCues: [
      { icon: '🪨', term: 'rocky cliff', meaningEn: 'a tall, steep wall of rock' },
      { icon: '🗼', term: 'lighthouse', meaningEn: 'a tower with a lamp for boats' },
    ],
  },
  'l3_010:p2': {
    paragraphId: 'l3_010:p2',
    sceneId: 'l3_010_p2',
    scene: {
      backdrop: 'moonlit_earth',
      primary: 'lighthouse',
      secondary: 'ship',
      badgeEn: 'Guiding Beam',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A bright beam sweeps across the dark sea to guide passing boats.',
    easyEnglish:
      'Each night, its strong beam shone across the dark water to show boats the safe way.',
    visualCues: [
      { icon: '💡', term: 'bright light', meaningEn: 'a strong beam shining far' },
      { icon: '⛵', term: 'guided ships safely', meaningEn: 'showed boats how to avoid rocks' },
    ],
  },
  'l3_010:p3': {
    paragraphId: 'l3_010:p3',
    sceneId: 'l3_010_p3',
    scene: {
      backdrop: 'cozy_room',
      primary: 'farmer',
      secondary: 'lighthouse',
      badgeEn: 'Light Keeper',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A kind older keeper polishes and tends the great lighthouse lamp.',
    easyEnglish:
      'A kind older man lived in the tower and worked hard to keep the big lamp shining.',
    visualCues: [
      { icon: '👴', term: 'lighthouse keeper', meaningEn: 'the person who runs the tower' },
      { icon: '🕯️', term: 'cared for the light', meaningEn: 'kept the big lamp clean and lit' },
    ],
  },
  'l3_010:p4': {
    paragraphId: 'l3_010:p4',
    sceneId: 'l3_010_p4',
    scene: {
      backdrop: 'rocky_coast',
      primary: 'family',
      secondary: 'ship',
      badgeEn: 'Safe Return',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Happy sailors wave as their boat arrives home to their families.',
    easyEnglish:
      'Because he kept the lamp shining, boat workers made it back home safely to hug their families!',
    visualCues: [
      { icon: '🙌', term: 'thanks to him', meaningEn: 'because of his good help' },
      { icon: '⚓', term: 'sailors', meaningEn: 'people who work on boats' },
      { icon: '👨‍👩‍👧', term: 'returned home safely', meaningEn: 'got back without getting hurt' },
    ],
  },

  // === l3_b01: Ocean Quiz ===
  'l3_b01:p1': {
    paragraphId: 'l3_b01:p1',
    sceneId: 'l3_b01_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'dolphin',
      secondary: 'magic_book',
      badgeEn: 'Ocean Quiz!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A cheerful dolphin opens a glowing book of sea questions.',
    easyEnglish:
      'Time for a fun sea game! Let’s see how many cool facts you know about the ocean.',
    visualCues: [
      { icon: '❓', term: 'Ocean Quiz', meaningEn: 'a fun game of sea questions' },
      { icon: '🌊', term: 'about the sea', meaningEn: 'facts about ocean water and life' },
    ],
  },
  'l3_b01:p2': {
    paragraphId: 'l3_b01:p2',
    sceneId: 'l3_b01_p2',
    scene: {
      backdrop: 'deep_sea',
      primary: 'whale',
      secondary: 'octopus',
      badgeEn: 'Vast Ocean',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Whales, octopuses, and glowing fish fill the wide, deep ocean.',
    easyEnglish:
      'The sea is super wide and full of secrets! So many cool animals live inside it.',
    visualCues: [
      { icon: '🌏', term: 'vast and mysterious', meaningEn: 'super wide and full of secrets' },
      { icon: '🐠', term: 'countless amazing creatures', meaningEn: 'too many cool animals to count' },
    ],
  },

  // === l3_b02: Sea Creatures ===
  'l3_b02:p1': {
    paragraphId: 'l3_b02:p1',
    sceneId: 'l3_b02_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'whale',
      secondary: 'kid',
      badgeEn: 'Giant Whales',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A giant whale swims past as young explorers learn ocean facts.',
    easyEnglish:
      'Let’s meet ocean animals! Whales are bigger than any other animal in the whole world.',
    visualCues: [
      { icon: '📘', term: 'learn about', meaningEn: 'find out cool new facts' },
      { icon: '🐋', term: 'largest animals on Earth', meaningEn: 'biggest creatures in the world' },
    ],
  },
  'l3_b02:p2': {
    paragraphId: 'l3_b02:p2',
    sceneId: 'l3_b02_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'frog_fish',
      secondary: 'starfish',
      badgeEn: 'Cool Sea Life',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Soft jellyfish, tiny seahorses, and toothy sharks share the sea.',
    easyEnglish:
      'Jellyfish are squishy with zero bones, seahorses are tiny and sweet, and sharks have pointy teeth!',
    visualCues: [
      { icon: '🪼', term: 'no bones', meaningEn: 'soft and squishy all over' },
      { icon: '🐴', term: 'tiny and gentle', meaningEn: 'very small and calm' },
      { icon: '🦈', term: 'sharp teeth', meaningEn: 'pointy teeth for biting' },
    ],
  },

  // === l3_c01: Deep Dive ===
  'l3_c01:p1': {
    paragraphId: 'l3_c01:p1',
    sceneId: 'l3_c01_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'submarine',
      badgeEn: 'Deeper & Darker',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A yellow submarine sinks down where sunlight fades away.',
    easyEnglish:
      'Let’s go way down into the sea! The further down you go, the darker the water gets.',
    visualCues: [
      { icon: '🤿', term: 'dive into', meaningEn: 'swim or sink down underwater' },
      { icon: '🌑', term: 'darker as you go deeper', meaningEn: 'less sunlight reaches far down' },
    ],
  },
  'l3_c01:p2': {
    paragraphId: 'l3_c01:p2',
    sceneId: 'l3_c01_p2',
    scene: {
      backdrop: 'deep_sea',
      primary: 'frog_fish',
      secondary: 'light_orb',
      badgeEn: 'Glow Fish',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Unusual deep-sea fish shine like little lanterns in the dark.',
    easyEnglish:
      'Unusual animals live down there. Some fish even glow like little flashlights so they can see!',
    visualCues: [
      { icon: '🏮', term: 'create their own light', meaningEn: 'make their bodies glow' },
      { icon: '🌑', term: 'in the darkness', meaningEn: 'where there is no sunlight' },
    ],
  },
  'l3_c01:p3': {
    paragraphId: 'l3_c01:p3',
    sceneId: 'l3_c01_p3',
    scene: {
      backdrop: 'deep_sea',
      primary: 'submarine',
      secondary: 'octopus',
      badgeEn: 'Strong Sub!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A thick-walled deep-sea submarine beams its headlamp ahead.',
    easyEnglish:
      'All that heavy water pushes super hard down deep, so only extra-strong submarines can visit!',
    visualCues: [
      { icon: '💪', term: 'pressure is very strong', meaningEn: 'heavy water pushes hard' },
      { icon: '🚤', term: 'special submarines', meaningEn: 'extra-tough underwater boats' },
    ],
  },

  // === l3_c02: Coral Maze ===
  'l3_c02:p1': {
    paragraphId: 'l3_c02:p1',
    sceneId: 'l3_c02_p1',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'frog_fish',
      secondary: 'starfish',
      badgeEn: 'Coral City',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Twisting coral paths look like busy streets in a sea town.',
    easyEnglish:
      'Step into the coral puzzle! The bright reef has twisty paths just like a busy town underwater.',
    visualCues: [
      { icon: '🧩', term: 'coral maze', meaningEn: 'twisty paths between corals' },
      { icon: '🏙️', term: 'underwater city', meaningEn: 'a busy sea town for fish' },
    ],
  },
  'l3_c02:p2': {
    paragraphId: 'l3_c02:p2',
    sceneId: 'l3_c02_p2',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'dolphin',
      secondary: 'frog_fish',
      badgeEn: 'Left & Right',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Swimmers turn left by purple coral and right by orange sea flowers.',
    easyEnglish:
      'Can you solve the path? Go left by the purple coral, then go right by the orange sea flower!',
    visualCues: [
      { icon: '⬅️', term: 'turn left', meaningEn: 'swim toward your left hand' },
      { icon: '➡️', term: 'turn right', meaningEn: 'swim toward your right hand' },
      { icon: '🧡', term: 'orange anemone', meaningEn: 'a soft sea creature like a flower' },
    ],
  },
  'l3_c02:p3': {
    paragraphId: 'l3_c02:p3',
    sceneId: 'l3_c02_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'starfish',
      badgeEn: 'Gentle Hands',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Swimmers look closely without touching the delicate living coral.',
    easyEnglish:
      'Watch out and keep your hands back! Coral breaks easily and grows super slowly over many years.',
    visualCues: [
      { icon: '🙌', term: 'do not touch', meaningEn: 'look with eyes, not hands' },
      { icon: '🫧', term: 'fragile', meaningEn: 'easy to break or hurt' },
      { icon: '⏳', term: 'many years to grow', meaningEn: 'grows very, very slowly' },
    ],
  },

  // === l3_boss: Ocean Guardian ===
  'l3_boss:p1': {
    paragraphId: 'l3_boss:p1',
    sceneId: 'l3_boss_p1',
    scene: {
      backdrop: 'deep_sea',
      primary: 'turtle',
      secondary: 'light_orb',
      badgeEn: 'Sea Guardian',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A grand, glowing sea turtle rests in the deepest shining water.',
    easyEnglish:
      'Way down in the deepest part of the Shining Sea lives the Ocean Guardian — a grand, super old turtle.',
    visualCues: [
      { icon: '🛡️', term: 'Ocean Guardian', meaningEn: 'the wise protector of the sea' },
      { icon: '🐢', term: 'magnificent ancient turtle', meaningEn: 'a grand, very old sea turtle' },
    ],
  },
  'l3_boss:p2': {
    paragraphId: 'l3_boss:p2',
    sceneId: 'l3_boss_p2',
    scene: {
      backdrop: 'deep_sea',
      primary: 'turtle',
      badgeEn: '1000 Years Old',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Glowing ocean designs swirl across the wise turtle’s shell.',
    easyEnglish:
      'She is more than one thousand years old, and pretty designs cover her big hard shell.',
    visualCues: [
      { icon: '🕰️', term: 'over a thousand years', meaningEn: 'more than 1,000 years old' },
      { icon: '🐚', term: 'beautiful patterns', meaningEn: 'pretty shapes on her shell' },
    ],
  },
  'l3_boss:p3': {
    paragraphId: 'l3_boss:p3',
    sceneId: 'l3_boss_p3',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'turtle',
      secondary: 'kid',
      badgeEn: 'Brave Swimmer',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'The giant turtle speaks kindly to the young ocean explorer.',
    easyEnglish:
      'She greets you warmly because you swam bravely through wild water and were kind to sea animals.',
    visualCues: [
      { icon: '🧭', term: 'young explorer', meaningEn: 'a brave kid discovering new places' },
      { icon: '🌊', term: 'dangerous waters', meaningEn: 'wild, tricky parts of the sea' },
    ],
  },
  'l3_boss:p4': {
    paragraphId: 'l3_boss:p4',
    sceneId: 'l3_boss_p4',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'turtle',
      secondary: 'medal_trophy',
      badgeEn: 'Rise to Clouds!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Golden beams lift upward from the sea toward the high clouds.',
    easyEnglish:
      'Your kind heart and brave spirit made her proud! Now you get to fly high up above the clouds.',
    visualCues: [
      { icon: '🦁', term: 'kindness and courage', meaningEn: 'being caring and brave' },
      { icon: '☁️', term: 'rise above the clouds', meaningEn: 'fly high up into the sky' },
    ],
  },
  'l3_boss:p5': {
    paragraphId: 'l3_boss:p5',
    sceneId: 'l3_boss_p5',
    scene: {
      backdrop: 'cloud_city',
      primary: 'kid',
      secondary: 'turtle',
      badgeEn: 'To Cloud City!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Warm sea breezes lift the explorer up toward glowing Cloud City.',
    easyEnglish:
      'Cloud City is waiting up in the sky for you! Gentle sea breezes will lift you safely all the way there.',
    visualCues: [
      { icon: '🏰', term: 'Cloud City awaits', meaningEn: 'the sky town is ready for you' },
      { icon: '🌬️', term: 'ocean winds carry you', meaningEn: 'sea breezes lift you up safely' },
    ],
  },

  // === l4_001: The Cloud Princess ===
  'l4_001:p1': {
    paragraphId: 'l4_001:p1',
    sceneId: 'l4_001_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'princess',
      badgeEn: 'Cloud Towers',
      effect: 'wind',
    },
    sceneCaptionEn: 'Fluffy white towers and bridges float high above mountain peaks.',
    easyEnglish:
      'Way up above the tall mountains floated a grand city built completely out of fluffy clouds!',
    visualCues: [
      { icon: '🏔️', term: 'high above the mountains', meaningEn: 'floating far up in the sky' },
      { icon: '☁️', term: 'made entirely of clouds', meaningEn: 'built all from soft white clouds' },
    ],
  },
  'l4_001:p2': {
    paragraphId: 'l4_001:p2',
    sceneId: 'l4_001_p2',
    scene: {
      backdrop: 'golden_palace',
      primary: 'princess',
      secondary: 'family',
      badgeEn: 'Princess Luna',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Princess Luna smiles beside her loving royal family in the sky.',
    easyEnglish:
      'Princess Luna lived there with her mom and dad. She was born on the sunniest summer day.',
    visualCues: [
      { icon: '👸', term: 'Princess Luna', meaningEn: 'the young princess of Cloud City' },
      { icon: '☀️', term: 'brightest day of summer', meaningEn: 'the sunniest warm day of the year' },
    ],
  },
  'l4_001:p3': {
    paragraphId: 'l4_001:p3',
    sceneId: 'l4_001_p3',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'princess',
      secondary: 'light_orb',
      badgeEn: 'Sunrise Brush',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Luna sweeps a glowing brush across the dawn sky in pink and gold.',
    easyEnglish:
      'Each morning, Luna got out of bed and used a magic paintbrush to color the morning sky!',
    visualCues: [
      { icon: '🌅', term: 'paint the sunrise', meaningEn: 'color the early morning sky' },
      { icon: '🖌️', term: 'magical brush', meaningEn: 'a paintbrush with magic power' },
    ],
  },
  'l4_001:p4': {
    paragraphId: 'l4_001:p4',
    sceneId: 'l4_001_p4',
    scene: {
      backdrop: 'valley_morning',
      primary: 'family',
      secondary: 'princess',
      badgeEn: 'Secret Artist',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Families on the ground gaze up in wonder at Luna’s glowing sky.',
    easyEnglish:
      'People down on the ground loved the pretty morning sky, and they had no idea Luna painted it!',
    visualCues: [
      { icon: '🏘️', term: 'people below', meaningEn: 'folks living down on the ground' },
      { icon: '🤔', term: 'always wondered', meaningEn: 'kept asking themselves why' },
    ],
  },

  // === l4_002: The Golden Palace ===
  'l4_002:p1': {
    paragraphId: 'l4_002:p1',
    sceneId: 'l4_002_p1',
    scene: {
      backdrop: 'golden_palace',
      primary: 'king_queen',
      badgeEn: 'Golden Palace',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A grand palace of shining gold rises in the middle of Cloud City.',
    easyEnglish:
      'Right in the middle of Cloud City stood a huge gold castle built hundreds of years ago.',
    visualCues: [
      { icon: '🏰', term: 'golden palace', meaningEn: 'a grand royal home shining gold' },
      { icon: '🕰️', term: 'centuries ago', meaningEn: 'hundreds of years in the past' },
    ],
  },
  'l4_002:p2': {
    paragraphId: 'l4_002:p2',
    sceneId: 'l4_002_p2',
    scene: {
      backdrop: 'golden_palace',
      primary: 'treasure_chest',
      secondary: 'moon_stars',
      badgeEn: 'Starry Gems',
      effect: 'stars',
    },
    sceneCaptionEn: 'Bright jewels along the palace walls twinkle like night stars.',
    easyEnglish:
      'Rare, shiny jewels covered the castle walls and twinkled like little stars in the dark.',
    visualCues: [
      { icon: '💎', term: 'precious gems', meaningEn: 'rare, shiny jewels' },
      { icon: '🌟', term: 'sparkled like stars', meaningEn: 'twinkled bright in the night' },
    ],
  },
  'l4_002:p3': {
    paragraphId: 'l4_002:p3',
    sceneId: 'l4_002_p3',
    scene: {
      backdrop: 'golden_palace',
      primary: 'king_queen',
      badgeEn: 'Wise King',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Kind King Alexander smiles warmly from his golden throne.',
    easyEnglish:
      'King Alexander had been the leader for fifty years! Everyone knew he was smart and caring.',
    visualCues: [
      { icon: '👑', term: 'ruled this kingdom', meaningEn: 'led and cared for the land' },
      { icon: '🦉', term: 'wisdom and kindness', meaningEn: 'smart choices and a caring heart' },
    ],
  },
  'l4_002:p4': {
    paragraphId: 'l4_002:p4',
    sceneId: 'l4_002_p4',
    scene: {
      backdrop: 'cloud_city',
      primary: 'king_queen',
      secondary: 'family',
      badgeEn: 'Big Party Soon',
      effect: 'music',
    },
    sceneCaptionEn: 'Banners and music get ready for tomorrow’s big royal party.',
    easyEnglish:
      'Tomorrow everyone will throw a big, happy party to thank the king for fifty peaceful years!',
    visualCues: [
      { icon: '🎉', term: 'grand celebration', meaningEn: 'a big, joyful party for all' },
      { icon: '🕊️', term: 'peaceful reign', meaningEn: 'calm, safe years as king' },
    ],
  },

  // === l4_003: The Sky Garden ===
  'l4_003:p1': {
    paragraphId: 'l4_003:p1',
    sceneId: 'l4_003_p1',
    scene: {
      backdrop: 'magic_garden',
      primary: 'princess',
      secondary: 'light_orb',
      badgeEn: 'Secret Garden',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Behind the gold palace hides a glowing garden of magic blooms.',
    easyEnglish:
      'Tucked behind the gold castle was a hidden garden where magic flowers grew.',
    visualCues: [
      { icon: '🌿', term: 'secret garden', meaningEn: 'a hidden place full of plants' },
      { icon: '🌸', term: 'magical flowers', meaningEn: 'blooms with special powers' },
    ],
  },
  'l4_003:p2': {
    paragraphId: 'l4_003:p2',
    sceneId: 'l4_003_p2',
    scene: {
      backdrop: 'magic_garden',
      primary: 'farmer',
      badgeEn: 'Always Blooming',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A caring gardener tends flowers that never stop blooming.',
    easyEnglish:
      'Long ago, the gardener put those seeds in the soil, and the flowers kept opening year after year!',
    visualCues: [
      { icon: '🧑‍🌾', term: 'planted these flowers', meaningEn: 'put flower seeds in soil' },
      { icon: '🌺', term: 'blooming ever since', meaningEn: 'staying open and fresh all along' },
    ],
  },
  'l4_003:p3': {
    paragraphId: 'l4_003:p3',
    sceneId: 'l4_003_p3',
    scene: {
      backdrop: 'magic_garden',
      primary: 'light_orb',
      secondary: 'princess',
      badgeEn: 'Flower Powers',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Blue petals mend scrapes while golden blossoms spread big smiles.',
    easyEnglish:
      'Every flower could do neat magic! Blue flowers made cuts feel better, and gold flowers made hearts happy.',
    visualCues: [
      { icon: '💙', term: 'heal wounds', meaningEn: 'make cuts and hurts get better' },
      { icon: '💛', term: 'brought happiness', meaningEn: 'filled people with joy' },
    ],
  },
  'l4_003:p4': {
    paragraphId: 'l4_003:p4',
    sceneId: 'l4_003_p4',
    scene: {
      backdrop: 'magic_garden',
      primary: 'princess',
      badgeEn: 'Party Flowers',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The princess picks out bright blossoms for tomorrow’s royal party.',
    easyEnglish:
      'Tomorrow the princess will walk into the garden to pick pretty flowers for the big palace party.',
    visualCues: [
      { icon: '💐', term: 'choose flowers', meaningEn: 'pick out the nicest blooms' },
      { icon: '👑', term: 'royal celebration', meaningEn: 'a big party for the king and queen' },
    ],
  },

  // === l4_004: The Wind Dragon ===
  'l4_004:p1': {
    paragraphId: 'l4_004:p1',
    sceneId: 'l4_004_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'dragon',
      badgeEn: 'Dragon Legend',
      effect: 'wind',
    },
    sceneCaptionEn: 'A mighty dragon circles protectively above Cloud City’s towers.',
    easyEnglish:
      'Old stories told of a strong, friendly dragon who kept Cloud City safe for thousands of years.',
    visualCues: [
      { icon: '📜', term: 'legend said', meaningEn: 'an old, famous story told' },
      { icon: '🐉', term: 'protected Cloud City', meaningEn: 'kept the sky town safe' },
    ],
  },
  'l4_004:p2': {
    paragraphId: 'l4_004:p2',
    sceneId: 'l4_004_p2',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'dragon',
      badgeEn: 'Silver Zephyr',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Zephyr spreads huge silver wings across the bright blue sky.',
    easyEnglish:
      'His name was Zephyr! Shiny silver scales covered his body, and his wings stretched super wide.',
    visualCues: [
      { icon: '✨', term: 'silver scales', meaningEn: 'shiny silver plates on dragon skin' },
      { icon: '🪽', term: 'wings as wide as the sky', meaningEn: 'super huge, wide wings' },
    ],
  },
  'l4_004:p3': {
    paragraphId: 'l4_004:p3',
    sceneId: 'l4_004_p3',
    scene: {
      backdrop: 'windy_hill',
      primary: 'dragon',
      badgeEn: 'Storm Chaser',
      effect: 'wind',
    },
    sceneCaptionEn: 'Zephyr flaps his giant wings to push dark storm clouds away.',
    easyEnglish:
      'Whenever dark storm clouds came close, Zephyr flew up and blew them far away!',
    visualCues: [
      { icon: '⛈️', term: 'storms approached', meaningEn: 'bad weather came closer' },
      { icon: '💨', term: 'blow them away', meaningEn: 'push clouds off with strong wind' },
    ],
  },
  'l4_004:p4': {
    paragraphId: 'l4_004:p4',
    sceneId: 'l4_004_p4',
    scene: {
      backdrop: 'cloud_city',
      primary: 'family',
      secondary: 'dragon',
      badgeEn: 'Always Safe',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Families wave happily up at Zephyr guarding their sky home.',
    easyEnglish:
      'Everyone felt sure their sky town would stay safe as long as Zephyr watched over them.',
    visualCues: [
      { icon: '💛', term: 'as long as Zephyr lived', meaningEn: 'while the dragon was alive' },
      { icon: '🛡️', term: 'always be safe', meaningEn: 'stay out of danger forever' },
    ],
  },

  // === l4_005: The Lost Prince ===
  'l4_005:p1': {
    paragraphId: 'l4_005:p1',
    sceneId: 'l4_005_p1',
    scene: {
      backdrop: 'ocean_storm',
      primary: 'kid',
      secondary: 'king_queen',
      badgeEn: 'Stormy Night',
      effect: 'rain',
    },
    sceneCaptionEn: 'During a wild storm long ago, the little prince went missing.',
    easyEnglish:
      'Many years ago, a wild storm hit the gold castle, and the little prince could not be found!',
    visualCues: [
      { icon: '👦', term: 'disappeared', meaningEn: 'went missing out of sight' },
      { icon: '⛈️', term: 'terrible storm', meaningEn: 'very wild wind and rain' },
    ],
  },
  'l4_005:p2': {
    paragraphId: 'l4_005:p2',
    sceneId: 'l4_005_p2',
    scene: {
      backdrop: 'cloud_city',
      primary: 'king_queen',
      badgeEn: 'Long Search',
      effect: 'wind',
    },
    sceneCaptionEn: 'The sad king and queen look everywhere across the clouds.',
    easyEnglish:
      'His mom and dad looked in every corner of the kingdom, yet they could not find their boy.',
    visualCues: [
      { icon: '🔍', term: 'searched everywhere', meaningEn: 'looked in every single place' },
      { icon: '👑', term: 'king and queen', meaningEn: 'the royal dad and mom' },
    ],
  },
  'l4_005:p3': {
    paragraphId: 'l4_005:p3',
    sceneId: 'l4_005_p3',
    scene: {
      backdrop: 'cloud_city',
      primary: 'knight',
      secondary: 'treasure_chest',
      badgeEn: 'Golden Ring',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A grown young traveler arrives at the gate wearing a royal gold ring.',
    easyEnglish:
      'Years went by. Then one day, a young man walked up to the gate wearing a special gold ring!',
    visualCues: [
      { icon: '⏳', term: 'many years passed', meaningEn: 'a long time went by' },
      { icon: '💍', term: 'familiar golden ring', meaningEn: 'a gold ring they knew before' },
    ],
  },
  'l4_005:p4': {
    paragraphId: 'l4_005:p4',
    sceneId: 'l4_005_p4',
    scene: {
      backdrop: 'golden_palace',
      primary: 'king_queen',
      secondary: 'family',
      badgeEn: 'Home at Last!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'The joyful queen hugs her grown son back inside the palace.',
    easyEnglish:
      'Right away, the queen knew that ring! Her lost boy was back home at last!',
    visualCues: [
      { icon: '💡', term: 'recognized ... immediately', meaningEn: 'knew what it was right away' },
      { icon: '🏡', term: 'finally returned home', meaningEn: 'came back after a long time' },
    ],
  },

  // === l4_006: The Magic Mirror ===
  'l4_006:p1': {
    paragraphId: 'l4_006:p1',
    sceneId: 'l4_006_p1',
    scene: {
      backdrop: 'golden_palace',
      primary: 'mirror',
      badgeEn: 'High Tower',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'An old glowing mirror stands in the tallest palace room.',
    easyEnglish:
      'Way up in the tallest castle room stood a very old mirror full of secret magic.',
    visualCues: [
      { icon: '🗼', term: 'highest tower', meaningEn: 'the tallest room at the top' },
      { icon: '🪞', term: 'mysterious powers', meaningEn: 'secret magic hard to explain' },
    ],
  },
  'l4_006:p2': {
    paragraphId: 'l4_006:p2',
    sceneId: 'l4_006_p2',
    scene: {
      backdrop: 'golden_palace',
      primary: 'king_queen',
      secondary: 'mirror',
      badgeEn: 'Future Glass',
      effect: 'stars',
    },
    sceneCaptionEn: 'Long ago, the very first queen peered into the mirror to see ahead.',
    easyEnglish:
      'The very first queen owned this mirror long ago and looked in it to see what would happen next!',
    visualCues: [
      { icon: '👑', term: 'belonged to the first queen', meaningEn: 'was owned by the earliest queen' },
      { icon: '🔮', term: 'see the future', meaningEn: 'peek at days yet to come' },
    ],
  },
  'l4_006:p3': {
    paragraphId: 'l4_006:p3',
    sceneId: 'l4_006_p3',
    scene: {
      backdrop: 'cozy_room',
      primary: 'princess',
      secondary: 'mirror',
      badgeEn: 'Not Yet, Luna',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Curious Luna peeks toward the mirror door, though she must wait.',
    easyEnglish:
      'Luna really wished she could peek into the mirror, yet the rules said she had to wait.',
    visualCues: [
      { icon: '👀', term: 'look into the mirror', meaningEn: 'peek at the magic glass' },
      { icon: '🚫', term: 'not allowed', meaningEn: 'told she could not do it yet' },
    ],
  },
  'l4_006:p4': {
    paragraphId: 'l4_006:p4',
    sceneId: 'l4_006_p4',
    scene: {
      backdrop: 'golden_palace',
      primary: 'princess',
      secondary: 'mirror',
      badgeEn: 'Future Queen',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Grown-up Queen Luna will one day unlock the mirror’s secrets.',
    easyEnglish:
      'Maybe when Luna grows up and becomes queen, she will find out all its magic secrets!',
    visualCues: [
      { icon: '👑', term: 'becomes queen', meaningEn: 'grows up to lead the kingdom' },
      { icon: '🗝️', term: 'learn its secrets', meaningEn: 'find out how its magic works' },
    ],
  },

  // === l4_007: The Cloud Festival ===
  'l4_007:p1': {
    paragraphId: 'l4_007:p1',
    sceneId: 'l4_007_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'family',
      badgeEn: 'Summer Party',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Colorful flags wave across Cloud City to welcome warm summer days.',
    easyEnglish:
      'Once every year, Cloud City threw a big, cheerful party because warm summer had arrived!',
    visualCues: [
      { icon: '🎪', term: 'magnificent festival', meaningEn: 'a grand, super fun town party' },
      { icon: '☀️', term: 'arrival of summer', meaningEn: 'when the warm season starts' },
    ],
  },
  'l4_007:p2': {
    paragraphId: 'l4_007:p2',
    sceneId: 'l4_007_p2',
    scene: {
      backdrop: 'cloud_city',
      primary: 'family',
      secondary: 'kite',
      badgeEn: 'Weeks of Prep',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Townspeople hang lanterns and ribbons weeks ahead of the party.',
    easyEnglish:
      'For many weeks before party day, everyone worked busily getting decorations and treats ready.',
    visualCues: [
      { icon: '🏮', term: 'preparing for', meaningEn: 'getting things ready ahead of time' },
      { icon: '📅', term: 'for many weeks', meaningEn: 'working across lots of days' },
    ],
  },
  'l4_007:p3': {
    paragraphId: 'l4_007:p3',
    sceneId: 'l4_007_p3',
    scene: {
      backdrop: 'starry_cosmos',
      primary: 'family',
      secondary: 'light_orb',
      badgeEn: 'Sky Fireworks',
      effect: 'music',
    },
    sceneCaptionEn: 'Bright fireworks pop above singing and dancing families.',
    easyEnglish:
      'Everyone will play happy songs, dance around, and watch bright fireworks light up the night sky!',
    visualCues: [
      { icon: '🎶', term: 'music, dancing', meaningEn: 'happy songs and joyful moving' },
      { icon: '🎆', term: 'fireworks', meaningEn: 'bright, colorful bursts in the sky' },
    ],
  },
  'l4_007:p4': {
    paragraphId: 'l4_007:p4',
    sceneId: 'l4_007_p4',
    scene: {
      backdrop: 'golden_palace',
      primary: 'kid',
      secondary: 'king_queen',
      badgeEn: 'Royal Gifts!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Cheering kids line up to get special presents from the kind king.',
    easyEnglish:
      'All the kids can hardly wait because the king will hand them wonderful presents!',
    visualCues: [
      { icon: '🤩', term: 'excited', meaningEn: 'full of happy energy' },
      { icon: '🎁', term: 'special gifts', meaningEn: 'wonderful presents to open' },
    ],
  },

  // === l4_008: The Brave Knight ===
  'l4_008:p1': {
    paragraphId: 'l4_008:p1',
    sceneId: 'l4_008_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'knight',
      badgeEn: 'Sir Thomas',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Sir Thomas stands tall in shining armor above the clouds.',
    easyEnglish:
      'Sir Thomas had more courage than any other knight in Cloud City and had won lots of tough fights.',
    visualCues: [
      { icon: '🛡️', term: 'bravest knight', meaningEn: 'a hero in armor with zero fear' },
      { icon: '⚔️', term: 'fought many battles', meaningEn: 'stood strong in lots of fights' },
    ],
  },
  'l4_008:p2': {
    paragraphId: 'l4_008:p2',
    sceneId: 'l4_008_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'knight',
      secondary: 'kid',
      badgeEn: 'Young Practice',
      effect: 'wind',
    },
    sceneCaptionEn: 'As a boy, Thomas practiced hard alongside top cloud fighters.',
    easyEnglish:
      'Back when he was young, he practiced every day with the best fighters in the land.',
    visualCues: [
      { icon: '🏋️', term: 'trained with', meaningEn: 'practiced hard alongside' },
      { icon: '🏆', term: 'greatest warriors', meaningEn: 'the strongest, best fighters' },
    ],
  },
  'l4_008:p3': {
    paragraphId: 'l4_008:p3',
    sceneId: 'l4_008_p3',
    scene: {
      backdrop: 'golden_palace',
      primary: 'knight',
      secondary: 'king_queen',
      badgeEn: 'Royal Guard',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Sir Thomas guards the king and coaches young helpers.',
    easyEnglish:
      'Today he keeps the king’s family safe and coaches new young guards to be strong too.',
    visualCues: [
      { icon: '👑', term: 'protects the royal family', meaningEn: 'keeps the king and queen safe' },
      { icon: '🗡️', term: 'teaches young soldiers', meaningEn: 'shows new guards how to defend' },
    ],
  },
  'l4_008:p4': {
    paragraphId: 'l4_008:p4',
    sceneId: 'l4_008_p4',
    scene: {
      backdrop: 'golden_palace',
      primary: 'knight',
      secondary: 'medal_trophy',
      badgeEn: 'Golden Sword',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Sir Thomas holds up his shining golden sword for the next hero.',
    easyEnglish:
      'Someday he will hand his shiny gold sword to a brave, kind new hero who earns it!',
    visualCues: [
      { icon: '🗡️', term: 'pass his golden sword', meaningEn: 'hand his special sword down' },
      { icon: '🌟', term: 'worthy successor', meaningEn: 'a brave next hero who earns it' },
    ],
  },

  // === l4_009: The Cloud Olympics ===
  'l4_009:p1': {
    paragraphId: 'l4_009:p1',
    sceneId: 'l4_009_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'medal_trophy',
      secondary: 'kid',
      badgeEn: 'Cloud Games!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Sporty flyers from every sky town gather for the big games.',
    easyEnglish:
      'Once every four years, Cloud City hosts huge sports games! Fast players from every sky town come to race.',
    visualCues: [
      { icon: '🏅', term: 'Olympic Games', meaningEn: 'a giant sports contest' },
      { icon: '🏃', term: 'athletes ... compete', meaningEn: 'sporty players race to win' },
    ],
  },
  'l4_009:p2': {
    paragraphId: 'l4_009:p2',
    sceneId: 'l4_009_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'kid',
      badgeEn: '3 Years Ready',
      effect: 'wind',
    },
    sceneCaptionEn: 'Young Sky practices hard in the wind for his very first big race.',
    easyEnglish:
      'Young Sky was ready for his very first big race after practicing hard for three whole years!',
    visualCues: [
      { icon: '🙋', term: 'participate', meaningEn: 'join in and take part' },
      { icon: '💪', term: 'training for three years', meaningEn: 'practicing hard for 3 years' },
    ],
  },
  'l4_009:p3': {
    paragraphId: 'l4_009:p3',
    sceneId: 'l4_009_p3',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'kid',
      secondary: 'kite',
      badgeEn: 'Cloud Surfing!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Racers zoom on fluffy clouds through hoops high in the sky.',
    easyEnglish:
      'Everyone’s favorite game was cloud surfing! Racers stood on fast magic clouds and zoomed around tricky turns.',
    visualCues: [
      { icon: '🏄', term: 'cloud surfing', meaningEn: 'riding a cloud like a surfboard' },
      { icon: '🚧', term: 'obstacle courses', meaningEn: 'tracks with hoops and tricky turns' },
    ],
  },
  'l4_009:p4': {
    paragraphId: 'l4_009:p4',
    sceneId: 'l4_009_p4',
    scene: {
      backdrop: 'cloud_city',
      primary: 'kid',
      badgeEn: 'Do My Best!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Sky takes a deep breath and promises to try his hardest.',
    easyEnglish:
      'Sky had butterflies in his tummy, yet he did not quit. Win or lose, he promised to try hard and grow!',
    visualCues: [
      { icon: '💓', term: 'nervous but determined', meaningEn: 'a bit jittery yet ready to try hard' },
      { icon: '🌱', term: 'learn from this experience', meaningEn: 'grow smarter by trying it' },
    ],
  },
  'l4_009:p5': {
    paragraphId: 'l4_009:p5',
    sceneId: 'l4_009_p5',
    scene: {
      backdrop: 'cloud_city',
      primary: 'medal_trophy',
      secondary: 'kid',
      badgeEn: 'Bronze Medal!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Sky beams proudly with his shiny bronze medal as crowds cheer.',
    easyEnglish:
      'At the finish line, Sky came in third place! He won a bronze medal and everyone cheered for his great effort.',
    visualCues: [
      { icon: '🥉', term: 'bronze medal', meaningEn: 'the shiny prize for third place' },
      { icon: '👏', term: 'respect of everyone', meaningEn: 'everyone admired his hard work' },
    ],
  },

  // === l4_010: The Spirit of the Wind ===
  'l4_010:p1': {
    paragraphId: 'l4_010:p1',
    sceneId: 'l4_010_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'spirit',
      badgeEn: 'Gentle Breeze',
      effect: 'wind',
    },
    sceneCaptionEn: 'Wind spirit Zephyr dances softly to cool down Cloud City.',
    easyEnglish:
      'A long time ago lived a wind spirit named Zephyr whose job was blowing soft, cool air over Cloud City.',
    visualCues: [
      { icon: '🧚', term: 'wind spirit', meaningEn: 'a magical helper of the air' },
      { icon: '🍃', term: 'gentle breezes', meaningEn: 'soft, cool moving air' },
    ],
  },
  'l4_010:p2': {
    paragraphId: 'l4_010:p2',
    sceneId: 'l4_010_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'spirit',
      badgeEn: 'Missing Puff',
      effect: 'rain',
    },
    sceneCaptionEn: 'Sad Zephyr misses her little fluffy cloud pal named Puff.',
    easyEnglish:
      'One day Zephyr felt super sad because she could not find Puff, her little cloud best buddy.',
    visualCues: [
      { icon: '😢', term: 'became very sad', meaningEn: 'felt heavy and unhappy inside' },
      { icon: '☁️', term: 'small cloud named Puff', meaningEn: 'her tiny fluffy cloud pal' },
    ],
  },
  'l4_010:p3': {
    paragraphId: 'l4_010:p3',
    sceneId: 'l4_010_p3',
    scene: {
      backdrop: 'cloud_city',
      primary: 'family',
      badgeEn: 'Still & Hot',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Without wind, the clouds sit still and everyone fans themselves.',
    easyEnglish:
      'When she stopped blowing soft wind, the clouds stood still and the whole town got super hot and sticky!',
    visualCues: [
      { icon: '🛑', term: 'clouds stopped moving', meaningEn: 'fluffy clouds stayed in one spot' },
      { icon: '🥵', term: 'hot and uncomfortable', meaningEn: 'too warm and sticky to feel good' },
    ],
  },
  'l4_010:p4': {
    paragraphId: 'l4_010:p4',
    sceneId: 'l4_010_p4',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'kite',
      secondary: 'kid',
      badgeEn: 'Bright Kites!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Clever children send bright paper kites dancing into the sky.',
    easyEnglish:
      'The kids in town wanted to cheer her up, so they built bright kites and sent them up high!',
    visualCues: [
      { icon: '🤝', term: 'decided to help', meaningEn: 'chose to do something kind' },
      { icon: '🪁', term: 'colorful kites', meaningEn: 'bright flying toys on strings' },
    ],
  },
  'l4_010:p5': {
    paragraphId: 'l4_010:p5',
    sceneId: 'l4_010_p5',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'spirit',
      secondary: 'kite',
      badgeEn: 'Zephyr Smiles',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Seeing the cheerful kites makes Zephyr smile and blow again.',
    easyEnglish:
      'Spotting those pretty kites made Zephyr smile! Helping kids fly kites made her excited to blow wind again.',
    visualCues: [
      { icon: '😊', term: 'she smiled', meaningEn: 'her face lit up with joy' },
      { icon: '🌬️', term: 'new reason to blow', meaningEn: 'a happy job to make breezes again' },
    ],
  },
  'l4_010:p6': {
    paragraphId: 'l4_010:p6',
    sceneId: 'l4_010_p6',
    scene: {
      backdrop: 'windy_hill',
      primary: 'kid',
      secondary: 'kite',
      badgeEn: 'Kite Breeze',
      effect: 'wind',
    },
    sceneCaptionEn: 'Soft breezes lift the children’s kites high every sunny day.',
    easyEnglish:
      'Ever since that day, whenever kids take their kites out, the wind spirit sends a soft breeze to lift them!',
    visualCues: [
      { icon: '📅', term: 'from that day on', meaningEn: 'starting then and every day after' },
      { icon: '🪁', term: 'fly their kites', meaningEn: 'let kites soar on the breeze' },
    ],
  },

  // === l4_b01: Cloud Quiz ===
  'l4_b01:p1': {
    paragraphId: 'l4_b01:p1',
    sceneId: 'l4_b01_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'magic_book',
      secondary: 'kid',
      badgeEn: 'Cloud Quiz!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'At the gates of Cloud City, a glowing quiz book opens up.',
    easyEnglish:
      'Hooray, you reached Cloud City! First, answer a few fun cloud questions so the gates open for you.',
    visualCues: [
      { icon: '🏰', term: 'before you can explore', meaningEn: 'right before looking around town' },
      { icon: '❓', term: 'answer some questions', meaningEn: 'solve a fun little quiz' },
    ],
  },
  'l4_b01:p2': {
    paragraphId: 'l4_b01:p2',
    sceneId: 'l4_b01_p2',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'light_orb',
      secondary: 'kite',
      badgeEn: 'Tiny Droplets',
      effect: 'wind',
    },
    sceneCaptionEn: 'Millions of tiny, feather-light water drops float together as a cloud.',
    easyEnglish:
      'A cloud is made of millions of super tiny drops of water! Because each drop weighs almost nothing, clouds float way up high.',
    visualCues: [
      { icon: '💧', term: 'tiny water droplets', meaningEn: 'itty-bitty drops of water' },
      { icon: '☁️', term: 'float high ... very light', meaningEn: 'stay up because they weigh so little' },
    ],
  },

  // === l4_c01: Sky Challenge ===
  'l4_c01:p1': {
    paragraphId: 'l4_c01:p1',
    sceneId: 'l4_c01_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'hourglass',
      secondary: 'medal_trophy',
      badgeEn: 'Tough Sky Test',
      effect: 'wind',
    },
    sceneCaptionEn: 'High cloud arches mark the famous Sky Challenge course.',
    easyEnglish:
      'For hundreds of years, the Sky Challenge was the trickiest big test in all of Cloud City!',
    visualCues: [
      { icon: '🏆', term: 'most difficult test', meaningEn: 'the hardest puzzle to pass' },
      { icon: '🕰️', term: 'for hundreds of years', meaningEn: 'across a very long history' },
    ],
  },
  'l4_c01:p2': {
    paragraphId: 'l4_c01:p2',
    sceneId: 'l4_c01_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'spirit',
      secondary: 'magic_book',
      badgeEn: 'Wind Language',
      effect: 'wind',
    },
    sceneCaptionEn: 'Only careful listeners who understand the breeze can pass.',
    easyEnglish:
      'To win, you had to truly understand the secret whispers of the wind. Lots of people tried, and only a few passed!',
    visualCues: [
      { icon: '🌬️', term: 'mastered the language of the wind', meaningEn: 'learned what the breezes say' },
      { icon: '🌟', term: 'few had succeeded', meaningEn: 'only a small group passed' },
    ],
  },
  'l4_c01:p3': {
    paragraphId: 'l4_c01:p3',
    sceneId: 'l4_c01_p3',
    scene: {
      backdrop: 'golden_palace',
      primary: 'medal_trophy',
      secondary: 'kid',
      badgeEn: 'True Sky Hero',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A golden badge awaits the hero who finishes the Sky Challenge.',
    easyEnglish:
      'Finish this test and everyone will see you have what it takes to be a true hero of the Cloud Kingdom!',
    visualCues: [
      { icon: '✅', term: 'complete this challenge', meaningEn: 'finish the whole sky test' },
      { icon: '👑', term: 'proven yourself worthy', meaningEn: 'shown you truly earned your spot' },
    ],
  },

  // === l4_boss: Cloud Guardian ===
  'l4_boss:p1': {
    paragraphId: 'l4_boss:p1',
    sceneId: 'l4_boss_p1',
    scene: {
      backdrop: 'cloud_city',
      primary: 'dragon',
      badgeEn: 'Mist Dragon',
      effect: 'wind',
    },
    sceneCaptionEn: 'A grand dragon shaped from swirling white mist guards the top tower.',
    easyEnglish:
      'Way up on Cloud City’s tallest tower lives the Cloud Guardian — a grand dragon shaped all out of soft mist!',
    visualCues: [
      { icon: '🐉', term: 'majestic dragon', meaningEn: 'a grand, royal-looking dragon' },
      { icon: '🌫️', term: 'made entirely of mist', meaningEn: 'shaped completely from soft fog' },
    ],
  },
  'l4_boss:p2': {
    paragraphId: 'l4_boss:p2',
    sceneId: 'l4_boss_p2',
    scene: {
      backdrop: 'starry_cosmos',
      primary: 'dragon',
      secondary: 'hourglass',
      badgeEn: 'Silver Scales',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The mist dragon’s scales gleam like bright silver since ancient days.',
    easyEnglish:
      'Ever since the world began, this dragon has kept watch over the sky town, shining like bright silver.',
    visualCues: [
      { icon: '🕰️', term: 'since the beginning of time', meaningEn: 'from the very first days ever' },
      { icon: '✨', term: 'scales shimmer like silver', meaningEn: 'dragon skin gleams bright silver' },
    ],
  },
  'l4_boss:p3': {
    paragraphId: 'l4_boss:p3',
    sceneId: 'l4_boss_p3',
    scene: {
      backdrop: 'cloud_city',
      primary: 'dragon',
      secondary: 'kid',
      badgeEn: 'Wise Traveler',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'The mist dragon praises the young traveler for learning so much.',
    easyEnglish:
      'The dragon tells you proudly that you have come a long way and learned how things grow across time.',
    visualCues: [
      { icon: '🧭', term: 'traveled far', meaningEn: 'come a very long way' },
      { icon: '⏳', term: 'time and change', meaningEn: 'how yesterday turns into tomorrow' },
    ],
  },
  'l4_boss:p4': {
    paragraphId: 'l4_boss:p4',
    sceneId: 'l4_boss_p4',
    scene: {
      backdrop: 'starry_cosmos',
      primary: 'moon_stars',
      secondary: 'kid',
      badgeEn: 'Eternal Stars',
      effect: 'stars',
    },
    sceneCaptionEn: 'Above the clouds, endless twinkling stars open up ahead.',
    easyEnglish:
      'Everything you practiced made you strong, and exciting days are ahead! Now you are ready to fly up to the forever-shining stars.',
    visualCues: [
      { icon: '🌱', term: 'past has shaped you', meaningEn: 'what you did helped you grow' },
      { icon: '🌟', term: 'eternal stars', meaningEn: 'stars that shine forever' },
    ],
  },
  'l4_boss:p5': {
    paragraphId: 'l4_boss:p5',
    sceneId: 'l4_boss_p5',
    scene: {
      backdrop: 'starry_cosmos',
      primary: 'kid',
      secondary: 'dragon',
      badgeEn: 'To Starlight!',
      effect: 'stars',
    },
    sceneCaptionEn: 'Friendly sky winds carry the young traveler upward into starlight.',
    easyEnglish:
      'Off you go to the land of forever starlight! May gentle breezes always carry you safely on your journey.',
    visualCues: [
      { icon: '🌌', term: 'Realm of Eternal Starlight', meaningEn: 'the sky land of forever stars' },
      { icon: '🌬️', term: 'winds always carry you safely', meaningEn: 'breezes lift you without harm' },
    ],
  },
};
