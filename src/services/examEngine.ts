import { Question, ExamMode, ExamDifficultyConfig, SubjectType } from '../types';
import { SEED_QUESTIONS } from '../data/seedQuestions';
import { sanitizeQuestion, normalizeQuestionText } from './questionSanitizer';

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Normalizes a requested schoolLevel string into a canonical matching key.
 */
export function normalizeLevelKey(level?: string): 'primary' | 'ks3' | 'gcse' | 'alevel' | 'higher' | 'all' {
  if (!level) return 'all';
  const low = level.toLowerCase();
  if (low.includes('all')) return 'all';
  if (low.includes('primary') || low.includes('eyfs') || low.includes('ks1') || low.includes('ks2') || low.includes('4–11') || low.includes('4-11') || low.includes('11+')) {
    return 'primary';
  }
  if (low.includes('ks3') || low.includes('11–14') || low.includes('11-14') || low.includes('year 7')) {
    return 'ks3';
  }
  if (low.includes('gcse') || low.includes('ks4') || low.includes('aqa') || low.includes('14–16') || low.includes('14-16')) {
    return 'gcse';
  }
  if (low.includes('a-level') || low.includes('sixth') || low.includes('16–18') || low.includes('16-18')) {
    return 'alevel';
  }
  if (low.includes('higher') || low.includes('adult') || low.includes('university') || low.includes('18+')) {
    return 'higher';
  }
  return 'all';
}

export function doesQuestionMatchLevel(q: Question, schoolLevel?: string): boolean {
  const target = normalizeLevelKey(schoolLevel);
  if (target === 'all') return true;

  const haystack = [
    q.educationLevel || '',
    q.ageGroup || '',
    q.topic || '',
    q.id || '',
    ...(Array.isArray(q.tags) ? q.tags : [])
  ].join(' ').toLowerCase();

  if (target === 'primary') {
    return (
      haystack.includes('primary') ||
      haystack.includes('ks1') ||
      haystack.includes('ks2') ||
      haystack.includes('eyfs') ||
      haystack.includes('sats') ||
      haystack.includes('11+') ||
      (!haystack.includes('ks3') && !haystack.includes('gcse') && !haystack.includes('aqa') && !haystack.includes('a-level') && !haystack.includes('higher-adult') && !haystack.includes('university'))
    );
  }
  if (target === 'ks3') {
    return haystack.includes('ks3') || haystack.includes('year 7') || haystack.includes('year 8') || haystack.includes('year 9');
  }
  if (target === 'gcse') {
    return haystack.includes('gcse') || haystack.includes('aqa') || haystack.includes('igcse') || haystack.includes('ks4') || haystack.includes('edexcel 1ma1');
  }
  if (target === 'alevel') {
    return haystack.includes('a-level') || haystack.includes('alevel') || haystack.includes('sixth form') || haystack.includes('9ma0') || haystack.includes('7357') || haystack.includes('7717') || haystack.includes('tmua') || haystack.includes('mat');
  }
  if (target === 'higher') {
    return haystack.includes('higher-adult') || haystack.includes('adult') || haystack.includes('university') || haystack.includes('functional skills') || haystack.includes('gmat') || haystack.includes('gre') || haystack.includes('shl');
  }
  return true;
}

/**
 * Generates level-appropriate procedural fallback questions if targetCount exceeds the curated bank.
 */
