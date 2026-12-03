import { ArcadeBadgeDef, ArcadeGameId, ArcadeStats, SubjectType } from '../types';
import { PERIODIC_ELEMENTS, PeriodicElement } from '../components/PeriodicTableModal';
import { PHYSICS_EQUATIONS, PhysicsEquation } from '../components/PhysicsEquationsModal';

export interface ArcadeGameMeta {
  id: ArcadeGameId;
  title: string;
  subtitle: string;
  dimensionLabel?: '3D WebGL' | '2D Canvas';
  tagline: string;
  subjectsLabel: string;
  estimatedTime: string;
  howToPlay: string[];
  accentBg: string;
  accentText: string;
}

export const ARCADE_GAMES: ArcadeGameMeta[] = [
  {
    id: 'starlight_flight_3d',
    title: 'Starlight Gate Flight 3D',
    subtitle: '3D Spatial Arena · All Subjects',
    dimensionLabel: '3D WebGL',
    tagline: 'Pilot a 3D starcraft through glowing answer gates across an illuminated star canyon. Bank left/right or tap lanes to lock in answers!',
    subjectsLabel: 'Maths, English, Reasoning, Chemistry, Physics',
    estimatedTime: '90s flight',
    howToPlay: [
      'Read the live question at the top of your cockpit visor.',
      'Steer your 3D craft into Gate A, B, C, or D using Arrow keys, A/D, 1–4, or by tapping a lane.',
      'Consecutive gate hits accelerate speed and multiply XP up to 5×. Wrong gates pause briefly with a worked explanation.'
    ],
    accentBg: 'bg-indigo-100 dark:bg-indigo-950',
    accentText: 'text-indigo-900 dark:text-indigo-300'
  },
  {
    id: 'streak_sprint',
    title: '60-Second Streak Sprint',
    subtitle: 'All Subjects · All Education Levels',
    dimensionLabel: '2D Canvas',
    tagline: 'Answer rapid-fire questions before the clock hits zero. Build consecutive streaks to multiply your score up to 5×.',
    subjectsLabel: 'Maths, English, Reasoning, Chemistry, Physics',
    estimatedTime: '60s rounds',
    howToPlay: [
      'Choose your education stage and subject (or All Subjects mix).',
      'Answer as many questions as possible in 60 seconds using mouse/touch or keys 1–4.',
      'Consecutive right answers raise your streak multiplier (1× -> 2× -> 3× -> 5×).',
      'Review any missed questions with step-by-step explanations at the end.'
    ],
    accentBg: 'bg-blue-100 dark:bg-blue-950',
    accentText: 'text-blue-900 dark:text-blue-300'
  },
  {
    id: 'pair_match',
    title: 'Pair & Formula Match',
    subtitle: 'Memory & Concept Linking',
    tagline: 'Match equations to physical quantities, chemical symbols to elements, maths equivalences, or synonyms against the clock.',
    subjectsLabel: 'Physics, Chemistry, Maths, English, Reasoning',
    estimatedTime: '1–2 mins',
    howToPlay: [
      'Tap one prompt card on the left and its matching partner on the right (or on the grid).',
      'Fewer wrong guesses earn a high accuracy bonus.',
      'Switch subjects anytime to practise Physics equations, Periodic symbols, or Vocabulary.'
    ],
    accentBg: 'bg-emerald-100 dark:bg-emerald-950',
    accentText: 'text-emerald-900 dark:text-emerald-300'
  },
  {
    id: 'science_hunter',
    title: 'Periodic Table & Equation Hunter',
    subtitle: 'GCSE & Secondary Science Challenge',
    tagline: 'Read scientific clues and pinpoint the exact element tile or Physics formula card before the round timer expires.',
    subjectsLabel: 'Chemistry Elements & Physics Equations',
    estimatedTime: '90s hunt',
    howToPlay: [
      'Pick Chemistry Elements, Physics Equations, or Combined Science Hunt.',
      'Read the clue card carefully (atomic mass, group, electron shells, or physical relationship).',
      'Tap the matching element tile or Physics equation card. Use 1 free clue hint per miss if stuck!'
    ],
    accentBg: 'bg-cyan-100 dark:bg-cyan-950',
    accentText: 'text-cyan-900 dark:text-cyan-300'
  },
  {
    id: 'survival_ladder',
    title: '3-Lives Survival Ladder',
    subtitle: 'Progressive Mastery Climb',
    tagline: 'Climb from Foundation through Intermediate to Advanced questions with 3 hearts. Losing a heart reveals the full worked method.',
    subjectsLabel: 'Maths, English, Reasoning, Chemistry, Physics',
    estimatedTime: 'Endless climb',
    howToPlay: [
      'You begin on Tier 1 (Foundation) with 3 Lives.',
      'Every 3 correct answers promotes you to a higher difficulty tier with bigger XP.',
      'When you miss a question, you lose 1 life and inspect the worked explanation before continuing.'
    ],
    accentBg: 'bg-rose-100 dark:bg-rose-950',
    accentText: 'text-rose-900 dark:text-rose-300'
  },
  {
    id: 'cipher_breaker',
    title: 'Cipher & Logic Breaker',
    subtitle: 'Codes, Anagrams & Pattern Puzzles',
    tagline: 'Crack Caesar letter-shift ciphers, unscramble curriculum words, and complete logical number or letter sequences.',
    subjectsLabel: 'Verbal Reasoning, English, Mathematics',
    estimatedTime: '90s challenge',
    howToPlay: [
      'Each stage rotates through Letter-Shift Ciphers, Academic Word Unscrambles, and Pattern Sequences.',
      'For anagrams, click letter tiles or type directly on your keyboard.',
      'Higher education levels unlock multi-step shifts and trickier vocabulary.'
    ],
    accentBg: 'bg-purple-100 dark:bg-purple-950',
    accentText: 'text-purple-900 dark:text-purple-300'
  }
];

