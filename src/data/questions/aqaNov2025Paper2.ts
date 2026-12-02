import { Question } from '../../types';

const CREATED_AT = '2026-12-01T00:00:00.000Z';

export const AQA_NOV2025_2F_QUESTIONS: Question[] = [
  {
    id: 'aqa-25nov-2f-01',
    subject: 'Mathematics',
    topic: 'Metric Units',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q1] Match each quantity—Length, Time, Speed, and Mass—to an appropriate standard unit from: Metre, Second, km/h, Kilogram.',
    options: [
      'Length → Metre; Time → Second; Speed → km/h; Mass → Kilogram',
      'Length → Second; Time → Metre; Speed → Kilogram; Mass → km/h',
      'Length → km/h; Time → Second; Speed → Metre; Mass → Kilogram',
      'Length → Kilogram; Time → km/h; Speed → Second; Mass → Metre'
    ],
    correctAnswer: 'Length → Metre; Time → Second; Speed → km/h; Mass → Kilogram',
    explanation:
      'Length is measured in metres, time in seconds, speed in kilometres per hour (km/h), and mass in kilograms.',
    stepByStepSolution:
      'Length → Metre\nTime → Second\nSpeed → km/h\nMass → Kilogram.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Measures'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-02',
    subject: 'Mathematics',
    topic: 'Coordinates & Area of a Rectangle',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q2] Rectangle ABCD is drawn on a 1 cm coordinate grid with vertices A(2, 3), B(6, 3), C(6, 5), and D(2, 5). Write down the coordinates of A and work out the area of ABCD.',
    options: [
      'A(2, 3); Area = 8 cm²',
      'A(3, 2); Area = 8 cm²',
      'A(2, 3); Area = 12 cm²',
      'A(2, 3); Area = 6 cm²'
    ],
    correctAnswer: 'A(2, 3); Area = 8 cm²',
    explanation:
      'Point A is at (2, 3). Width AB = 6 − 2 = 4 cm, and height BC = 5 − 3 = 2 cm. Area = 4 × 2 = 8 cm².',
    stepByStepSolution:
      'Step 1: Coordinates A = (2, 3).\nStep 2: Width = 4 cm, Height = 2 cm → Area = 4 × 2 = 8 cm².',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Coordinates'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-03',
    subject: 'Mathematics',
    topic: 'Number Sequences',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q3] Work out the next term in each sequence: (a) 10, 16, 22, 28, ... (b) 40, 29, 18, 7, ... (c) 1, 3, 6, 10, ...',
    options: [
      '34; −4; 15',
      '34; 4; 14',
      '32; −4; 15',
      '34; −3; 16'
    ],
    correctAnswer: '34; −4; 15',
    explanation:
      '(a) Add 6 each time: 28 + 6 = 34. (b) Subtract 11 each time: 7 − 11 = −4. (c) Differences are +2, +3, +4, so add 5 next: 10 + 5 = 15 (triangular numbers).',
    stepByStepSolution:
      'Step 1: 28 + 6 = 34.\nStep 2: 7 − 11 = −4.\nStep 3: 10 + 5 = 15.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Sequences'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-04',
    subject: 'Mathematics',
    topic: 'Properties of 3D Shapes',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q4] Decide whether each statement is True or False: (i) A cube has 8 vertices. (ii) A triangular prism has 6 faces. (iii) A triangular-based pyramid has 6 edges.',
    options: [
      'True, False, True',
      'True, True, True',
      'False, False, True',
      'True, False, False'
    ],
    correctAnswer: 'True, False, True',
    explanation:
      'A cube has 8 vertices (True). A triangular prism has 2 triangular ends + 3 rectangular faces = 5 faces, not 6 (False). A triangular-based pyramid (tetrahedron) has 3 base edges + 3 sloping edges = 6 edges (True).',
    stepByStepSolution:
      'Cube vertices = 8 (True)\nTriangular prism faces = 5 (False)\nTetrahedron edges = 6 (True).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-05',
    subject: 'Mathematics',
    topic: 'Single-Event Probability',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q5] 100 raffle tickets are sold and 7 of them win a prize. What is the probability that one ticket chosen at random wins a prize?',
    options: ['7/100', '1/7', '7/93', '93/100'],
    correctAnswer: '7/100',
    explanation:
      'Probability = number of winning outcomes ÷ total outcomes = 7/100 (or 0.07).',
    stepByStepSolution: 'P(win) = 7 ÷ 100 = 7/100.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-06',
    subject: 'Mathematics',
    topic: 'Transformations (Translation)',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q6] A 3 × 1 rectangle on a coordinate grid has vertices at (1, 4), (4, 4), (4, 5), and (1, 5). It is translated 4 squares to the right and 2 squares down. What are the new coordinates of the rectangle?',
    options: [
      '(5, 2), (8, 2), (8, 3), (5, 3)',
      '(3, 8), (6, 8), (6, 9), (3, 9)',
      '(5, 6), (8, 6), (8, 7), (5, 7)',
      '(−3, 2), (0, 2), (0, 3), (−3, 3)'
    ],
    correctAnswer: '(5, 2), (8, 2), (8, 3), (5, 3)',
    explanation:
      'Translating 4 right and 2 down adds the vector (+4, −2) to each vertex: (1+4, 4−2) = (5, 2), (4+4, 4−2) = (8, 2), (4+4, 5−2) = (8, 3), (1+4, 5−2) = (5, 3).',
    stepByStepSolution:
      'Apply (x + 4, y − 2) to all 4 vertices → (5, 2), (8, 2), (8, 3), (5, 3).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Transformations'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-07',
    subject: 'Mathematics',
    topic: 'Fractions, Percentages & Primes',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q7] (a) Write 7/8 as a percentage. (b) Write 150% as a fraction in simplest form. (c) List all prime numbers smaller than 10.',
    options: [
      '87.5%; 3/2 (or 1 1/2); 2, 3, 5, 7',
      '87.5%; 3/2; 1, 2, 3, 5, 7',
      '78%; 15/10; 2, 3, 5, 7',
      '85%; 3/2; 2, 3, 5, 7, 9'
    ],
    correctAnswer: '87.5%; 3/2 (or 1 1/2); 2, 3, 5, 7',
    explanation:
      '(a) (7 ÷ 8) × 100 = 87.5%. (b) 150/100 = 3/2 (1 1/2). (c) 1 is not prime and 9 is 3×3, so primes < 10 are 2, 3, 5, 7.',
    stepByStepSolution:
      'Step 1: 7/8 = 0.875 = 87.5%.\nStep 2: 150/100 = 3/2.\nStep 3: Primes < 10 are 2, 3, 5, 7.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Number'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-08',
    subject: 'Mathematics',
    topic: 'Money & Promotional Offers',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q8] Sandwiches normally cost £2.50 each and are on a half-price offer. Drinks cost £1.60 each and are on a 3-for-2 offer. Sam buys 4 sandwiches and 3 drinks. Work out the total cost.',
    options: ['£8.20', '£9.80', '£14.80', '£7.40'],
    correctAnswer: '£8.20',
    explanation:
      'Each sandwich half price = £1.25, so 4 sandwiches cost 4 × £1.25 = £5.00. On 3-for-2, 3 drinks cost the price of 2: 2 × £1.60 = £3.20. Total = £5.00 + £3.20 = £8.20.',
    stepByStepSolution:
      'Step 1: 4 × (£2.50 ÷ 2) = 4 × £1.25 = £5.00.\nStep 2: 2 × £1.60 = £3.20.\nStep 3: £5.00 + £3.20 = £8.20.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Money'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-09',
    subject: 'Mathematics',
    topic: 'Unit Pricing & Equations',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q9] 9 apples and 4 oranges cost £5.30 in total. Each apple costs 42p. Work out the cost of 1 orange.',
    options: ['38p', '42p', '35p', '48p'],
    correctAnswer: '38p',
    explanation:
      '9 apples cost 9 × £0.42 = £3.78. Remaining cost for 4 oranges = £5.30 − £3.78 = £1.52. Cost of 1 orange = £1.52 ÷ 4 = £0.38 (38p).',
    stepByStepSolution:
      'Step 1: 9 × 42p = 378p (£3.78).\nStep 2: 530p − 378p = 152p.\nStep 3: 152p ÷ 4 = 38p.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Money'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-10',
    subject: 'Mathematics',
    topic: 'Percentages & Everyday Numeracy',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q10] A hotel has 120 rooms, and 20% of them are occupied. Each occupied room needs 4 fresh towels. The laundry currently has 85 fresh towels. How many more towels are needed?',
    options: ['11', '24', '96', '15'],
    correctAnswer: '11',
    explanation:
      'Occupied rooms = 0.20 × 120 = 24 rooms. Towels needed = 24 × 4 = 96. Shortfall = 96 − 85 = 11 more towels.',
    stepByStepSolution:
      'Step 1: 20% of 120 = 24 rooms.\nStep 2: 24 × 4 = 96 towels.\nStep 3: 96 − 85 = 11 towels.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Percentages'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-11',
    subject: 'Mathematics',
    topic: 'Ratio & Proportion',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q11] (a) At a junction, vehicles turn Left : Right : Ahead in the ratio 3 : 8 : 7. Which direction is the next car most likely to take? (b) Write the decimal ratio 3.5 : 1.8 : 0.1 as a whole-number ratio in simplest form.',
    options: [
      'Turn right; 35 : 18 : 1',
      'Go ahead; 35 : 18 : 1',
      'Turn right; 3.5 : 1.8 : 0.1',
      'Turn left; 7 : 3 : 1'
    ],
    correctAnswer: 'Turn right; 35 : 18 : 1',
    explanation:
      '(a) Right has the largest ratio share (8 vs 3 and 7), so turning right is most likely. (b) Multiply all parts by 10 to clear decimals: 35 : 18 : 1 (HCF = 1).',
    stepByStepSolution:
      'Step 1: Largest share is 8 (Right).\nStep 2: 3.5 × 10 : 1.8 × 10 : 0.1 × 10 = 35 : 18 : 1.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Ratio'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-12',
    subject: 'Mathematics',
    topic: 'Algebraic Substitution & Proportions',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q12] Given that c = 30, b = c/3, and a = b/2, work out the value of a + b + c.',
    options: ['45', '50', '40', '60'],
    correctAnswer: '45',
    explanation:
      'b = 30 ÷ 3 = 10, and a = 10 ÷ 2 = 5. Therefore a + b + c = 5 + 10 + 30 = 45.',
    stepByStepSolution:
      'Step 1: b = 30/3 = 10.\nStep 2: a = 10/2 = 5.\nStep 3: 5 + 10 + 30 = 45.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-13',
    subject: 'Mathematics',
    topic: 'Area of Triangles',
    difficulty: 'Easy',
    questionText:
      '[Nov 2025 2F Q13] A right-angled triangle drawn on a centimetre grid has a base of 6 cm and an area of 12 cm². What perpendicular height must be drawn?',
    options: ['4 cm', '2 cm', '6 cm', '8 cm'],
    correctAnswer: '4 cm',
    explanation:
      'Area of triangle = (1/2) × base × height → 12 = (1/2) × 6 × h → 12 = 3h → h = 4 cm.',
    stepByStepSolution:
      'Step 1: ½ × 6 × h = 12 → 3h = 12.\nStep 2: h = 4 cm.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-14',
    subject: 'Mathematics',
    topic: 'Direct Proportion & Rates of Pay',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q14] Ben worked 7 hours on Friday and was paid £98. (a) Assuming the same hourly rate, work out his total pay for working 7 hours on Friday and 4 hours on Saturday. (b) If his Saturday hourly rate was actually higher than Friday’s, how does his true pay compare?',
    options: [
      '£154; true total is greater than £154',
      '£154; true total is less than £154',
      '£140; true total is greater than £140',
      '£168; true total is equal to £168'
    ],
    correctAnswer: '£154; true total is greater than £154',
    explanation:
      '(a) Hourly rate = £98 ÷ 7 = £14/hour. For 4 hours on Saturday: 4 × £14 = £56. Total = £98 + £56 = £154 (or 11 × £14 = £154). (b) A higher Saturday rate makes the total pay greater than £154.',
    stepByStepSolution:
      'Step 1: Hourly rate = £98 ÷ 7 = £14/h.\nStep 2: Total = (7 + 4) × £14 = 11 × £14 = £154.\nStep 3: Higher rate → Greater than £154.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Proportion'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-15',
    subject: 'Mathematics',
    topic: 'Circle Parts & Terminology',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q15] A circle with centre C has diameter PCR and radius CQ, with the slice PCQ shaded. Evaluate: (i) PC = 1/2 PR; (ii) QC is a chord; (iii) The shaded region PCQ is a segment.',
    options: [
      'True, False, False',
      'True, True, False',
      'False, False, True',
      'True, False, True'
    ],
    correctAnswer: 'True, False, False',
    explanation:
      '(i) PC is a radius and PR is a diameter, so PC = ½PR (True). (ii) QC joins the centre to the circumference, so it is a radius, not a chord (False). (iii) PCQ is bounded by two radii and an arc, making it a sector, not a segment (False).',
    stepByStepSolution:
      'Step 1: Radius = ½ Diameter → True.\nStep 2: QC is a radius, not chord → False.\nStep 3: Shaded region is a sector, not segment → False.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-16',
    subject: 'Mathematics',
    topic: 'Rounding & Error Intervals',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q16] Rounded to the nearest 10, Farm A has 630 cows (so 625 ≤ A ≤ 634). Rounded to the nearest 100, Farm B has 600 cows (so 550 ≤ B ≤ 649). Could Farm A have 637 cows? Could Farm B have 550 cows? Is Jenny right that Farm A must have more cows than Farm B?',
    options: [
      'A = 637 cannot be true; B = 550 might be true; Jenny is wrong (B could have up to 649)',
      'A = 637 might be true; B = 550 cannot be true; Jenny is right',
      'A = 637 cannot be true; B = 550 cannot be true; Jenny is right',
      'A = 637 cannot be true; B = 550 might be true; Jenny is right'
    ],
    correctAnswer: 'A = 637 cannot be true; B = 550 might be true; Jenny is wrong (B could have up to 649)',
    explanation:
      '637 rounds to 640 (nearest 10), so A = 637 cannot be true. 550 rounds up to 600 (nearest 100), so B = 550 might be true. Farm B can have up to 649 cows whereas Farm A has at most 634, so Jenny is wrong because the intervals overlap.',
    stepByStepSolution:
      'Step 1: Farm A ∈ [625, 634] → 637 impossible.\nStep 2: Farm B ∈ [550, 649] → 550 possible.\nStep 3: e.g. B = 640 > A = 630 → Jenny is wrong.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Bounds'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-17',
    subject: 'Mathematics',
    topic: 'Ratios & Unit Conversions',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q17] A milkshake recipe mixes syrup and milk in the ratio 1 : 3. Maya wants to make 6 glasses, each containing 320 ml of milkshake. She has a 0.5 litre bottle of syrup. Does she have enough syrup?',
    options: [
      'Yes, she needs 480 ml and has 500 ml (20 ml left)',
      'No, she needs 640 ml and only has 500 ml',
      'Yes, she needs 320 ml and has 500 ml (180 ml left)',
      'No, she needs 520 ml and only has 500 ml'
    ],
    correctAnswer: 'Yes, she needs 480 ml and has 500 ml (20 ml left)',
    explanation:
      'Total milkshake = 6 × 320 ml = 1920 ml. Total parts = 1 + 3 = 4, so syrup = 1920 ÷ 4 = 480 ml. Since 0.5 L = 500 ml, 500 ml > 480 ml, so she has enough (with 20 ml left).',
    stepByStepSolution:
      'Step 1: Total = 6 × 320 = 1920 ml.\nStep 2: Syrup = 1920 ÷ (1 + 3) = 480 ml.\nStep 3: 0.5 L = 500 ml ≥ 480 ml → Yes.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Ratio'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-18',
    subject: 'Mathematics',
    topic: 'Probability & Frequencies',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q18] A bag contains Red, Blue, and Green discs. There are 120 Red discs and the probability of picking Red is 0.3. There are 60 Blue discs. Work out the probability of picking Blue and the number of Green discs.',
    options: [
      'P(Blue) = 0.15; 220 Green discs',
      'P(Blue) = 0.25; 220 Green discs',
      'P(Blue) = 0.15; 180 Green discs',
      'P(Blue) = 0.20; 180 Green discs'
    ],
    correctAnswer: 'P(Blue) = 0.15; 220 Green discs',
    explanation:
      'Total discs = 120 ÷ 0.3 = 400. P(Blue) = 60 ÷ 400 = 0.15. Green discs = 400 − 120 − 60 = 220.',
    stepByStepSolution:
      'Step 1: Total = 120 ÷ 0.3 = 400.\nStep 2: P(Blue) = 60/400 = 0.15.\nStep 3: Green = 400 − 120 − 60 = 220.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Probability'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-19',
    subject: 'Mathematics',
    topic: 'Perimeter & Cost Formulae',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q19] The cost C (in pounds) of framing a rectangular picture of perimeter P cm is C = 16 + (7/10)P. A rectangular picture measures 24 cm by 19 cm. Work out the cost.',
    options: ['£76.20', '£46.10', '£60.20', '£82.40'],
    correctAnswer: '£76.20',
    explanation:
      'Perimeter P = 2 × (24 + 19) = 2 × 43 = 86 cm. C = 16 + 0.7 × 86 = 16 + 60.20 = £76.20.',
    stepByStepSolution:
      'Step 1: P = 24 + 24 + 19 + 19 = 86 cm.\nStep 2: C = 16 + 0.7 × 86 = 16 + 60.20 = £76.20.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Formulae'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-20',
    subject: 'Mathematics',
    topic: 'Time-Series Profit Analysis',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q20 / 2H Q2] A start-up’s annual profit/loss (£ thousands) over its first 6 years is: Year 1: −24, Year 2: −10, Year 3: +6, Year 4: +17, Year 5: +27, Year 6: +38. (a) After how many years did cumulative profit first become positive? (b) Predict the Year 7 annual profit.',
    options: [
      'After 5 years; ≈ £49,000',
      'After 3 years; ≈ £49,000',
      'After 6 years; ≈ £65,000',
      'After 4 years; ≈ £42,000'
    ],
    correctAnswer: 'After 5 years; ≈ £49,000',
    explanation:
      'Cumulative totals: Y1 = −24, Y2 = −34, Y3 = −28, Y4 = −11, Y5 = +16. So total profit becomes positive after 5 years. Annual increases from Y3 to Y6 are roughly +10k to +11k per year, predicting ≈ £49,000 in Year 7 (mark scheme accepts £39,000–£60,000).',
    stepByStepSolution:
      'Step 1: Running sums: −24, −34, −28, −11, +16 → Year 5.\nStep 2: Linear trend adds ~£11k/year → £38k + £11k = £49,000.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Statistics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-21',
    subject: 'Mathematics',
    topic: 'Map Scales',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q21 / 2H Q3] A distance of 35 km is represented by 2 cm on a map. Write the map scale in the form 1 : n.',
    options: [
      '1 : 1,750,000',
      '1 : 175,000',
      '1 : 17,500',
      '1 : 3,500,000'
    ],
    correctAnswer: '1 : 1,750,000',
    explanation:
      'Convert 35 km to centimetres: 35 × 1000 × 100 = 3,500,000 cm. So the ratio is 2 : 3,500,000. Divide both sides by 2 to get 1 : 1,750,000.',
    stepByStepSolution:
      'Step 1: 35 km = 35,000 m = 3,500,000 cm.\nStep 2: 2 : 3,500,000 ÷ 2 = 1 : 1,750,000.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Ratio'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-22',
    subject: 'Mathematics',
    topic: 'Transformations (Rotation)',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q22] A pentagon has vertices (2, 1), (2, 3), (4, 3), (5, 2), and (4, 1). It is rotated 90° anticlockwise about the point (5, −1). What are the vertices of the rotated pentagon?',
    options: [
      '(3, −4), (1, −4), (1, −2), (2, −1), (3, −2)',
      '(−1, 2), (−3, 2), (−3, 4), (−2, 5), (−1, 4)',
      '(7, −4), (7, −2), (5, −2), (4, −3), (5, −4)',
      '(3, 2), (1, 2), (1, 4), (2, 5), (3, 4)'
    ],
    correctAnswer: '(3, −4), (1, −4), (1, −2), (2, −1), (3, −2)',
    explanation:
      'Under a 90° anticlockwise rotation around C(5, −1), displacement (dx, dy) becomes (−dy, dx): e.g. (5, 2) has offset (0, 3) → rotated offset (−3, 0) → (2, −1); (2, 1) has offset (−3, 2) → (−2, −3) → (3, −4).',
    stepByStepSolution:
      'Step 1: Translate origin to (5, −1), rotate (dx, dy) → (−dy, dx), translate back.\nStep 2: Image vertices: (3, −4), (1, −4), (1, −2), (2, −1), (3, −2).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Transformations'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-23',
    subject: 'Mathematics',
    topic: 'Linear Sequences (nth Term)',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q23 / 2H Q4] (a) Work out the nth term of the sequence 8, 15, 22, 29, ... (b) Another sequence has nth term 2n − 3. Find the position n of the first term in this sequence that is greater than 100.',
    options: [
      '7n + 1; n = 52',
      '7n + 8; n = 52',
      '7n + 1; n = 51',
      '8n − 1; n = 53'
    ],
    correctAnswer: '7n + 1; n = 52',
    explanation:
      '(a) Common difference is +7, and 0th term is 8 − 7 = 1, giving 7n + 1. (b) Solve 2n − 3 > 100 → 2n > 103 → n > 51.5, so the first integer position is n = 52 (term value 101).',
    stepByStepSolution:
      'Step 1: Difference = 7; 8 − 7 = 1 → 7n + 1.\nStep 2: 2n − 3 > 100 → n > 51.5 → n = 52.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Sequences'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-24',
    subject: 'Mathematics',
    topic: 'Graphical Simultaneous Equations',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q24 / 2H Q5] Use the graphs of y = 2x + 1 and y = x − 1 to find the simultaneous solution (x, y).',
    options: [
      'x = −2, y = −3',
      'x = 2, y = 1',
      'x = −1, y = −2',
      'x = 0, y = −1'
    ],
    correctAnswer: 'x = −2, y = −3',
    explanation:
      'At the intersection point, 2x + 1 = x − 1 → x = −2. Substituting back: y = −2 − 1 = −3.',
    stepByStepSolution:
      'Step 1: Set 2x + 1 = x − 1 → x = −2.\nStep 2: y = −2 − 1 = −3.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Graphs'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-25',
    subject: 'Mathematics',
    topic: 'Congruent Triangles',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q25 / 2H Q6] Four triangles have sides and angles: A (7 cm, 9 cm, included angle 52°), B (7 cm, 9 cm, non-included angle 52° opposite 9 cm), C (9 cm, 8 cm, included angle 52°), D (9 cm, 7 cm, included angle 52°). Which two triangles must be congruent?',
    options: [
      'A and D (SAS)',
      'A and B (SSA)',
      'A and C (SAS)',
      'B and D (SAS)'
    ],
    correctAnswer: 'A and D (SAS)',
    explanation:
      'Both A and D have two sides of lengths 7 cm and 9 cm with the 52° angle strictly between them (Side-Angle-Side congruence condition).',
    stepByStepSolution:
      'Compare side-angle-side:\nA has 7 cm, 52° included, 9 cm.\nD has 9 cm, 52° included, 7 cm → Congruent by SAS.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-26',
    subject: 'Mathematics',
    topic: 'Linear Inequalities',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q26 / 2H Q7] x is an even integer satisfying 4 < x − 1 ≤ 11. List all possible values of x.',
    options: ['6, 8, 10, 12', '4, 6, 8, 10', '6, 8, 10', '6, 7, 8, 9, 10, 11, 12'],
    correctAnswer: '6, 8, 10, 12',
    explanation:
      'Add 1 across the inequality: 5 < x ≤ 12. The even integers in this interval are 6, 8, 10, and 12.',
    stepByStepSolution:
      'Step 1: 4 + 1 < x ≤ 11 + 1 → 5 < x ≤ 12.\nStep 2: Even integers strictly above 5 up to 12 → 6, 8, 10, 12.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Inequalities'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-27',
    subject: 'Mathematics',
    topic: 'Mean from a Frequency Table',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2F Q27] The number of people living in 36 flats is summarised as: 1 person (3 flats), 2 people (10 flats), 3 people (17 flats), 4 people (6 flats). Work out the mean number of people per flat and test the claim "the mean is greater than 3".',
    options: [
      '2.72 people per flat (claim is false, as 2.72 < 3)',
      '3.05 people per flat (claim is true)',
      '2.50 people per flat (claim is false)',
      '2.72 people per flat (claim is true because the mode is 3)'
    ],
    correctAnswer: '2.72 people per flat (claim is false, as 2.72 < 3)',
    explanation:
      'Total people = (1×3) + (2×10) + (3×17) + (4×6) = 3 + 20 + 51 + 24 = 98. Total flats = 36. Mean = 98 ÷ 36 = 2.722... (< 3, so claim is false).',
    stepByStepSolution:
      'Step 1: Σ(f×x) = 3 + 20 + 51 + 24 = 98.\nStep 2: Mean = 98 ÷ 36 ≈ 2.72 < 3.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Calculator', 'Paper 2F', 'Statistics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-28',
    subject: 'Mathematics',
    topic: 'Percentages & Fractions of Quantities',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2F Q28 / 2H Q8] Of 1200 vehicles passing a sensor, 225 are motorbikes and the rest are cars. 1/3 of the motorbikes are electric and 3/5 of the cars are electric. What percentage of all 1200 vehicles are electric?',
    options: ['55%', '45%', '60%', '52.5%'],
    correctAnswer: '55%',
    explanation:
      'Electric motorbikes = (1/3) × 225 = 75. Cars = 1200 − 225 = 975. Electric cars = (3/5) × 975 = 585. Total electric = 75 + 585 = 660. Percentage = (660 ÷ 1200) × 100 = 55%.',
    stepByStepSolution:
      'Step 1: Electric bikes = 225 ÷ 3 = 75.\nStep 2: Cars = 1200 − 225 = 975; electric cars = 0.6 × 975 = 585.\nStep 3: (75 + 585)/1200 = 660/1200 = 55%.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Percentages'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2f-29',
    subject: 'Mathematics',
    topic: 'Speed, Distance & Circumference',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2F Q29 / 2H Q9] A runner completes one lap of a circular track of diameter 15 m at an average speed of 6 m/s. Work out the time taken to the nearest hundredth of a second.',
    options: ['7.85 seconds', '3.93 seconds', '15.71 seconds', '5.24 seconds'],
    correctAnswer: '7.85 seconds',
    explanation:
      'Circumference = π × d = 15π ≈ 47.1239 m. Time = Distance ÷ Speed = 15π ÷ 6 = 2.5π ≈ 7.85 seconds.',
    stepByStepSolution:
      'Step 1: Distance = π × 15 = 15π m.\nStep 2: Time = 15π ÷ 6 = 7.8539... ≈ 7.85 seconds.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Foundation', 'Higher', 'Calculator', 'Paper 2F', 'Paper 2H', 'Circles'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2F_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  }
];