export function generateLevelProceduralQuestion(
  subject: SubjectType,
  counter: number,
  levelKey: 'primary' | 'ks3' | 'gcse' | 'alevel' | 'higher' | 'all'
): Question {
  const timestamp = Date.now();

  if (subject === 'Mathematics') {
    if (levelKey === 'primary') {
      const a = 15 + (counter * 4) + (counter % 9);
      const b = 4 + (counter % 7);
      const total = a * b;
      return {
        id: `dyn-math-pri-${timestamp}-${counter}`,
        subject: 'Mathematics',
        topic: 'Primary Multiplication & Word Problems',
        difficulty: 'Easy',
        educationLevel: 'Primary',
        questionText: `A primary school library has ${a} shelves, and each shelf holds ${b} storybooks. How many storybooks are on the shelves altogether? (Practice #${counter})`,
        options: shuffleArray([`${total}`, `${total + b}`, `${Math.max(1, total - b)}`, `${total + 10}`]),
        correctAnswer: `${total}`,
        explanation: `Multiply the number of shelves by books per shelf: ${a} × ${b} = ${total}.`,
        stepByStepSolution: `Step 1: Shelves = ${a}.\nStep 2: Books per shelf = ${b}.\nStep 3: ${a} × ${b} = ${total} storybooks.`,
        sourceType: 'curated_seed',
        approved: true,
        tags: ['Primary', 'KS2', 'Arithmetic'],
        createdAt: new Date().toISOString()
      };
    }

    if (levelKey === 'alevel' || levelKey === 'higher') {
      const k = 2 + (counter % 6);
      const xVal = 2 + (counter % 4);
      const deriv = 3 * k * xVal * xVal + 4;
      const levelLabel = levelKey === 'higher' ? 'Higher-Adult' : 'A-Level';
      return {
        id: `dyn-math-adv-${timestamp}-${counter}`,
        subject: 'Mathematics',
        topic: levelKey === 'higher' ? 'Calculus & Quantitative Analysis' : 'A-Level Differentiation',
        difficulty: 'Hard',
        educationLevel: levelLabel,
        questionText: `Given f(x) = ${k}x³ + 4x - ${counter + 3}, compute the instantaneous gradient f'(${xVal}) at x = ${xVal}. (Item #${counter})`,
        options: shuffleArray([`${deriv}`, `${deriv + 6}`, `${Math.max(1, deriv - 4)}`, `${deriv + 12}`]),
        correctAnswer: `${deriv}`,
        explanation: `Differentiate term by term: f'(x) = ${3 * k}x² + 4. Evaluating at x = ${xVal} gives ${3 * k}(${xVal}²) + 4 = ${deriv}.`,
        stepByStepSolution: `Step 1: Apply power rule: d/dx(${k}x³ + 4x - ${counter + 3}) = ${3 * k}x² + 4.\nStep 2: Substitute x = ${xVal}: ${3 * k} × ${xVal * xVal} + 4 = ${deriv}.`,
        sourceType: 'curated_seed',
        approved: true,
        tags: [levelLabel, 'Calculus', 'Differentiation'],
        createdAt: new Date().toISOString()
      };
    }

    const a = 5 + (counter % 8);
    const xAns = 3 + ((counter * 2) % 11);
    const rhs = a * xAns + (counter + 7);
    const levelLabel = levelKey === 'gcse' ? 'GCSE' : levelKey === 'ks3' ? 'KS3' : 'All Levels';
    return {
      id: `dyn-math-sec-${timestamp}-${counter}`,
      subject: 'Mathematics',
      topic: levelKey === 'gcse' ? 'GCSE Linear & Algebraic Manipulation' : 'Algebraic Equations',
      difficulty: 'Medium',
      educationLevel: levelLabel,
      questionText: `Solve the linear equation for x: ${a}x + ${counter + 7} = ${rhs}. (Set #${counter})`,
      options: shuffleArray([`${xAns}`, `${xAns + 2}`, `${Math.max(1, xAns - 1)}`, `${xAns + 4}`]),
      correctAnswer: `${xAns}`,
      explanation: `Subtract ${counter + 7} from ${rhs} to get ${a * xAns}, then divide by ${a}: x = ${xAns}.`,
      stepByStepSolution: `Step 1: ${a}x = ${rhs} - ${counter + 7} = ${a * xAns}.\nStep 2: x = ${a * xAns} ÷ ${a} = ${xAns}.`,
      sourceType: 'curated_seed',
      approved: true,
      tags: [levelLabel, 'Algebra'],
      createdAt: new Date().toISOString()
    };
  }

  if (subject === 'English') {
    const vocabBank = [
      { word: 'RESILIENT', ans: 'Able to recover quickly from difficulties', dist: ['Fragile and brittle', 'Unwilling to speak', 'Excessively hurried'] },
      { word: 'COHERENT', ans: 'Logical, consistent, and clearly connected', dist: ['Confused and scattered', 'Loud and chaotic', 'Outdated and obsolete'] },
      { word: 'AMBIGUOUS', ans: 'Open to more than one interpretation; unclear', dist: ['Exact and unmistakable', 'Brief and pointed', 'Cheerful and bright'] },
      { word: 'PRAGMATIC', ans: 'Dealing with things sensibly and realistically', dist: ['Purely theoretical', 'Emotionally impulsive', 'Overly ornate'] },
      { word: 'UBIQUITOUS', ans: 'Present, appearing, or found everywhere', dist: ['Extremely rare', 'Deeply hidden', 'Strictly local'] },
      { word: 'MITIGATE', ans: 'Make less severe, serious, or painful', dist: ['Worsen intentionally', 'Delay indefinitely', 'Measure accurately'] },
      { word: 'METICULOUS', ans: 'Showing great attention to detail; very careful', dist: ['Careless and hasty', 'Generous with money', 'Stubbornly silent'] },
      { word: 'CANDID', ans: 'Truthful, straightforward, and frank', dist: ['Secretive and evasive', 'Overly dramatic', 'Uncertain'] },
      { word: 'EPHEMERAL', ans: 'Lasting for a very short time', dist: ['Everlasting', 'Monumental', 'Repetitive'] },
      { word: 'CONCISE', ans: 'Giving a lot of information clearly in a few words', dist: ['Rambling and repetitive', 'Vague and empty', 'Poetic and rhyming'] }
    ];
    const item = vocabBank[(counter - 1) % vocabBank.length];
    const levelLabel =
      levelKey === 'primary' ? 'Primary' :
      levelKey === 'ks3' ? 'KS3' :
      levelKey === 'gcse' ? 'GCSE' :
      levelKey === 'alevel' ? 'A-Level' :
      levelKey === 'higher' ? 'Higher-Adult' : 'All Levels';

    return {
      id: `dyn-eng-${timestamp}-${counter}`,
      subject: 'English',
      topic: 'Vocabulary, Semantics & Usage',
      difficulty: levelKey === 'primary' ? 'Easy' : levelKey === 'alevel' || levelKey === 'higher' ? 'Hard' : 'Medium',
      educationLevel: levelLabel,
      questionText: `Select the definition that most accurately reflects the formal meaning of "${item.word}" (Context Drill #${counter}).`,
      options: shuffleArray([item.ans, ...item.dist]),
      correctAnswer: item.ans,
      explanation: `"${item.word}" means ${item.ans.toLowerCase()}.`,
      stepByStepSolution: `Lexical check: "${item.word}" corresponds directly to "${item.ans}".`,
      sourceType: 'curated_seed',
      approved: true,
      tags: [levelLabel, 'Vocabulary'],
      createdAt: new Date().toISOString()
    };
  }

  if (subject === 'Chemistry') {
    const chemMolarDrills = [
      { formula: 'H₂O', mr: 18, mass: 36, moles: 2, detail: 'H = 1, O = 16 -> Mr(H₂O) = 2(1) + 16 = 18' },
      { formula: 'CO₂', mr: 44, mass: 88, moles: 2, detail: 'C = 12, O = 16 -> Mr(CO₂) = 12 + 2(16) = 44' },
      { formula: 'NH₃', mr: 17, mass: 51, moles: 3, detail: 'N = 14, H = 1 -> Mr(NH₃) = 14 + 3(1) = 17' },
      { formula: 'CaCO₃', mr: 100, mass: 250, moles: 2.5, detail: 'Ca = 40, C = 12, O = 16 -> Mr(CaCO₃) = 40 + 12 + 48 = 100' },
      { formula: 'NaOH', mr: 40, mass: 80, moles: 2, detail: 'Na = 23, O = 16, H = 1 -> Mr(NaOH) = 23 + 16 + 1 = 40' }
    ];
    const drill = chemMolarDrills[(counter - 1) % chemMolarDrills.length];
    const mult = 1 + (counter % 3);
    const sampleMass = drill.mass * mult;
    const molesAns = +(drill.moles * mult).toFixed(2);
    const levelLabel =
      levelKey === 'primary' ? 'Primary' :
      levelKey === 'ks3' ? 'KS3' :
      levelKey === 'alevel' ? 'A-Level' :
      levelKey === 'higher' ? 'Higher-Adult' : 'GCSE';

    return {
      id: `dyn-chem-${timestamp}-${counter}`,
      subject: 'Chemistry',
      topic: 'Quantitative Chemistry & Moles',
      difficulty: levelKey === 'ks3' || levelKey === 'primary' ? 'Medium' : 'Hard',
      educationLevel: levelLabel,
      questionText: `Calculate the number of moles in ${sampleMass} g of ${drill.formula} (M_r = ${drill.mr}). [Drill #${counter}]`,
      options: shuffleArray([
        `${molesAns} mol`,
        `${+(molesAns * 2).toFixed(2)} mol`,
        `${+(molesAns + 0.5).toFixed(2)} mol`,
        `${Math.max(0.25, +(molesAns / 2).toFixed(2))} mol`
      ]),
      correctAnswer: `${molesAns} mol`,
      explanation: `Moles = Mass ÷ Relative Formula Mass (Mr) = ${sampleMass} ÷ ${drill.mr} = ${molesAns} mol.`,
      stepByStepSolution: `Step 1: ${drill.detail}.\nStep 2: Use moles = mass / Mr = ${sampleMass} / ${drill.mr} = ${molesAns} mol.`,
      sourceType: 'curated_seed',
      approved: true,
      tags: [levelLabel, 'Chemistry', 'Quantitative Chemistry'],
      createdAt: new Date().toISOString()
    };
  }

  if (subject === 'Physics') {
    const levelLabel =
      levelKey === 'primary' ? 'Primary' :
      levelKey === 'ks3' ? 'KS3' :
      levelKey === 'gcse' ? 'GCSE' :
      levelKey === 'alevel' ? 'A-Level' :
      levelKey === 'higher' ? 'Higher-Adult' : 'All Levels';
    const mode = counter % 4;
    if (mode === 0) {
      const mass = 2 + (counter % 8) * 2;
      const speed = 3 + (counter % 5);
      const ek = +(0.5 * mass * speed * speed).toFixed(1);
      return {
        id: `dyn-phys-${timestamp}-${counter}`,
        subject: 'Physics',
        topic: 'Energy Transfers & Kinetic Energy',
        difficulty: levelKey === 'primary' ? 'Easy' : 'Medium',
        educationLevel: levelLabel,
        questionText: `A moving object has a mass of ${mass} kg and travels at a speed of ${speed} m/s. Calculate its kinetic energy. [Drill #${counter}]`,
        options: shuffleArray([
          `${ek} J`,
          `${+(mass * speed).toFixed(1)} J`,
          `${+(mass * speed * speed).toFixed(1)} J`,
          `${+(ek + 12).toFixed(1)} J`
        ]),
        correctAnswer: `${ek} J`,
        explanation: `Using Ek = 0.5 × m × v²: Ek = 0.5 × ${mass} × ${speed}² = ${ek} J.`,
        stepByStepSolution: `Step 1: Use Ek = 0.5 × m × v².\nStep 2: Square the speed: ${speed}² = ${speed * speed}.\nStep 3: Ek = 0.5 × ${mass} × ${speed * speed} = ${ek} J.`,
        sourceType: 'curated_seed',
        approved: true,
        tags: [levelLabel, 'Physics', 'Energy'],
        createdAt: new Date().toISOString()
      };
    }
    if (mode === 1) {
      const current = 2 + (counter % 6);
      const resistance = 4 + (counter % 7) * 2;
      const pd = current * resistance;
      return {
        id: `dyn-phys-${timestamp}-${counter}`,
        subject: 'Physics',
        topic: 'Electricity & Circuits',
        difficulty: 'Medium',
        educationLevel: levelLabel,
        questionText: `A component has a resistance of ${resistance} Ω and carries a current of ${current} A. What is the potential difference across the component? [Drill #${counter}]`,
        options: shuffleArray([
          `${pd} V`,
          `${+(resistance / current).toFixed(2)} V`,
          `${pd + 6} V`,
          `${current + resistance} V`
        ]),
        correctAnswer: `${pd} V`,
        explanation: `Using V = I × R: V = ${current} A × ${resistance} Ω = ${pd} V.`,
        stepByStepSolution: `Step 1: Recall V = I × R.\nStep 2: Substitute I = ${current} A and R = ${resistance} Ω.\nStep 3: V = ${current} × ${resistance} = ${pd} V.`,
        sourceType: 'curated_seed',
        approved: true,
        tags: [levelLabel, 'Physics', 'Electricity'],
        createdAt: new Date().toISOString()
      };
    }
    if (mode === 2) {
      const freq = 50 + (counter % 5) * 25;
      const wavelength = 2 + (counter % 4);
      const speed = freq * wavelength;
      return {
        id: `dyn-phys-${timestamp}-${counter}`,
        subject: 'Physics',
        topic: 'Waves & Wave Speed',
        difficulty: 'Medium',
        educationLevel: levelLabel,
        questionText: `A wave has a frequency of ${freq} Hz and a wavelength of ${wavelength} m. Calculate the wave speed. [Drill #${counter}]`,
        options: shuffleArray([
          `${speed} m/s`,
          `${+(freq / wavelength).toFixed(1)} m/s`,
          `${speed + 50} m/s`,
          `${freq + wavelength} m/s`
        ]),
        correctAnswer: `${speed} m/s`,
        explanation: `Using v = f × λ: wave speed = ${freq} Hz × ${wavelength} m = ${speed} m/s.`,
        stepByStepSolution: `Step 1: Use wave equation v = f × λ.\nStep 2: v = ${freq} × ${wavelength} = ${speed} m/s.`,
        sourceType: 'curated_seed',
        approved: true,
        tags: [levelLabel, 'Physics', 'Waves'],
        createdAt: new Date().toISOString()
      };
    }
    const mass = 400 + (counter % 5) * 200;
    const acc = 1.5 + (counter % 4) * 0.5;
    const force = +(mass * acc).toFixed(0);
    return {
      id: `dyn-phys-${timestamp}-${counter}`,
      subject: 'Physics',
      topic: 'Forces & Motion',
      difficulty: 'Medium',
      educationLevel: levelLabel,
      questionText: `An object of mass ${mass} kg accelerates uniformly at ${acc} m/s². Calculate the resultant force acting on it. [Drill #${counter}]`,
      options: shuffleArray([
        `${force} N`,
        `${+(mass / acc).toFixed(0)} N`,
        `${Number(force) + 300} N`,
        `${Math.max(100, Number(force) - 250)} N`
      ]),
      correctAnswer: `${force} N`,
      explanation: `Using F = m × a: F = ${mass} kg × ${acc} m/s² = ${force} N.`,
      stepByStepSolution: `Step 1: Recall Newton's Second Law F = m × a.\nStep 2: F = ${mass} × ${acc} = ${force} N.`,
      sourceType: 'curated_seed',
      approved: true,
      tags: [levelLabel, 'Physics', 'Forces'],
      createdAt: new Date().toISOString()
    };
  }

  // Verbal Reasoning
  const step = 2 + (counter % 6);
  const start = 5 + counter * 2;
  const n1 = start;
  const n2 = n1 + step;
  const n3 = n2 + step;
  const n4 = n3 + step;
  const correct = `${n4 + step}`;
  const levelLabel =
    levelKey === 'primary' ? 'Primary' :
    levelKey === 'ks3' ? 'KS3' :
    levelKey === 'gcse' ? 'GCSE' :
    levelKey === 'alevel' ? 'A-Level' :
    levelKey === 'higher' ? 'Higher-Adult' : 'All Levels';

  return {
    id: `dyn-vr-${timestamp}-${counter}`,
    subject: 'Verbal Reasoning',
    topic: 'Logical Sequences & Inductive Patterning',
    difficulty: levelKey === 'primary' ? 'Easy' : 'Medium',
    educationLevel: levelLabel,
    questionText: `Identify the next value in this logical progression: ${n1}, ${n2}, ${n3}, ${n4}, ( ? ) (Pattern #${counter})`,
    options: shuffleArray([correct, `${n4 + step + 2}`, `${n4 + step - 1}`, `${n4 + step + 4}`]),
    correctAnswer: correct,
    explanation: `Each consecutive term increases by +${step}: ${n4} + ${step} = ${correct}.`,
    stepByStepSolution: `Step 1: Interval = ${n2} - ${n1} = +${step}.\nStep 2: ${n4} + ${step} = ${correct}.`,
    sourceType: 'curated_seed',
    approved: true,
    tags: [levelLabel, 'Sequences', 'Reasoning'],
    createdAt: new Date().toISOString()
  };
}