export const ARCADE_BADGES: ArcadeBadgeDef[] = [
  {
    id: 'first_run',
    title: 'Arcade Starter',
    description: 'Complete your first Play & Learn Arcade session.',
    criteria: '1+ game completed'
  },
  {
    id: 'streak_5',
    title: 'Sharp Momentum',
    description: 'Reach a 5-answer streak without a mistake.',
    criteria: '5+ streak'
  },
  {
    id: 'streak_12',
    title: 'Unstoppable Focus',
    description: 'Reach a 12-answer streak in a single session.',
    criteria: '12+ streak'
  },
  {
    id: 'xp_500',
    title: 'Rising Scholar',
    description: 'Earn 500 cumulative Arcade XP across any subjects.',
    criteria: '500+ total XP'
  },
  {
    id: 'xp_2000',
    title: 'Master Tactician',
    description: 'Earn 2,000 cumulative Arcade XP across all modes.',
    criteria: '2,000+ total XP'
  },
  {
    id: 'speed_matcher',
    title: 'Formula Linker',
    description: 'Score 200+ points in Pair & Formula Match.',
    criteria: '200+ Pair Match score'
  },
  {
    id: 'science_scout',
    title: 'Lab Pathfinder',
    description: 'Score 240+ points in Periodic Table & Equation Hunter.',
    criteria: '240+ Science Hunter score'
  },
  {
    id: 'cipher_master',
    title: 'Codebreaker',
    description: 'Score 200+ points in Cipher & Logic Breaker.',
    criteria: '200+ Cipher score'
  },
  {
    id: 'survivor_tier3',
    title: 'Summit Climber',
    description: 'Score 300+ points in 3-Lives Survival Ladder.',
    criteria: '300+ Survival score'
  },
  {
    id: 'starlight_ace',
    title: 'Starlight Pilot',
    description: 'Score 300+ points in Starlight Gate Flight 3D.',
    criteria: '300+ 3D Flight score'
  }
];

export function createInitialArcadeStats(uid: string): ArcadeStats {
  return {
    uid,
    totalXp: 0,
    gamesPlayed: 0,
    bestStreak: 0,
    highScores: {
      starlight_flight_3d: 0,
      streak_sprint: 0,
      pair_match: 0,
      science_hunter: 0,
      survival_ladder: 0,
      cipher_breaker: 0
    },
    unlockedBadges: [],
    recentMissed: []
  };
}

export interface MatchPairItem {
  id: string;
  left: string;
  right: string;
  explanation: string;
  subject: SubjectType;
}

