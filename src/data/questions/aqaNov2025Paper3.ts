import { Question } from '../../types';

const CREATED_AT = '2026-12-01T00:00:00.000Z';

export const AQA_NOV2025_3F_QUESTIONS: Question[] = [
  {
    id: 'aqa-25nov-3f-01',
    subject: 'Mathematics',
    topic: 'One-Step Linear Equations',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q1] Solve these four equations: (a) x − 2 = 3, (b) y + y = 18, (c) 10t = 10, (d) w + 9 = −2.',
    options: [
      'x = 5; y = 9; t = 1; w = −11',
      'x = 1; y = 9; t = 0; w = 7',
      'x = 5; y = 18; t = 1; w = −7',
      'x = 5; y = 9; t = 10; w = −11'
    ],
    correctAnswer: 'x = 5; y = 9; t = 1; w = −11',
    explanation:
      '(a) x = 3 + 2 = 5. (b) 2y = 18 → y = 9. (c) t = 10 ÷ 10 = 1. (d) w = −2 − 9 = −11.',
    stepByStepSolution:
      'Step 1: x = 5.\nStep 2: 2y = 18 → y = 9.\nStep 3: t = 1.\nStep 4: w = −2 − 9 = −11.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-02',
    subject: 'Mathematics',
    topic: 'Sample Space Diagrams & Probability',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q2] A fair 3-sided spinner has sections Red (R), Green (G), and White (W). It is spun twice. (a) What is P(Red on a single spin)? (b) Starting from {RR, RG, RW, GR}, list the remaining 5 outcomes in the full sample space.',
    options: [
      '1/3; GG, GW, WR, WG, WW',
      '1/2; GG, GW, WR, WW',
      '1/3; RG, GW, WR, WG, WW',
      '1/9; GG, GW, WR, WG, WW'
    ],
    correctAnswer: '1/3; GG, GW, WR, WG, WW',
    explanation:
      'With 3 equal sections, P(R) = 1/3. Total outcomes = 3 × 3 = 9: RR, RG, RW, GR, GG, GW, WR, WG, WW. The 5 missing outcomes are GG, GW, WR, WG, WW.',
    stepByStepSolution:
      'Step 1: 1 out of 3 equal sections → 1/3.\nStep 2: Remaining G and W pairs → GG, GW, WR, WG, WW.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-03',
    subject: 'Mathematics',
    topic: 'Bar Charts & Problem Solving',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q3] Lee and Mike play tennis matches on three surfaces. Grass: Lee 6 wins, Mike 3. Clay: Lee 5 wins, Mike 7. They play 8 matches on Hard courts, where Lee wins 3 times as many matches as Mike. Who won more matches overall and what were the Hard court wins?',
    options: [
      'Lee (17 vs 12); Hard: Lee 6, Mike 2',
      'Mike (14 vs 15); Hard: Lee 4, Mike 4',
      'Lee (19 vs 10); Hard: Lee 8, Mike 0',
      'Draw (14 each); Hard: Lee 3, Mike 5'
    ],
    correctAnswer: 'Lee (17 vs 12); Hard: Lee 6, Mike 2',
    explanation:
      'On Hard courts, 8 matches split in ratio 3 : 1 (4 parts total) → Mike = 8 ÷ 4 = 2, Lee = 3 × 2 = 6. Totals: Lee = 6 + 5 + 6 = 17, Mike = 3 + 7 + 2 = 12.',
    stepByStepSolution:
      'Step 1: Hard courts: 3x + x = 8 → x = 2 (Mike 2, Lee 6).\nStep 2: Overall Lee = 6 + 5 + 6 = 17; Mike = 3 + 7 + 2 = 12.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Statistics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-04',
    subject: 'Mathematics',
    topic: 'Money & Time Multiples',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q4] A gym membership costs £156 for every 3 months. Work out the cost for 1 year.',
    options: ['£624', '£468', '£1,872', '£520'],
    correctAnswer: '£624',
    explanation:
      '1 year = 12 months, which is 12 ÷ 3 = 4 blocks of 3 months. Cost = 4 × £156 = £624.',
    stepByStepSolution:
      'Step 1: 12 ÷ 3 = 4 quarters.\nStep 2: 4 × £156 = £624.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Money'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-05',
    subject: 'Mathematics',
    topic: 'Direct Proportion Recipes',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q5] 3 lemons are needed to make 5 lemon cakes. (a) How many lemons per cake? (b) How many cakes can be made with 18 lemons? (c) At least how many whole lemons are needed to make 12 cakes?',
    options: [
      '3/5 (0.6) lemons/cake; 30 cakes; 8 whole lemons',
      '5/3 lemons/cake; 30 cakes; 7 whole lemons',
      '0.6 lemons/cake; 27 cakes; 7 whole lemons',
      '0.6 lemons/cake; 30 cakes; 9 whole lemons'
    ],
    correctAnswer: '3/5 (0.6) lemons/cake; 30 cakes; 8 whole lemons',
    explanation:
      '(a) 3 ÷ 5 = 3/5 (0.6) lemons per cake. (b) 18 ÷ 3 = 6 batches → 6 × 5 = 30 cakes. (c) 12 cakes need 12 × 0.6 = 7.2 lemons → must round up to 8 whole lemons.',
    stepByStepSolution:
      'Step 1: 3 ÷ 5 = 0.6.\nStep 2: (18 ÷ 3) × 5 = 30 cakes.\nStep 3: 12 × 0.6 = 7.2 → 8 whole lemons.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-06',
    subject: 'Mathematics',
    topic: 'Maps, Scale & Three-Figure Bearings',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q6] On a town grid (North up, 1 square = 300 m), places are at: Hairdressers (5, 2), Bank (3, 3), Cafe (7, 3), Cake shop (2, 5), Library (7, 5), and Police station (6, 7). (a) Which place is North-West of the Hairdressers? (b) How far is the Bank from the Cafe? (c) What is the 3-figure bearing of the Cafe from the Library?',
    options: [
      'Cake shop; 1200 m (1.2 km); 180°',
      'Bank; 1200 m; 000°',
      'Cake shop; 900 m; 180°',
      'Police station; 1500 m; 090°'
    ],
    correctAnswer: 'Cake shop; 1200 m (1.2 km); 180°',
    explanation:
      '(a) Moving 3 squares West and 3 squares North from Hairdressers (5, 2) reaches Cake shop (2, 5). (b) From Bank (3, 3) to Cafe (7, 3) is 4 squares East = 4 × 300 = 1200 m. (c) Cafe (7, 3) is due South of Library (7, 5), bearing 180°.',
    stepByStepSolution:
      'Step 1: (5−3, 2+3) = (2, 5) → Cake shop.\nStep 2: 4 squares × 300 m = 1200 m.\nStep 3: Due South → 180°.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Bearings'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-07',
    subject: 'Mathematics',
    topic: 'Systematic Money Reasoning',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q7] A purse contains 8 coins (£2, £1, and 50p coins only), with more than one of each coin type. The total value is £9.50. How many of each coin are in the purse?',
    options: [
      '3 × £2, 2 × £1, 3 × 50p',
      '2 × £2, 4 × £1, 2 × 50p',
      '4 × £2, 1 × £1, 3 × 50p',
      '3 × £2, 3 × £1, 2 × 50p'
    ],
    correctAnswer: '3 × £2, 2 × £1, 3 × 50p',
    explanation:
      'Minimum 2 of each gives £4 + £2 + £1 = £7.00 using 6 coins. To add £2.50 with the remaining 2 coins: 1 × £2 and 1 × 50p! Totals: 3 × £2 (£6), 2 × £1 (£2), 3 × 50p (£1.50) = £9.50 using 8 coins.',
    stepByStepSolution:
      'Step 1: 3 + 2 + 3 = 8 coins.\nStep 2: 3(£2) + 2(£1) + 3(£0.50) = £6 + £2 + £1.50 = £9.50.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Money'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-08',
    subject: 'Mathematics',
    topic: 'Function Machines',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q8] A number machine performs: Input → × 2 → + 3 → Output. Find: (a) output when input is 0.5; (b) input when output is 25; (c) output when input is x.',
    options: [
      '4; 11; 2x + 3',
      '4; 14; 2x + 3',
      '3.5; 11; 2(x + 3)',
      '4; 11; x + 5'
    ],
    correctAnswer: '4; 11; 2x + 3',
    explanation:
      '(a) (0.5 × 2) + 3 = 1 + 3 = 4. (b) Reverse: (25 − 3) ÷ 2 = 22 ÷ 2 = 11. (c) Algebraic expression: 2x + 3.',
    stepByStepSolution:
      'Step 1: 0.5 × 2 + 3 = 4.\nStep 2: (25 − 3) ÷ 2 = 11.\nStep 3: x × 2 + 3 = 2x + 3.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-09',
    subject: 'Mathematics',
    topic: 'Critiquing Pictograms',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q9] A student draws a pictogram for favourite fruits: Banana = 16, Apple = 10, Strawberry = 4. Each full icon should represent 4 students, but they forget the key, draw giant bananas twice the width of strawberries, and draw 2 full icons (8) for Apple. Which summary lists the genuine statistical errors?',
    options: [
      'Missing key; unequal symbol sizes for Banana; wrong count (2 icons = 8, not 10) for Apple',
      'Fruits should be sorted alphabetically; missing percentage labels',
      'Should use a pie chart instead; Strawberry should have 4 icons',
      'No vertical y-axis; bars are touching each other'
    ],
    correctAnswer:
      'Missing key; unequal symbol sizes for Banana; wrong count (2 icons = 8, not 10) for Apple',
    explanation:
      'Pictograms require a clear key, identical symbol sizing for fair visual comparison, and accurate icon counts (10 students at 4 per icon requires 2.5 icons, not 2).',
    stepByStepSolution:
      'Check rules of pictograms: must include a key, uniform symbol size/spacing, and exact frequency representation (10 = 2.5 icons).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Statistics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-10',
    subject: 'Mathematics',
    topic: 'Division & Rounding Up in Context',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q10] 925 people travel by coach. Each coach holds up to 45 people and costs £500 to hire. Work out the total cost of hiring enough coaches for everyone.',
    options: ['£10,500', '£10,000', '£10,278', '£9,500'],
    correctAnswer: '£10,500',
    explanation:
      '925 ÷ 45 = 20.555... You cannot leave people behind, so 21 full coaches are needed. Cost = 21 × £500 = £10,500.',
    stepByStepSolution:
      'Step 1: 925 ÷ 45 = 20.56 → round up to 21 coaches.\nStep 2: 21 × £500 = £10,500.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Number'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-11',
    subject: 'Mathematics',
    topic: 'Substitution & Rearranging Formulae',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q11] (a) Work out t = q² + 2c when q = 3 and c = −7. (b) Rearrange a = b − c to make b the subject.',
    options: [
      't = −5; b = a + c',
      't = 23; b = a + c',
      't = −5; b = a − c',
      't = −8; b = c − a'
    ],
    correctAnswer: 't = −5; b = a + c',
    explanation:
      '(a) t = 3² + 2(−7) = 9 − 14 = −5. (b) Add c to both sides of a = b − c to give b = a + c.',
    stepByStepSolution:
      'Step 1: t = 9 + (−14) = −5.\nStep 2: a + c = b → b = a + c.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-12',
    subject: 'Mathematics',
    topic: 'Proportion & Utility Costs',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q12] An electric vehicle uses 0.01 units of electricity per 5 miles driven, and each unit costs 80p. Work out the electricity cost of a 200-mile journey.',
    options: ['32p (£0.32)', '£3.20', '16p (£0.16)', '£1.60'],
    correctAnswer: '32p (£0.32)',
    explanation:
      'Number of 5-mile segments in 200 miles = 200 ÷ 5 = 40. Units used = 40 × 0.01 = 0.4 units. Cost = 0.4 × 80p = 32p (£0.32).',
    stepByStepSolution:
      'Step 1: (200 ÷ 5) × 0.01 = 0.4 units.\nStep 2: 0.4 × 80p = 32p.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-13',
    subject: 'Mathematics',
    topic: 'Ratio Statements & Fractions',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q13] Given a : b = 7 : 4, classify each statement as Always true, May be true, or Not true: (i) a = 7 and b = 4; (ii) b : a = 4 : 7; (iii) a / b = 4/7.',
    options: [
      '(i) May be true; (ii) Always true; (iii) Not true',
      '(i) Always true; (ii) Always true; (iii) Not true',
      '(i) May be true; (ii) Not true; (iii) Not true',
      '(i) Not true; (ii) Always true; (iii) May be true'
    ],
    correctAnswer: '(i) May be true; (ii) Always true; (iii) Not true',
    explanation:
      '(i) a = 7, b = 4 is one possibility (could also be 14 and 8), so May be true. (ii) Reversing ratio order preserves proportionality, so b : a = 4 : 7 is Always true. (iii) a/b = 7/4 ≠ 4/7, so Not true.',
    stepByStepSolution:
      'Step 1: Could be 7k, 4k → May be true.\nStep 2: Flipping both sides gives 4:7 → Always true.\nStep 3: a/b = 7/4, never 4/7 → Not true.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Ratio'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-14',
    subject: 'Mathematics',
    topic: 'Powers & Roots',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q14] 64 is both a square number (8²) and a cube number (4³). What is the next number after 64 that is both a square number and a cube number?',
    options: ['729', '512', '216', '1024'],
    correctAnswer: '729',
    explanation:
      'A number that is both a square and a cube is a 6th power (n⁶). 1⁶ = 1, 2⁶ = 64, and the next is 3⁶ = 729 (= 27² = 9³).',
    stepByStepSolution:
      'Check cubes above 64: 5³=125, 6³=216, 7³=343, 8³=512, 9³=729 = 27² → 729.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Number'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-15',
    subject: 'Mathematics',
    topic: 'Scaling Ratios',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3F Q15] In a box of counters, blue : red = 4 : 5. There are 72 blue counters. How many red counters are there?',
    options: ['90', '58', '162', '80'],
    correctAnswer: '90',
    explanation:
      '4 parts = 72 counters → 1 part = 72 ÷ 4 = 18 counters. Red = 5 × 18 = 90.',
    stepByStepSolution:
      'Step 1: 1 part = 72 ÷ 4 = 18.\nStep 2: Red = 5 × 18 = 90.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Ratio'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-16',
    subject: 'Mathematics',
    topic: 'Fractions, Percentages & Sharing',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q16 / 3H Q4] Mo and Nik share prize money so Mo gets 3/5 of the total. Mo’s share is £810. Nik donates £380 to one charity plus 45% of his share to a shelter. How much money does Nik donate in total?',
    options: ['£623', '£540', '£744.50', '£650'],
    correctAnswer: '£623',
    explanation:
      'Mo’s 3 parts = £810 → 1 part = £270. Nik’s 2 parts = 2 × £270 = £540. 45% of £540 = 0.45 × 540 = £243. Total donated by Nik = £380 + £243 = £623.',
    stepByStepSolution:
      'Step 1: 3/5 = £810 → 1/5 = £270 → Nik (2/5) = £540.\nStep 2: 0.45 × £540 = £243.\nStep 3: £380 + £243 = £623.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Percentages'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-17',
    subject: 'Mathematics',
    topic: 'Expanding & Simplifying Brackets',
    difficulty: 'Medium',
    questionText: '[Nov 2025 3F Q17] Expand and simplify 5(2x + 4) + 3x − 6.',
    options: ['13x + 14', '13x − 2', '10x + 14', '13x + 26'],
    correctAnswer: '13x + 14',
    explanation:
      '5(2x + 4) = 10x + 20. Then add 3x − 6: (10x + 3x) + (20 − 6) = 13x + 14.',
    stepByStepSolution:
      'Step 1: 5(2x + 4) = 10x + 20.\nStep 2: 10x + 20 + 3x − 6 = 13x + 14.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-18',
    subject: 'Mathematics',
    topic: 'Algebraic Term-to-Term Rules',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q18 / 3H Q5] In a sequence, each term is found by doubling the previous term and adding 7. The first term is 3b − 5. Write down the 3rd term in simplest form.',
    options: ['12b + 1', '12b − 3', '6b − 3', '12b − 13'],
    correctAnswer: '12b + 1',
    explanation:
      '2nd term = 2(3b − 5) + 7 = 6b − 10 + 7 = 6b − 3. 3rd term = 2(6b − 3) + 7 = 12b − 6 + 7 = 12b + 1.',
    stepByStepSolution:
      'Step 1: T₂ = 2(3b − 5) + 7 = 6b − 3.\nStep 2: T₃ = 2(6b − 3) + 7 = 12b − 6 + 7 = 12b + 1.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Sequences'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-19',
    subject: 'Mathematics',
    topic: 'Angles in a Quadrilateral',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q19 / 3H Q6] The four interior angles of a quadrilateral are in the ratio 2 : 3 : 3 : 4. Work out the size of the largest angle.',
    options: ['120°', '90°', '60°', '150°'],
    correctAnswer: '120°',
    explanation:
      'Sum of interior angles = 360°. Total parts = 2 + 3 + 3 + 4 = 12. 1 part = 360° ÷ 12 = 30°. Largest angle = 4 × 30° = 120°.',
    stepByStepSolution:
      'Step 1: 2 + 3 + 3 + 4 = 12 parts.\nStep 2: 360° ÷ 12 = 30°.\nStep 3: 4 × 30° = 120°.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Angles'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-20',
    subject: 'Mathematics',
    topic: 'Pythagoras’ Theorem',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q20] A right-angled triangle has a hypotenuse of 14 cm and one shorter side of 6 cm. Work out the length y of the other shorter side to 1 decimal place.',
    options: ['12.6 cm', '15.2 cm', '8.0 cm', '13.4 cm'],
    correctAnswer: '12.6 cm',
    explanation:
      'y² + 6² = 14² → y² = 196 − 36 = 160 → y = √160 = 12.649... ≈ 12.6 cm.',
    stepByStepSolution:
      'Step 1: y² = 14² − 6² = 196 − 36 = 160.\nStep 2: y = √160 ≈ 12.6 cm.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Pythagoras'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-21',
    subject: 'Mathematics',
    topic: 'Right-Angled Trigonometry (SOHCAHTOA)',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q21 / 3H Q7] A right-angled triangle has hypotenuse 5 cm and an angle of 25°. Work out the length x of the side opposite the 25° angle, to 2 decimal places.',
    options: ['2.11 cm', '4.53 cm', '2.33 cm', '1.89 cm'],
    correctAnswer: '2.11 cm',
    explanation:
      'Using sin(25°) = opposite / hypotenuse = x / 5 → x = 5 × sin(25°) = 2.113... ≈ 2.11 cm.',
    stepByStepSolution:
      'Step 1: sin(25°) = x / 5.\nStep 2: x = 5 × sin(25°) ≈ 2.11 cm.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Trigonometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-22',
    subject: 'Mathematics',
    topic: 'Density, Mass & Cylinder Volume',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3F Q22 / 3H Q8] A solid cylinder has mass 170 g, rounded diameter d = 7.6 cm, and height h = 2.5 cm. (a) Calculate the density to 2 decimal places. (b) If the true unrounded measurements are d = 7.62 cm and h = 2.54 cm, how does the true density compare?',
    options: [
      '1.50 g/cm³; true density is less than 1.50 g/cm³',
      '1.50 g/cm³; true density is greater than 1.50 g/cm³',
      '0.37 g/cm³; true density is less than 0.37 g/cm³',
      '1.50 g/cm³; true density stays the same'
    ],
    correctAnswer: '1.50 g/cm³; true density is less than 1.50 g/cm³',
    explanation:
      'Radius r = 7.6 ÷ 2 = 3.8 cm. Volume = π × 3.8² × 2.5 ≈ 113.411 cm³. Density = 170 ÷ 113.411 = 1.4989... ≈ 1.50 g/cm³. Because true d and h are larger, the true volume is larger, making Density = Mass/Volume smaller.',
    stepByStepSolution:
      'Step 1: V = π × 3.8² × 2.5 ≈ 113.41 cm³.\nStep 2: Density = 170 ÷ 113.41 ≈ 1.50 g/cm³.\nStep 3: Larger volume → smaller density.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Density'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-23',
    subject: 'Mathematics',
    topic: 'Experimental Probability & Bias',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3F Q23 / 3H Q9] A dice game tests whether a 6-sided dice is biased. Across 1,038 games (with an average slightly above 1 roll per player, totalling 1,092 rolls), players roll a 6 only 54 times. Is there strong evidence that the dice is biased against rolling a 6?',
    options: [
      'Yes, expected number of sixes is 1038/6 = 173 (or 1092/6 = 182), far above the 54 observed',
      'No, 54 is close enough to random chance for a fair dice',
      'Yes, because a fair dice must roll a 6 exactly every 6th throw',
      'No, because the total number of rolls is too small to test'
    ],
    correctAnswer:
      'Yes, expected number of sixes is 1038/6 = 173 (or 1092/6 = 182), far above the 54 observed',
    explanation:
      'For a fair 6-sided dice, P(6) = 1/6, so in 1,038 first rolls (or 1,092 total rolls) we expect 173 (or 182) sixes. Observing only 54 sixes is far below expectation, showing bias.',
    stepByStepSolution:
      'Step 1: Expected sixes = 1038 × (1/6) = 173 (or 1092/6 = 182).\nStep 2: 54 is much lower than 173–182 → Strong evidence of bias.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 3F', 'Paper 3H', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3f-24',
    subject: 'Mathematics',
    topic: 'Equations of Straight Lines (y = mx + c)',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3F Q24] A straight line passes through (0, 2) and (2, 8). Write down the equation of the line in the form y = mx + c.',
    options: ['y = 3x + 2', 'y = 2x + 3', 'y = 6x + 2', 'y = 3x − 2'],
    correctAnswer: 'y = 3x + 2',
    explanation:
      'y-intercept c = 2. Gradient m = (8 − 2) / (2 − 0) = 6 / 2 = 3. Hence y = 3x + 2.',
    stepByStepSolution:
      'Step 1: c = 2 from (0, 2).\nStep 2: m = (8 − 2)/(2 − 0) = 3 → y = 3x + 2.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 3F', 'Graphs'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  }
];