export const AQA_NOV2025_2H_QUESTIONS: Question[] = [
  {
    id: 'aqa-25nov-2h-01',
    subject: 'Mathematics',
    topic: 'Expanding, Indices & Factorising',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2H Q1] Simplify or factorise: (a) Expand and simplify (x + 5)(x − 12); (b) Simplify (3t⁴)²; (c) Factorise 3w² + 12w; (d) Factorise x² + 9x + 18.',
    options: [
      'x² − 7x − 60; 9t⁸; 3w(w + 4); (x + 3)(x + 6)',
      'x² + 7x − 60; 6t⁸; 3(w² + 4w); (x + 2)(x + 9)',
      'x² − 7x − 60; 9t⁶; 3w(w + 4); (x + 3)(x + 6)',
      'x² − 17x − 60; 9t⁸; 3w(w + 9); (x − 3)(x − 6)'
    ],
    correctAnswer: 'x² − 7x − 60; 9t⁸; 3w(w + 4); (x + 3)(x + 6)',
    explanation:
      '(a) x² − 12x + 5x − 60 = x² − 7x − 60. (b) 3² × (t⁴)² = 9t⁸. (c) Take out HCF 3w: 3w(w + 4). (d) 3 × 6 = 18 and 3 + 6 = 9 → (x + 3)(x + 6).',
    stepByStepSolution:
      'Step 1: (x+5)(x−12) = x² − 7x − 60.\nStep 2: 3²t^(4×2) = 9t⁸.\nStep 3: 3w(w + 4) and (x + 3)(x + 6).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Algebra'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  // Crossovers Q2-Q9 linked directly from 2F
  AQA_NOV2025_2F_QUESTIONS[19], // Q2
  AQA_NOV2025_2F_QUESTIONS[20], // Q3
  AQA_NOV2025_2F_QUESTIONS[22], // Q4
  AQA_NOV2025_2F_QUESTIONS[23], // Q5
  AQA_NOV2025_2F_QUESTIONS[24], // Q6
  AQA_NOV2025_2F_QUESTIONS[25], // Q7
  AQA_NOV2025_2F_QUESTIONS[27], // Q8
  AQA_NOV2025_2F_QUESTIONS[28], // Q9
  {
    id: 'aqa-25nov-2h-10',
    subject: 'Mathematics',
    topic: 'Number Logic & Primes',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2H Q10] A positive integer n (< 20) has 10 subtracted, and the result is squared: (n − 10)². (a) The answer is 4; Lyn says n must be 12—what other value could n be? (b) If the final answer is 1 less than a prime number, what is the largest possible value of n?',
    options: [
      'n = 8; largest n = 16',
      'n = 6; largest n = 16',
      'n = 8; largest n = 18',
      'n = 14; largest n = 15'
    ],
    correctAnswer: 'n = 8; largest n = 16',
    explanation:
      '(a) (n − 10)² = 4 gives n − 10 = ±2 → n = 12 or n = 8. (b) Check n = 19 → 81 (82 not prime); n = 18 → 64 (65 not prime); n = 17 → 49 (50 not prime); n = 16 → 36 (37 IS prime!). Largest n = 16.',
    stepByStepSolution:
      'Step 1: n − 10 = −2 → n = 8.\nStep 2: Test from 19 down: (16 − 10)² + 1 = 36 + 1 = 37 (prime) → n = 16.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Number'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-11',
    subject: 'Mathematics',
    topic: 'Volume of Compound Prisms',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2H Q11] A prism of length 15 cm has a pentagonal cross-section formed by an 8 cm by 8 cm square topped with an isosceles triangle, giving a total cross-sectional height of 12 cm. Work out the volume of the prism.',
    options: ['1200 cm³', '960 cm³', '1440 cm³', '1080 cm³'],
    correctAnswer: '1200 cm³',
    explanation:
      'Square area = 8 × 8 = 64 cm². Triangle height = 12 − 8 = 4 cm, so triangle area = (1/2) × 8 × 4 = 16 cm². Total cross-section = 64 + 16 = 80 cm². Volume = 80 × 15 = 1200 cm³.',
    stepByStepSolution:
      'Step 1: Square = 64 cm², Triangle = ½ × 8 × 4 = 16 cm².\nStep 2: Cross-section = 80 cm².\nStep 3: Volume = 80 × 15 = 1200 cm³.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Volume'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-12',
    subject: 'Mathematics',
    topic: 'Sampling, Averages & Percentage Pricing',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q12] A company makes chairs in 5 factories. Daily outputs are 409, 402, 1023, 550, and 576 chairs across 209 total workers. (a) Why is surveying workers from just one factory flawed? (b) Check if mean output is at least 14 chairs/worker. (c) Cost per chair is £84.90, sold at 70% markup above cost, and 5% of all chairs are faulty (unsold). Find the selling price needed per good chair. (d) How does the price change if faulty chairs are under 3%?',
    options: [
      'Unrepresentative sample; mean = 14.16 (≥ 14); £151.93; price is less than £151.93',
      'Too few questions; mean = 13.8 (< 14); £144.33; price is greater than £144.33',
      'Unrepresentative sample; mean = 14.16 (≥ 14); £144.33; price is less than £144.33',
      'Unrepresentative sample; mean = 14.50 (≥ 14); £158.10; price stays the same'
    ],
    correctAnswer: 'Unrepresentative sample; mean = 14.16 (≥ 14); £151.93; price is less than £151.93',
    explanation:
      '(a) One factory may not represent all five. (b) Total chairs = 2960; 2960 ÷ 209 = 14.16 ≥ 14. (c) Target revenue per chair made = 84.90 × 1.7 = £144.33, earned from 95% (0.95) of chairs → £144.33 ÷ 0.95 = £151.926... = £151.93. (d) Fewer faulty chairs (dividing by > 0.97 instead of 0.95) means a lower price.',
    stepByStepSolution:
      'Step 1: (409+402+1023+550+576)/209 = 2960/209 ≈ 14.16 chairs/worker.\nStep 2: 84.90 × 1.70 = £144.33.\nStep 3: £144.33 ÷ 0.95 = £151.93.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Percentages'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-13',
    subject: 'Mathematics',
    topic: 'Combined Transformations',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2H Q13] Triangle A has vertices (2, −2), (4, −2), and (4, −1). It is rotated 90° anticlockwise about (0, 0) to give B, and then translated by vector (−4, −3) to give C. What are the vertices of triangle C?',
    options: [
      '(−2, −1), (−2, 1), (−3, 1)',
      '(2, 2), (2, 4), (1, 4)',
      '(−6, −5), (−8, −5), (−8, −4)',
      '(−2, −5), (−2, −3), (−1, −3)'
    ],
    correctAnswer: '(−2, −1), (−2, 1), (−3, 1)',
    explanation:
      '90° anticlockwise about O maps (x, y) → (−y, x), turning (2,−2),(4,−2),(4,−1) into (2,2),(2,4),(1,4). Translating by (−4, −3) gives (−2,−1), (−2,1), (−3,1).',
    stepByStepSolution:
      'Step 1: Rotate 90° ACW about O: (2,−2)→(2,2), (4,−2)→(2,4), (4,−1)→(1,4).\nStep 2: Subtract (4, 3): (−2, −1), (−2, 1), (−3, 1).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Transformations'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-14',
    subject: 'Mathematics',
    topic: 'Box Plots & Quartile Ratios',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q14] A data set has minimum = 13, range = 54, upper quartile = 61, and interquartile range = 42. The ratio (Median − LQ) : (UQ − Median) = 9 : 5. Find the Median and Maximum.',
    options: [
      'Median = 46; Maximum = 67',
      'Median = 42; Maximum = 67',
      'Median = 46; Maximum = 65',
      'Median = 34; Maximum = 67'
    ],
    correctAnswer: 'Median = 46; Maximum = 67',
    explanation:
      'Max = 13 + 54 = 67. LQ = 61 − 42 = 19. Since IQR = 42 splits in ratio 9 : 5 (14 parts total), 1 part = 42 ÷ 14 = 3. So Median = 19 + (9 × 3) = 19 + 27 = 46.',
    stepByStepSolution:
      'Step 1: Max = 13 + 54 = 67; LQ = 61 − 42 = 19.\nStep 2: Divide IQR = 42 into 9 + 5 = 14 parts → 3 per part.\nStep 3: Median = 19 + 9×3 = 46.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Statistics'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-15',
    subject: 'Mathematics',
    topic: 'The Sine Rule',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q15] In an acute-angled triangle, side a = 18 cm is opposite acute angle x, and side b = 26 cm is opposite angle 41°. Calculate angle x to 1 decimal place.',
    options: ['27.0°', '26.1°', '30.4°', '63.0°'],
    correctAnswer: '27.0°',
    explanation:
      'By the Sine Rule: sin(x)/18 = sin(41°)/26 → sin(x) = (18 × sin(41°))/26 ≈ 0.45419. Thus x = arcsin(0.45419) = 27.01° ≈ 27.0°.',
    stepByStepSolution:
      'Step 1: sin(x)/18 = sin(41°)/26.\nStep 2: sin(x) = 18 × 0.65606 / 26 ≈ 0.4542.\nStep 3: x ≈ 27.0°.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Trigonometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-16',
    subject: 'Mathematics',
    topic: 'Sectors & Compound Circular Areas',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q16] A badge is formed from a circle of radius 5 mm with a 28° sector removed, together with an adjoining sector of angle 28° and radius 17 mm (5 mm + 12 mm extension). Work out the total area of the badge to 1 decimal place.',
    options: ['143.0 mm²', '149.2 mm²', '78.5 mm²', '128.4 mm²'],
    correctAnswer: '143.0 mm²',
    explanation:
      'Major sector (r = 5, θ = 332°): (332/360) × π × 5² = 2075π/90. Extended sector (r = 17, θ = 28°): (28/360) × π × 17² = 2023π/90. Sum = 4098π/90 = (683/15)π ≈ 143.0 mm².',
    stepByStepSolution:
      'Step 1: Area₁ = (332/360)π(25) ≈ 72.431 mm².\nStep 2: Area₂ = (28/360)π(289) ≈ 70.616 mm².\nStep 3: Total ≈ 143.05 ≈ 143.0 mm².',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Geometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-17',
    subject: 'Mathematics',
    topic: 'Composite Functions, Inverse Functions & Completing the Square',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q17] Given f(x) = 4x − 5 and g(x) = (6 − x)/2: (a) Find fg(x) in simplest form. (b) Find g⁻¹(x). (c) Write x² + 6x − 14 in completed square form and state its turning point.',
    options: [
      'fg(x) = 7 − 2x; g⁻¹(x) = 6 − 2x; (x + 3)² − 23; turning point (−3, −23)',
      'fg(x) = 7 − 2x; g⁻¹(x) = 2x − 6; (x + 3)² − 5; turning point (−3, −5)',
      'fg(x) = 12 − 2x; g⁻¹(x) = 6 − 2x; (x + 3)² − 23; turning point (3, −23)',
      'fg(x) = 7 − 4x; g⁻¹(x) = (x + 6)/2; (x + 3)² − 23; turning point (−3, 23)'
    ],
    correctAnswer: 'fg(x) = 7 − 2x; g⁻¹(x) = 6 − 2x; (x + 3)² − 23; turning point (−3, −23)',
    explanation:
      '(a) fg(x) = 4((6−x)/2) − 5 = 2(6−x) − 5 = 12 − 2x − 5 = 7 − 2x. (b) y = (6−x)/2 → 2y = 6−x → x = 6−2y → g⁻¹(x) = 6 − 2x. (c) x² + 6x − 14 = (x + 3)² − 9 − 14 = (x + 3)² − 23 → minimum at (−3, −23).',
    stepByStepSolution:
      'Step 1: fg(x) = 4(3 − x/2) − 5 = 7 − 2x.\nStep 2: Inverse of (6−x)/2 is 6 − 2x.\nStep 3: (x+3)² − 23 → vertex (−3, −23).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Functions'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-18',
    subject: 'Mathematics',
    topic: 'Geometric Progressions',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q18] A geometric progression has terms: √23, ___, 23√23, 529, ... Work out the missing second term.',
    options: ['23', '11.5√23', '23²', '2√23'],
    correctAnswer: '23',
    explanation:
      'From the 3rd to 4th term, ratio r = 529 / (23√23) = 23 / √23 = √23. Multiply the 1st term by √23: √23 × √23 = 23.',
    stepByStepSolution:
      'Step 1: Common ratio r = 529 ÷ (23√23) = √23.\nStep 2: 2nd term = √23 × √23 = 23.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Sequences'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-19',
    subject: 'Mathematics',
    topic: 'Upper & Lower Bounds',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q19] Pressure P = Force / Area. Force F = 800 N correct to 1 significant figure. Area A = 1.2 m² correct to 1 decimal place. Work out the upper bound for Pressure P to 1 decimal place.',
    options: ['739.1 N/m²', '640.0 N/m²', '680.0 N/m²', '760.9 N/m²'],
    correctAnswer: '739.1 N/m²',
    explanation:
      'UB(F) = 850 N; LB(A) = 1.15 m². UB(P) = UB(F) / LB(A) = 850 ÷ 1.15 = 739.13... ≈ 739.1 N/m².',
    stepByStepSolution:
      'Step 1: UB(F) = 850, LB(A) = 1.15.\nStep 2: UB(P) = 850 ÷ 1.15 = 739.13 ≈ 739.1 N/m².',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Bounds'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-20',
    subject: 'Mathematics',
    topic: '3D Trigonometry',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q20] ABCDE is a pyramid with rectangular base ABCD (AB = 113 cm, BC = 53 cm) and vertical edge AE = 80 cm directly above A. Calculate the angle ACE that slant edge CE makes with diagonal AC of the base, to 1 decimal place.',
    options: ['32.7°', '35.3°', '57.3°', '29.8°'],
    correctAnswer: '32.7°',
    explanation:
      'First find diagonal AC: AC = √(113² + 53²) = √(12769 + 2809) = √15578 ≈ 124.81 cm. In right-angled triangle EAC, tan(∠ACE) = 80 / √15578 ≈ 0.64097 → ∠ACE ≈ 32.7°.',
    stepByStepSolution:
      'Step 1: AC = √(113² + 53²) = √15578.\nStep 2: tan(∠ACE) = 80 / √15578 → ∠ACE = 32.66° ≈ 32.7°.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', '3D Trigonometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-21',
    subject: 'Mathematics',
    topic: 'Compass Constructions',
    difficulty: 'Medium',
    questionText:
      '[Nov 2025 2H Q21] What is the valid ruler-and-compass construction for dropping a perpendicular line from an external point P onto a straight line L?',
    options: [
      'Draw equal-radius arcs from P cutting L at A and B, draw equal intersecting arcs from A and B, then join P to that intersection',
      'Draw one arc from P touching L once, then join P to any point on L using a protractor',
      'Measure the midpoint of L with a ruler and join it directly to P',
      'Draw parallel arcs above and below L centred at the left endpoint of L'
    ],
    correctAnswer:
      'Draw equal-radius arcs from P cutting L at A and B, draw equal intersecting arcs from A and B, then join P to that intersection',
    explanation:
      'Marking two points A and B equidistant from P on line L creates a segment AB whose perpendicular bisector passes straight through P.',
    stepByStepSolution:
      'Step 1: Compass centred at P cuts L at A and B.\nStep 2: Compass arcs from A and B intersect at Q.\nStep 3: Line PQ is perpendicular to L.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Constructions'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-22',
    subject: 'Mathematics',
    topic: 'Gradients of Tangents to Curves',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q22] A volume-time curve shows water filling a tank (volume in litres vs time t in seconds). The tangent line drawn to the curve at t = 15 s passes through (5, 1.5) and (25, 16.5). Estimate the instantaneous rate of filling at t = 15 s.',
    options: [
      '0.75 litres/second',
      '1.33 litres/second',
      '0.45 litres/second',
      '1.50 litres/second'
    ],
    correctAnswer: '0.75 litres/second',
    explanation:
      'Rate of change = gradient of tangent = (16.5 − 1.5) / (25 − 5) = 15 / 20 = 0.75 litres/second.',
    stepByStepSolution:
      'Step 1: Rise = 16.5 − 1.5 = 15 litres.\nStep 2: Run = 25 − 5 = 20 s.\nStep 3: Gradient = 15 ÷ 20 = 0.75 L/s.',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Graphs'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  },
  {
    id: 'aqa-25nov-2h-23',
    subject: 'Mathematics',
    topic: 'Trigonometric Graphs & Transformations',
    difficulty: 'Hard',
    questionText:
      '[Nov 2025 2H Q23] Match the equations y = sin(x + 90°), y = −sin(x), and y = 1 + sin(x) (for 0° ≤ x ≤ 360°) to their key graph features: (i) starts at (0°, 1) and falls to (180°, −1); (ii) passes through (0°, 0), (90°, −1), (270°, 1); (iii) ranges from y = 0 to y = 2 passing through (90°, 2).',
    options: [
      'y = sin(x + 90°) → (i); y = −sin(x) → (ii); y = 1 + sin(x) → (iii)',
      'y = sin(x + 90°) → (iii); y = −sin(x) → (ii); y = 1 + sin(x) → (i)',
      'y = sin(x + 90°) → (ii); y = −sin(x) → (i); y = 1 + sin(x) → (iii)',
      'y = sin(x + 90°) → (i); y = −sin(x) → (iii); y = 1 + sin(x) → (ii)'
    ],
    correctAnswer: 'y = sin(x + 90°) → (i); y = −sin(x) → (ii); y = 1 + sin(x) → (iii)',
    explanation:
      'y = sin(x + 90°) shifts sin(x) left 90° (matching cos(x), starting at (0, 1) → (i)); y = −sin(x) reflects across the x-axis (dipping to −1 at 90° → (ii)); y = 1 + sin(x) translates sin(x) up by 1 unit (range [0, 2] → (iii)).',
    stepByStepSolution:
      'sin(x + 90°) ≡ cos(x) → (i)\n−sin(x) reflects vertically → (ii)\n1 + sin(x) translates +1 in y → (iii).',
    tags: ['AQA', 'GCSE', 'AQA 8300', 'November 2025', 'Higher', 'Calculator', 'Paper 2H', 'Trigonometry'],
    sourceType: 'past_paper',
    sourcePdfName: 'AQA_8300_2H_Nov2025.pdf',
    sourcePdfYear: '2025',
    approved: true,
    createdAt: CREATED_AT
  }
];