/**
 * Generates a specific number of strictly UNIQUE questions for a single subject,
 * prioritizing questions tailored to the selected schoolLevel / education stage.
 */
export function buildSubjectQuestions(
  approvedPool: Question[],
  subject: SubjectType,
  targetCount: number = 50,
  sessionUsedKeys: Set<string> = new Set<string>(),
  schoolLevel?: string
): Question[] {
  const combinedCandidates: Question[] = [];
  const candidateKeys = new Set<string>();

  for (const q of approvedPool) {
    if (q && q.subject === subject) {
      const key = normalizeQuestionText(q.questionText);
      if (!candidateKeys.has(key) && !sessionUsedKeys.has(key)) {
        candidateKeys.add(key);
        combinedCandidates.push(sanitizeQuestion(q));
      }
    }
  }

  for (const q of SEED_QUESTIONS) {
    if (q && q.subject === subject) {
      const key = normalizeQuestionText(q.questionText);
      if (!candidateKeys.has(key) && !sessionUsedKeys.has(key)) {
        candidateKeys.add(key);
        combinedCandidates.push(sanitizeQuestion(q));
      }
    }
  }

  const levelKey = normalizeLevelKey(schoolLevel);
  const levelMatches = shuffleArray(combinedCandidates.filter(q => doesQuestionMatchLevel(q, schoolLevel)));
  const generalFallbacks = levelKey === 'all'
    ? []
    : shuffleArray(combinedCandidates.filter(q => !doesQuestionMatchLevel(q, schoolLevel)));

  const selected: Question[] = [];

  // 1. Prioritize exact level matches first
  for (const q of levelMatches) {
    const key = normalizeQuestionText(q.questionText);
    if (!sessionUsedKeys.has(key)) {
      selected.push(sanitizeQuestion(q));
      sessionUsedKeys.add(key);
      if (selected.length === targetCount) break;
    }
  }

  // 2. If All Levels or targetCount needs more from pool before procedural
  if (selected.length < targetCount && levelKey === 'all') {
    for (const q of shuffleArray(combinedCandidates)) {
      const key = normalizeQuestionText(q.questionText);
      if (!sessionUsedKeys.has(key)) {
        selected.push(sanitizeQuestion(q));
        sessionUsedKeys.add(key);
        if (selected.length === targetCount) break;
      }
    }
  }

  // 3. Generate level-matched procedural questions if curated matches for that level are exhausted
  let counter = 1;
  while (selected.length < targetCount && counter <= 100) {
    const newQ = generateLevelProceduralQuestion(subject, counter, levelKey);
    const key = normalizeQuestionText(newQ.questionText);
    if (!sessionUsedKeys.has(key)) {
      sessionUsedKeys.add(key);
      selected.push(sanitizeQuestion(newQ));
    }
    counter++;
  }

  // 4. Safety supplement from broader curated bank if ever still below targetCount
  if (selected.length < targetCount) {
    for (const q of generalFallbacks) {
      const key = normalizeQuestionText(q.questionText);
      if (!sessionUsedKeys.has(key)) {
        selected.push(sanitizeQuestion(q));
        sessionUsedKeys.add(key);
        if (selected.length === targetCount) break;
      }
    }
  }

  return selected.slice(0, targetCount).map(sanitizeQuestion);
}