export function getMatchPairsFor(subject: SubjectType | 'All', level: string): MatchPairItem[] {
  const low = level.toLowerCase();
  const isPrimary = low.includes('primary') || low.includes('eyfs') || low.includes('4–11');
  const isAdvanced = low.includes('a-level') || low.includes('higher') || low.includes('adult') || low.includes('18+');

  const mathPairs: MatchPairItem[] = isPrimary
    ? [
        { id: 'm1', left: '1/2', right: '50% (0.5)', explanation: 'Half equals 0.5 or 50%.', subject: 'Mathematics' },
        { id: 'm2', left: '1/4', right: '25% (0.25)', explanation: 'One quarter equals 25% or 0.25.', subject: 'Mathematics' },
        { id: 'm3', left: '3/4', right: '75% (0.75)', explanation: 'Three quarters equals 75% or 0.75.', subject: 'Mathematics' },
        { id: 'm4', left: '1/5', right: '20% (0.2)', explanation: 'One fifth equals 20% or 0.2.', subject: 'Mathematics' },
        { id: 'm5', left: '12 × 8', right: '96', explanation: '12 lots of 8 make 96.', subject: 'Mathematics' },
        { id: 'm6', left: '144 ÷ 12', right: '12', explanation: '12 × 12 = 144, so 144 ÷ 12 = 12.', subject: 'Mathematics' },
        { id: 'm7', left: 'Perimeter of 5cm square', right: '20 cm', explanation: '4 equal sides × 5 cm = 20 cm.', subject: 'Mathematics' },
        { id: 'm8', left: '1/10', right: '10% (0.1)', explanation: 'One tenth equals 10% or 0.1.', subject: 'Mathematics' }
      ]
    : isAdvanced
    ? [
        { id: 'ma1', left: 'd/dx (x³)', right: '3x²', explanation: 'Power rule: bring down 3 and subtract 1 from exponent.', subject: 'Mathematics' },
        { id: 'ma2', left: 'd/dx (sin x)', right: 'cos x', explanation: 'The derivative of sin(x) in radians is cos(x).', subject: 'Mathematics' },
        { id: 'ma3', left: 'log₁₀(1000)', right: '3', explanation: '10³ = 1000, so log₁₀(1000) = 3.', subject: 'Mathematics' },
        { id: 'ma4', left: 'd/dx (e²ˣ)', right: '2e²ˣ', explanation: 'Chain rule gives 2e²ˣ.', subject: 'Mathematics' },
        { id: 'ma5', left: '∫ 2x dx', right: 'x² + C', explanation: 'Antiderivative of 2x is x² + C.', subject: 'Mathematics' },
        { id: 'ma6', left: 'sin²θ + cos²θ', right: '1', explanation: 'Fundamental Pythagorean trigonometric identity.', subject: 'Mathematics' },
        { id: 'ma7', left: 'e^(iπ) + 1', right: '0', explanation: 'Euler identity: e^(iπ) = -1.', subject: 'Mathematics' },
        { id: 'ma8', left: 'Gradient of 3y = 6x + 9', right: '2', explanation: 'Rearranging gives y = 2x + 3, so gradient m = 2.', subject: 'Mathematics' }
      ]
    : [
        { id: 'ms1', left: 'a² − b²', right: '(a − b)(a + b)', explanation: 'Difference of two squares identity.', subject: 'Mathematics' },
        { id: 'ms2', left: '3/8 as decimal', right: '0.375', explanation: '3 ÷ 8 = 0.375.', subject: 'Mathematics' },
        { id: 'ms3', left: 'Angle sum in triangle', right: '180°', explanation: 'Interior angles of any triangle sum to 180°.', subject: 'Mathematics' },
        { id: 'ms4', left: 'Area of circle', right: 'π r²', explanation: 'Area = π × radius².', subject: 'Mathematics' },
        { id: 'ms5', left: 'Pythagoras theorem', right: 'a² + b² = c²', explanation: 'Relates sides of a right-angled triangle.', subject: 'Mathematics' },
        { id: 'ms6', left: '2⁻³', right: '1/8', explanation: 'Negative power means reciprocal: 1 / 2³ = 1/8.', subject: 'Mathematics' },
        { id: 'ms7', left: '5% of 240', right: '12', explanation: '10% is 24, so 5% is half of 24 = 12.', subject: 'Mathematics' },
        { id: 'ms8', left: '√196', right: '14', explanation: '14 × 14 = 196.', subject: 'Mathematics' }
      ];

  const englishPairs: MatchPairItem[] = isPrimary
    ? [
        { id: 'e1', left: 'Generous (synonym)', right: 'Kind & giving', explanation: 'Generous describes someone happy to share or give.', subject: 'English' },
        { id: 'e2', left: 'Ancient (antonym)', right: 'Modern', explanation: 'Modern is the opposite of ancient.', subject: 'English' },
        { id: 'e3', left: 'Swift (synonym)', right: 'Rapid', explanation: 'Swift and rapid both mean fast.', subject: 'English' },
        { id: 'e4', left: 'Courageous (synonym)', right: 'Brave', explanation: 'Courageous means showing bravery.', subject: 'English' },
        { id: 'e5', left: 'Enormous (antonym)', right: 'Tiny', explanation: 'Tiny is the opposite of enormous.', subject: 'English' },
        { id: 'e6', left: 'Simile', right: 'Compares using like or as', explanation: 'Similes compare using "like" or "as".', subject: 'English' },
        { id: 'e7', left: 'Adjective', right: 'Describes a noun', explanation: 'Adjectives modify nouns (e.g., bright star).', subject: 'English' },
        { id: 'e8', left: 'Verb', right: 'Action or state word', explanation: 'Verbs describe actions or states of being.', subject: 'English' }
      ]
    : [
        { id: 'ea1', left: 'Pragmatic', right: 'Practical & realistic', explanation: 'Pragmatic focuses on practical outcomes.', subject: 'English' },
        { id: 'ea2', left: 'Ephemeral', right: 'Short-lived', explanation: 'Ephemeral things last a brief time.', subject: 'English' },
        { id: 'ea3', left: 'Ambiguous', right: 'Open to multiple meanings', explanation: 'Ambiguous wording can be interpreted in more than one way.', subject: 'English' },
        { id: 'ea4', left: 'Meticulous', right: 'Very careful with detail', explanation: 'Meticulous means thorough and exact.', subject: 'English' },
        { id: 'ea5', left: 'Oxymoron', right: 'Two opposite words paired', explanation: 'Examples include "deafening silence" or "bitter sweet".', subject: 'English' },
        { id: 'ea6', left: 'Alliteration', right: 'Repeated starting sounds', explanation: 'Alliteration repeats initial consonant sounds.', subject: 'English' },
        { id: 'ea7', left: 'Concise', right: 'Brief and clear', explanation: 'Concise writing avoids unnecessary words.', subject: 'English' },
        { id: 'ea8', left: 'Ubiquitous', right: 'Found everywhere', explanation: 'Ubiquitous means seeming to appear everywhere.', subject: 'English' }
      ];

  const vrPairs: MatchPairItem[] = [
    { id: 'v1', left: 'Prefix "anti-"', right: 'Against / opposite', explanation: '"Anti-" indicates opposition (e.g., anticlockwise).', subject: 'Verbal Reasoning' },
    { id: 'v2', left: 'Prefix "bio-"', right: 'Life / living', explanation: '"Bio-" relates to life (biology, biography).', subject: 'Verbal Reasoning' },
    { id: 'v3', left: 'Prefix "chron-"', right: 'Time', explanation: '"Chron-" relates to time (chronological).', subject: 'Verbal Reasoning' },
    { id: 'v4', left: 'Thermometer : Temperature', right: 'Barometer : Pressure', explanation: 'Each instrument measures the paired quantity.', subject: 'Verbal Reasoning' },
    { id: 'v5', left: 'Chapter : Book', right: 'Scene : Play', explanation: 'A structural unit within the whole work.', subject: 'Verbal Reasoning' },
    { id: 'v6', left: 'Root "graph"', right: 'Write / draw', explanation: '"Graph" means writing or recording (autograph).', subject: 'Verbal Reasoning' },
    { id: 'v7', left: 'Prefix "sub-"', right: 'Under / below', explanation: '"Sub-" means beneath (submarine, subway).', subject: 'Verbal Reasoning' },
    { id: 'v8', left: 'Carpenter : Timber', right: 'Sculptor : Marble', explanation: 'Artisan paired with primary material.', subject: 'Verbal Reasoning' }
  ];

  const chemPairs: MatchPairItem[] = [
    { id: 'c1', left: 'Na (Z = 11)', right: 'Sodium — Group 1 Alkali Metal', explanation: 'Na is Sodium, reactive Group 1 metal with shells 2,8,1.', subject: 'Chemistry' },
    { id: 'c2', left: 'Cl (Z = 17)', right: 'Chlorine — Group 7 Halogen', explanation: 'Cl is Chlorine, halogen with relative atomic mass 35.5.', subject: 'Chemistry' },
    { id: 'c3', left: 'Fe', right: 'Iron — Transition Metal', explanation: 'Fe (Ferrum) is Iron, magnetic transition metal.', subject: 'Chemistry' },
    { id: 'c4', left: 'K (Z = 19)', right: 'Potassium — Group 1 Metal', explanation: 'K (Kalium) is Potassium, burns with a lilac flame.', subject: 'Chemistry' },
    { id: 'c5', left: 'SO₄²⁻', right: 'Sulfate ion', explanation: 'Sulfate ion carries a 2− charge.', subject: 'Chemistry' },
    { id: 'c6', left: 'CO₃²⁻', right: 'Carbonate ion', explanation: 'Carbonate ion reacts with acids to produce CO₂.', subject: 'Chemistry' },
    { id: 'c7', left: 'pH < 7', right: 'Acidic solution (excess H⁺)', explanation: 'Acids release hydrogen ions (H⁺) in aqueous solution.', subject: 'Chemistry' },
    { id: 'c8', left: 'Ne (Z = 10)', right: 'Neon — Group 0 Noble Gas', explanation: 'Neon has a full outer shell (2,8), making it unreactive.', subject: 'Chemistry' }
  ];

  const physPairs: MatchPairItem[] = PHYSICS_EQUATIONS.filter(e => Boolean(e.symbolEquation))
    .slice(0, 12)
    .map((eq) => ({
      id: `p-${eq.id}`,
      left: eq.title,
      right: eq.symbolEquation!,
      explanation: `${eq.title}: ${eq.wordEquation}.`,
      subject: 'Physics' as SubjectType
    }));

  if (subject === 'Mathematics') return mathPairs;
  if (subject === 'English') return englishPairs;
  if (subject === 'Verbal Reasoning') return vrPairs;
  if (subject === 'Chemistry') return chemPairs;
  if (subject === 'Physics') return physPairs;

  // Mixed across subjects
  return [
    mathPairs[0],
    mathPairs[1],
    englishPairs[0],
    vrPairs[0],
    chemPairs[0],
    chemPairs[1],
    physPairs[0],
    physPairs[2]
  ];
}

