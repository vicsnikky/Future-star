export interface ExamSpecification {
  code: string;
  title: string;
  board: 'AQA' | 'Edexcel' | 'OCR' | 'GL / CEM / STA' | 'Higher Ed & Career';
  level: string;
  diagnosticTarget: 'Primary' | 'KS3' | 'GCSE' | 'AQA' | 'A-Level' | 'Higher-Adult';
  assessmentStructure: string;
  keyTopics: string[];
}

export interface TimelineMilestone {
  period: string;
  stage: string;
  title: string;
  description: string;
  importance: 'critical' | 'milestone' | 'info';
}

export interface RevisionChecklistCategory {
  id: string;
  stageTitle: string;
  stageBadge: string;
  topics: {
    id: string;
    title: string;
    board: string;
    description: string;
  }[];
}

export const EXAM_SPECIFICATIONS: ExamSpecification[] = [
  {
    code: 'KS1 & KS2 / 11+',
    title: 'Primary Foundation, SATs & Entrance',
    board: 'GL / CEM / STA',
    level: 'Primary (Ages 4–11)',
    diagnosticTarget: 'Primary',
    assessmentStructure: 'Core numeracy, reading comprehension, GPS & reasoning modules (15-Q quick drills or full 50-Q papers)',
    keyTopics: ['Place Value & Arithmetic', 'Fractions & Decimals', 'Reading Comprehension & Grammar', 'Verbal Ciphers & Logic']
  },
  {
    code: 'KS3 Framework',
    title: 'Secondary Key Stage 3 Mastery',
    board: 'AQA',
    level: 'Key Stage 3 (Ages 11–14)',
    diagnosticTarget: 'KS3',
    assessmentStructure: 'Transition mastery across Years 7–9 bridging arithmetic to algebraic proof & literary criticism',
    keyTopics: ['Linear Equations', 'Pythagoras & Parallel Angles', 'Venn Probability', 'Shakespeare & Rhetoric']
  },
  {
    code: 'AQA 8300 & Edexcel 1MA1',
    title: 'GCSE Mathematics (Foundation & Higher)',
    board: 'AQA',
    level: 'GCSE (Ages 14–16)',
    diagnosticTarget: 'GCSE',
    assessmentStructure: '3 Written Assessments (Non-Calculator & Calculator Tiers) • 1h 30m each • Graded 9–1',
    keyTopics: ['Quadratics & Algebraic Fractions', 'Trigonometry & Circle Theorems', 'Surds & Indices', 'Conditional Probability']
  },
  {
    code: 'AQA 8462',
    title: 'GCSE Chemistry (Foundation & Higher)',
    board: 'AQA',
    level: 'GCSE (Ages 14–16)',
    diagnosticTarget: 'AQA',
    assessmentStructure: 'Atomic structure, quantitative chemistry, energetics, rates, organic & chemical analysis • Periodic Table insert provided',
    keyTopics: ['Atomic Structure & Bonding', 'Quantitative Moles & Titrations', 'Electrolysis & Bond Energies', 'Hydrocarbons, Polymers & Analysis']
  },
  {
    code: 'AQA 8463',
    title: 'GCSE Physics (Foundation & Higher)',
    board: 'AQA',
    level: 'GCSE (Ages 14–16)',
    diagnosticTarget: 'AQA',
    assessmentStructure: 'Energy, electricity, particle model, atomic radiation, forces, waves, electromagnetism & space • Physics Equations insert provided',
    keyTopics: ['Energy & Specific Heat Capacity', 'Circuits, Latent Heat & Radiation', 'Forces, Momentum & Pressure', 'Waves, Motors, Transformers & Space']
  },
  {
    code: 'AQA 8700 & 8702',
    title: 'GCSE English Language & Literature',
    board: 'AQA',
    level: 'GCSE (Ages 14–16)',
    diagnosticTarget: 'GCSE',
    assessmentStructure: 'Language Components 1 & 2 (Fiction & Non-Fiction) + Literature (Shakespeare, 19th-C Novel, Poetry)',
    keyTopics: ['Critical Evaluation', 'Persuasive & Transactional Writing', 'Shakespearean Tragedy', 'Comparative Poetry Analysis']
  },
  {
    code: 'AQA 7357 / Edexcel 9MA0',
    title: 'GCE AS & A-Level Mathematics',
    board: 'Edexcel',
    level: 'Sixth Form (Ages 16–18)',
    diagnosticTarget: 'A-Level',
    assessmentStructure: 'Pure Mathematics Papers 1 & 2 + Mechanics & Statistics Paper 3 • Graded A* to E',
    keyTopics: ['Differentiation & Integration', 'Differential Equations', 'Kinematics & Friction', 'Normal Hypothesis Testing']
  },
  {
    code: 'HE / L2 / Aptitude',
    title: 'University Admissions, Functional Skills & Adult Aptitude',
    board: 'Higher Ed & Career',
    level: 'Ages 18+ (University & Adult)',
    diagnosticTarget: 'Higher-Adult',
    assessmentStructure: 'Timed numerical, verbal critical thinking & Functional Skills Level 2 assessments for degrees & careers',
    keyTopics: ['Data Tables & Financial Growth', 'Syllogisms & Critical Reasoning', 'UCAT / MAT / GMAT Quantitative', 'Workplace Literacy L2']
  }
];