/**
 * Builds the complete examination question set for any age/education level:
 * - For 'Mixed': splits target count across Mathematics, English, and Verbal Reasoning (default 150 -> 50/50/50).
 * - For single subjects: builds targetCount questions (default 50, or 15 for Quick Quiz).
 */
export function buildDynamic50Exam(
  approvedPool: Question[],
  mode: ExamMode,
  config?: ExamDifficultyConfig,
  options?: { schoolLevel?: string; totalQuestions?: number }
): Question[] {
  const sessionUsedKeys = new Set<string>();
  const schoolLevel = options?.schoolLevel;

  if (mode === 'Mixed') {
    const total = options?.totalQuestions || 150;
    const perMath = Math.ceil(total / 3);
    const perEng = Math.round((total - perMath) / 2);
    const perVr = total - perMath - perEng;

    const mathQuestions = buildSubjectQuestions(approvedPool, 'Mathematics', perMath, sessionUsedKeys, schoolLevel);
    const engQuestions = buildSubjectQuestions(approvedPool, 'English', perEng, sessionUsedKeys, schoolLevel);
    const vrQuestions = buildSubjectQuestions(approvedPool, 'Verbal Reasoning', perVr, sessionUsedKeys, schoolLevel);

    return [...mathQuestions, ...engQuestions, ...vrQuestions];
  }

  const targetCount = options?.totalQuestions || 50;
  return buildSubjectQuestions(approvedPool, mode as SubjectType, targetCount, sessionUsedKeys, schoolLevel);
}