export interface ScienceClueChallenge {
  id: string;
  mode: 'chemistry' | 'physics';
  clue: string;
  hint: string;
  targetId: string; // element symbol or physics equation id string
  targetLabel: string;
  explanation: string;
}

export const KEY_ELEMENTS_FOR_HUNT: PeriodicElement[] = PERIODIC_ELEMENTS.filter(
  el => el.z <= 20 || ['Fe', 'Cu', 'Zn', 'Br', 'Ag', 'I', 'Au'].includes(el.symbol)
);

export const KEY_EQUATIONS_FOR_HUNT: PhysicsEquation[] = PHYSICS_EQUATIONS.filter(
  eq => Boolean(eq.symbolEquation)
).slice(0, 16);

export function buildChemistryClues(): ScienceClueChallenge[] {
  const customClues: Record<string, { clue: string; hint: string; explanation: string }> = {
    H: {
      clue: 'Lightest element (atomic number 1) that forms water when combusted in oxygen.',
      hint: 'Period 1, Group Non-metal, A_r = 1.',
      explanation: 'Hydrogen (H) has Z = 1 and relative atomic mass 1.'
    },
    He: {
      clue: 'Unreactive noble gas in Period 1 with a full outer shell of just 2 electrons.',
      hint: 'Atomic number 2, used in balloons.',
      explanation: 'Helium (He) has electron configuration 2 and sits at the top of Group 0.'
    },
    Li: {
      clue: 'Lightest Group 1 alkali metal with electron configuration 2,1.',
      hint: 'Atomic number 3, crimson flame test.',
      explanation: 'Lithium (Li, Z = 3) is the top alkali metal in Group 1.'
    },
    C: {
      clue: 'Group 4 non-metal with 4 outer-shell electrons that forms diamonds, graphite, and organic polymers.',
      hint: 'Atomic number 6, A_r = 12.',
      explanation: 'Carbon (C, Z = 6, shells 2,4) forms four covalent bonds.'
    },
    N: {
      clue: 'Group 5 non-metal making up about 78% of Earth’s dry atmosphere.',
      hint: 'Atomic number 7, A_r = 14.',
      explanation: 'Nitrogen (N, Z = 7) has shells 2,5 and forms diatomic N₂.'
    },
    O: {
      clue: 'Group 6 non-metal essential for aerobic respiration with A_r = 16.',
      hint: 'Atomic number 8, shells 2,6.',
      explanation: 'Oxygen (O, Z = 8) gains 2 electrons to form O²⁻ oxide ions.'
    },
    F: {
      clue: 'Most reactive Group 7 halogen in Period 2 with A_r = 19.',
      hint: 'Atomic number 9, shells 2,7.',
      explanation: 'Fluorine (F, Z = 9) is the smallest and most reactive halogen.'
    },
    Ne: {
      clue: 'Period 2 noble gas with full shell configuration 2,8.',
      hint: 'Atomic number 10, glows orange-red in signs.',
      explanation: 'Neon (Ne, Z = 10) sits in Group 0 with A_r = 20.'
    },
    Na: {
      clue: 'Soft Group 1 metal (shells 2,8,1) that fizzes rapidly on water and gives a yellow flame.',
      hint: 'Symbol comes from Latin Natrium; Z = 11.',
      explanation: 'Sodium (Na, Z = 11, A_r = 23) reacts vigorously with water to form NaOH + H₂.'
    },
    Mg: {
      clue: 'Group 2 alkaline earth metal (2,8,2) that burns with a bright white flame.',
      hint: 'Atomic number 12, A_r = 24.',
      explanation: 'Magnesium (Mg, Z = 12) forms Mg²⁺ ions in ionic compounds.'
    },
    Al: {
      clue: 'Group 3 metal extracted from bauxite by electrolysis with molten cryolite.',
      hint: 'Atomic number 13, A_r = 27.',
      explanation: 'Aluminium (Al, Z = 13) forms Al³⁺ ions and has low density.'
    },
    Si: {
      clue: 'Group 4 giant covalent metalloid widely used in microchips and solar cells.',
      hint: 'Atomic number 14, A_r = 28.',
      explanation: 'Silicon (Si, Z = 14) has 4 outer electrons (2,8,4).'
    },
    S: {
      clue: 'Yellow Period 3 non-metal in Group 6 with relative atomic mass 32.',
      hint: 'Atomic number 16, shells 2,8,6.',
      explanation: 'Sulfur (S, Z = 16) forms sulfide S²⁻ and sulfate SO₄²⁻ ions.'
    },
    Cl: {
      clue: 'Pale green Group 7 halogen gas with fractional relative atomic mass 35.5.',
      hint: 'Atomic number 17, shells 2,8,7.',
      explanation: 'Chlorine (Cl, Z = 17) has two common isotopes (³⁵Cl and ³⁷Cl) averaging 35.5.'
    },
    Ar: {
      clue: 'Period 3 noble gas with electron shells 2,8,8 and A_r = 40.',
      hint: 'Atomic number 18, ~0.9% of air.',
      explanation: 'Argon (Ar, Z = 18) has a complete third shell.'
    },
    K: {
      clue: 'Group 1 alkali metal with shells 2,8,8,1 that ignites with a lilac flame on water.',
      hint: 'Symbol from Kalium; Z = 19.',
      explanation: 'Potassium (K, Z = 19, A_r = 39) is more reactive than sodium.'
    },
    Ca: {
      clue: 'Group 2 metal (A_r = 40) found in limestone (CaCO₃) that produces a brick-red flame.',
      hint: 'Atomic number 20, shells 2,8,8,2.',
      explanation: 'Calcium (Ca, Z = 20) forms Ca²⁺ ions.'
    },
    Fe: {
      clue: 'Transition metal (A_r = 56) that forms Fe²⁺ (green) and Fe³⁺ (red-brown) hydroxide precipitates.',
      hint: 'Symbol from Ferrum; Z = 26.',
      explanation: 'Iron (Fe, Z = 26) is also the catalyst in the Haber process.'
    },
    Cu: {
      clue: 'Reddish-brown transition metal (A_r = 63.5) with low reactivity, purified by electrolysis.',
      hint: 'Symbol from Cuprum; Z = 29.',
      explanation: 'Copper (Cu, Z = 29) forms blue Cu²⁺ solutions.'
    },
    Br: {
      clue: 'The only non-metallic element that is liquid at room temperature (red-brown Group 7 halogen).',
      hint: 'Atomic number 35, A_r = 80.',
      explanation: 'Bromine (Br, Z = 35) decolourises orange bromine water when reacted with alkenes.'
    }
  };

  return KEY_ELEMENTS_FOR_HUNT.filter(el => Boolean(customClues[el.symbol])).map((el) => ({
    id: `chem-clue-${el.symbol}`,
    mode: 'chemistry',
    clue: customClues[el.symbol].clue,
    hint: customClues[el.symbol].hint,
    targetId: el.symbol,
    targetLabel: `${el.name} (${el.symbol})`,
    explanation: customClues[el.symbol].explanation
  }));
}

