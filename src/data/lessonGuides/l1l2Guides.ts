import type { ParagraphVisualGuide } from './types';

export const l1l2ParagraphGuides: Record<string, ParagraphVisualGuide> = {
  // === l1_009: My Toys ===
  'l1_009:l1_009_p1': {
    paragraphId: 'l1_009:l1_009_p1',
    sceneId: 'l1_009_l1_009_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'teddy_bear',
      badgeEn: 'Many Toys!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A happy child surrounded by lots of fun toys in a cozy playroom.',
    easyEnglish: 'I own lots and lots of fun things to play with at home.',
    visualCues: [
      { icon: '🧸', term: 'many toys', meaningEn: 'lots of fun things to play with' },
      { icon: '🙌', term: 'I have', meaningEn: 'they belong to me' },
    ],
  },
  'l1_009:l1_009_p2': {
    paragraphId: 'l1_009:l1_009_p2',
    sceneId: 'l1_009_l1_009_p2',
    scene: {
      backdrop: 'cozy_room',
      primary: 'toy_car',
      secondary: 'kid',
      badgeEn: 'Red Toy Car',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A bright red toy car rolling across the playroom floor.',
    easyEnglish: 'One of my toys is a little car, and its color is bright red.',
    visualCues: [
      { icon: '🚗', term: 'red car', meaningEn: 'a bright red toy car with wheels' },
      { icon: '🔴', term: 'red', meaningEn: 'the bright color of an apple' },
    ],
  },
  'l1_009:l1_009_p3': {
    paragraphId: 'l1_009:l1_009_p3',
    sceneId: 'l1_009_l1_009_p3',
    scene: {
      backdrop: 'cozy_room',
      primary: 'teddy_bear',
      secondary: 'kid',
      badgeEn: 'Soft Teddy',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A soft, cuddly brown teddy bear sitting on a rug.',
    easyEnglish: 'I also have a soft, fuzzy toy bear that loves warm hugs.',
    visualCues: [
      { icon: '🧸', term: 'teddy bear', meaningEn: 'a soft stuffed bear to hug' },
      { icon: '🤗', term: 'I have', meaningEn: 'this cuddly bear is mine' },
    ],
  },
  'l1_009:l1_009_p4': {
    paragraphId: 'l1_009:l1_009_p4',
    sceneId: 'l1_009_l1_009_p4',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'toy_car',
      badgeEn: 'Play Every Day',
      effect: 'music',
    },
    sceneCaptionEn: 'Playing happily with the toy car and teddy bear every single day.',
    easyEnglish: 'Every single day, I have fun zooming my car and hugging my toys.',
    visualCues: [
      { icon: '🎮', term: 'play with', meaningEn: 'have fun using my toys' },
      { icon: '📅', term: 'every day', meaningEn: 'Monday, Tuesday, and all week long' },
    ],
  },

  // === l1_010: Good Night ===
  'l1_010:l1_010_p1': {
    paragraphId: 'l1_010:l1_010_p1',
    sceneId: 'l1_010_l1_010_p1',
    scene: {
      backdrop: 'forest_night',
      primary: 'moon_stars',
      secondary: 'kid',
      badgeEn: 'Night Time',
      effect: 'stars',
    },
    sceneCaptionEn: 'The dark blue evening sky arrives when the sun goes down.',
    easyEnglish: 'The sun has gone to sleep, and the sky outside is dark and quiet.',
    visualCues: [
      { icon: '🌃', term: 'night time', meaningEn: 'when the sky is dark and we get ready for bed' },
      { icon: '🕰️', term: 'It is', meaningEn: 'right now is' },
    ],
  },
  'l1_010:l1_010_p2': {
    paragraphId: 'l1_010:l1_010_p2',
    sceneId: 'l1_010_l1_010_p2',
    scene: {
      backdrop: 'moonlit_earth',
      primary: 'moon_stars',
      secondary: 'kid',
      badgeEn: 'Bright Moon',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A big glowing moon shining brightly in the night sky.',
    easyEnglish: 'I look up and spot the glowing moon. It shines like a big night lamp!',
    visualCues: [
      { icon: '🌕', term: 'the moon', meaningEn: 'the big glowing circle in the night sky' },
      { icon: '✨', term: 'bright', meaningEn: 'shining with lots of light' },
    ],
  },
  'l1_010:l1_010_p3': {
    paragraphId: 'l1_010:l1_010_p3',
    sceneId: 'l1_010_l1_010_p3',
    scene: {
      backdrop: 'starry_cosmos',
      primary: 'moon_stars',
      secondary: 'owl',
      badgeEn: 'Twinkle Stars',
      effect: 'stars',
    },
    sceneCaptionEn: 'Tiny golden stars blinking and sparkling across the dark sky.',
    easyEnglish: 'I look at the little stars up high. They blink on and off like tiny sparkles.',
    visualCues: [
      { icon: '⭐', term: 'stars', meaningEn: 'tiny lights high up in the night sky' },
      { icon: '💫', term: 'twinkle', meaningEn: 'blink and sparkle softly' },
    ],
  },
  'l1_010:l1_010_p4': {
    paragraphId: 'l1_010:l1_010_p4',
    sceneId: 'l1_010_l1_010_p4',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'teddy_bear',
      badgeEn: 'Sweet Dreams',
      effect: 'stars',
    },
    sceneCaptionEn: 'Snuggled warmly in bed with a teddy bear for happy dreams.',
    easyEnglish: 'Time to close your eyes and sleep tight! Have happy, cozy dreams tonight.',
    visualCues: [
      { icon: '😴', term: 'Good night', meaningEn: 'what we say before going to sleep' },
      { icon: '💭', term: 'Sweet dreams', meaningEn: 'happy stories in your mind while you sleep' },
    ],
  },

  // === l1_b03: Number Game ===
  'l1_b03:l1_b03_p1': {
    paragraphId: 'l1_b03:l1_b03_p1',
    sceneId: 'l1_b03_l1_b03_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'magic_book',
      badgeEn: '1 - 2 - 3!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Counting numbers out loud together: one, two, three!',
    easyEnglish: 'Let us say the numbers together! Start with one, then two, then three.',
    visualCues: [
      { icon: '🔢', term: 'count with me', meaningEn: 'say numbers in order together' },
      { icon: '1️⃣', term: 'One, two, three', meaningEn: 'the first three counting numbers: 1, 2, 3' },
    ],
  },
  'l1_b03:l1_b03_p2': {
    paragraphId: 'l1_b03:l1_b03_p2',
    sceneId: 'l1_b03_l1_b03_p2',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'mirror',
      badgeEn: 'Ten Fingers!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Counting two eyes, one nose, and all ten wiggling fingers.',
    easyEnglish: 'Look at your face and hands! You can count 2 eyes, 1 nose, and 10 fingers.',
    visualCues: [
      { icon: '👀', term: 'two eyes', meaningEn: '2 eyes for seeing the world' },
      { icon: '👃', term: 'one nose', meaningEn: '1 nose in the middle of your face' },
      { icon: '🖐️', term: 'ten fingers', meaningEn: '5 fingers on each hand make 10' },
    ],
  },

  // === l1_b04: Family Fun ===
  'l1_b04:l1_b04_p1': {
    paragraphId: 'l1_b04:l1_b04_p1',
    sceneId: 'l1_b04_l1_b04_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'family',
      secondary: 'kid',
      badgeEn: 'Family Love',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A warm family smiling and hugging together at home.',
    easyEnglish: 'Meet the people in my home! We care about each other with big hugs.',
    visualCues: [
      { icon: '👨‍👩‍👧', term: 'my family', meaningEn: 'mom, dad, and kids who live and grow together' },
      { icon: '❤️', term: 'love each other', meaningEn: 'care deeply for everyone in the family' },
    ],
  },
  'l1_b04:l1_b04_p2': {
    paragraphId: 'l1_b04:l1_b04_p2',
    sceneId: 'l1_b04_l1_b04_p2',
    scene: {
      backdrop: 'sunny_farm',
      primary: 'family',
      secondary: 'dog',
      badgeEn: 'Happy Home',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A tall dad, a gentle mom, and a joyful child smiling outside.',
    easyEnglish: 'My dad reaches up high, my mom is sweet and gentle, and I feel full of joy!',
    visualCues: [
      { icon: '📏', term: 'tall', meaningEn: 'reaching high up toward the sky' },
      { icon: '💝', term: 'kind', meaningEn: 'gentle, caring, and helpful' },
      { icon: '😊', term: 'happy', meaningEn: 'smiling and feeling joyful inside' },
    ],
  },

  // === l1_b05: Word Match ===
  'l1_b05:l1_b05_p1': {
    paragraphId: 'l1_b05:l1_b05_p1',
    sceneId: 'l1_b05_l1_b05_p1',
    scene: {
      backdrop: 'magic_garden',
      primary: 'bear',
      secondary: 'mouse',
      badgeEn: 'Big & Small',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A giant bear beside a tiny mouse, pairing opposite words.',
    easyEnglish: 'Put opposite words together! Like a huge bear and a tiny mouse, or warm soup and icy snow.',
    visualCues: [
      { icon: '🐘', term: 'Big and small', meaningEn: 'huge size paired with tiny size' },
      { icon: '🔥', term: 'Hot and cold', meaningEn: 'warm like fire paired with chilly like ice' },
    ],
  },
  'l1_b05:l1_b05_p2': {
    paragraphId: 'l1_b05:l1_b05_p2',
    sceneId: 'l1_b05_l1_b05_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'hare',
      secondary: 'turtle',
      badgeEn: 'Fast & Slow',
      effect: 'wind',
    },
    sceneCaptionEn: 'A speedy hare and a slow turtle showing opposite actions.',
    easyEnglish: 'More opposite pairs! Smiling or crying, zooming quick or walking slow, high up or low down.',
    visualCues: [
      { icon: '😄', term: 'Happy and sad', meaningEn: 'smiling with joy vs. feeling blue' },
      { icon: '🐇', term: 'Fast and slow', meaningEn: 'zooming quickly vs. moving gently' },
      { icon: '⬆️', term: 'Up and down', meaningEn: 'high toward the sky vs. low toward the ground' },
    ],
  },

  // === l1_c01: Speed Reading ===
  'l1_c01:l1_c01_p1': {
    paragraphId: 'l1_c01:l1_c01_p1',
    sceneId: 'l1_c01_l1_c01_p1',
    scene: {
      backdrop: 'forest_day',
      primary: 'dog',
      secondary: 'singing_bird',
      badgeEn: 'Run Jump Fly!',
      effect: 'wind',
    },
    sceneCaptionEn: 'A running cat, a jumping dog, and a flying bird in motion.',
    easyEnglish: 'Say these lively animal actions quickly! Cats dash, dogs leap up, and birds soar in the air.',
    visualCues: [
      { icon: '🐱', term: 'cat runs', meaningEn: 'a cat moves fast on its paws' },
      { icon: '🐶', term: 'dog jumps', meaningEn: 'a dog leaps up off the ground' },
      { icon: '🐦', term: 'bird flies', meaningEn: 'a bird flaps its wings through the sky' },
    ],
  },
  'l1_c01:l1_c01_p2': {
    paragraphId: 'l1_c01:l1_c01_p2',
    sceneId: 'l1_c01_l1_c01_p2',
    scene: {
      backdrop: 'valley_morning',
      primary: 'frog_fish',
      secondary: 'turtle',
      badgeEn: 'Swim & Hop!',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'A fish swimming in clear water while a green frog hops beside the pond.',
    easyEnglish: 'Look how water and grass animals move! Fish glide in water, frogs bounce, and snakes wiggle smoothly.',
    visualCues: [
      { icon: '🐟', term: 'fish swims', meaningEn: 'moves through water with fins' },
      { icon: '🐸', term: 'frog hops', meaningEn: 'bounces forward with strong legs' },
      { icon: '🐍', term: 'snake slides', meaningEn: 'glides smoothly along the ground' },
    ],
  },

  // === l1_c02: Memory Master ===
  'l1_c02:l1_c02_p1': {
    paragraphId: 'l1_c02:l1_c02_p1',
    sceneId: 'l1_c02_l1_c02_p1',
    scene: {
      backdrop: 'forest_day',
      primary: 'toy_car',
      secondary: 'kid',
      badgeEn: 'Red Blue Green',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Spotting a red ball, a blue car, and a tall green tree to remember.',
    easyEnglish: 'Keep a picture in your mind of three colorful things: a red ball, a blue car, and a green tree!',
    visualCues: [
      { icon: '🔴', term: 'red ball', meaningEn: 'a round toy colored bright red' },
      { icon: '🚙', term: 'blue car', meaningEn: 'a car painted sky blue' },
      { icon: '🌳', term: 'green tree', meaningEn: 'a tall tree covered in green leaves' },
    ],
  },
  'l1_c02:l1_c02_p2': {
    paragraphId: 'l1_c02:l1_c02_p2',
    sceneId: 'l1_c02_l1_c02_p2',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'kid',
      secondary: 'singing_bird',
      badgeEn: 'Sun & Cloud',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Looking up at a golden yellow sun and a fluffy white cloud.',
    easyEnglish: 'Now look up at the sky too! Add a bright yellow sun and a puffy white cloud to your memory.',
    visualCues: [
      { icon: '☀️', term: 'yellow sun', meaningEn: 'the warm golden sun shining in the sky' },
      { icon: '☁️', term: 'white cloud', meaningEn: 'a soft, fluffy white puff floating high up' },
    ],
  },

  // === l1_c03: Spelling Bee ===
  'l1_c03:l1_c03_p1': {
    paragraphId: 'l1_c03:l1_c03_p1',
    sceneId: 'l1_c03_l1_c03_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'cat',
      secondary: 'dog',
      badgeEn: 'C-A-T & D-O-G',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Friendly cat and dog cheering on a fun three-letter spelling game.',
    easyEnglish: 'Put letters together to build animal words! C-A-T makes cat, and D-O-G makes dog.',
    visualCues: [
      { icon: '🔤', term: 'spell', meaningEn: 'say or write each letter in the right order' },
      { icon: '🐱', term: 'C-A-T', meaningEn: 'three letters that make the word cat' },
      { icon: '🐶', term: 'D-O-G', meaningEn: 'three letters that make the word dog' },
    ],
  },
  'l1_c03:l1_c03_p2': {
    paragraphId: 'l1_c03:l1_c03_p2',
    sceneId: 'l1_c03_l1_c03_p2',
    scene: {
      backdrop: 'sunny_farm',
      primary: 'medal_trophy',
      secondary: 'kid',
      badgeEn: 'B-A-L-L  S-U-N',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Winning a spelling medal under the sunny sky with a bouncy ball.',
    easyEnglish: 'Here are two more words to build! Four letters B-A-L-L make ball, and S-U-N makes sun.',
    visualCues: [
      { icon: '⚽', term: 'B-A-L-L', meaningEn: 'four letters that spell a round bouncy ball' },
      { icon: '🌞', term: 'S-U-N', meaningEn: 'three letters that spell the bright sun' },
    ],
  },

  // === l1_c04: Listening Pro ===
  'l1_c04:l1_c04_p1': {
    paragraphId: 'l1_c04:l1_c04_p1',
    sceneId: 'l1_c04_l1_c04_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'grapes',
      badgeEn: 'Apple & Milk',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Listening closely while enjoying crunchy apples and fresh white milk.',
    easyEnglish: 'Open your ears and listen closely! Crunchy apples are yummy to eat, and cool milk is yummy to drink.',
    visualCues: [
      { icon: '👂', term: 'Listen carefully', meaningEn: 'pay close attention with your ears' },
      { icon: '🍎', term: 'eat apples', meaningEn: 'munch on crunchy sweet apples' },
      { icon: '🥛', term: 'drink milk', meaningEn: 'sip fresh white milk from a cup' },
    ],
  },
  'l1_c04:l1_c04_p2': {
    paragraphId: 'l1_c04:l1_c04_p2',
    sceneId: 'l1_c04_l1_c04_p2',
    scene: {
      backdrop: 'cozy_room',
      primary: 'family',
      secondary: 'teddy_bear',
      badgeEn: 'Sister Lily, 5',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Little sister Lily smiling brightly on her fifth birthday.',
    easyEnglish: 'Meet my little sister! She is called Lily, and she has had five birthdays.',
    visualCues: [
      { icon: '👧', term: 'sister Lily', meaningEn: 'a girl in my family named Lily' },
      { icon: '🎂', term: 'five years old', meaningEn: '5 candles on her birthday cake' },
    ],
  },

  // === l1_boss: Forest Guardian ===
  'l1_boss:l1_boss_p1': {
    paragraphId: 'l1_boss:l1_boss_p1',
    sceneId: 'l1_boss_l1_boss_p1',
    scene: {
      backdrop: 'forest_night',
      primary: 'owl',
      secondary: 'light_orb',
      badgeEn: 'Forest Guardian',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A glowing magical owl perched deep inside the ancient forest.',
    easyEnglish: 'Way inside the quiet woods lives a special owl with magic powers. He protects the whole forest!',
    visualCues: [
      { icon: '🌲', term: 'Deep in the forest', meaningEn: 'far inside the big woods full of trees' },
      { icon: '🦉', term: 'magical owl', meaningEn: 'a special night bird with wonder and magic' },
      { icon: '🛡️', term: 'Forest Guardian', meaningEn: 'the protector who keeps the woods safe' },
    ],
  },
  'l1_boss:l1_boss_p2': {
    paragraphId: 'l1_boss:l1_boss_p2',
    sceneId: 'l1_boss_l1_boss_p2',
    scene: {
      backdrop: 'forest_night',
      primary: 'owl',
      secondary: 'moon_stars',
      badgeEn: 'Wise Yellow Eyes',
      effect: 'stars',
    },
    sceneCaptionEn: 'The large brown-feathered owl blinking his bright yellow eyes.',
    easyEnglish: 'This big owl knows so many things! He has golden-yellow eyes and soft brown feathers.',
    visualCues: [
      { icon: '🧠', term: 'big and wise', meaningEn: 'large, smart, and full of good knowledge' },
      { icon: '🟡', term: 'yellow eyes', meaningEn: 'round eyes glowing bright yellow' },
      { icon: '🪶', term: 'brown feathers', meaningEn: 'soft brown wings covering a bird' },
    ],
  },
  'l1_boss:l1_boss_p3': {
    paragraphId: 'l1_boss:l1_boss_p3',
    sceneId: 'l1_boss_l1_boss_p3',
    scene: {
      backdrop: 'forest_day',
      primary: 'owl',
      secondary: 'kid',
      badgeEn: 'Forest Question',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'The wise owl asking a young explorer about the forest animals.',
    easyEnglish: 'The friendly owl has a riddle for you: which furry and feathered friends make the woods their home?',
    visualCues: [
      { icon: '❓', term: 'asks you', meaningEn: 'gives you a question to answer' },
      { icon: '🐾', term: 'What animals live here', meaningEn: 'which creatures have homes in these woods' },
    ],
  },
  'l1_boss:l1_boss_p4': {
    paragraphId: 'l1_boss:l1_boss_p4',
    sceneId: 'l1_boss_l1_boss_p4',
    scene: {
      backdrop: 'forest_day',
      primary: 'medal_trophy',
      secondary: 'owl',
      badgeEn: 'Very Clever!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The proud owl praising the young learner for mastering so many words.',
    easyEnglish: 'The owl cheers for you! He says you are super smart and remember lots of great English words.',
    visualCues: [
      { icon: '🌟', term: 'very clever', meaningEn: 'quick-thinking and super smart' },
      { icon: '📚', term: 'learned so much', meaningEn: 'practiced and remembered many new things' },
    ],
  },
  'l1_boss:l1_boss_p5': {
    paragraphId: 'l1_boss:l1_boss_p5',
    sceneId: 'l1_boss_l1_boss_p5',
    scene: {
      backdrop: 'valley_morning',
      primary: 'kid',
      secondary: 'owl',
      badgeEn: 'To Echo Valley!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Looking out toward sunny Echo Valley where new adventures begin.',
    easyEnglish: 'Now head over to Echo Valley! Exciting journeys and kind new pals are ready to meet you there.',
    visualCues: [
      { icon: '🏞️', term: 'Echo Valley', meaningEn: 'the sunny green valley between tall hills' },
      { icon: '🧭', term: 'adventures wait', meaningEn: 'exciting new journeys are ready for you' },
    ],
  },

  // === l2_001: The Singing Bird ===
  'l2_001:p1': {
    paragraphId: 'l2_001:p1',
    sceneId: 'l2_001_p1',
    scene: {
      backdrop: 'valley_morning',
      primary: 'singing_bird',
      secondary: 'light_orb',
      badgeEn: 'Morning Perch',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A tiny bird perched high on an old tree branch at sunrise.',
    easyEnglish: 'Each morning when the sun comes up, a little bird rests on a big, old tree.',
    visualCues: [
      { icon: '🌅', term: 'Every morning', meaningEn: 'at the start of each new day' },
      { icon: '🐦', term: 'small bird', meaningEn: 'a tiny feathered friend' },
      { icon: '🌳', term: 'old tree', meaningEn: 'a big tree that has grown for many years' },
    ],
  },
  'l2_001:p2': {
    paragraphId: 'l2_001:p2',
    sceneId: 'l2_001_p2',
    scene: {
      backdrop: 'valley_morning',
      primary: 'singing_bird',
      badgeEn: 'Valley Echo',
      effect: 'music',
    },
    sceneCaptionEn: 'Sweet musical notes floating across the green hills of the valley.',
    easyEnglish: 'The bird sings a lovely tune, and the sound bounces softly all across the green hills.',
    visualCues: [
      { icon: '🎵', term: 'beautiful song', meaningEn: 'sweet, pretty music to hear' },
      { icon: '🏔️', term: 'echoes through the valley', meaningEn: 'sound bounces softly across the low land between hills' },
    ],
  },
  'l2_001:p3': {
    paragraphId: 'l2_001:p3',
    sceneId: 'l2_001_p3',
    scene: {
      backdrop: 'forest_day',
      primary: 'hare',
      secondary: 'singing_bird',
      badgeEn: 'Wake & Listen',
      effect: 'music',
    },
    sceneCaptionEn: 'Forest animals opening their eyes and smiling at the morning song.',
    easyEnglish: 'Rabbits, bears, and squirrels open their sleepy eyes and enjoy the bird’s morning music.',
    visualCues: [
      { icon: '🦊', term: 'All the animals', meaningEn: 'every creature living in the woods' },
      { icon: '🌅', term: 'wake up and listen', meaningEn: 'stop sleeping and enjoy the sound' },
    ],
  },

  // === l2_002: The Lost Kitten ===
  'l2_002:p1': {
    paragraphId: 'l2_002:p1',
    sceneId: 'l2_002_p1',
    scene: {
      backdrop: 'forest_day',
      primary: 'kitten',
      badgeEn: 'Forest Walk',
      effect: 'wind',
    },
    sceneCaptionEn: 'A tiny fluffy kitten strolling among tall forest trees.',
    easyEnglish: 'A baby cat went for a little walk beneath the tall trees of a huge forest.',
    visualCues: [
      { icon: '🐱', term: 'little kitten', meaningEn: 'a young, small baby cat' },
      { icon: '🌲', term: 'walking in the big forest', meaningEn: 'taking steps among lots of tall trees' },
    ],
  },
  'l2_002:p2': {
    paragraphId: 'l2_002:p2',
    sceneId: 'l2_002_p2',
    scene: {
      backdrop: 'forest_night',
      primary: 'kitten',
      secondary: 'moon_stars',
      badgeEn: 'Lost in Dark',
      effect: 'stars',
    },
    sceneCaptionEn: 'Night falls in the woods, and the little kitten does not know which path leads home.',
    easyEnglish: 'Night came and made the woods shadowy, so the kitten did not know which way went home.',
    visualCues: [
      { icon: '🧭', term: 'find its way home', meaningEn: 'know the right path back to its house' },
      { icon: '🌑', term: 'because it was dark', meaningEn: 'the sun went down and there was little light' },
    ],
  },
  'l2_002:p3': {
    paragraphId: 'l2_002:p3',
    sceneId: 'l2_002_p3',
    scene: {
      backdrop: 'forest_night',
      primary: 'owl',
      secondary: 'kitten',
      badgeEn: 'Owl Guides Home',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A kind owl guiding the happy kitten safely back home under the stars.',
    easyEnglish: 'A kind owl can see great at night! He showed the kitten the safe road back home.',
    visualCues: [
      { icon: '🦉', term: 'friendly owl', meaningEn: 'a kind night bird happy to make friends' },
      { icon: '🏠', term: 'helped the kitten', meaningEn: 'guided the baby cat safely back home' },
    ],
  },

  // === l2_003: The Rainbow Bridge ===
  'l2_003:p1': {
    paragraphId: 'l2_003:p1',
    sceneId: 'l2_003_p1',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'light_orb',
      secondary: 'singing_bird',
      badgeEn: 'Rainbow Glow!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A bright seven-color rainbow curving across the fresh sky after rain.',
    easyEnglish: 'When the raindrops stopped falling, a big arch of bright colors came out in the sky.',
    visualCues: [
      { icon: '🌦️', term: 'After the rain stopped', meaningEn: 'right when water finished falling from clouds' },
      { icon: '🌈', term: 'rainbow appeared', meaningEn: 'a curved band of colors showed up in the sky' },
    ],
  },
  'l2_003:p2': {
    paragraphId: 'l2_003:p2',
    sceneId: 'l2_003_p2',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'kid',
      secondary: 'dog',
      badgeEn: 'Sky Bridge',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Happy children rushing outdoors to point up at the rainbow arch.',
    easyEnglish: 'Kids dashed out the door to look up at the rainbow—it looked just like a painted bridge in the air!',
    visualCues: [
      { icon: '🏃', term: 'ran outside', meaningEn: 'hurried out of the house into the open air' },
      { icon: '🌉', term: 'colorful bridge', meaningEn: 'the curved rainbow arch full of bright colors' },
    ],
  },

  // === l2_004: The Brave Mouse ===
  'l2_004:p1': {
    paragraphId: 'l2_004:p1',
    sceneId: 'l2_004_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'mouse',
      badgeEn: 'Tiny Mouse',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A tiny gray mouse peeking out from a cozy corner of a large house.',
    easyEnglish: 'Long ago, an itty-bitty mouse made his cozy home inside a giant house.',
    visualCues: [
      { icon: '🐭', term: 'very small mouse', meaningEn: 'a tiny furry creature with whiskers' },
      { icon: '🏡', term: 'big house', meaningEn: 'a large home with big rooms' },
    ],
  },
  'l2_004:p2': {
    paragraphId: 'l2_004:p2',
    sceneId: 'l2_004_p2',
    scene: {
      backdrop: 'cozy_room',
      primary: 'cat',
      secondary: 'mouse',
      badgeEn: 'Hungry Cat!',
      effect: 'wind',
    },
    sceneCaptionEn: 'A large hungry cat sneaking into the house sniffing around for snacks.',
    easyEnglish: 'Then a huge, hungry cat walked inside, sniffing around to find something yummy to eat.',
    visualCues: [
      { icon: '🐈', term: 'big cat', meaningEn: 'a large sneaky cat on quiet paws' },
      { icon: '🍽️', term: 'looking for food', meaningEn: 'searching for something to eat' },
    ],
  },
  'l2_004:p3': {
    paragraphId: 'l2_004:p3',
    sceneId: 'l2_004_p3',
    scene: {
      backdrop: 'cozy_room',
      primary: 'mouse',
      secondary: 'cat',
      badgeEn: 'Brave Boom!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The fearless little mouse making a big bang that sends the startled cat running!',
    easyEnglish: 'The little mouse was not afraid! He made a giant BANG that surprised the cat and made it run away.',
    visualCues: [
      { icon: '🦁', term: 'brave mouse', meaningEn: 'a mouse full of courage even though he is tiny' },
      { icon: '📢', term: 'loud noise', meaningEn: 'a big, booming sound' },
      { icon: '💨', term: 'scared the cat away', meaningEn: 'frightened the cat so it ran off fast' },
    ],
  },

  // === l2_005: The Magic Garden ===
  'l2_005:p1': {
    paragraphId: 'l2_005:p1',
    sceneId: 'l2_005_p1',
    scene: {
      backdrop: 'magic_garden',
      primary: 'light_orb',
      secondary: 'singing_bird',
      badgeEn: 'Secret Garden',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A hidden, glowing flower garden tucked right in the center of the woods.',
    easyEnglish: 'Right in the center of the woods hides a special flower garden that almost nobody knows about.',
    visualCues: [
      { icon: '🌲', term: 'middle of the forest', meaningEn: 'right in the center of the deep woods' },
      { icon: '🌺', term: 'secret garden', meaningEn: 'a hidden place full of magical plants and flowers' },
    ],
  },
  'l2_005:p2': {
    paragraphId: 'l2_005:p2',
    sceneId: 'l2_005_p2',
    scene: {
      backdrop: 'magic_garden',
      primary: 'kid',
      secondary: 'light_orb',
      badgeEn: 'Color Magic!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'A gentle finger tap makes glowing petals shift from blue to gold and pink.',
    easyEnglish: 'When you gently tap a petal with your finger, the flower magically switches to a brand-new color!',
    visualCues: [
      { icon: '🌸', term: 'change colors', meaningEn: 'turn from one bright color into another' },
      { icon: '👆', term: 'touch them', meaningEn: 'gently tap the petals with your hand' },
    ],
  },

  // === l2_006: The Treasure Map ===
  'l2_006:p1': {
    paragraphId: 'l2_006:p1',
    sceneId: 'l2_006_p1',
    scene: {
      backdrop: 'cozy_room',
      primary: 'kid',
      secondary: 'magic_book',
      badgeEn: 'Old Map Found!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Tom peeking beneath his bed and pulling out a rolled-up old paper map.',
    easyEnglish: 'Tom looked down below his bed and discovered an old paper drawing of secret places!',
    visualCues: [
      { icon: '🗺️', term: 'old map', meaningEn: 'a paper drawing showing roads and landmarks' },
      { icon: '🛏️', term: 'under his bed', meaningEn: 'in the low space beneath where he sleeps' },
    ],
  },
  'l2_006:p2': {
    paragraphId: 'l2_006:p2',
    sceneId: 'l2_006_p2',
    scene: {
      backdrop: 'magic_garden',
      primary: 'treasure_chest',
      secondary: 'kid',
      badgeEn: 'Hidden Treasure',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Following a dotted trail on the map to a sparkling treasure chest in the garden.',
    easyEnglish: 'Lines on the map pointed the way outside to a secret chest of goodies tucked in the garden!',
    visualCues: [
      { icon: '👣', term: 'path', meaningEn: 'a trail showing which way to walk' },
      { icon: '💎', term: 'hidden treasure', meaningEn: 'special prizes tucked out of sight' },
    ],
  },

  // === l2_007: The Flying Kite ===
  'l2_007:p1': {
    paragraphId: 'l2_007:p1',
    sceneId: 'l2_007_p1',
    scene: {
      backdrop: 'windy_hill',
      primary: 'kite',
      badgeEn: 'Windy Hill!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Strong breezes sweeping across the grassy hilltop.',
    easyEnglish: 'Big gusts of moving air whooshed across the grassy hill today—perfect weather for kites!',
    visualCues: [
      { icon: '💨', term: 'wind blew strongly', meaningEn: 'fast, powerful air whooshed past' },
      { icon: '⛰️', term: 'on the hill', meaningEn: 'atop the high grassy slope' },
    ],
  },
  'l2_007:p2': {
    paragraphId: 'l2_007:p2',
    sceneId: 'l2_007_p2',
    scene: {
      backdrop: 'windy_hill',
      primary: 'kid',
      secondary: 'kite',
      badgeEn: 'High Kites!',
      effect: 'wind',
    },
    sceneCaptionEn: 'Laughing children holding strings as bright kites dance high among the clouds.',
    easyEnglish: 'Kids held onto long strings while their bright kites danced way up near the clouds.',
    visualCues: [
      { icon: '🪁', term: 'colorful kites', meaningEn: 'bright flying toys on long strings' },
      { icon: '🌤️', term: 'high in the sky', meaningEn: 'way up above the ground near the clouds' },
    ],
  },

  // === l2_008: The Sleepy Bear ===
  'l2_008:p1': {
    paragraphId: 'l2_008:p1',
    sceneId: 'l2_008_p1',
    scene: {
      backdrop: 'snowy_cave',
      primary: 'bear',
      badgeEn: 'Sleepy Bear',
      effect: 'wind',
    },
    sceneCaptionEn: 'Chilly winter snowflakes falling as a fuzzy brown bear lets out a big yawn.',
    easyEnglish: 'Cold snowy days were on the way, and the big brown bear began to yawn and feel ready for bed.',
    visualCues: [
      { icon: '❄️', term: 'Winter was coming', meaningEn: 'the cold, snowy season was about to start' },
      { icon: '🥱', term: 'felt very sleepy', meaningEn: 'yawned and wanted to take a long nap' },
    ],
  },
  'l2_008:p2': {
    paragraphId: 'l2_008:p2',
    sceneId: 'l2_008_p2',
    scene: {
      backdrop: 'snowy_cave',
      primary: 'bear',
      secondary: 'moon_stars',
      badgeEn: 'Warm Cave Nap',
      effect: 'stars',
    },
    sceneCaptionEn: 'Curled up snug inside a dry rock cave until warm spring flowers bloom.',
    easyEnglish: 'He tucked himself into a cozy rock cave to take a long winter nap until warm spring returns.',
    visualCues: [
      { icon: '🕳️', term: 'warm cave', meaningEn: 'a cozy, sheltered room inside a rocky hill' },
      { icon: '🌷', term: 'sleep until spring', meaningEn: 'nap all winter until flowers bloom again' },
    ],
  },

  // === l2_009: The Kind Farmer ===
  'l2_009:p1': {
    paragraphId: 'l2_009:p1',
    sceneId: 'l2_009_p1',
    scene: {
      backdrop: 'sunny_farm',
      primary: 'farmer',
      secondary: 'dog',
      badgeEn: 'Busy Farm Day',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'A cheerful farmer watering and tending rows of green crops under the warm sun.',
    easyEnglish: 'Every day under the sun, the farmer watered plants and took good care of his fields.',
    visualCues: [
      { icon: '👨‍🌾', term: 'worked hard', meaningEn: 'put in lots of care and effort all day' },
      { icon: '🚜', term: 'on his farm', meaningEn: 'land where tasty crops and vegetables grow' },
    ],
  },
  'l2_009:p2': {
    paragraphId: 'l2_009:p2',
    sceneId: 'l2_009_p2',
    scene: {
      backdrop: 'sunny_farm',
      primary: 'farmer',
      secondary: 'family',
      badgeEn: 'Sharing Veggies',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'The generous farmer giving baskets of fresh carrots and greens to smiling neighbors.',
    easyEnglish: 'He gladly gave baskets of crunchy carrots and yummy greens to families living nearby.',
    visualCues: [
      { icon: '🥕', term: 'shared his vegetables', meaningEn: 'gave fresh carrots, corn, and greens to others' },
      { icon: '🏘️', term: 'neighbors', meaningEn: 'the people and families who live nearby' },
    ],
  },

  // === l2_010: The Moon Princess ===
  'l2_010:p1': {
    paragraphId: 'l2_010:p1',
    sceneId: 'l2_010_p1',
    scene: {
      backdrop: 'moonlit_earth',
      primary: 'princess',
      secondary: 'moon_stars',
      badgeEn: 'Moon Princess',
      effect: 'stars',
    },
    sceneCaptionEn: 'A gentle princess in a starlight gown living high up on the glowing moon.',
    easyEnglish: 'Many, many years ago, a lovely princess had a shining home way up on the silver moon.',
    visualCues: [
      { icon: '👑', term: 'beautiful princess', meaningEn: 'a gentle royal girl wearing a sparkling crown' },
      { icon: '🌙', term: 'lived on the moon', meaningEn: 'made her home high up on the glowing moon' },
    ],
  },
  'l2_010:p2': {
    paragraphId: 'l2_010:p2',
    sceneId: 'l2_010_p2',
    scene: {
      backdrop: 'moonlit_earth',
      primary: 'princess',
      secondary: 'kid',
      badgeEn: 'Night Guardian',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'Soft moonbeams shining down from the princess onto sleeping children on Earth.',
    easyEnglish: 'Each night while kids on Earth slept in bed, she smiled down and kept them safe and cozy.',
    visualCues: [
      { icon: '🛡️', term: 'watched over', meaningEn: 'looked after kindly to keep everyone safe' },
      { icon: '🌍', term: 'sleeping children on Earth', meaningEn: 'kids dreaming in their beds down on our planet' },
    ],
  },

  // === l2_boss: The Echo Spirit ===
  'l2_boss:p1': {
    paragraphId: 'l2_boss:p1',
    sceneId: 'l2_boss_p1',
    scene: {
      backdrop: 'valley_morning',
      primary: 'spirit',
      secondary: 'singing_bird',
      badgeEn: 'Echo Spirit',
      effect: 'music',
    },
    sceneCaptionEn: 'A shimmering magical spirit listening to every gentle sound in the center of Echo Valley.',
    easyEnglish: 'Right in the middle of Echo Valley lives a magical spirit who hears every whisper, song, and breeze!',
    visualCues: [
      { icon: '🏞️', term: 'heart of Echo Valley', meaningEn: 'the very center of the green valley' },
      { icon: '🧚', term: 'magical spirit', meaningEn: 'a glowing fairy-like guardian of nature' },
      { icon: '👂', term: 'hear every sound', meaningEn: 'listen to even the tiniest bird chirp or breeze' },
    ],
  },
  'l2_boss:p2': {
    paragraphId: 'l2_boss:p2',
    sceneId: 'l2_boss_p2',
    scene: {
      backdrop: 'valley_morning',
      primary: 'spirit',
      secondary: 'light_orb',
      badgeEn: 'Silver & Blue',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Long silver hair floating softly around the spirit’s bright blue eyes.',
    easyEnglish: 'Her hair shines like silver moonlight, her eyes glow bright blue, and her voice sounds like a lullaby.',
    visualCues: [
      { icon: '✨', term: 'long silver hair', meaningEn: 'flowing hair shining white-silver like moonbeams' },
      { icon: '💎', term: 'glowing blue eyes', meaningEn: 'bright blue eyes shining with gentle light' },
      { icon: '🎶', term: 'soft and gentle', meaningEn: 'quiet, calm, and kind to hear' },
    ],
  },
  'l2_boss:p3': {
    paragraphId: 'l2_boss:p3',
    sceneId: 'l2_boss_p3',
    scene: {
      backdrop: 'valley_morning',
      primary: 'spirit',
      secondary: 'kid',
      badgeEn: 'Hello Traveler!',
      effect: 'light_rays',
    },
    sceneCaptionEn: 'The friendly Echo Spirit waving warmly to the young valley explorer.',
    easyEnglish: 'She waves hello to you! She saw every brave step you took on your trip across the valley.',
    visualCues: [
      { icon: '🎒', term: 'young traveler', meaningEn: 'a brave kid exploring new places' },
      { icon: '🗺️', term: 'journey through the valley', meaningEn: 'your whole trip across the hills and meadows' },
    ],
  },
  'l2_boss:p4': {
    paragraphId: 'l2_boss:p4',
    sceneId: 'l2_boss_p4',
    scene: {
      backdrop: 'rainbow_sky',
      primary: 'medal_trophy',
      secondary: 'spirit',
      badgeEn: 'Ready to Shine!',
      effect: 'sparkles',
    },
    sceneCaptionEn: 'Celebrating all the new words learned and friends helped along the way.',
    easyEnglish: 'Because you practiced great new words and were kind to animals and neighbors, you are ready for a bigger quest!',
    visualCues: [
      { icon: '📖', term: 'learned many new words', meaningEn: 'grew your English word power' },
      { icon: '🤝', term: 'helped many friends', meaningEn: 'was kind to kittens, farmers, and valley pals' },
    ],
  },
  'l2_boss:p5': {
    paragraphId: 'l2_boss:p5',
    sceneId: 'l2_boss_p5',
    scene: {
      backdrop: 'ocean_reef',
      primary: 'dolphin',
      secondary: 'spirit',
      badgeEn: 'Shining Sea!',
      effect: 'bubbles',
    },
    sceneCaptionEn: 'Playful dolphins leaping over sparkling ocean waves toward underwater wonders.',
    easyEnglish: 'Next stop: the sparkling ocean! Dive in with friendly dolphins to uncover amazing underwater surprises.',
    visualCues: [
      { icon: '🌊', term: 'Shining Sea', meaningEn: 'the sparkling blue ocean waiting ahead' },
      { icon: '🐬', term: 'Swim with the dolphins', meaningEn: 'glide through the waves alongside playful dolphins' },
      { icon: '🐚', term: 'secrets of the deep', meaningEn: 'hidden wonders far below the ocean waves' },
    ],
  },
};