export const AQA_NOV2025_3H_QUESTIONS: Question[] = [
  {
    id: 'aqa-25nov-3h-01',
    subject: 'Mathematics',
    topic: 'Fractional Linear Equations',
    difficulty: 'Easy',
    questionText: '[Nov 2025 3H Q1] Solve (2/5)x = 7.',
    options: ['17.5 (or 35/2)', '14/5 (2.8)', '3.5', '17'],
    correctAnswer: '17.5 (or 35/2)',
    explanation: 'Multiply both sides by 5: 2x = 35. Divide by 2: x = 35/2 = 17.5.',
    stepByStepSolution: 'Step 1: 2x = 35.\nStep 2: x = 35 ÷ 2 = 17.5.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-02',
    subject: 'Mathematics',
    topic: 'Difference of Two Squares',
    difficulty: 'Easy',
    questionText: '[Nov 2025 3H Q2] Factorise x² − 16.',
    options: [
      '(x + 4)(x − 4)',
      '(x − 4)²',
      '(x + 8)(x − 2)',
      '(x − 16)(x + 1)'
    ],
    correctAnswer: '(x + 4)(x − 4)',
    explanation: 'Using difference of two squares a² − b² = (a + b)(a − b): x² − 4² = (x + 4)(x − 4).',
    stepByStepSolution: 'x² − 16 = x² − 4² = (x + 4)(x − 4).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-03',
    subject: 'Mathematics',
    topic: 'Compound Percentage Increases',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 3H Q3] A shop had 160 customers on Thursday. Customer numbers increased by 25% on Friday, and then increased by a further 10% on Saturday. How many customers visited on Saturday?',
    options: ['220', '216', '195', '224'],
    correctAnswer: '220',
    explanation:
      'Friday = 160 × 1.25 = 200 customers. Saturday = 200 × 1.10 = 220 customers.',
    stepByStepSolution:
      'Step 1: 160 × 1.25 = 200.\nStep 2: 200 × 1.10 = 220.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Percentages'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  // Crossovers Q4-Q9 linked directly from 3F
  AQA_NOV2025_3F_QUESTIONS[15], // Q4 (3F Q16)
  AQA_NOV2025_3F_QUESTIONS[17], // Q5 (3F Q18)
  AQA_NOV2025_3F_QUESTIONS[18], // Q6 (3F Q19)
  AQA_NOV2025_3F_QUESTIONS[20], // Q7 (3F Q21)
  AQA_NOV2025_3F_QUESTIONS[21], // Q8 (3F Q22)
  AQA_NOV2025_3F_QUESTIONS[22], // Q9 (3F Q23)
  {
    id: 'aqa-25nov-3h-10',
    subject: 'Mathematics',
    topic: 'Regular Polygons & Interior/Exterior Angles',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q10] Which regular polygon is the ONLY regular polygon whose interior angle is strictly smaller than its exterior angle?',
    options: [
      'Equilateral triangle (60° interior vs 120° exterior)',
      'Square (90° interior vs 90° exterior)',
      'Regular pentagon (108° interior vs 72° exterior)',
      'Regular hexagon (120° interior vs 60° exterior)'
    ],
    correctAnswer: 'Equilateral triangle (60° interior vs 120° exterior)',
    explanation:
      'For any polygon, Interior + Exterior = 180°. Thus Interior < Exterior requires Interior < 90°, which only happens for n = 3 (equilateral triangle: 60° < 120°).',
    stepByStepSolution:
      'Interior < 90° → Exterior > 90° → 360°/n > 90° → n < 4 → n = 3 (Equilateral triangle).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Angles'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-11',
    subject: 'Mathematics',
    topic: 'Relative Frequency',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q11] Amin records how many times a drawing pin lands point-up in five batches of 10 throws: 2, 4, 6, 2, 2. Work out the cumulative relative frequency after 30, 40, and 50 throws, and state the most reliable estimate.',
    options: [
      '0.4, 0.35, 0.32; best estimate is 0.32 (most trials)',
      '0.2, 0.4, 0.6; best estimate is 0.6',
      '0.4, 0.35, 0.20; best estimate is 0.20',
      '0.33, 0.35, 0.32; best estimate is 0.40'
    ],
    correctAnswer: '0.4, 0.35, 0.32; best estimate is 0.32 (most trials)',
    explanation:
      'Cumulative successes: after 30 = 2+4+6 = 12 → 12/30 = 0.4; after 40 = 14 → 14/40 = 0.35; after 50 = 16 → 16/50 = 0.32. The 50-throw estimate (0.32) is best because it uses the largest sample size.',
    stepByStepSolution:
      'Step 1: 12/30 = 0.40; 14/40 = 0.35; 16/50 = 0.32.\nStep 2: Most trials (50) gives best estimate = 0.32.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-12',
    subject: 'Mathematics',
    topic: 'Combinations & Equally Likely Outcomes',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q12] Four athletes A, B, C, D finish a race. Under the constraints that A or B finishes 1st and A does NOT finish 4th, there are 10 valid finishing orders (4 of which have A and B in the top two: ABCD, ABDC, BACD, BADC). If all 10 orders were NOT equally likely, what is the probability that A and B take the top two places?',
    options: [
      'It is not possible to tell (and 4/10 would only apply if all 10 outcomes were equally likely)',
      '4/10 (2/5)',
      '1/2 (50%)',
      '1/5 (20%)'
    ],
    correctAnswer:
      'It is not possible to tell (and 4/10 would only apply if all 10 outcomes were equally likely)',
    explanation:
      'Counting 4/10 assumes each of the 10 orders has an equal 1/10 chance. Because the outcomes are NOT equally likely (different athletes have different speeds), the true probability cannot be determined from counts alone.',
    stepByStepSolution:
      'Equally likely outcomes formula P = f/N is invalid when outcomes are biased/unequal → Not possible to tell.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-13',
    subject: 'Mathematics',
    topic: 'Graphical Representation of Proportion',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q13] Four graphs for x > 0, y > 0 show: Graph A (straight line through origin), Graph B (smooth hyperbola decreasing and asymptotic to both axes), Graph C (decreasing straight line meeting axes), Graph D (parabola through origin curving upward). Which graph represents "y is inversely proportional to x"?',
    options: [
      'Graph B (the reciprocal hyperbola y = k/x)',
      'Graph A (the linear proportional graph y = kx)',
      'Graph C (the negative linear graph)',
      'Graph D (the quadratic curve)'
    ],
    correctAnswer: 'Graph B (the reciprocal hyperbola y = k/x)',
    explanation:
      'Inverse proportion y ∝ 1/x has equation y = k/x (for k > 0), whose curve decreases toward zero without touching either axis (Graph B).',
    stepByStepSolution:
      'y = k/x → Graph B (decreasing curve asymptotic to x- and y-axes).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-14',
    subject: 'Mathematics',
    topic: 'Polygon Angles & Parallel Line Proof',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q14] In pentagon ABCDE, ∠A = 90°, ∠B = 138°, ∠D = 144°, ∠C = x°, and ∠E = y°, with x : y = 1 : 3. Find x and determine which two sides of the pentagon are parallel.',
    options: [
      'x = 42°; sides AB and DC are parallel (since ∠B + ∠C = 138° + 42° = 180°)',
      'x = 42°; sides BC and ED are parallel',
      'x = 45°; sides AE and BC are parallel',
      'x = 36°; sides AB and ED are parallel'
    ],
    correctAnswer:
      'x = 42°; sides AB and DC are parallel (since ∠B + ∠C = 138° + 42° = 180°)',
    explanation:
      'Sum of interior angles of a pentagon = (5 − 2) × 180° = 540°. Remaining for x + y = 540 − (90 + 138 + 144) = 168°. Ratio 1 : 3 gives x = 168 ÷ 4 = 42° (and y = 126°). Since ∠B + ∠C = 138° + 42° = 180° (co-interior angles), AB and DC are parallel.',
    stepByStepSolution:
      'Step 1: Pentagon sum = 540°; x + y = 540 − 372 = 168°.\nStep 2: x = 168 ÷ 4 = 42°.\nStep 3: 138° + 42° = 180° → Co-interior angles show AB ∥ DC.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Angles'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-15',
    subject: 'Mathematics',
    topic: 'Reverse Percentages & Mass Proportion',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q15] Every 100 g of a cake contains 30 g of flour. One-sixth (1/6) of a whole cake contains 27.5 g of flour. Work out the total mass of the whole cake.',
    options: ['550 g', '495 g', '600 g', '525 g'],
    correctAnswer: '550 g',
    explanation:
      'Total flour in the whole cake = 6 × 27.5 g = 165 g. Since flour makes up 30% (30/100) of the cake mass, total mass = 165 ÷ 0.30 = 550 g.',
    stepByStepSolution:
      'Step 1: Total flour = 6 × 27.5 = 165 g.\nStep 2: Mass = (165 / 30) × 100 = 550 g.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-16',
    subject: 'Mathematics',
    topic: 'Perpendicular Diagonals & Rhombus Coordinates',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q16] ABCD is a rhombus with opposite vertices A(−1, 3) and C(7, −2). Work out the gradient of diagonal BD and the coordinates where diagonals AC and BD intersect.',
    options: [
      'Gradient BD = 8/5 (1.6); intersection (3, 0.5)',
      'Gradient BD = −5/8; intersection (3, 0.5)',
      'Gradient BD = 8/5; intersection (4, 0.5)',
      'Gradient BD = −8/5; intersection (3, −0.5)'
    ],
    correctAnswer: 'Gradient BD = 8/5 (1.6); intersection (3, 0.5)',
    explanation:
      'Gradient of AC = (−2 − 3) / (7 − (−1)) = −5/8. Diagonals of a rhombus are perpendicular, so gradient of BD = negative reciprocal = 8/5 (1.6). Diagonals also bisect each other: midpoint of AC = ((−1 + 7)/2, (3 − 2)/2) = (3, 0.5).',
    stepByStepSolution:
      'Step 1: m(AC) = −5/8 → m(BD) = 8/5 = 1.6.\nStep 2: Midpoint AC = ((−1+7)/2, (3−2)/2) = (3, 0.5).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Coordinate Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-17',
    subject: 'Mathematics',
    topic: 'Venn Diagrams & Conditional Probability',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q17] Of 100 ice creams sold, 36 are vanilla, 59 have syrup, and 12 are vanilla with syrup. Two vanilla ice creams are chosen at random without replacement. Find the probability that exactly one of the two has syrup.',
    options: ['16/35', '8/35', '12/35', '4/15'],
    correctAnswer: '16/35',
    explanation:
      'Out of 36 vanilla ice creams, 12 have syrup (S) and 36 − 12 = 24 do not (S′). P(exactly one S) = P(S, S′) + P(S′, S) = (12/36 × 24/35) + (24/36 × 12/35) = 2 × (1/3 × 24/35) = 16/35.',
    stepByStepSolution:
      'Step 1: Vanilla pool = 36 (12 syrup, 24 no syrup).\nStep 2: 2 × (12/36) × (24/35) = 2 × (1/3) × (24/35) = 16/35.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-18',
    subject: 'Mathematics',
    topic: 'Histograms & Frequency Density',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q18] Data for 90 house floor areas has bars: 150–190 (fd = 0.2), 190–220 (freq = 12), 220–250 (fd = 0.7), 250–300 (freq = 45), and 300–350. Find the missing frequencies for 150–190 and 220–250, and the frequency densities for 190–220 and 300–350.',
    options: [
      'Freqs: 8 and 21; FDs: 0.4 and 0.08',
      'Freqs: 8 and 21; FDs: 0.4 and 0.12',
      'Freqs: 10 and 21; FDs: 0.3 and 0.08',
      'Freqs: 8 and 24; FDs: 0.4 and 0.08'
    ],
    correctAnswer: 'Freqs: 8 and 21; FDs: 0.4 and 0.08',
    explanation:
      '150–190 (width 40): freq = 40 × 0.2 = 8. 190–220 (width 30): fd = 12 ÷ 30 = 0.4. 220–250 (width 30): freq = 30 × 0.7 = 21. Remaining for 300–350 = 90 − (8 + 12 + 21 + 45) = 4; fd = 4 ÷ 50 = 0.08.',
    stepByStepSolution:
      'Step 1: Freq₁ = 40×0.2 = 8; Freq₃ = 30×0.7 = 21.\nStep 2: FD₂ = 12/30 = 0.4.\nStep 3: Freq₅ = 90 − 86 = 4 → FD₅ = 4/50 = 0.08.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Histograms'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-19',
    subject: 'Mathematics',
    topic: 'Exponential Graphs',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 3H Q19] A student sketches y = 0.5ˣ for −1 ≤ x ≤ 3 with a smooth decreasing curve that starts at (−1, 2), passes through (0, 0.5), and touches the x-axis at (3, 0). Identify the two mistakes in the sketch.',
    options: [
      'y-intercept should be (0, 1) not (0, 0.5), and the curve should never touch or cross the x-axis',
      'The curve should increase from left to right, and pass through (1, 1)',
      'y-intercept should be (0, 0) not (0, 0.5), and (−1, 2) should be (−1, 0.5)',
      'It should be a straight line, and touch the x-axis at (2, 0)'
    ],
    correctAnswer:
      'y-intercept should be (0, 1) not (0, 0.5), and the curve should never touch or cross the x-axis',
    explanation:
      'At x = 0, y = 0.5⁰ = 1 (so y-intercept is (0, 1)). Also, 0.5ˣ > 0 for all x, so the curve approaches the x-axis asymptotically without ever touching (3, 0).',
    stepByStepSolution:
      'Mistake 1: 0.5⁰ = 1 (passes through (0, 1)).\nMistake 2: 0.5³ = 0.125 > 0 (asymptote y = 0, never touches axis).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Graphs'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-20',
    subject: 'Mathematics',
    topic: 'Circle Theorems & Geometric Proof',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q20] Cyclic quadrilateral CDEF has vertices on a circle. Lines ACF, BCD, and DEG are straight lines, with angle ∠ACB = x° inside triangle ABC and exterior angle ∠FEG = y° outside vertex E. What is the exact relationship between y and x?',
    options: [
      'y = x (opposite angles of cyclic quad + straight line sum to 180°)',
      'y = 180° − x',
      'y = 2x',
      'y = 90° − x'
    ],
    correctAnswer: 'y = x (opposite angles of cyclic quad + straight line sum to 180°)',
    explanation:
      'Vertically opposite angles at C give ∠FCD = ∠ACB = x°. In cyclic quadrilateral CDEF, opposite angles sum to 180°, so ∠FED = 180° − x°. Since DEG is a straight line, y° = 180° − ∠FED = 180° − (180° − x°) = x°.',
    stepByStepSolution:
      'Step 1: ∠FCD = x° (vertically opposite).\nStep 2: ∠FED = 180° − x° (cyclic quadrilateral).\nStep 3: y = 180° − (180° − x) = x.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Circle Theorems'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-21',
    subject: 'Mathematics',
    topic: 'Inverse Proportion Equations',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q21] y is inversely proportional to x². When x = 0.5, y = 32. Find the equation connecting y and x, and calculate y when x = 5.',
    options: [
      'y = 8 / x²; y = 0.32 (8/25)',
      'y = 16 / x²; y = 0.64',
      'y = 8 / x; y = 1.6',
      'y = 128 / x²; y = 5.12'
    ],
    correctAnswer: 'y = 8 / x²; y = 0.32 (8/25)',
    explanation:
      'y = k / x². Substitute x = 0.5, y = 32: 32 = k / 0.25 → k = 32 × 0.25 = 8, so y = 8 / x². When x = 5: y = 8 / 25 = 0.32.',
    stepByStepSolution:
      'Step 1: k = 32 × (0.5)² = 32 × 0.25 = 8 → y = 8/x².\nStep 2: At x = 5, y = 8/25 = 0.32.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-22',
    subject: 'Mathematics',
    topic: 'Speed-Time Graphs & Area Under a Curve',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q22] A speed-time curve (0 to 6 hours) accelerates from 0 to 50 km/h at 2.5 h, stays constant at 50 km/h until 4.5 h, then decelerates along a curve concave-upward (bowing below the straight chord) to 0 km/h at 6 h. Using straight-line approximation triangles/rectangles, estimate the average speed over the 6 hours and state whether this is an overestimate or underestimate.',
    options: [
      '33.3 km/h (overestimate, since the final straight chord lies above the curve)',
      '33.3 km/h (underestimate, since the final straight chord lies below the curve)',
      '40.0 km/h (overestimate)',
      '25.0 km/h (exact)'
    ],
    correctAnswer:
      '33.3 km/h (overestimate, since the final straight chord lies above the curve)',
    explanation:
      'Distance ≈ triangle (0 to 2.5 h: ½ × 2.5 × 50 = 62.5 km) + rectangle (2.5 to 4.5 h: 2 × 50 = 100 km) + triangle (4.5 to 6 h: ½ × 1.5 × 50 = 37.5 km) = 200 km. Average speed = 200 ÷ 6 = 33.3 km/h (accepted 31–35). Because the last triangle chord lies above the bowed curve, the area and average speed are an overestimate.',
    stepByStepSolution:
      'Step 1: Total distance ≈ 62.5 + 100 + 37.5 = 200 km.\nStep 2: Avg speed = 200 ÷ 6 = 33.3 km/h.\nStep 3: Straight chord above curve → Overestimate.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Kinematics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-23',
    subject: 'Mathematics',
    topic: 'Equations of Circles',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q23] A circle has centre (0, 0) and passes through the point P(3, 6). Write down the equation of the circle.',
    options: [
      'x² + y² = 45',
      'x² + y² = √45',
      'x² + y² = 27',
      'x² + y² = 81'
    ],
    correctAnswer: 'x² + y² = 45',
    explanation:
      'Radius squared r² = 3² + 6² = 9 + 36 = 45. A circle centred at the origin has equation x² + y² = r², giving x² + y² = 45.',
    stepByStepSolution: 'r² = 3² + 6² = 45 → x² + y² = 45.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Coordinate Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-3h-24',
    subject: 'Mathematics',
    topic: 'Iterative Sequences',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 3H Q24] Use the iterative formula xₙ₊₁ = ∛(2xₙ + 6) starting with x₁ = 3 to find x₂, x₃, and the converging solution to 5 decimal places.',
    options: [
      'x₂ = 2.28943, x₃ = 2.19523; solution = 2.17998',
      'x₂ = 2.28943, x₃ = 2.19523; solution = 2.18000',
      'x₂ = 2.35133, x₃ = 2.20377; solution = 2.17998',
      'x₂ = 2.28943, x₃ = 2.18502; solution = 2.17812'
    ],
    correctAnswer: 'x₂ = 2.28943, x₃ = 2.19523; solution = 2.17998',
    explanation:
      'x₂ = ∛(2×3 + 6) = ∛12 = 2.289428... ≈ 2.28943. x₃ = ∛(2×2.289428 + 6) = ∛10.578857 = 2.195228... ≈ 2.19523. Continuing iteration converges to x = 2.17998 (root of x³ − 2x − 6 = 0).',
    stepByStepSolution:
      'Step 1: x₂ = ∛12 = 2.28943.\nStep 2: x₃ = ∛(2x₂ + 6) = 2.19523.\nStep 3: Converges to 2.17998 (5 d.p.).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 3H', 'Iteration'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_3H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  }
];