export function buildPhysicsClues(): ScienceClueChallenge[] {
  return KEY_EQUATIONS_FOR_HUNT.map((eq) => ({
    id: `phys-clue-${eq.id}`,
    mode: 'physics',
    clue: `Find the ${eq.topic} equation for: "${eq.title}" (${eq.wordEquation}).`,
    hint: `Tier: ${eq.tier} · Topic: ${eq.topic}`,
    targetId: String(eq.id),
    targetLabel: `${eq.title} (${eq.symbolEquation || eq.wordEquation})`,
    explanation: `${eq.title}: ${eq.symbolEquation ? `${eq.symbolEquation} — ` : ''}${eq.wordEquation}.`
  }));
}

export interface CipherPuzzle {
  id: string;
  kind: 'caesar' | 'anagram' | 'sequence';
  prompt: string;
  displayCode: string;
  answer: string;
  hint: string;
  explanation: string;
}

const ANAGRAM_WORDS_PRIMARY = [
  { word: 'FRACTION', hint: 'Part of a whole written with numerator and denominator.' },
  { word: 'TRIANGLE', hint: 'Three-sided polygon whose angles add up to 180°.' },
  { word: 'SYNONYM', hint: 'A word with the same or nearly the same meaning as another.' },
  { word: 'PLANET', hint: 'Large body orbiting a star such as Earth or Mars.' },
  { word: 'OXYGEN', hint: 'Gas in the air needed for breathing and burning.' },
  { word: 'RHYTHM', hint: 'Pattern of beats in poetry or music.' }
];

