export type DiagnosticLevelKey = 'Primary' | 'KS3' | 'GCSE' | 'AQA' | 'A-Level' | 'Higher-Adult';

export interface CurriculumStage {
  id: string;
  stageNumber: number;
  name: string;
  ukStageName: string;
  ukYears: string;
  ageRange: string;
  examBoards: string;
  benchmarkQualifications: {
    primaryAward: string;
    assessmentStandard: string;
  };
  summary: string;
  coreSubjects: {
    name: string;
    topics: string[];
    description: string;
  }[];
  keyMilestones: string[];
  sampleQuestions: {
    subject: string;
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[];
  assessmentFormat: string;
  callToAction: {
    label: string;
    actionType: 'exam_mode' | 'modal';
    subject?: 'Mathematics' | 'English' | 'Verbal Reasoning' | 'Chemistry' | 'Physics' | 'Mixed';
    diagnosticLevel: DiagnosticLevelKey;
    examSetupLevel: string;
  };
}

export const CURRICULUM_STAGES: CurriculumStage[] = [
  {
    id: 'primary-education',
    stageNumber: 1,
    name: 'Early Years & Primary Education',
    ukStageName: 'EYFS, Key Stage 1 & Key Stage 2',
    ukYears: 'Reception – Year 6',
    ageRange: '4 – 11 years',
    examBoards: 'Standards & Testing Agency (STA), GL Assessment, CEM, Independent Schools',
    benchmarkQualifications: {
      primaryAward: 'Phonics Screening, KS1/KS2 SATs & Optional 11+ Selective Entrance',
      assessmentStandard: 'DfE Early Years & Primary National Curriculum Framework'
    },
    summary:
      'Builds lifelong academic confidence from early phonics and foundational number sense through Key Stage 2 SATs and optional 11+ Grammar or Independent School entrance assessments.',
    coreSubjects: [
      {
        name: 'Primary Mathematics (KS1 & KS2)',
        topics: [
          'Number Bonds & Place Value',
          'Multiplication Fluency & Division',
          'Fractions, Decimals & Percentages',
          'Perimeter, Area & Angles',
          'Measurement, Time & Money',
          'Multi-Step Word Problems'
        ],
        description:
          'Step-by-step numeracy starting with core arithmetic fluency and advancing to ratio, early algebra, and geometric problem-solving.'
      },
      {
        name: 'Primary English & Literacy',
        topics: [
          'Phonics & Early Reading Comprehension',
          'Inference & Vocabulary in Context',
          'Grammar, Punctuation & Spelling (GPS)',
          'Sentence Structure & Figurative Language',
          'Creative & Factual Composition'
        ],
        description:
          'Develops reading fluency, comprehension, grammatical accuracy, and expressive vocabulary across fiction and non-fiction texts.'
      },
      {
        name: 'Cognitive & Verbal Reasoning',
        topics: [
          'Pattern Recognition & Logic Sequences',
          'Word Analogies, Synonyms & Antonyms',
          'Alphabet & Number Ciphers',
          'Hidden Words & Compound Words',
          'Spatial & Perceptual Thinking'
        ],
        description:
          'Strengthens analytical thinking, deduction, and lateral reasoning skills valuable across classroom learning and entrance exams.'
      }
    ],
    keyMilestones: [
      'Reception & Year 1: Early Learning Goals and National Phonics Screening Check',
      'Year 2 & Year 4: End of KS1 Checkpoints and National Multiplication Tables Check (MTC)',
      'Year 5: Foundation consolidation, creative literacy, and optional selective entrance prep',
      'Year 6: National Key Stage 2 SATs (Reading, GPS, Arithmetic & Reasoning) and Secondary Transition'
    ],
    assessmentFormat:
      'Flexible quick quizzes (15 Qs in 15 mins), standard 50-question subject tests (40 mins), or full 150-question multi-subject mock assessments.',
    sampleQuestions: [
      {
        subject: 'KS2 Mathematics (Reasoning & Number)',
        question:
          'A library receives 8 boxes of books. Each box holds 24 books. If 35 books are lent out immediately, how many books remain on the shelves?',
        options: ['157 books', '192 books', '147 books', '165 books'],
        correctAnswer: '157 books',
        explanation: 'Total books received = 8 × 24 = 192. Subtract books lent out: 192 − 35 = 157 books.'
      },
      {
        subject: 'Primary English (Grammar & Mood)',
        question:
          'Which sentence correctly uses an apostrophe to show plural possession for the word "children"?',
        options: [
          "The children's reading corner was filled with colourful cushions.",
          "The childrens' reading corner was filled with colourful cushions.",
          'The childrens reading corner was filled with colourful cushions.',
          "The child's reading corners was filled with colourful cushions."
        ],
        correctAnswer: "The children's reading corner was filled with colourful cushions.",
        explanation: '"Children" is already an irregular plural noun, so possession is formed by adding ’s: children’s.'
      },
      {
        subject: 'Verbal Reasoning (Ciphers)',
        question: 'If the code for CRANE is FUDQH, what is the code for STAMP using the exact same shift rule?',
        options: ['VWDPS', 'VWDPP', 'UXDOR', 'VWDPR'],
        correctAnswer: 'VWDPS',
        explanation:
          'Each letter advances by +3 in the alphabet: S(+3)=V, T(+3)=W, A(+3)=D, M(+3)=P, P(+3)=S.'
      }
    ],
    callToAction: {
      label: 'Start Primary Diagnostic Quiz',
      actionType: 'modal',
      subject: 'Mixed',
      diagnosticLevel: 'Primary',
      examSetupLevel: 'Early Years & Primary (Ages 4–11)'
    }
  },
  {
    id: 'junior-secondary',
    stageNumber: 2,
    name: 'Secondary Foundation (Key Stage 3)',
    ukStageName: 'Secondary School (Key Stage 3)',
    ukYears: 'Years 7–9',
    ageRange: '11 – 14 years',
    examBoards: 'AQA, Pearson Edexcel, OCR (KS3 Curriculum Frameworks)',
    benchmarkQualifications: {
      primaryAward: 'Key Stage 3 Progress Checkpoints & GCSE Readiness',
      assessmentStandard: 'National Secondary Curriculum & Progress Benchmarks'
    },
    summary:
      'Bridges primary fundamentals to formal algebraic proof, analytical literature, scientific reasoning, and critical argumentation ahead of GCSE study.',
    coreSubjects: [
      {
        name: 'KS3 Mathematics (AQA & Edexcel Aligned)',
        topics: [
          'Linear Equations & Rearranging Formulae',
          'Pythagoras’ Theorem & Coordinate Geometry',
          'Compound Probability & Venn Diagrams',
          'Transformations, Standard Form & Bounds',
          'Direct & Inverse Proportion'
        ],
        description:
          'Builds command of algebra, geometric reasoning, and quantitative analysis across Years 7 to 9.'
      },
      {
        name: 'KS3 English Language & Literature',
        topics: [
          'Shakespearean Drama & Rhetoric',
          '19th Century & Contemporary Literature',
          'Persuasive & Transactional Writing',
          'Poetry Structure & Comparative Analysis'
        ],
        description:
          'Develops close textual analysis, structured literary argumentation, and persuasive writing fluency.'
      },
      {
        name: 'Critical Reasoning & Scientific Enquiry',
        topics: [
          'Deductive & Syllogistic Logic',
          'Data Interpretation & Experimental Variables',
          'Numerical Problem Solving',
          'Academic Vocabulary & Argument Evaluation'
        ],
        description:
          'Sharpens scientific thinking, logical deduction, and quantitative literacy across disciplines.'
      }
    ],
    keyMilestones: [
      'Year 7: Secondary baseline assessments and smooth transition into subject-specialist teaching',
      'Year 8: Intermediate algebraic manipulation, rhetoric, and cross-curricular problem solving',
      'Year 9: End-of-KS3 mastery checkpoints and GCSE subject options selection'
    ],
    assessmentFormat:
      'Targeted diagnostic quizzes (10–25 Qs), 50-question timed subject checkpoints, and full multi-discipline practice mocks.',
    sampleQuestions: [
      {
        subject: 'KS3 Mathematics (AQA Framework)',
        question: 'Solve the algebraic equation: 5(2x − 3) = 3(x + 9).',
        options: ['x = 6', 'x = 4', 'x = 8', 'x = 5'],
        correctAnswer: 'x = 6',
        explanation:
          'Expand brackets: 10x − 15 = 3x + 27. Subtract 3x: 7x − 15 = 27. Add 15: 7x = 42. Divide by 7: x = 6.'
      },
      {
        subject: 'KS3 English (Rhetoric & Writing)',
        question:
          'In persuasive speech writing, what rhetorical device is demonstrated by "We must act with courage, with determination, and with unity"?',
        options: ['Tricolon (Rule of Three)', 'Chiasmus', 'Oxymoron', 'Hyperbaton'],
        correctAnswer: 'Tricolon (Rule of Three)',
        explanation:
          'A tricolon pairs three parallel words or phrases in succession to create rhythm and persuasive emphasis.'
      }
    ],
    callToAction: {
      label: 'Take KS3 Diagnostic Quiz',
      actionType: 'modal',
      subject: 'Mathematics',
      diagnosticLevel: 'KS3',
      examSetupLevel: 'Secondary KS3 (Ages 11–14)'
    }
  },
  {
    id: 'senior-secondary-ks4',
    stageNumber: 3,
    name: 'GCSE & High School (Key Stage 4)',
    ukStageName: 'Secondary School (Key Stage 4 / GCSE)',
    ukYears: 'Years 10–11 (or Grades 9–10)',
    ageRange: '14 – 16 years',
    examBoards: 'AQA, Pearson Edexcel, OCR, Cambridge IGCSE, Eduqas',
    benchmarkQualifications: {
      primaryAward: 'GCSEs & IGCSEs (Graded 9–1 • Foundation & Higher Tiers)',
      assessmentStandard: 'Ofqual Regulated Secondary & International Qualifications'
    },
    summary:
      'Complete preparation for terminal secondary qualifications across AQA (8300 Maths, 8462 Chemistry, 8463 Physics, 8700/8702 English), Pearson Edexcel (1MA1), OCR, and IGCSEs—covering both Foundation and Higher tiers.',
    coreSubjects: [
      {
        name: 'GCSE Mathematics (AQA 8300 / Edexcel 1MA1)',
        topics: [
          'Quadratic Equations & Algebraic Fractions',
          'Trigonometry, Sine & Cosine Rules',
          'Circle Theorems & Geometric Proof',
          'Histograms & Cumulative Frequency',
          'Surds, Indices & Bounds'
        ],
        description:
          'Comprehensive non-calculator and calculator preparation with full step-by-step worked solutions.'
      },
      {
        name: 'GCSE English Language & Literature',
        topics: [
          'Fiction Analysis & Critical Evaluation (Paper 1)',
          'Writers’ Viewpoints & Non-Fiction Synthesis (Paper 2)',
          'Shakespeare, 19th-Century Prose & Modern Texts',
          'Unseen & Anthology Poetry Comparison'
        ],
        description:
          'Examines analytical reading, structural commentary, and high-impact transactional and creative writing.'
      },
      {
        name: 'GCSE Chemistry (AQA 8462 Foundation & Higher)',
        topics: [
          'Atomic Structure, Periodic Table & Bonding',
          'Quantitative Moles, Titrations & Percentage Yield',
          'Electrolysis, Fuel Cells & Bond Energies',
          'Rates, Reversible Equilibrium & Haber Process',
          'Crude Oil, Polymers, Analysis & Atmosphere'
        ],
        description:
          'Interactive test modules supported by an on-screen Periodic Table reference covering Foundation and Higher tiers.'
      },
      {
        name: 'GCSE Physics (AQA 8463 Foundation & Higher)',
        topics: [
          'Energy Stores, Efficiency & Specific Heat Capacity',
          'Circuits, Domestic Power & Particle Model',
          'Atomic Radiation, Half-Life, Fission & Fusion',
          'Forces, Momentum, Waves, Lenses & Transformers',
          'Electromagnetism & Space Red-Shift Cosmology'
        ],
        description:
          'Interactive test modules supported by an on-screen GCSE Physics Equations data sheet covering Foundation and Higher tiers.'
      }
    ],
    keyMilestones: [
      'Year 10: Core specification coverage and end-of-year mock series',
      'Year 11 (Autumn): Formal invigilated mock exams determining Higher vs. Foundation tier entries',
      'Year 11 (May–June): National terminal GCSE/IGCSE written papers',
      'August: Results Day and transition to Sixth Form, College, or Apprenticeships'
    ],
    assessmentFormat:
      'Unified GCSE & AQA assessment sets (Foundation & Higher, Calculator & Non-Calculator), modular topic mastery tests, and timed 50-question GCSE mocks.',
    sampleQuestions: [
      {
        subject: 'GCSE Mathematics (AQA 8300 / Edexcel Higher)',
        question: 'Solve by factorisation: 2x² + 7x + 3 = 0.',
        options: ['x = -1/2 or x = -3', 'x = 1/2 or x = 3', 'x = -2 or x = -3', 'x = 1/2 or x = -3'],
        correctAnswer: 'x = -1/2 or x = -3',
        explanation:
          'Factorise into (2x + 1)(x + 3) = 0. Setting each bracket to zero gives x = -1/2 or x = -3.'
      },
      {
        subject: 'GCSE English Literature (AQA 8702)',
        question:
          'What is the literary term for a recurring image, symbol, or idea used throughout a text to reinforce central themes?',
        options: ['Motif', 'Soliloquy', 'Juxtaposition', 'Oxymoron'],
        correctAnswer: 'Motif',
        explanation:
          'A motif is an established recurring element or symbol that develops overarching themes in a literary work.'
      }
    ],
    callToAction: {
      label: 'Start GCSE / AQA Practice',
      actionType: 'modal',
      subject: 'Mathematics',
      diagnosticLevel: 'GCSE',
      examSetupLevel: 'GCSE & High School (Ages 14–16)'
    }
  },
  {
    id: 'sixth-form-alevels',
    stageNumber: 4,
    name: 'Sixth Form, College & A-Levels',
    ukStageName: 'Further Education (AS & A-Levels / Level 3)',
    ukYears: 'Years 12–13 (Grades 11–12)',
    ageRange: '16 – 18 years',
    examBoards: 'AQA, Pearson Edexcel, OCR, Cambridge International A-Level',
    benchmarkQualifications: {
      primaryAward: 'AS & Full GCE A-Levels (A*–E), T-Levels, BTEC Level 3 & IB Prep',
      assessmentStandard: 'Level 3 Qualifications & UCAS / University Matriculation'
    },
    summary:
      'Post-16 specialist mastery across Pure & Applied A-Level Mathematics, Advanced English & Academic Writing, and university admissions exams (MAT, STEP, TMUA, UCAT, LNAT).',
    coreSubjects: [
      {
        name: 'AS & A-Level Mathematics (AQA 7357 / Edexcel 9MA0)',
        topics: [
          'Calculus (Chain, Product, Quotient & Integration by Parts)',
          'Differential Equations & Parametric Curves',
          'Trigonometric Identities & R-Formula',
          'Kinematics, Forces & Friction (Mechanics)',
          'Normal & Binomial Hypothesis Testing (Statistics)'
        ],
        description:
          'Rigorous Pure Mathematics combined with Mechanics and Statistical Modelling for top A/A* performance.'
      },
      {
        name: 'Advanced English, Rhetoric & Critical Analysis',
        topics: [
          'Literary Theory & Historicist Criticism',
          'Linguistic Semantics & Pragmatics',
          'Extended Dissertation & Academic Synthesis',
          'Critical Argument Deconstruction'
        ],
        description:
          'Elevates essay construction, textual criticism, and linguistic analysis to university-ready standards.'
      },
      {
        name: 'University Admissions (MAT, STEP, TMUA, UCAT)',
        topics: [
          'Non-Routine Mathematical Proof',
          'Syllogistic & Propositional Logic',
          'Verbal Reasoning & Decision Making (UCAT)',
          'Quantitative Data Interpretation'
        ],
        description:
          'Dedicated preparation for Oxford, Cambridge, Russell Group, and international selective degree admissions.'
      }
    ],
    keyMilestones: [
      'Year 12: AS-Level foundations, internal summer mocks, and UCAS predicted grade setting',
      'Year 13 (Oct–Nov): Early Admissions deadlines (Oxbridge, Medicine) & admissions tests (MAT/TMUA/UCAT)',
      'Year 13 (Jan): Equal consideration national university application deadline',
      'Year 13 (May–June & Aug): Terminal A-Level Papers & University Confirmation'
    ],
    assessmentFormat:
      'Multi-step derivation diagnostics, 50-question timed Sixth Form papers, and admissions reasoning simulations.',
    sampleQuestions: [
      {
        subject: 'A-Level Mathematics (AQA 7357 / Edexcel 9MA0)',
        question: 'Evaluate the definite integral ∫ from 0 to 1 of (2x · e^(x²)) dx.',
        options: ['e - 1', 'e + 1', '2e - 1', 'e² - 1'],
        correctAnswer: 'e - 1',
        explanation:
          'Substitute u = x², du = 2x dx. Limits u = 0 to u = 1 give ∫ e^u du = [e^u]_0^1 = e - 1.'
      },
      {
        subject: 'University Admissions Logic (MAT / UCAT)',
        question:
          'If statement P implies statement Q (P ⇒ Q), which statement is guaranteed to be logically equivalent?',
        options: [
          'The contrapositive: ¬Q ⇒ ¬P',
          'The converse: Q ⇒ P',
          'The inverse: ¬P ⇒ ¬Q',
          'The conjunction: P ∧ Q'
        ],
        correctAnswer: 'The contrapositive: ¬Q ⇒ ¬P',
        explanation:
          'A conditional implication P ⇒ Q is always logically equivalent to its contrapositive ¬Q ⇒ ¬P.'
      }
    ],
    callToAction: {
      label: 'Start A-Level Diagnostic',
      actionType: 'modal',
      subject: 'Mathematics',
      diagnosticLevel: 'A-Level',
      examSetupLevel: 'Sixth Form & A-Levels (Ages 16–18)'
    }
  },
  {
    id: 'higher-adult-education',
    stageNumber: 5,
    name: 'Higher Education, Career & Adult Learning',
    ukStageName: 'University, Functional Skills & Lifelong Learning',
    ukYears: 'Undergraduate, Postgraduate & Adult Learners',
    ageRange: '18+ years (All Adult Ages)',
    examBoards: 'University Foundation, Functional Skills L2, SHL / GMAT / GRE / Civil Service Fast Stream',
    benchmarkQualifications: {
      primaryAward: 'Degree Prep, Adult Numeracy & Literacy L2, Psychometric & Graduate Tests',
      assessmentStandard: 'Higher Education & Professional Aptitude Benchmarks'
    },
    summary:
      'Designed for university students, career switchers, adult learners returning to study, and job applicants preparing for numerical reasoning, verbal critical thinking, Functional Skills Level 2, or postgraduate aptitude tests.',
    coreSubjects: [
      {
        name: 'Applied Quantitative & Financial Maths',
        topics: [
          'Compound Interest, APR & Financial Modelling',
          'Statistical Distributions, Variance & Regression',
          'Linear Algebra, Matrices & Calculus Foundations',
          'Percentage Growth, Index Numbers & Data Tables',
          'Functional Skills Level 2 Practical Numeracy'
        ],
        description:
          'Practical university quantitative methods alongside workplace financial analysis and numerical aptitude testing.'
      },
      {
        name: 'Academic Writing & Critical Verbal Analysis',
        topics: [
          'True / False / Cannot Say Passage Evaluation',
          'Formal Academic Register, Precision & Grammar',
          'Logical Fallacy Detection & Argument Strengthening',
          'Policy, Business & Research Report Comprehension'
        ],
        description:
          'Master graduate-level verbal reasoning, SHL-style passage analysis, and clear professional communication.'
      },
      {
        name: 'Graduate & Workplace Aptitude Reasoning',
        topics: [
          'Deductive & Inductive Logic Puzzles',
          'Decision Analysis & Critical Assumptions',
          'Sequential & Algorithmic Pattern Analysis',
          'Timed Assessment Centre Simulations'
        ],
        description:
          'Preparation for GMAT/GRE quantitative/verbal sections, graduate schemes, teaching QTS numeracy/literacy, and career exams.'
      }
    ],
    keyMilestones: [
      'Diagnostic Baseline: Benchmark current numeracy, literacy, and reasoning fluency at any age',
      'Skill Refresh & Bridging: Close gaps before university STEM courses or Access to HE diplomas',
      'Certification & Career Prep: Functional Skills Level 2, Graduate Scheme & Civil Service timed mocks',
      'Ongoing Mastery: Adaptive error review and timed speed drills for confident performance'
    ],
    assessmentFormat:
      'Self-paced diagnostic drills, timed 40-minute single-subject tests, and 150-question comprehensive aptitude simulations.',
    sampleQuestions: [
      {
        subject: 'Adult & Graduate Numerical Reasoning',
        question:
          'A company’s quarterly revenue grew by 20% in Q2 and then fell by 10% in Q3. What is the net percentage change across Q2 and Q3 combined?',
        options: ['+8%', '+10%', '+12%', '+6%'],
        correctAnswer: '+8%',
        explanation:
          'Multiply the growth factors: 1.20 × 0.90 = 1.08, which corresponds to an exact net increase of +8%.'
      },
      {
        subject: 'Critical Verbal Reasoning (Graduate / Assessment Centre)',
        question:
          'Passage: "All employees in the Analytics Division completed data-ethics training this quarter. Some graduates work in the Analytics Division." Which conclusion MUST be true?',
        options: [
          'Some graduates completed data-ethics training this quarter.',
          'All graduates work in the Analytics Division.',
          'Only Analytics Division staff completed data-ethics training.',
          'No graduates outside Analytics completed training.'
        ],
        correctAnswer: 'Some graduates completed data-ethics training this quarter.',
        explanation:
          'Since some graduates belong to the Analytics Division and everyone in that division completed training, those graduates necessarily completed it.'
      }
    ],
    callToAction: {
      label: 'Start University & Adult Quiz',
      actionType: 'modal',
      subject: 'Mathematics',
      diagnosticLevel: 'Higher-Adult',
      examSetupLevel: 'Higher Education & Adult Learning (Ages 18+)'
    }
  }
];