export const EXAM_TIMELINE: TimelineMilestone[] = [
  {
    period: 'Ages 4–11 (Reception – Year 6)',
    stage: 'Early Years & Primary',
    title: 'Phonics, Multiplication Tables, KS2 SATs & Optional Entrance',
    description: 'Learners establish lifelong literacy and arithmetic fluency through Phonics (Y1), MTC (Y4), statutory KS2 SATs (Y6), and optional 11+ selective school tests.',
    importance: 'milestone'
  },
  {
    period: 'Ages 11–14 (Years 7–9)',
    stage: 'Key Stage 3',
    title: 'Secondary Transition & GCSE Options Selection',
    description: 'Students develop formal algebra, analytical writing, and scientific enquiry before choosing 8–10 GCSE subjects in Year 9.',
    importance: 'info'
  },
  {
    period: 'Ages 14–16 (Years 10–11)',
    stage: 'GCSE / High School',
    title: 'Formal Mocks & Terminal GCSE / IGCSE Examinations',
    description: 'Autumn/Winter mocks establish Higher or Foundation tier entries ahead of May/June JCQ terminal written papers graded 9–1.',
    importance: 'critical'
  },
  {
    period: 'Ages 16–18 (Years 12–13)',
    stage: 'Sixth Form / College',
    title: 'AS-Levels, University Admissions & Full A-Levels',
    description: 'Pupils sit AS checkpoints, UCAS early admissions tests (MAT, TMUA, UCAT, LNAT), and terminal GCE A-Levels (A*–E) or Level 3 diplomas.',
    importance: 'critical'
  },
  {
    period: 'Ages 18+ (University & Adult Learners)',
    stage: 'Higher Ed & Lifelong Learning',
    title: 'Degree Bridging, Functional Skills L2 & Career Aptitude',
    description: 'Year-round flexible progression for university entrants, mature learners upgrading English/Maths qualifications, and professionals sitting numerical/verbal psychometric tests.',
    importance: 'milestone'
  }
];