const ANAGRAM_WORDS_ADVANCED = [
  { word: 'CATALYST', hint: 'Substance that speeds up a reaction without being used up.' },
  { word: 'MOMENTUM', hint: 'Mass multiplied by velocity (p = m v).' },
  { word: 'METAPHOR', hint: 'Figurative comparison stating one thing is another.' },
  { word: 'TITRATION', hint: 'Quantitative volumetric technique measuring acid-alkali neutralisation.' },
  { word: 'GRADIENT', hint: 'Rate of change or steepness of a line or curve.' },
  { word: 'ELECTRON', hint: 'Negatively charged subatomic particle orbiting the nucleus.' },
  { word: 'ISOTOPE', hint: 'Atoms of the same element with different numbers of neutrons.' },
  { word: 'VELOCITY', hint: 'Speed in a stated direction.' }
];

const CIPHER_WORDS_BASE = [
  'STAR', 'ATOM', 'WAVE', 'CODE', 'MARS', 'MATH', 'HEAT', 'ACID', 'CELL', 'PEAK',
  'FORCE', 'LIGHT', 'POWER', 'LOGIC', 'PROOF', 'PRISM', 'GRAPH', 'JOULE', 'ORBIT', 'SCALE'
];

function shiftWord(word: string, shift: number): string {
  return word
    .toUpperCase()
    .split('')
    .map((ch) => {
      const code = ch.charCodeAt(0);
      if (code < 65 || code > 90) return ch;
      const offset = ((code - 65 + shift) % 26 + 26) % 26;
      return String.fromCharCode(65 + offset);
    })
    .join('');
}

