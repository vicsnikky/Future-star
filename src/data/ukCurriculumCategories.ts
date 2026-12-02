import { SubjectType } from '../types';

export interface CurriculumCategory {
  id: string;
  name: string;
  description: string;
  examFocus: string;
  levelScope?: string;
  badgeColor?: string;
}

export const UK_CURRICULUM_CATEGORIES: Record<SubjectType, CurriculumCategory[]> = {
  Mathematics: [
    {
      id: 'math-num-pv',
      name: 'Numbers, Place Value & Arithmetic',
      description: 'Rounding, negative numbers, prime factorisation, HCF/LCM, indices & standard form',
      examFocus: 'Primary KS1–KS2 & KS3',
      badgeColor: 'blue'
    },
    {
      id: 'math-frac-dec-pct',
      name: 'Fractions, Decimals & Percentages',
      description: 'Fraction operations, percentage change, compound interest & reverse percentages',
      examFocus: 'All Ages & Functional Skills',
      badgeColor: 'indigo'
    },
    {
      id: 'math-ratio-prop',
      name: 'Ratio, Proportion & Rates',
      description: 'Sharing in ratios, direct/inverse proportion, scaling & compound units',
      examFocus: 'KS2, KS3 & GCSE Core',
      badgeColor: 'emerald'
    },
    {
      id: 'math-alg-seq',
      name: 'Algebra, Equations & Quadratics',
      description: 'Linear & simultaneous equations, quadratics, nth term sequences & functions',
      examFocus: 'KS3, GCSE Higher & A-Level',
      badgeColor: 'purple'
    },
    {
      id: 'math-geom-ang',
      name: 'Geometry, Trigonometry & Circle Theorems',
      description: 'Angle proofs, Pythagoras, sine/cosine rules, vectors & geometric transformations',
      examFocus: 'KS2 to A-Level',
      badgeColor: 'amber'
    },
    {
      id: 'math-perim-area-vol',
      name: 'Mensuration: Perimeter, Area & Volume',
      description: 'Compound shapes, circles, cylinders, cones, spheres & surface area',
      examFocus: 'Primary to GCSE',
      badgeColor: 'teal'
    },
    {
      id: 'math-calculus-pure',
      name: 'Calculus, Matrices & Pure Maths',
      description: 'Differentiation, integration, differential equations, logarithms & matrices',
      examFocus: 'A-Level & University Prep',
      badgeColor: 'rose'
    },
    {
      id: 'math-prob-stat',
      name: 'Probability, Statistics & Data Analysis',
      description: 'Averages, Venn diagrams, conditional probability, normal & binomial distributions',
      examFocus: 'GCSE, A-Level & Adult Data',
      badgeColor: 'cyan'
    },
    {
      id: 'math-money-meas',
      name: 'Financial Maths & Workplace Numeracy',
      description: 'Unit conversions, APR/interest, tax & discount calculations, data tables & charts',
      examFocus: 'Adult L2 & Aptitude Tests',
      badgeColor: 'green'
    },
    {
      id: 'math-word-bodmas',
      name: 'BODMAS & Applied Word Problems',
      description: 'Order of operations, logical modelling & multi-step quantitative problem solving',
      examFocus: 'Cross-Level Problem Solving',
      badgeColor: 'violet'
    }
  ],
  English: [
    {
      id: 'eng-comp-infer',
      name: 'Reading Comprehension & Critical Inference',
      description: 'Deducing author intent, tone, implicit arguments & evidence-backed synthesis',
      examFocus: 'All Education Levels',
      badgeColor: 'blue'
    },
    {
      id: 'eng-syn-ant',
      name: 'Academic Vocabulary, Synonyms & Antonyms',
      description: 'Tier-2 & Tier-3 academic lexicon, contextual meaning & precise register',
      examFocus: 'Primary to University',
      badgeColor: 'indigo'
    },
    {
      id: 'eng-cloze-words',
      name: 'Cloze Passages & Contextual Precision',
      description: 'Selecting exact semantic words for literary, scientific & formal prose',
      examFocus: 'Primary, EAL & Adult Literacy',
      badgeColor: 'emerald'
    },
    {
      id: 'eng-gramm-syntax',
      name: 'Grammar, Clauses & Syntax',
      description: 'Subordinate clauses, subjunctive mood, active/passive voice & sentence variety',
      examFocus: 'KS2 GPS to Academic Writing',
      badgeColor: 'purple'
    },
    {
      id: 'eng-punct',
      name: 'Punctuation & Editing Mechanics',
      description: 'Apostrophes, semicolons, colons, parenthetical dashes & formal proofreading',
      examFocus: 'All Ages Writing Accuracy',
      badgeColor: 'rose'
    },
    {
      id: 'eng-spell-homo',
      name: 'Spelling Morphology & Homophones',
      description: 'Etymological roots, suffixes, tricky homophones & commonly confused words',
      examFocus: 'Primary, Functional Skills & ESL',
      badgeColor: 'amber'
    },
    {
      id: 'eng-lit-devices',
      name: 'Rhetoric, Poetry & Literary Analysis',
      description: 'Figurative devices, Shakespeare, persuasive rhetoric & structural analysis',
      examFocus: 'KS3, GCSE & A-Level Lit',
      badgeColor: 'teal'
    },
    {
      id: 'eng-seq-cohere',
      name: 'Essay Cohesion, Academic & Workplace Writing',
      description: 'Paragraph transitions, executive summaries, formal argumentation & structure',
      examFocus: 'GCSE, Higher Ed & Professional',
      badgeColor: 'cyan'
    }
  ],
  'Verbal Reasoning': [
    {
      id: 'vr-ciphers-codes',
      name: 'Letter Ciphers & Pattern Coding',
      description: 'Alphabet shifts, positional codes & symbolic encoding logic',
      examFocus: 'Primary & Cognitive Logic',
      badgeColor: 'blue'
    },
    {
      id: 'vr-analog-relat',
      name: 'Word Analogies & Conceptual Links',
      description: 'Semantic, functional, and proportional conceptual analogies',
      examFocus: 'Primary to Aptitude Exams',
      badgeColor: 'indigo'
    },
    {
      id: 'vr-deductive-logic',
      name: 'Deductive Logic, Syllogisms & Truth Evaluation',
      description: 'Contrapositives, True/False/Cannot Say passages & formal argument validity',
      examFocus: 'A-Level, UCAT, LNAT & Graduate',
      badgeColor: 'emerald'
    },
    {
      id: 'vr-compound-words',
      name: 'Morphology & Compound Word Synthesis',
      description: 'Combining root morphemes and word pairs into valid English compounds',
      examFocus: 'Primary & Literacy Foundations',
      badgeColor: 'purple'
    },
    {
      id: 'vr-move-letter',
      name: 'Word Transformation & Spelling Agility',
      description: 'Anagrams, hidden boundary words, and bridge-letter deduction',
      examFocus: 'Cognitive Fluency',
      badgeColor: 'rose'
    },
    {
      id: 'vr-odd-one-out',
      name: 'Semantic Classification & Categorisation',
      description: 'Identifying shared categories, outliers, and conceptual rules',
      examFocus: 'Primary & Analytical Reasoning',
      badgeColor: 'amber'
    },
    {
      id: 'vr-letter-seq',
      name: 'Abstract & Symbolic Sequences',
      description: 'Predicting next steps across multi-rule letter and symbol series',
      examFocus: 'All-Ages Aptitude Logic',
      badgeColor: 'teal'
    },
    {
      id: 'vr-critical-reading',
      name: 'Critical Reasoning & Assumption Analysis',
      description: 'Identifying hidden assumptions, strengthening/weakening evidence in arguments',
      examFocus: 'University, GMAT & Career Prep',
      badgeColor: 'cyan'
    },
    {
      id: 'vr-num-reasoning',
      name: 'Numerical-Verbal Hybrid & Number Operations',
      description: 'Discovering arithmetic relationships in structured sets and sequences',
      examFocus: 'Entrance & Psychometric Tests',
      badgeColor: 'violet'
    }
  ],
  Chemistry: [
    {
      id: 'chem-atomic-bonding',
      name: 'Atomic Structure, Periodic Table & Bonding',
      description: 'Isotopes, electronic structure, Group 1/7/0 trends, ionic, covalent & metallic bonding',
      examFocus: 'KS3, GCSE & A-Level Foundations',
      badgeColor: 'blue'
    },
    {
      id: 'chem-quantitative',
      name: 'Quantitative Chemistry & Titrations',
      description: 'Relative formula mass, moles, concentration (mol/dm³), percentage yield & atom economy',
      examFocus: 'GCSE Foundation & Higher',
      badgeColor: 'indigo'
    },
    {
      id: 'chem-reactions-electrolysis',
      name: 'Chemical Changes, Electrolysis & Energy',
      description: 'Reactivity series, acids & salts, half-equations, cryolite electrolysis & bond energies',
      examFocus: 'GCSE & AQA Science',
      badgeColor: 'emerald'
    },
    {
      id: 'chem-rates-equilibrium',
      name: 'Rates of Reaction & Dynamic Equilibrium',
      description: 'Collision theory, catalysts, tangents to gas curves, Haber process & Le Chatelier’s principle',
      examFocus: 'GCSE Higher & Foundation',
      badgeColor: 'purple'
    },
    {
      id: 'chem-organic-polymers',
      name: 'Organic Chemistry, Hydrocarbons & Polymers',
      description: 'Crude oil fractional distillation, cracking, alkanes, alkenes, addition & condensation polymers',
      examFocus: 'GCSE Chemistry',
      badgeColor: 'amber'
    },
    {
      id: 'chem-analysis-atmosphere',
      name: 'Chemical Analysis, Atmosphere & Resources',
      description: 'Flame tests, ion precipitates, chromatography Rf values, Earth’s atmosphere & alloys',
      examFocus: 'GCSE Chemistry',
      badgeColor: 'cyan'
    }
  ],
  Physics: [
    {
      id: 'phys-energy-thermal',
      name: 'Energy Transfers, Efficiency & Thermal Physics',
      description: 'Kinetic, gravitational & elastic energy stores, specific heat capacity, power & renewable resources',
      examFocus: 'KS3, GCSE & AQA Science',
      badgeColor: 'amber'
    },
    {
      id: 'phys-electricity-circuits',
      name: 'Electricity, Circuits & Domestic Power',
      description: 'Current, potential difference, resistance, I–V characteristics, LDRs, mains wiring & energy transferred',
      examFocus: 'GCSE Foundation & Higher',
      badgeColor: 'blue'
    },
    {
      id: 'phys-particle-atomic',
      name: 'Particle Model, Gas Pressure & Radioactivity',
      description: 'Density, specific latent heat, gas laws, alpha/beta/gamma decay, half-life, fission & fusion',
      examFocus: 'GCSE & A-Level Foundations',
      badgeColor: 'indigo'
    },
    {
      id: 'phys-forces-motion',
      name: 'Forces, Motion, Moments & Momentum',
      description: 'Newton’s laws, Hooke’s law, stopping distances, terminal velocity, moments, pressure & SUVAT',
      examFocus: 'GCSE Foundation & Higher',
      badgeColor: 'emerald'
    },
    {
      id: 'phys-waves-electromag',
      name: 'Waves, Optics & Electromagnetism',
      description: 'Transverse/longitudinal waves, refraction, lenses, Fleming’s left-hand rule, motors & transformers',
      examFocus: 'GCSE Physics',
      badgeColor: 'purple'
    },
    {
      id: 'phys-space-astro',
      name: 'Space Physics & Red-Shift Cosmology',
      description: 'Solar system orbits, star life cycle, centripetal circular motion, red-shift & the Big Bang model',
      examFocus: 'GCSE Separate Physics',
      badgeColor: 'cyan'
    }
  ]
};

export function getCategoriesForSubject(subject: SubjectType): CurriculumCategory[] {
  return UK_CURRICULUM_CATEGORIES[subject] || [];
}