export const REVISION_CHECKLISTS: RevisionChecklistCategory[] = [
  {
    id: 'primary-foundations',
    stageTitle: 'Primary Foundations (KS1–KS2)',
    stageBadge: 'Ages 4–11 • Maths, English & Logic',
    topics: [
      {
        id: 'chk-pri-arith',
        title: 'Place Value, Times Tables & Formal Written Operations',
        board: 'Primary National Curriculum',
        description: 'Rapid recall of 12×12 tables, column addition/subtraction, long multiplication and short division.'
      },
      {
        id: 'chk-pri-frac',
        title: 'Fractions, Decimals & Percentage Equivalence',
        board: 'KS2 SATs & Entrance',
        description: 'Simplifying fractions, adding with unlike denominators, converting percentages to decimals.'
      },
      {
        id: 'chk-pri-gps',
        title: 'Grammar, Punctuation & Reading Inference',
        board: 'Primary Literacy',
        description: 'Subordinate clauses, apostrophes, speech punctuation, and inferring character motives from texts.'
      },
      {
        id: 'chk-pri-vr',
        title: 'Verbal Ciphers, Word Analogies & Pattern Logic',
        board: 'Reasoning Foundations',
        description: 'Alphabet shift rules, hidden words, compound words, and number-letter sequences.'
      }
    ]
  },
  {
    id: 'ks3-secondary',
    stageTitle: 'Key Stage 3 Core Mastery (Years 7–9)',
    stageBadge: 'Ages 11–14 • Secondary Foundation',
    topics: [
      {
        id: 'chk-ks3-algebra',
        title: 'Linear Equations, Expanding Brackets & Factorising',
        board: 'AQA / Edexcel KS3',
        description: 'Solving multi-step linear equations, forming algebraic expressions, and sequences (nth term).'
      },
      {
        id: 'chk-ks3-ratio',
        title: 'Direct & Inverse Proportion, Speed & Currency',
        board: 'Secondary Banding',
        description: 'Sharing in given ratios, comparing best buys, compound measures, and unit conversions.'
      },
      {
        id: 'chk-ks3-rhetoric',
        title: 'Shakespearean Drama, Rhetoric & Comparative Essays',
        board: 'AQA KS3 English',
        description: 'Soliloquy, tricolon, enjambment, and formal PEE/PEEL paragraph structuring.'
      }
    ]
  },
  {
    id: 'gcse-maths',
    stageTitle: 'GCSE Mathematics (Tiers 9–1)',
    stageBadge: 'Ages 14–16 • AQA 8300 / Edexcel 1MA1',
    topics: [
      {
        id: 'chk-quad',
        title: 'Quadratic Equations (Factorising, Formula & Completing the Square)',
        board: 'AQA & Edexcel',
        description: 'Solving ax² + bx + c = 0, sketching parabolas, turning points, and roots.'
      },
      {
        id: 'chk-circle',
        title: 'Circle Theorems & Formal Geometric Proofs',
        board: 'AQA & Edexcel',
        description: 'Angle at centre is twice angle at circumference, alternate segment theorem, cyclic quadrilaterals.'
      },
      {
        id: 'chk-trig',
        title: 'Trigonometry (SOHCAHTOA, Sine & Cosine Rules)',
        board: 'AQA & Edexcel',
        description: 'Right-angled & non-right-angled triangles, 3D Pythagoras, and exact trigonometric values.'
      },
      {
        id: 'chk-surds',
        title: 'Surds, Indices & Rationalising Denominators',
        board: 'AQA & Edexcel',
        description: 'Simplifying radical expressions, fractional/negative indices, and multiplying conjugates.'
      },
      {
        id: 'chk-prob',
        title: 'Conditional Probability Trees & Venn Diagrams',
        board: 'AQA & Edexcel',
        description: 'Without-replacement problems, set notation (A ∩ B, A ∪ B, A\'), and expected frequencies.'
      }
    ]
  },
  {
    id: 'gcse-english',
    stageTitle: 'GCSE English Language & Literature',
    stageBadge: 'Ages 14–16 • AQA 8700 / 8702',
    topics: [
      {
        id: 'chk-lang-p1',
        title: 'Paper 1 Section A: Fiction Analysis & Critical Evaluation',
        board: 'AQA 8700',
        description: 'Mastering Language analysis, Structure/Pacing shifts, and Critical Evaluation.'
      },
      {
        id: 'chk-lang-p2',
        title: 'Paper 2 Section B: Transactional & Persuasive Writing',
        board: 'AQA 8700',
        description: 'Rhetorical devices, counter-arguments, tone control, and structural variety.'
      },
      {
        id: 'chk-lit-shakes',
        title: 'Shakespearean Context & Poetry Anthology Comparison',
        board: 'AQA 8702',
        description: 'Close quotation analysis and comparative thematic synthesis across set texts.'
      }
    ]
  },
  {
    id: 'gcse-chemistry',
    stageTitle: 'GCSE Chemistry (AQA 8462)',
    stageBadge: 'Ages 14–16 • Foundation & Higher Chemistry',
    topics: [
      {
        id: 'chk-chem-atomic',
        title: 'Atomic Structure, Periodic Table & Chemical Bonding',
        board: 'AQA 8462',
        description: 'Isotopes, Mendeleev’s periodic predictions, ionic lattices, giant covalent graphite & intermolecular forces.'
      },
      {
        id: 'chk-chem-quant',
        title: 'Quantitative Chemistry, Titrations & Bond Energies',
        board: 'AQA 8462',
        description: 'Moles, molar concentrations (mol/dm³), percentage yield, atom economy, and ΔH bond energy calculations.'
      },
      {
        id: 'chk-chem-organic',
        title: 'Rates, Equilibrium, Organic Chemistry & Chemical Analysis',
        board: 'AQA 8462',
        description: 'Collision theory, Le Chatelier’s principle, hydrocarbons, polymers, chromatography Rf & ion identification.'
      }
    ]
  },
  {
    id: 'gcse-physics',
    stageTitle: 'GCSE Physics (AQA 8463)',
    stageBadge: 'Ages 14–16 • Foundation & Higher Physics',
    topics: [
      {
        id: 'chk-phys-energy',
        title: 'Energy Stores, Efficiency, Circuits & Particle Model',
        board: 'AQA 8463',
        description: 'Ek/Ep/Ee transfers, specific heat capacity, I–V characteristics, domestic wiring, density, latent heat & gas pressure.'
      },
      {
        id: 'chk-phys-nuclear',
        title: 'Atomic Structure, Half-Life, Nuclear Fission & Fusion',
        board: 'AQA 8463',
        description: 'Alpha/beta decay equations, half-life graphs, irradiation vs contamination, reactor safety & fusion energy.'
      },
      {
        id: 'chk-phys-forces-waves',
        title: 'Forces, Momentum, Waves, Motors, Transformers & Space',
        board: 'AQA 8463',
        description: 'Newton’s laws, SUVAT, moments, liquid pressure, lenses, Fleming’s left-hand rule, transformers & red-shift.'
      }
    ]
  },
  {
    id: 'alevel-pure',
    stageTitle: 'A-Level Mathematics & Sixth Form',
    stageBadge: 'Ages 16–18 • AQA 7357 / Edexcel 9MA0',
    topics: [
      {
        id: 'chk-diff',
        title: 'Advanced Differentiation (Chain, Product, Quotient & Implicit)',
        board: 'AQA & Edexcel',
        description: 'First and second derivatives, tangents/normals, stationary points, and optimization.'
      },
      {
        id: 'chk-integ',
        title: 'Integration (By Parts, Substitution & Partial Fractions)',
        board: 'AQA & Edexcel',
        description: 'Areas under curves and solving separable first-order differential equations.'
      },
      {
        id: 'chk-vectors',
        title: '3D Vectors, Kinematics & Statistical Hypothesis Testing',
        board: 'AQA & Edexcel',
        description: 'Dot product, projectile motion, friction equilibrium, binomial & normal distributions.'
      }
    ]
  },
  {
    id: 'higher-adult',
    stageTitle: 'University, Functional Skills & Adult Learning',
    stageBadge: 'Ages 18+ • Quantitative, Critical & Career',
    topics: [
      {
        id: 'chk-adult-fin',
        title: 'Compound Growth, Percentages, Tax & Data Interpretation',
        board: 'SHL / Functional Skills L2',
        description: 'Interpreting financial charts, currency exchange, net percentage changes, and ratios.'
      },
      {
        id: 'chk-adult-crit',
        title: 'Critical Verbal Reasoning (True / False / Cannot Say & Fallacies)',
        board: 'Graduate & Postgraduate',
        description: 'Evaluating deductive validity without assuming external facts beyond the passage.'
      },
      {
        id: 'chk-adult-acad',
        title: 'University Quant Foundations (Calculus, Matrices & Probability)',
        board: 'Higher Education Bridging',
        description: 'Bayes theorem, matrix determinants, logarithms, and formal logic equivalence.'
      }
    ]
  }
];