function scrambleWordDeterministic(word: string, seed: number): string {
  const arr = word.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (i * 7 + seed * 3) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  const joined = arr.join('');
  if (joined === word) {
    return arr.reverse().join('');
  }
  return joined;
}

export function generateCipherPuzzle(roundIndex: number, level: string): CipherPuzzle {
  const low = level.toLowerCase();
  const isPrimary = low.includes('primary') || low.includes('eyfs') || low.includes('4–11');
  const isAdvanced = low.includes('a-level') || low.includes('higher') || low.includes('adult') || low.includes('18+');

  const kindCycle: Array<'caesar' | 'anagram' | 'sequence'> = ['caesar', 'anagram', 'sequence'];
  const kind = kindCycle[roundIndex % 3];

  if (kind === 'caesar') {
    const pool = isPrimary ? CIPHER_WORDS_BASE.slice(0, 10) : CIPHER_WORDS_BASE;
    const target = pool[roundIndex % pool.length];
    const shift = isPrimary ? 1 + (roundIndex % 3) : 2 + (roundIndex % 5);
    const encoded = shiftWord(target, shift);
    return {
      id: `cipher-${roundIndex}-${target}`,
      kind: 'caesar',
      prompt: `Decode the secret word! Each letter was shifted forward by +${shift} in the alphabet (e.g. A -> ${shiftWord('A', shift)}).`,
      displayCode: encoded,
      answer: target,
      hint: `Shift each letter backwards by ${shift} positions. Starts with "${target[0]}".`,
      explanation: `Shifting "${encoded}" backward by ${shift} letters gives "${target}".`
    };
  }

  if (kind === 'anagram') {
    const bank = isPrimary ? ANAGRAM_WORDS_PRIMARY : ANAGRAM_WORDS_ADVANCED;
    const pick = bank[roundIndex % bank.length];
    const scrambled = scrambleWordDeterministic(pick.word, roundIndex + 5);
    return {
      id: `anagram-${roundIndex}-${pick.word}`,
      kind: 'anagram',
      prompt: 'Unscramble the curriculum keyword from the tiles below.',
      displayCode: scrambled,
      answer: pick.word,
      hint: pick.hint,
      explanation: `Unscrambling "${scrambled}" forms "${pick.word}" (${pick.hint}).`
    };
  }

  // Sequence puzzle
  if (isAdvanced) {
    const start = 2 + (roundIndex % 4);
    const mult = 2 + (roundIndex % 2);
    const add = 1 + (roundIndex % 3);
    const s1 = start;
    const s2 = s1 * mult + add;
    const s3 = s2 * mult + add;
    const s4 = s3 * mult + add;
    const ans = s4 * mult + add;
    return {
      id: `seq-${roundIndex}-adv`,
      kind: 'sequence',
      prompt: 'Crack the growth rule and enter the missing next number:',
      displayCode: `${s1}, ${s2}, ${s3}, ${s4}, ?`,
      answer: String(ans),
      hint: `Each term is multiplied by ${mult} and then increased by a small constant.`,
      explanation: `Rule is (previous × ${mult}) + ${add}. So ${s4} × ${mult} + ${add} = ${ans}.`
    };
  }

  if (isPrimary) {
    const step = 3 + (roundIndex % 5);
    const start = 4 + (roundIndex % 6) * 2;
    const terms = [start, start + step, start + step * 2, start + step * 3];
    const ans = start + step * 4;
    return {
      id: `seq-${roundIndex}-pri`,
      kind: 'sequence',
      prompt: 'Spot the number pattern and enter the missing value:',
      displayCode: `${terms.join(', ')}, ?`,
      answer: String(ans),
      hint: `Find how much is added between consecutive terms.`,
      explanation: `Each term adds +${step}. ${terms[3]} + ${step} = ${ans}.`
    };
  }

  // Secondary/GCSE second-difference sequence: n² + offset or increasing step
  const base = 3 + (roundIndex % 5);
  const diff0 = 2 + (roundIndex % 3);
  const inc = 2;
  const t1 = base;
  const t2 = t1 + diff0;
  const t3 = t2 + diff0 + inc;
  const t4 = t3 + diff0 + inc * 2;
  const ans = t4 + diff0 + inc * 3;
  return {
    id: `seq-${roundIndex}-sec`,
    kind: 'sequence',
    prompt: 'Determine the second-difference pattern and enter the next term:',
    displayCode: `${t1}, ${t2}, ${t3}, ${t4}, ?`,
    answer: String(ans),
    hint: `Look at the differences between adjacent numbers: +${diff0}, +${diff0 + inc}, +${diff0 + inc * 2}...`,
    explanation: `Differences increase by +${inc} each step, so next jump is +${diff0 + inc * 3}: ${t4} + ${diff0 + inc * 3} = ${ans}.`
  };
}