export const LEVEL_TUTORING_OFFERS = [
  {
    id: 'tutoring-primary',
    stageName: 'Early Years & Primary (Reception – Year 6)',
    badge: 'Ages 4–11 • EYFS, KS1 & KS2',
    headline: 'Primary Foundations, KS2 SATs & Entrance Coaching',
    description:
      'Supportive 1-on-1 tuition covering phonics, multiplication fluency, reading comprehension, KS2 SATs, and optional 11+ grammar or independent school entrance exams.',
    whatsappQuery:
      'Hello FUTURE STARS, I would like to inquire about Primary / KS1–KS2 one-on-one tutorials.',
    actionLabel: 'Book Primary Tutorial',
    features: ['Tailored pace for ages 4–11', 'Core arithmetic & reading fluency', 'Regular parent progress updates']
  },
  {
    id: 'tutoring-ks3',
    stageName: 'Key Stage 3 Secondary (Years 7–9)',
    badge: 'Ages 11–14 • Key Stage 3',
    headline: 'Secondary Foundation & Top Set Placement',
    description:
      'Build academic confidence in secondary mathematics, analytical English, and scientific reasoning—preparing learners for top academic sets ahead of GCSE.',
    whatsappQuery:
      'Hello FUTURE STARS, I would like to inquire about Key Stage 3 (Years 7-9) one-on-one tutorials.',
    actionLabel: 'Book KS3 Tutorial',
    features: ['Algebra & geometric proof', 'Analytical essays & rhetoric', 'Smooth Year 7–9 progression']
  },
  {
    id: 'tutoring-gcse',
    stageName: 'GCSE & High School (Years 10–11)',
    badge: 'Ages 14–16 • AQA, Edexcel & OCR',
    headline: 'GCSE Target Grade 7/8/9 Specialist Tutoring',
    description:
      'Focused 1-on-1 coaching for AQA 8300 and Edexcel 1MA1 Mathematics, AQA 8700 English, IGCSEs, and exam problem-solving technique across Foundation & Higher tiers.',
    whatsappQuery:
      'Hello FUTURE STARS, I would like to inquire about GCSE / High School one-on-one tutorials.',
    actionLabel: 'Book GCSE Tutorial',
    features: ['AQA & Edexcel curriculum alignment', 'Foundation & Higher tier mastery', 'Timed exam strategy & technique']
  },
  {
    id: 'tutoring-alevel',
    stageName: 'Sixth Form & A-Levels (Years 12–13)',
    badge: 'Ages 16–18 • GCE Advanced Level',
    headline: 'A-Level & University Admissions Coaching',
    description:
      'Specialist coaching for AS & A-Level Pure Mathematics, Further Maths, English Literature, and university admissions exams (MAT, STEP, TMUA, UCAT, LNAT).',
    whatsappQuery:
      'Hello FUTURE STARS, I would like to inquire about A-Level and University Admissions tutorials.',
    actionLabel: 'Book A-Level Tutorial',
    features: ['Calculus, Mechanics & Stats', 'MAT / STEP / UCAT prep', 'UCAS application support']
  },
  {
    id: 'tutoring-higher-adult',
    stageName: 'Higher Education & Adult Learning (18+)',
    badge: 'Ages 18+ • University & Career',
    headline: 'University Bridging, Functional Skills L2 & Aptitude Prep',
    description:
      'Flexible 1-on-1 coaching for undergraduate STEM maths, mature students returning to study, Functional Skills Level 2 English & Maths, and numerical/verbal psychometric tests.',
    whatsappQuery:
      'Hello FUTURE STARS, I would like to inquire about Adult Learning, University Bridging, or Aptitude Test tutoring.',
    actionLabel: 'Book Adult / HE Tutorial',
    features: ['Functional Skills L2 & GCSE resits', 'University maths & academic writing', 'SHL / Graduate / Civil Service tests']
  }
];
