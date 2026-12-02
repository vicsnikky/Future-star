import { Question } from '../../types';

// ============================================================================
// AQA GCSE PHYSICS (8463) QUESTION SETS — FOUNDATION & HIGHER TIERS
// Strictly aligned to GCSE Physics & AQA syllabus with self-contained MCQs
// and step-by-step worked solutions unlocked inside Assessment / Test mode.
// ============================================================================

export const AQA_PHYS_F_A_QUESTIONS: Question[] = [
  {
    id: 'aqa-phys-fa-01',
    subject: 'Physics',
    topic: 'Energy Resources & Environmental Impact',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Burning petrol in an internal combustion engine releases carbon dioxide (CO₂) into the atmosphere. What is the main environmental problem caused by increasing carbon dioxide emissions?',
    options: ['Global warming', 'Ozone layer holes from CFCs', 'Radioactive waste contamination', 'Acid rain from nitrogen'],
    correctAnswer: 'Global warming',
    explanation:
      'Carbon dioxide is a greenhouse gas that absorbs outgoing infrared radiation, trapping thermal energy in the atmosphere and causing global warming.',
    stepByStepSolution:
      'Step 1: Identify CO₂ as a greenhouse gas.\nStep 2: Higher atmospheric CO₂ traps more outgoing infrared radiation, leading to climate change and global warming.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-02',
    subject: 'Physics',
    topic: 'Energy Resources & Lifecycle Emissions',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A straight-line lifecycle graph compares total CO₂ emissions against distance driven for two cars. The petrol car line starts at 6,000 kg on the vertical axis when distance driven is 0 km and rises to 46,000 kg at 200,000 km. What is the mass of CO₂ released to manufacture the petrol car?',
    options: ['6,000 kg', '40,000 kg', '46,000 kg', '2,000 kg'],
    correctAnswer: '6,000 kg',
    explanation:
      'At 0 km driven, no fuel has been burned yet, so the vertical axis intercept represents the manufacturing emissions alone (6,000 kg).',
    stepByStepSolution:
      'Step 1: Read the CO₂ value at distance = 0 km.\nStep 2: The y-intercept is 6,000 kg, which corresponds to manufacturing emissions before driving.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-03',
    subject: 'Physics',
    topic: 'Energy Resources & Transport',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Why does an electric car produce zero carbon dioxide tailpipe emissions while being driven along a road?',
    options: [
      'It is powered by a battery and does not burn fossil fuels while driven',
      'Its electric motor converts carbon dioxide back into oxygen',
      'Its tyres absorb all exhaust gases produced by the motor',
      'It only uses gravitational potential energy when moving'
    ],
    correctAnswer: 'It is powered by a battery and does not burn fossil fuels while driven',
    explanation:
      'Electric vehicles use energy stored chemically in a rechargeable battery to drive an electric motor, so no fuel combustion occurs in the vehicle.',
    stepByStepSolution:
      'Step 1: Petrol/diesel engines burn hydrocarbon fuel and release CO₂.\nStep 2: An electric car is battery-powered, so no combustion gases are emitted at the point of use.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-04',
    subject: 'Physics',
    topic: 'Renewable & Non-Renewable Energy Drawbacks',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which energy resource matches the disadvantage: "A large river valley must be flooded to create a reservoir, destroying local habitats"?',
    options: ['Hydroelectric', 'Nuclear', 'Wave power', 'Geothermal'],
    correctAnswer: 'Hydroelectric',
    explanation:
      'Building a hydroelectric dam traps water behind a barrier, flooding upstream valleys and displacing wildlife and communities.',
    stepByStepSolution:
      'Step 1: Hydroelectric schemes require elevated water storage behind a dam.\nStep 2: Filling the reservoir floods the surrounding valley.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-05',
    subject: 'Physics',
    topic: 'Thermal Conduction & Materials',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Four identical metal rods (Copper, Nickel, Iron, Steel) each have a drawing pin attached with wax at one end while the other end is heated equally. The pins fall off after: Copper = 10 s, Nickel = 18 s, Iron = 22 s, Steel = 24 s. Which metal has the greatest thermal conductivity?',
    options: ['Copper', 'Nickel', 'Iron', 'Steel'],
    correctAnswer: 'Copper',
    explanation:
      'Copper transferred thermal energy to melt the wax in the shortest time (10 s), meaning it conducts heat fastest and has the highest thermal conductivity.',
    stepByStepSolution:
      'Step 1: Compare times taken for wax to melt.\nStep 2: Shortest time = fastest rate of conduction = Copper (10 s).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-06',
    subject: 'Physics',
    topic: 'Specific Heat Capacity Calculations',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A nickel rod of mass 0.015 kg absorbs 132 J of thermal energy and its temperature increases by 20 °C. Calculate the specific heat capacity of nickel.',
    options: ['440 J/kg °C', '220 J/kg °C', '176 J/kg °C', '880 J/kg °C'],
    correctAnswer: '440 J/kg °C',
    explanation:
      'Using ΔE = m × c × Δθ: 132 = 0.015 × c × 20 = 0.30 × c. Therefore c = 132 ÷ 0.30 = 440 J/kg °C.',
    stepByStepSolution:
      'Step 1: Use ΔE = m c Δθ.\nStep 2: Rearrange: c = ΔE ÷ (m × Δθ) = 132 ÷ (0.015 × 20) = 132 ÷ 0.30 = 440 J/kg °C.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-07',
    subject: 'Physics',
    topic: 'Power & Thermal Energy Transfer',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Thermal energy is transferred to a metal rod at a constant power of 0.33 W. How long does it take to transfer 132 J of energy to the rod?',
    options: ['400 s', '43.6 s', '200 s', '40 s'],
    correctAnswer: '400 s',
    explanation: 'Using P = E ÷ t, time t = E ÷ P = 132 ÷ 0.33 = 400 s.',
    stepByStepSolution:
      'Step 1: Recall power = energy transferred ÷ time (P = E / t).\nStep 2: Rearrange: t = 132 ÷ 0.33 = 400 s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-08',
    subject: 'Physics',
    topic: 'Nuclear Decay & Alpha Equations',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A uranium-230 nucleus (mass number 230, atomic number 92) decays by emitting an alpha particle (⁴₂He) to form thorium (Th). What are the mass number and atomic number of the thorium nucleus produced?',
    options: [
      'Mass number 226, atomic number 90',
      'Mass number 226, atomic number 94',
      'Mass number 230, atomic number 93',
      'Mass number 228, atomic number 88'
    ],
    correctAnswer: 'Mass number 226, atomic number 90',
    explanation:
      'An alpha particle removes 4 nucleons (2 protons and 2 neutrons): mass number = 230 − 4 = 226, and atomic number = 92 − 2 = 90.',
    stepByStepSolution:
      'Step 1: Alpha particle is ⁴₂He (mass 4, charge 2).\nStep 2: Mass number: 230 − 4 = 226.\nStep 3: Atomic number: 92 − 2 = 90.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-09',
    subject: 'Physics',
    topic: 'Half-Life & Radioactive Decay',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A radioactive sample has 100% of its undecayed nuclei at day 0. After 20 days, 50% remain undecayed, and after 40 days, 25% remain undecayed. What is the half-life of this isotope?',
    options: ['20 days', '40 days', '10 days', '60 days'],
    correctAnswer: '20 days',
    explanation:
      'Half-life is the time taken for half of the undecayed nuclei in a sample to decay. Falling from 100% to 50% takes 20 days.',
    stepByStepSolution:
      'Step 1: Find the time for percentage undecayed to drop from 100% to 50%.\nStep 2: Time = 20 days (and 50% to 25% also takes 20 days).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-10',
    subject: 'Physics',
    topic: 'Atomic Structure & Isotopes',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Four atomic nuclei have the following compositions: Nucleus A (1 proton, 2 neutrons), Nucleus B (2 protons, 2 neutrons), Nucleus C (2 protons, 3 neutrons), Nucleus D (4 protons, 4 neutrons). Which two nuclei are isotopes of the same element?',
    options: ['Nucleus B and Nucleus C', 'Nucleus A and Nucleus B', 'Nucleus C and Nucleus D', 'Nucleus A and Nucleus D'],
    correctAnswer: 'Nucleus B and Nucleus C',
    explanation:
      'Isotopes of the same element have the same number of protons (atomic number) but different numbers of neutrons. Both B and C have 2 protons.',
    stepByStepSolution:
      'Step 1: Compare proton counts: A=1, B=2, C=2, D=4.\nStep 2: B and C both have 2 protons (helium) with different neutron counts (2 vs 3), so they are isotopes.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-11',
    subject: 'Physics',
    topic: 'Development of the Atomic Model',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'The alpha particle scattering experiment showed that most of the mass of an atom is concentrated in a tiny, positively charged central region. Which older atomic model did the nuclear model replace?',
    options: ['The plum pudding model', 'The Bohr shell model', 'The solid neutron lattice model', 'The quantum orbital cloud model'],
    correctAnswer: 'The plum pudding model',
    explanation:
      'Rutherford’s alpha scattering results could not be explained by the plum pudding model, leading to the nuclear model with mass concentrated in the nucleus.',
    stepByStepSolution:
      'Step 1: Recall the historical atomic timeline.\nStep 2: Alpha scattering evidence replaced J.J. Thomson’s plum pudding model with the nuclear model.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-12',
    subject: 'Physics',
    topic: 'Particle Model & Gas Pressure',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A fixed volume of gas inside a sealed cylinder is heated so its temperature rises. What happens to the average speed of the gas particles and the frequency of collisions with the container walls?',
    options: [
      'Both the average particle speed and the number of collisions per second increase',
      'Average speed increases while collisions per second decrease',
      'Average speed stays the same while collisions per second increase',
      'Both average speed and collisions per second decrease'
    ],
    correctAnswer: 'Both the average particle speed and the number of collisions per second increase',
    explanation:
      'Heating increases the average kinetic energy and speed of the gas molecules, so they hit the walls more often per second and with greater force, increasing pressure.',
    stepByStepSolution:
      'Step 1: Higher temperature -> higher mean kinetic energy -> faster particles.\nStep 2: Faster particles strike the walls more frequently, raising gas pressure.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-13',
    subject: 'Physics',
    topic: 'Changes of State & Internal Energy',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Nitrogen has a melting point of −210 °C and a boiling point of −196 °C. What state of matter is nitrogen at −200 °C, and what happens to the potential energy of its particles while melting at −210 °C?',
    options: [
      'Liquid at −200 °C; potential energy increases during melting',
      'Solid at −200 °C; potential energy decreases during melting',
      'Gas at −200 °C; potential energy stays constant during melting',
      'Liquid at −200 °C; kinetic energy increases while temperature stays at −210 °C'
    ],
    correctAnswer: 'Liquid at −200 °C; potential energy increases during melting',
    explanation:
      'Since −200 °C lies between the melting point (−210 °C) and boiling point (−196 °C), nitrogen is a liquid. During melting, supplied energy increases particle potential energy to break bonds while kinetic energy (and temperature) remains constant.',
    stepByStepSolution:
      'Step 1: −210 °C < −200 °C < −196 °C, so nitrogen is liquid.\nStep 2: During a change of state at constant temperature, kinetic energy stays the same and potential energy increases.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-14',
    subject: 'Physics',
    topic: 'Domestic Mains Electricity & Plugs',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'In a standard UK three-pin mains plug, what are the correct insulation colours for the Live, Neutral, and Earth wires?',
    options: [
      'Live = brown, Neutral = blue, Earth = green and yellow stripes',
      'Live = blue, Neutral = brown, Earth = green and yellow stripes',
      'Live = green and yellow, Neutral = blue, Earth = brown',
      'Live = brown, Neutral = green and yellow, Earth = blue'
    ],
    correctAnswer: 'Live = brown, Neutral = blue, Earth = green and yellow stripes',
    explanation:
      'Standard UK mains wiring uses brown for the live wire (~230 V), blue for the neutral wire (0 V), and green-and-yellow stripes for the safety earth wire.',
    stepByStepSolution:
      'Step 1: Live wire = brown.\nStep 2: Neutral wire = blue.\nStep 3: Earth wire = green and yellow stripes.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-15',
    subject: 'Physics',
    topic: 'Electrical Power & Potential Difference',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An electric kettle has a power rating of 2,420 W when a current of 11.0 A flows through its heating element. Calculate the potential difference across the kettle.',
    options: ['220 V', '26,620 V', '230 V', '110 V'],
    correctAnswer: '220 V',
    explanation: 'Using P = V × I, V = P ÷ I = 2,420 ÷ 11.0 = 220 V.',
    stepByStepSolution:
      'Step 1: Recall P = V I.\nStep 2: V = P / I = 2420 / 11.0 = 220 V.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-16',
    subject: 'Physics',
    topic: 'Electrical Power & Resistance',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An electric kettle operates at a power of 2,420 W with a current of 11.0 A. Calculate the electrical resistance of the kettle heating element.',
    options: ['20 Ω', '220 Ω', '121 Ω', '10 Ω'],
    correctAnswer: '20 Ω',
    explanation:
      'Using P = I² × R: 2,420 = 11.0² × R = 121 × R, so R = 2,420 ÷ 121 = 20 Ω (or using V = 220 V, R = 220 ÷ 11.0 = 20 Ω).',
    stepByStepSolution:
      'Step 1: Compute I² = 11.0² = 121.\nStep 2: R = P ÷ I² = 2420 ÷ 121 = 20 Ω.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-17',
    subject: 'Physics',
    topic: 'Elastic Potential Energy',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A jumping spring toy contains a spring with spring constant 5.6 N/m. The spring is compressed by 0.35 m before release. Calculate the elastic potential energy stored in the compressed spring.',
    options: ['0.343 J', '0.686 J', '0.980 J', '1.96 J'],
    correctAnswer: '0.343 J',
    explanation:
      'Using Ee = 0.5 × k × e²: Ee = 0.5 × 5.6 × (0.35)² = 2.8 × 0.1225 = 0.343 J.',
    stepByStepSolution:
      'Step 1: Square compression e = 0.35 m: 0.35² = 0.1225.\nStep 2: Ee = 0.5 × 5.6 × 0.1225 = 0.343 J.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-18',
    subject: 'Physics',
    topic: 'Gravitational Potential Energy',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A spring toy reaches a maximum height of 0.60 m where it gains 0.294 J of gravitational potential energy. Taking g = 9.8 N/kg, calculate the mass of the toy.',
    options: ['0.050 kg', '0.50 kg', '0.176 kg', '0.029 kg'],
    correctAnswer: '0.050 kg',
    explanation:
      'Using Ep = m × g × h: 0.294 = m × 9.8 × 0.60 = 5.88 × m. Therefore m = 0.294 ÷ 5.88 = 0.050 kg.',
    stepByStepSolution:
      'Step 1: Compute g × h = 9.8 × 0.60 = 5.88.\nStep 2: m = 0.294 ÷ 5.88 = 0.050 kg.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-19',
    subject: 'Physics',
    topic: 'Energy Stores & Dissipation',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'A toy is launched vertically upward from a compressed spring and eventually stops rising and falls back down. What happens to its kinetic energy and gravitational potential energy as it rises, and why does it not reach the theoretical maximum height without losses?',
    options: [
      'Kinetic energy decreases and GPE increases as it rises; energy is dissipated to the surroundings against air resistance',
      'Both kinetic energy and GPE increase as it rises; gravity destroys energy',
      'Kinetic energy increases while GPE decreases; friction creates extra energy',
      'Elastic potential energy increases as it rises through the air'
    ],
    correctAnswer:
      'Kinetic energy decreases and GPE increases as it rises; energy is dissipated to the surroundings against air resistance',
    explanation:
      'As the toy rises, it slows down (kinetic energy decreases) while gaining height (gravitational potential energy increases). Air resistance transfers some mechanical energy usefully out to thermal energy of the surroundings.',
    stepByStepSolution:
      'Step 1: Rising slows the toy down -> Ek decreases, Ep increases.\nStep 2: Work done against air resistance dissipates energy to the surroundings.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-20',
    subject: 'Physics',
    topic: 'Charge Flow, Current & Energy',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A charge flow of 6.0 C passes through an electric motor in 12 s when connected to an 8.0 V supply. Calculate the current and the total energy transferred to the motor.',
    options: ['Current = 0.50 A; Energy = 48 J', 'Current = 2.0 A; Energy = 48 J', 'Current = 0.50 A; Energy = 1.33 J', 'Current = 72 A; Energy = 96 J'],
    correctAnswer: 'Current = 0.50 A; Energy = 48 J',
    explanation:
      'Using Q = I × t: I = 6.0 ÷ 12 = 0.50 A. Using E = Q × V: E = 6.0 × 8.0 = 48 J.',
    stepByStepSolution:
      'Step 1: Current I = Q ÷ t = 6.0 ÷ 12 = 0.50 A.\nStep 2: Energy E = Q × V = 6.0 × 8.0 = 48 J.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-21',
    subject: 'Physics',
    topic: 'Efficiency Calculations',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An electric motor has an efficiency of 0.70 when lifting a mass. If the useful gravitational potential energy output is 1.96 J, calculate the total input energy supplied to the motor.',
    options: ['2.8 J', '1.37 J', '0.36 J', '2.66 J'],
    correctAnswer: '2.8 J',
    explanation:
      'Using efficiency = useful output ÷ total input: 0.70 = 1.96 ÷ input. Therefore total input = 1.96 ÷ 0.70 = 2.8 J.',
    stepByStepSolution:
      'Step 1: Rearrange efficiency = useful / total -> total = useful / efficiency.\nStep 2: total = 1.96 ÷ 0.70 = 2.8 J.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-22',
    subject: 'Physics',
    topic: 'Density & Tidal Power',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A tidal turbine handles 824,000 kg of sea water every second. The density of sea water is 1,030 kg/m³. Calculate the volume of sea water passing through the turbine per second.',
    options: ['800 m³/s', '848.7 m³/s', '0.00125 m³/s', '82.4 m³/s'],
    correctAnswer: '800 m³/s',
    explanation:
      'Using density = mass ÷ volume (ρ = m / V): V = m ÷ ρ = 824,000 ÷ 1,030 = 800 m³ per second.',
    stepByStepSolution:
      'Step 1: Rearrange ρ = m / V to V = m / ρ.\nStep 2: V = 824,000 ÷ 1,030 = 800 m³.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-23',
    subject: 'Physics',
    topic: 'Experimental Accuracy & Percentage Difference',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'In a specific heat capacity experiment, a student calculates the specific heat capacity of water as 4,410 J/kg °C, compared to the accepted textbook value of 4,200 J/kg °C. What is the percentage difference relative to the textbook value?',
    options: ['5%', '4.8%', '2.1%', '10%'],
    correctAnswer: '5%',
    explanation:
      'Difference = 4,410 − 4,200 = 210 J/kg °C. Percentage difference = (210 ÷ 4,200) × 100 = 5%.',
    stepByStepSolution:
      'Step 1: Subtract: 4410 − 4200 = 210.\nStep 2: Divide by accepted value: 210 ÷ 4200 = 0.05 = 5%.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-24',
    subject: 'Physics',
    topic: 'I–V Characteristics & LED Resistance',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'In an LED circuit test, when the forward potential difference across the LED is 3.0 V, the current measured is 0.125 A. Calculate the resistance of the LED at 3.0 V, and state what happens if the battery connections are reversed to −3.0 V.',
    options: [
      '24 Ω; current is 0 A when reversed because a diode has a very high resistance in the reverse direction',
      '0.375 Ω; current reverses to −0.125 A',
      '24 Ω; current increases when reversed because voltage is negative',
      '3.125 Ω; current stays 0.125 A in both directions'
    ],
    correctAnswer:
      '24 Ω; current is 0 A when reversed because a diode has a very high resistance in the reverse direction',
    explanation:
      'Using V = I × R, R = 3.0 ÷ 0.125 = 24 Ω. An LED is a diode that only conducts easily in the forward direction; in reverse bias its resistance is extremely high, blocking current.',
    stepByStepSolution:
      'Step 1: R = V ÷ I = 3.0 ÷ 0.125 = 24 Ω.\nStep 2: Reversing potential difference places the LED in reverse bias where resistance is very large, giving 0 A.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fa-25',
    subject: 'Physics',
    topic: 'Circuit Symbols & Electrical Safety',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which circuit symbol represents a fuse, and what is its safety function in a mains appliance?',
    options: [
      'A rectangle with a continuous horizontal line running through the middle; it melts and breaks the circuit if current becomes too large',
      'A circle with a cross inside; it steps down mains voltage',
      'A rectangle with a diagonal arrow through it; it adjusts resistance smoothly',
      'Two parallel lines of unequal length; it provides direct current'
    ],
    correctAnswer:
      'A rectangle with a continuous horizontal line running through the middle; it melts and breaks the circuit if current becomes too large',
    explanation:
      'A fuse is drawn as a rectangle with the wire line passing straight through it. Its thin wire heats up and melts if current exceeds the fuse rating, disconnecting the live supply.',
    stepByStepSolution:
      'Step 1: Standard fuse symbol = rectangle with line passing right through.\nStep 2: Excess current melts the fuse wire to break the circuit safely.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  }
];

export const AQA_PHYS_H_A_QUESTIONS: Question[] = [
  {
    id: 'aqa-phys-ha-01',
    subject: 'Physics',
    topic: 'Density, Kinetic Energy & Fluid Power',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A tidal turbine generates power from sea water of density 1,030 kg/m³. If 824,000 kg of sea water flows through the blades every second, what volume flow rate in m³/s passes through the turbine?',
    options: ['800 m³/s', '8,000 m³/s', '848.7 m³/s', '1,250 m³/s'],
    correctAnswer: '800 m³/s',
    explanation: 'Volume per second = mass per second ÷ density = 824,000 ÷ 1,030 = 800 m³/s.',
    stepByStepSolution:
      'Step 1: Recall ρ = m / V.\nStep 2: V = 824,000 ÷ 1,030 = 800 m³/s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-02',
    subject: 'Physics',
    topic: 'Renewable Energy & Environmental Comparison',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A submerged 10 m diameter tidal turbine and a 100 m tall wind turbine produce similar maximum electrical power outputs. Why can the tidal turbine be much smaller, and what is a key environmental contrast between them?',
    options: [
      'Sea water is much denser than air so a smaller area carries equal kinetic energy; wind turbines cause visual/noise impact and bird strikes whereas tidal turbines affect marine habitats',
      'Sea water moves faster than wind at all times; tidal turbines release greenhouse gases',
      'Wind turbines have zero impact on wildlife; tidal turbines require burning coal as backup',
      'Water has lower specific heat capacity than air; wind turbines cannot operate offshore'
    ],
    correctAnswer:
      'Sea water is much denser than air so a smaller area carries equal kinetic energy; wind turbines cause visual/noise impact and bird strikes whereas tidal turbines affect marine habitats',
    explanation:
      'Sea water (~1030 kg/m³) is over 800 times denser than air (~1.2 kg/m³), giving a huge mass flow through a smaller rotor. Onshore/offshore wind turbines affect scenery, noise, and birds, while tidal turbines can disturb marine wildlife.',
    stepByStepSolution:
      'Step 1: Compare density of water vs air in Ek = ½mv².\nStep 2: Contrast visual/noise/bird impacts of wind turbines with marine ecosystem impacts of tidal turbines.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-03',
    subject: 'Physics',
    topic: 'Specific Heat Capacity Required Practical',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A student investigates the specific heat capacity of water using an immersion heater, joulemeter, thermometer, and beaker. How can the student reduce systematic heat loss errors, and what happens to the calculated value of c if heat escapes to the surroundings?',
    options: [
      'Add thermal insulation and a lid around the beaker; heat escaping makes the calculated specific heat capacity higher than the true value',
      'Stir the water rapidly with an open top; heat escaping makes the calculated specific heat capacity lower than the true value',
      'Use a metal beaker without insulation; heat escaping does not affect the calculated value',
      'Turn off the joulemeter halfway through; heat escaping halves the calculated value'
    ],
    correctAnswer:
      'Add thermal insulation and a lid around the beaker; heat escaping makes the calculated specific heat capacity higher than the true value',
    explanation:
      'Insulating the beaker and using a lid minimises thermal energy dissipated to the air. If energy escapes, Δθ is smaller for the same recorded electrical energy ΔE, so c = ΔE / (mΔθ) becomes artificially too large (e.g., 4,410 vs 4,200 J/kg °C, +5%).',
    stepByStepSolution:
      'Step 1: Insulation + lid reduces thermal energy lost to surroundings.\nStep 2: Smaller Δθ in denominator of c = ΔE/(mΔθ) produces an overestimate.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-04',
    subject: 'Physics',
    topic: 'I–V Characteristics & Component Control',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'When investigating the I–V characteristic of a light-emitting diode (LED), which component is connected in series to vary the potential difference across the LED, and what is the LED resistance when V = 3.0 V and I = 0.125 A?',
    options: ['Variable resistor; R = 24 Ω', 'Thermistor; R = 0.375 Ω', 'LDR; R = 24 Ω', 'Voltmeter; R = 3.125 Ω'],
    correctAnswer: 'Variable resistor; R = 24 Ω',
    explanation:
      'A variable resistor adjusts current and potential difference across the test component. Using V = I × R, R = 3.0 ÷ 0.125 = 24 Ω.',
    stepByStepSolution:
      'Step 1: Use a variable resistor in series to adjust p.d. across the LED.\nStep 2: Calculate R = V / I = 3.0 / 0.125 = 24 Ω.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-05',
    subject: 'Physics',
    topic: 'Lifecycle Carbon Emissions & Grid Electricity',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An electric car begins with 8,000 kg of manufacturing CO₂ and rises linearly to 28,000 kg after 100,000 km driven, whereas a petrol car begins at 6,000 kg and crosses the electric car line at 17,000 km. Why does the electric car’s total CO₂ continue increasing with distance driven?',
    options: [
      'Electricity used to recharge the battery is partly generated in power stations that burn fossil fuels',
      'The electric motor burns small amounts of petrol at motorway speeds',
      'Battery mass increases continuously during regenerative braking',
      'Electric tyres release pure carbon dioxide gas as they wear'
    ],
    correctAnswer: 'Electricity used to recharge the battery is partly generated in power stations that burn fossil fuels',
    explanation:
      'Even though electric cars emit no CO₂ directly, national grid electricity still includes fossil-fuel (e.g. natural gas) generation, adding indirect CO₂ per kilometre charged.',
    stepByStepSolution:
      'Step 1: Account for upstream grid electricity generation.\nStep 2: Burning fossil fuels in power stations releases CO₂ associated with charging the vehicle.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-06',
    subject: 'Physics',
    topic: 'Zero-Emission Electricity Resources',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which pair of energy resources both generate electricity without releasing carbon dioxide during operation?',
    options: ['Nuclear and Solar', 'Biofuel and Natural Gas', 'Geothermal and Coal', 'Nuclear and Oil'],
    correctAnswer: 'Nuclear and Solar',
    explanation:
      'Neither nuclear fission power stations nor solar photovoltaic panels burn fuel or emit carbon dioxide while generating electricity (unlike fossil fuels or biofuels which release CO₂ when combusted).',
    stepByStepSolution:
      'Step 1: Eliminate coal, oil, natural gas, and combusted biofuels.\nStep 2: Both Nuclear and Solar generate electricity with zero operational CO₂ emissions.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-07',
    subject: 'Physics',
    topic: 'Nuclear Fusion, Reactor Design & Fission',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'In an experimental nuclear fusion reactor using deuterium and tritium isotopes of hydrogen, why should the reactor containment walls be made of a material with a very high specific heat capacity?',
    options: [
      'A high specific heat capacity means the walls absorb large amounts of thermal energy with only a small temperature rise, helping prevent melting',
      'A high specific heat capacity makes the walls conduct electricity faster',
      'A high specific heat capacity lowers the melting point so heat escapes rapidly',
      'A high specific heat capacity stops neutrons from entering the plasma'
    ],
    correctAnswer:
      'A high specific heat capacity means the walls absorb large amounts of thermal energy with only a small temperature rise, helping prevent melting',
    explanation:
      'From ΔE = m × c × Δθ, for a given energy ΔE absorbed, a larger specific heat capacity c produces a smaller temperature increase Δθ, protecting the reactor wall.',
    stepByStepSolution:
      'Step 1: Rearrange ΔE = m c Δθ -> Δθ = ΔE / (m c).\nStep 2: Larger c gives smaller Δθ for the same absorbed heat, reducing thermal damage/melting risk.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-08',
    subject: 'Physics',
    topic: 'Nuclear Fission & Chain Reactions',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'What happens during an uncontrolled nuclear fission chain reaction if control rods fail to absorb excess neutrons?',
    options: [
      'Each fission releases neutrons that trigger further fissions exponentially, releasing massive energy rapidly and causing an explosion or meltdown',
      'All nuclei immediately undergo nuclear fusion into hydrogen',
      'The reactor cools down because neutrons carry energy away',
      'Gamma rays turn uranium nuclei directly into stable lead without energy release'
    ],
    correctAnswer:
      'Each fission releases neutrons that trigger further fissions exponentially, releasing massive energy rapidly and causing an explosion or meltdown',
    explanation:
      'In nuclear fission, each splitting nucleus emits 2–3 neutrons. Without control rods absorbing extras, multiple fissions occur per generation, escalating energy release catastrophically.',
    stepByStepSolution:
      'Step 1: Fission splits heavy nuclei and releases fast neutrons.\nStep 2: Unabsorbed neutrons hit other nuclei -> runaway exponential rate of fission -> explosion/meltdown.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-09',
    subject: 'Physics',
    topic: 'Specific Heat Capacity & Hand Warmer',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A battery-powered hand warmer has a heating metal plate of mass 0.20 kg and specific heat capacity 1,600 J/kg °C. It receives 8,000 J of thermal energy. Calculate the temperature increase of the plate.',
    options: ['25 °C', '40 °C', '16 °C', '50 °C'],
    correctAnswer: '25 °C',
    explanation:
      'Using ΔE = m × c × Δθ: 8,000 = 0.20 × 1,600 × Δθ = 320 × Δθ. Therefore Δθ = 8,000 ÷ 320 = 25 °C.',
    stepByStepSolution:
      'Step 1: m × c = 0.20 × 1600 = 320 J/°C.\nStep 2: Δθ = 8000 ÷ 320 = 25 °C.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-10',
    subject: 'Physics',
    topic: 'Energy Transferred, Charge & Parallel Circuits',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A rechargeable battery at a potential difference of 5.0 V transfers 180 kJ of energy to two heating resistors in parallel. What total charge flows from the battery, and why does closing both parallel switches produce greater heating power than closing only one?',
    options: [
      '36,000 C; closing both switches connects resistors in parallel, decreasing total resistance so current and power (P = VI) increase',
      '36 C; parallel switches double the total resistance',
      '900,000 C; parallel resistors share potential difference equally',
      '36,000 C; closing both switches increases total resistance so voltage rises'
    ],
    correctAnswer:
      '36,000 C; closing both switches connects resistors in parallel, decreasing total resistance so current and power (P = VI) increase',
    explanation:
      '180 kJ = 180,000 J. Using E = Q × V, Q = 180,000 ÷ 5.0 = 36,000 C. Adding a parallel branch lowers combined resistance, increasing total current drawn from the 5.0 V cell and increasing power P = V × I.',
    stepByStepSolution:
      'Step 1: Convert 180 kJ = 180,000 J; Q = 180,000 ÷ 5.0 = 36,000 C.\nStep 2: Parallel branches reduce total resistance -> larger total current -> larger P = VI.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-11',
    subject: 'Physics',
    topic: 'Scientific Models, Irradiation & Contamination',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Why do scientific models (such as the model of the atom) get replaced over time, and what is the difference between irradiation and radioactive contamination?',
    options: [
      'Models change when new experimental evidence cannot be explained; irradiation is exposure to radiation whereas contamination is unwanted presence of radioactive atoms',
      'Models change every 50 years by law; irradiation and contamination mean the exact same thing',
      'Models only change when instruments break; contamination is harmless exposure to alpha rays from outside the body',
      'Models never change; irradiation turns stable objects into radioactive isotopes'
    ],
    correctAnswer:
      'Models change when new experimental evidence cannot be explained; irradiation is exposure to radiation whereas contamination is unwanted presence of radioactive atoms',
    explanation:
      'New empirical observations that contradict existing predictions force scientists to revise models. Irradiation exposes an object to ionising radiation without making it radioactive; contamination deposits radioactive material onto or inside an object.',
    stepByStepSolution:
      'Step 1: Unexplained experimental evidence drives model replacement.\nStep 2: Irradiation = exposure to radiation; Contamination = presence of radioactive atoms on/in a material.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-12',
    subject: 'Physics',
    topic: 'Polonium Alpha Decay & Half-Life',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'Polonium-210 (²¹⁰₈₄Po) decays by alpha emission into lead (Pb) with a half-life of 138 days. Starting with 256,000 undecayed Po-210 nuclei, how long will it take until only 16,000 remain undecayed?',
    options: ['552 days', '414 days', '276 days', '690 days'],
    correctAnswer: '552 days',
    explanation:
      '256,000 -> 128,000 (1 half-life) -> 64,000 (2) -> 32,000 (3) -> 16,000 (4 half-lives). Total time = 4 × 138 = 552 days.',
    stepByStepSolution:
      'Step 1: Find number of halvings: 256,000 / 16,000 = 16 = 2⁴ -> 4 half-lives.\nStep 2: 4 × 138 days = 552 days.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-13',
    subject: 'Physics',
    topic: 'Half-Life & Radioactive Activity Comparison',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Isotope Po-209 has a half-life of 125 years, while Po-210 has a half-life of 138 days. Comparing fresh samples containing the same number of atoms, how does the activity of Po-209 compare with Po-210?',
    options: [
      'Po-209 has a much lower activity because its much longer half-life means far fewer nuclei decay per second',
      'Po-209 has a higher activity because 125 years is larger than 138 days',
      'Both samples have identical initial activity because they are polonium isotopes',
      'Po-209 has zero activity because alpha decay only happens in Po-210'
    ],
    correctAnswer:
      'Po-209 has a much lower activity because its much longer half-life means far fewer nuclei decay per second',
    explanation:
      'Shorter half-life means faster decay rate (more decays per second = higher activity in Bq). Since Po-209 has a much longer half-life than Po-210, it decays far more slowly and has much lower activity.',
    stepByStepSolution:
      'Step 1: Compare half-lives: 125 years >> 138 days.\nStep 2: Longer half-life = slower decay rate = lower activity.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-14',
    subject: 'Physics',
    topic: 'Specific Latent Heat & Boiling',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'It takes 9,950 J of thermal energy to boil 0.050 kg of liquid nitrogen completely into nitrogen gas at its boiling point (−196 °C). Calculate the specific latent heat of vaporisation of nitrogen.',
    options: ['199,000 J/kg', '497.5 J/kg', '99,500 J/kg', '398,000 J/kg'],
    correctAnswer: '199,000 J/kg',
    explanation: 'Using E = m × L, L = E ÷ m = 9,950 ÷ 0.050 = 199,000 J/kg.',
    stepByStepSolution:
      'Step 1: Recall E = m L.\nStep 2: L = 9950 ÷ 0.050 = 199,000 J/kg.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-15',
    subject: 'Physics',
    topic: 'Internal Energy & Kinetic Theory of Gases',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'When liquid nitrogen boils at constant temperature (−196 °C), why does its internal energy increase, and why does heating the resulting gas in a sealed cylinder increase gas pressure?',
    options: [
      'Boiling increases particle potential energy (bonds break) at constant kinetic energy; heating the gas raises mean particle speed, increasing collision frequency and impact force on the walls',
      'Boiling increases only kinetic energy; heating the gas makes particles expand in size',
      'Boiling decreases potential energy; heating the gas reduces particle collisions',
      'Internal energy decreases during boiling because temperature does not change'
    ],
    correctAnswer:
      'Boiling increases particle potential energy (bonds break) at constant kinetic energy; heating the gas raises mean particle speed, increasing collision frequency and impact force on the walls',
    explanation:
      'Internal energy = kinetic energy + potential energy. During boiling at constant temperature, mean kinetic energy stays constant while potential energy rises as intermolecular forces are overcome. Heating gas increases mean kinetic energy/speed -> more frequent, harder wall collisions -> greater force/area (pressure).',
    stepByStepSolution:
      'Step 1: Internal energy = Ek + Ep; change of state increases Ep while Ek stays constant.\nStep 2: Heating gas increases particle speed -> higher collision rate & force on walls -> higher pressure.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-16',
    subject: 'Physics',
    topic: 'Gravitational Potential Power & Pumps',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'An electric water pump raises water through a vertical height of 0.70 m at a useful gravitational potential power output of 0.343 J/s. Taking g = 9.8 N/kg, calculate the mass of water pumped per second.',
    options: ['0.050 kg/s', '0.240 kg/s', '0.490 kg/s', '0.035 kg/s'],
    correctAnswer: '0.050 kg/s',
    explanation:
      'In 1 second, ΔEp = 0.343 J. Using Ep = m × g × h: 0.343 = m × 9.8 × 0.70 = 6.86 × m. Thus m = 0.343 ÷ 6.86 = 0.050 kg/s.',
    stepByStepSolution:
      'Step 1: For 1 s, E = 0.343 J.\nStep 2: m = E ÷ (g × h) = 0.343 ÷ (9.8 × 0.70) = 0.343 ÷ 6.86 = 0.050 kg/s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-17',
    subject: 'Physics',
    topic: 'Electrical Power, Current & Charge Over Time',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A pump motor of electrical resistance 6.0 Ω operates at an input power of 4.86 W for 30 minutes. Calculate the total charge that flows through the motor during this time.',
    options: ['1,620 C', '27 C', '810 C', '1,458 C'],
    correctAnswer: '1,620 C',
    explanation:
      'First use P = I² × R: 4.86 = I² × 6.0 -> I² = 0.81 -> I = 0.90 A. Convert time: 30 min = 1,800 s. Charge Q = I × t = 0.90 × 1,800 = 1,620 C.',
    stepByStepSolution:
      'Step 1: Find current from P = I²R: I = √(4.86 / 6.0) = √0.81 = 0.90 A.\nStep 2: t = 30 × 60 = 1800 s.\nStep 3: Q = I × t = 0.90 × 1800 = 1,620 C.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-18',
    subject: 'Physics',
    topic: 'Elastic to Kinetic Energy Conversion',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A spring launcher (k = 64 N/m) is compressed by 0.075 m and fires a toy car of mass 0.052 kg horizontally along a track. Assuming all elastic potential energy transfers into kinetic energy, calculate the launch speed of the car to 2 significant figures.',
    options: ['2.6 m/s', '6.9 m/s', '1.9 m/s', '3.5 m/s'],
    correctAnswer: '2.6 m/s',
    explanation:
      'Ee = 0.5 × 64 × (0.075)² = 32 × 0.005625 = 0.18 J. Equating Ek = ½ m v² = 0.18: v² = (2 × 0.18) ÷ 0.052 = 6.923 -> v = √6.923 ≈ 2.6 m/s.',
    stepByStepSolution:
      'Step 1: Calculate Ee = 0.5 × 64 × 0.075² = 0.18 J.\nStep 2: Set ½ m v² = 0.18 -> v² = 0.36 / 0.052 = 6.923.\nStep 3: v = √6.923 = 2.63 -> 2.6 m/s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-19',
    subject: 'Physics',
    topic: 'Measurement Precision & Light Gates',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Which two measurements are needed to calculate the instantaneous speed of a toy car as it passes through a single light gate connected to a data logger?',
    options: [
      'The length of the car (or card) and the time taken for it to pass through the light beam',
      'The mass of the car and the spring constant',
      'The total track length and the starting height',
      'The acceleration of free fall and the car width'
    ],
    correctAnswer: 'The length of the car (or card) and the time taken for it to pass through the light beam',
    explanation:
      'Speed = distance ÷ time. The light gate records how long the car interrupts the beam; dividing the length of the car (or interrupter card) by that time gives its speed.',
    stepByStepSolution:
      'Step 1: Recall speed = distance / time.\nStep 2: Distance = length of card/car blocking the beam; time = duration beam is blocked.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-20',
    subject: 'Physics',
    topic: 'Thermistors, LDRs & Sensing Circuits',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A sensing circuit uses an NTC thermistor in series with a fixed resistor across a 12 V supply. What happens to the resistance of the thermistor and the current in the circuit as temperature increases?',
    options: [
      'Thermistor resistance decreases and circuit current increases',
      'Thermistor resistance increases and circuit current decreases',
      'Both thermistor resistance and circuit current increase',
      'Thermistor resistance stays constant and current increases'
    ],
    correctAnswer: 'Thermistor resistance decreases and circuit current increases',
    explanation:
      'In a standard negative temperature coefficient (NTC) thermistor, higher temperature lowers its resistance, reducing total series resistance and allowing a larger current to flow.',
    stepByStepSolution:
      'Step 1: Temperature rises -> thermistor resistance falls.\nStep 2: Lower total resistance -> higher current from I = V / R_total.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-21',
    subject: 'Physics',
    topic: 'National Grid & Step-Up Transformers',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Why does the National Grid use step-up transformers before transmitting electrical power across long overhead cables?',
    options: [
      'Increasing potential difference lowers the current for the same power, reducing thermal energy wasted in cables (P = I²R)',
      'Increasing potential difference increases the current so electrons travel faster',
      'Step-up transformers eliminate resistance inside copper cables completely',
      'High potential difference converts alternating current into direct current'
    ],
    correctAnswer:
      'Increasing potential difference lowers the current for the same power, reducing thermal energy wasted in cables (P = I²R)',
    explanation:
      'Since P = V × I, stepping up transmission voltage greatly lowers current I. Because resistive heating loss in cables is P_loss = I² × R, lower current makes transmission far more efficient.',
    stepByStepSolution:
      'Step 1: Step-up transformer raises V and lowers I (for fixed P = VI).\nStep 2: Heating loss P = I²R drops dramatically when I is small.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Electricity', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-22',
    subject: 'Physics',
    topic: 'Beta Decay Equations',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Carbon-14 (¹⁴₆C) undergoes beta-minus (⁰₋₁e) decay to form nitrogen (N). What are the mass number and atomic number of the resulting nitrogen nucleus?',
    options: [
      'Mass number 14, atomic number 7',
      'Mass number 14, atomic number 5',
      'Mass number 10, atomic number 4',
      'Mass number 13, atomic number 6'
    ],
    correctAnswer: 'Mass number 14, atomic number 7',
    explanation:
      'During beta-minus decay, a neutron turns into a proton and emits an electron. Total nucleons stay 14, while proton number rises from 6 to 7.',
    stepByStepSolution:
      'Step 1: Mass number unchanged: 14 − 0 = 14.\nStep 2: Atomic number increases by 1: 6 − (−1) = 7.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Atomic Structure', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-23',
    subject: 'Physics',
    topic: 'Gas Laws at Constant Temperature',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A sealed syringe holds 40 cm³ of air at a pressure of 100 kPa. The plunger is slowly pushed in at constant temperature until the volume is 16 cm³. Calculate the new air pressure.',
    options: ['250 kPa', '40 kPa', '160 kPa', '400 kPa'],
    correctAnswer: '250 kPa',
    explanation:
      'Using p₁V₁ = p₂V₂: 100 × 40 = p₂ × 16 -> 4,000 = 16 p₂ -> p₂ = 250 kPa.',
    stepByStepSolution:
      'Step 1: Use p V = constant at constant temperature.\nStep 2: p₂ = (100 × 40) ÷ 16 = 4000 ÷ 16 = 250 kPa.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-24',
    subject: 'Physics',
    topic: 'Efficiency & Multi-Stage Energy Transfers',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A pump draws 4.86 W of electrical input power and delivers 0.343 W of useful gravitational power raising water. Calculate the efficiency of the pump as a percentage to 2 significant figures.',
    options: ['7.1%', '14%', '0.071%', '71%'],
    correctAnswer: '7.1%',
    explanation:
      'Efficiency = useful power output ÷ total power input = 0.343 ÷ 4.86 = 0.07057... ≈ 7.1%.',
    stepByStepSolution:
      'Step 1: efficiency = 0.343 ÷ 4.86 = 0.07058.\nStep 2: Multiply by 100 = 7.06% ≈ 7.1%.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Energy', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-ha-25',
    subject: 'Physics',
    topic: 'Specific Heat Capacity vs Specific Latent Heat',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Why does the temperature of a pure substance remain constant while it melts, even though thermal energy is continuously supplied?',
    options: [
      'The supplied energy increases the internal potential energy to weaken/break bonds between particles rather than increasing their average kinetic energy',
      'No energy enters the substance during melting because conduction stops',
      'The mass of the substance disappears as liquid forms',
      'Particles lose all kinetic energy as soon as melting starts'
    ],
    correctAnswer:
      'The supplied energy increases the internal potential energy to weaken/break bonds between particles rather than increasing their average kinetic energy',
    explanation:
      'Temperature measures average kinetic energy of particles. During a state change, energy is used as latent heat to increase particle potential energy and overcome intermolecular forces.',
    stepByStepSolution:
      'Step 1: Constant temperature means average kinetic energy is unchanged.\nStep 2: Thermal energy goes into increasing potential energy to break intermolecular bonds.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Particle Model', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  }
];

export const AQA_PHYS_F_B_QUESTIONS: Question[] = [
  {
    id: 'aqa-phys-fb-01',
    subject: 'Physics',
    topic: 'Reflection of Light & Required Practicals',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'In a ray-box reflection experiment, which instrument is used to measure the angle of incidence and angle of reflection relative to the normal, and what relationship holds true for all smooth plane mirrors?',
    options: [
      'Protractor; the angle of reflection is always equal to the angle of incidence',
      'Vernier calliper; the angle of reflection is always half the angle of incidence',
      'Protractor; the angle of reflection is always 90° minus the angle of incidence',
      'Metre rule; light reflects randomly regardless of incident angle'
    ],
    correctAnswer: 'Protractor; the angle of reflection is always equal to the angle of incidence',
    explanation:
      'Angles of incidence and reflection are measured with a protractor from the normal line; by the law of reflection, angle i = angle r (directly proportional with gradient 1).',
    stepByStepSolution:
      'Step 1: Measure angles using a protractor.\nStep 2: Law of reflection: angle of incidence = angle of reflection.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-02',
    subject: 'Physics',
    topic: 'Wave Properties, Speed & Period',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Water waves in a ripple tank travel at a speed of 0.125 m/s with a frequency of 2.5 Hz. Calculate the wavelength and the time period of these waves.',
    options: [
      'Wavelength = 0.050 m; Period = 0.40 s',
      'Wavelength = 0.313 m; Period = 0.40 s',
      'Wavelength = 0.050 m; Period = 2.5 s',
      'Wavelength = 20 m; Period = 0.25 s'
    ],
    correctAnswer: 'Wavelength = 0.050 m; Period = 0.40 s',
    explanation:
      'Using v = f × λ: λ = 0.125 ÷ 2.5 = 0.050 m. Using T = 1 ÷ f: T = 1 ÷ 2.5 = 0.40 s.',
    stepByStepSolution:
      'Step 1: λ = v ÷ f = 0.125 ÷ 2.5 = 0.050 m.\nStep 2: T = 1 ÷ f = 1 ÷ 2.5 = 0.40 s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-03',
    subject: 'Physics',
    topic: 'Weight, Work Done & Contact Forces',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A train locomotive has a mass of 75,000 kg (take g = 9.8 N/kg). Calculate its weight, and calculate the work done by a pulling force of 850,000 N moving the train 80 m along a straight track.',
    options: [
      'Weight = 735,000 N; Work done = 68,000,000 J',
      'Weight = 7,653 N; Work done = 10,625 J',
      'Weight = 735,000 N; Work done = 6,800,000 J',
      'Weight = 750,000 N; Work done = 68,000,000 J'
    ],
    correctAnswer: 'Weight = 735,000 N; Work done = 68,000,000 J',
    explanation:
      'Weight W = m × g = 75,000 × 9.8 = 735,000 N. Work done W = F × s = 850,000 × 80 = 68,000,000 J (68 MJ).',
    stepByStepSolution:
      'Step 1: W = m g = 75,000 × 9.8 = 735,000 N.\nStep 2: Work = F × s = 850,000 × 80 = 68,000,000 J.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-04',
    subject: 'Physics',
    topic: 'Distance–Time Graphs & Acceleration',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A train travels along a track at constant speed before accelerating uniformly from 16 m/s to 25 m/s in 150 s. What shape is the constant-speed section on a distance–time graph, and what is the train’s acceleration?',
    options: [
      'A straight diagonal line sloping upward; acceleration = 0.06 m/s²',
      'A horizontal flat line; acceleration = 0.06 m/s²',
      'A curved line becoming steeper; acceleration = 0.60 m/s²',
      'A straight diagonal line sloping upward; acceleration = 16.7 m/s²'
    ],
    correctAnswer: 'A straight diagonal line sloping upward; acceleration = 0.06 m/s²',
    explanation:
      'Constant speed gives a constant positive gradient (straight upward-sloping line) on a distance–time graph. Acceleration a = (25 − 16) ÷ 150 = 9 ÷ 150 = 0.06 m/s².',
    stepByStepSolution:
      'Step 1: Distance–time gradient = speed, so constant speed is a straight upward line.\nStep 2: a = Δv ÷ t = (25 − 16) ÷ 150 = 9 ÷ 150 = 0.06 m/s².',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-05',
    subject: 'Physics',
    topic: 'Space Physics: Solar System & Galaxies',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'In space astronomy, what type of object is the Earth’s natural satellite, what type of body is the Sun, and what is the name of the galaxy containing our Solar System?',
    options: [
      'The Moon is a natural satellite, the Sun is a star, and our galaxy is the Milky Way',
      'The Moon is a dwarf planet, the Sun is a comet, and our galaxy is Andromeda',
      'The Moon is a star, the Sun is a planet, and our galaxy is the Milky Way',
      'The Moon is an asteroid, the Sun is a nebula, and our galaxy is Orion'
    ],
    correctAnswer: 'The Moon is a natural satellite, the Sun is a star, and our galaxy is the Milky Way',
    explanation:
      'Moons orbiting planets are natural satellites; the Sun is a main sequence star; our Solar System belongs to the Milky Way galaxy.',
    stepByStepSolution:
      'Step 1: Moon -> natural satellite.\nStep 2: Sun -> star.\nStep 3: Home galaxy -> Milky Way.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Space Physics', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-06',
    subject: 'Physics',
    topic: 'Life Cycle of Stars & Red-Shift',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'After the Sun expands into a red giant and sheds a planetary nebula to form a white dwarf, what final stage will it eventually cool into? And what does observed red-shift from distant galaxies show?',
    options: [
      'A black dwarf; distant galaxies are moving away, showing the universe is expanding',
      'A black hole; distant galaxies are spiralling toward Earth',
      'A neutron star; the universe is shrinking in size',
      'A supernova; all stars remain stationary in space'
    ],
    correctAnswer: 'A black dwarf; distant galaxies are moving away, showing the universe is expanding',
    explanation:
      'Stars about the size of our Sun cool from white dwarfs into dark black dwarfs. Red-shift of light from distant galaxies provides key evidence for the Big Bang model and an expanding universe.',
    stepByStepSolution:
      'Step 1: Sun-sized star sequence: Red giant -> White dwarf -> Black dwarf.\nStep 2: Red-shift indicates galaxies are receding -> expanding universe.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Space Physics', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-07',
    subject: 'Physics',
    topic: 'Resultant Force & Acceleration',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A car of mass 900 kg accelerates at 2.5 m/s². Calculate the resultant force acting on the car.',
    options: ['2,250 N', '360 N', '1,800 N', '4,500 N'],
    correctAnswer: '2,250 N',
    explanation: 'Using Newton’s Second Law F = m × a: F = 900 × 2.5 = 2,250 N.',
    stepByStepSolution:
      'Step 1: Recall F = m × a.\nStep 2: F = 900 kg × 2.5 m/s² = 2,250 N.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-08',
    subject: 'Physics',
    topic: 'Terminal Speed & Stopping Distances',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'At a car’s maximum top speed, the driving force equals the resistive air force so acceleration is zero. Meanwhile, at 100 km/h a driver has a thinking distance of 20 m and a braking distance of 60 m. What is the total stopping distance?',
    options: ['80 m', '40 m', '120 m', '60 m'],
    correctAnswer: '80 m',
    explanation:
      'Stopping distance = thinking distance + braking distance = 20 m + 60 m = 80 m.',
    stepByStepSolution:
      'Step 1: Stopping distance = thinking distance + braking distance.\nStep 2: 20 + 60 = 80 m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-09',
    subject: 'Physics',
    topic: 'Factors Affecting Thinking & Braking Distances',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which combination of factors directly increases thinking distance and braking distance respectively?',
    options: [
      'Driver tiredness increases thinking distance; a wet or icy road increases braking distance',
      'Wet roads increase thinking distance; worn tyres decrease braking distance',
      'Driver caffeine decreases braking force; steeper uphill slopes increase thinking distance',
      'Heavy vehicle mass increases thinking distance; driver reaction time affects braking distance'
    ],
    correctAnswer: 'Driver tiredness increases thinking distance; a wet or icy road increases braking distance',
    explanation:
      'Thinking distance depends on driver reaction time (affected by tiredness, drugs, alcohol, distractions). Braking distance depends on road grip, tyre/brake condition, and vehicle mass.',
    stepByStepSolution:
      'Step 1: Thinking distance = speed × reaction time (affected by tiredness).\nStep 2: Braking distance increases when friction with the road drops (wet/icy road).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-10',
    subject: 'Physics',
    topic: 'Lenses, Refraction & Magnification',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A convex lens forms a real image of height 2.0 cm from an object of height 0.8 cm. What is the magnification produced by the lens, and what wave behaviour causes light rays to bend as they pass through glass?',
    options: [
      'Magnification = 2.5 (no units); refraction',
      'Magnification = 0.4 cm; diffraction',
      'Magnification = 1.6 (no units); reflection',
      'Magnification = 2.5 cm; dispersion only'
    ],
    correctAnswer: 'Magnification = 2.5 (no units); refraction',
    explanation:
      'Magnification = image height ÷ object height = 2.0 ÷ 0.8 = 2.5. Because it is a ratio of two lengths in identical units, magnification has no unit. Lenses bend light by refraction.',
    stepByStepSolution:
      'Step 1: Magnification = 2.0 cm ÷ 0.8 cm = 2.5.\nStep 2: Units cancel out, leaving a dimensionless ratio; lenses work by refraction.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-11',
    subject: 'Physics',
    topic: 'Colour Filters & Light Transmission',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'White light shines onto a blue transparent colour filter. Why does only blue light appear on a white screen placed behind the filter?',
    options: [
      'The filter transmits blue light and absorbs all other wavelengths/colours',
      'The filter converts red and green light into blue light',
      'Blue light travels faster than all other colours through air',
      'The screen reflects only ultraviolet rays'
    ],
    correctAnswer: 'The filter transmits blue light and absorbs all other wavelengths/colours',
    explanation:
      'Colour filters work by absorbing certain wavelengths (colours) and transmitting others; a blue filter transmits blue and absorbs red, orange, yellow, green, indigo, and violet.',
    stepByStepSolution:
      'Step 1: White light contains all visible colours.\nStep 2: A blue filter absorbs non-blue colours and transmits only blue light.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-12',
    subject: 'Physics',
    topic: 'Magnetic Materials & Induced Magnets',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which group of materials are all magnetic, and what happens when a piece of soft iron is placed inside the magnetic field of a permanent bar magnet?',
    options: [
      'Iron, steel, cobalt, and nickel; the soft iron becomes an induced magnet and is attracted',
      'Copper, aluminium, cobalt, and zinc; the iron repels both poles',
      'Steel, brass, nickel, and lead; the iron becomes permanently magnetised forever',
      'Iron, copper, gold, and silver; no magnetic force acts'
    ],
    correctAnswer:
      'Iron, steel, cobalt, and nickel; the soft iron becomes an induced magnet and is attracted',
    explanation:
      'The four common magnetic materials are iron, steel, cobalt, and nickel. Placing iron near a permanent magnet turns it into a temporary induced magnet that experiences an attractive force.',
    stepByStepSolution:
      'Step 1: Identify magnetic elements/alloys: iron, steel, cobalt, nickel.\nStep 2: Soft iron becomes an induced magnet (always attractive while in field).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-13',
    subject: 'Physics',
    topic: 'Electromagnetism & Increasing Field Strength',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A straight vertical wire carries a direct current upward. What shape is the magnetic field around the wire, and which two changes increase the strength of the magnetic field?',
    options: [
      'Concentric circles around the wire; increase the current or coil the wire into a solenoid',
      'Straight parallel lines out of the wire; decrease the current or straighten the wire',
      'Radial arrows pointing outward; use a plastic core or lower the voltage',
      'Uniform vertical field; increase wire length without changing current'
    ],
    correctAnswer:
      'Concentric circles around the wire; increase the current or coil the wire into a solenoid',
    explanation:
      'A current-carrying wire produces concentric circular field lines around it (anticlockwise viewed from above for upward current). Increasing current or winding into a solenoid (especially with an iron core) strengthens the field.',
    stepByStepSolution:
      'Step 1: Straight wire -> circular magnetic field lines.\nStep 2: Increase field strength by increasing current or forming a solenoid coil (and adding an iron core).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-14',
    subject: 'Physics',
    topic: 'Moments & Balancing Levers',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A horizontal metre beam pivoted at its centre has a 15 cm ruler arm balanced when a 1.8 N·m clockwise moment is produced by a weight placed 0.15 m to the right of the pivot. Calculate the size of the force applied.',
    options: ['12 N', '0.27 N', '27 N', '6.0 N'],
    correctAnswer: '12 N',
    explanation: 'Using M = F × d: 1.8 = F × 0.15 -> F = 1.8 ÷ 0.15 = 12 N.',
    stepByStepSolution:
      'Step 1: Recall M = F × d.\nStep 2: F = 1.8 ÷ 0.15 = 12 N.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-15',
    subject: 'Physics',
    topic: 'Sound Waves & Speed Calculation',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'An observer sees a flash of lightning and hears the thunder 40 s later. Taking the speed of sound in air as 330 m/s, how far away was the lightning strike?',
    options: ['13,200 m', '8.25 m', '6,600 m', '3,300 m'],
    correctAnswer: '13,200 m',
    explanation: 'Using s = v × t: distance = 330 m/s × 40 s = 13,200 m (13.2 km).',
    stepByStepSolution:
      'Step 1: Use distance = speed × time (s = v t).\nStep 2: s = 330 × 40 = 13,200 m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-16',
    subject: 'Physics',
    topic: 'Hooke’s Law & Springs Required Practical',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'In a spring extension experiment, a force of 4.0 N produces an elastic extension of 0.064 m. Calculate the spring constant k of the spring.',
    options: ['62.5 N/m', '0.256 N/m', '16.0 N/m', '25.0 N/m'],
    correctAnswer: '62.5 N/m',
    explanation: 'Using F = k × e: k = 4.0 ÷ 0.064 = 62.5 N/m.',
    stepByStepSolution:
      'Step 1: Recall Hooke’s law F = k e.\nStep 2: k = 4.0 ÷ 0.064 = 62.5 N/m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-17',
    subject: 'Physics',
    topic: 'Springs Practical: Errors & Elastic Limit',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'When plotting force against length instead of extension, the graph does not pass through the origin (0, 0). Why does this happen, and what does it mean if the line curves upward for forces above 6.0 N?',
    options: [
      'The y-intercept is the unstretched natural length of the spring; above 6.0 N the spring is inelastically deformed past its limit of proportionality',
      'Gravity stopped acting at 6.0 N; the y-intercept is the spring mass',
      'The ruler was held upside down; above 6.0 N the spring constant doubled',
      'Zero force stretches the spring infinitely; above 6.0 N the spring returns to zero length'
    ],
    correctAnswer:
      'The y-intercept is the unstretched natural length of the spring; above 6.0 N the spring is inelastically deformed past its limit of proportionality',
    explanation:
      'At 0 N load, total spring length equals its natural unstretched length (hence non-zero intercept). Beyond the limit of proportionality, Hooke’s law no longer holds and the spring undergoes inelastic (permanent) deformation.',
    stepByStepSolution:
      'Step 1: Length at F = 0 is the natural unstretched length.\nStep 2: Curve indicates exceeding limit of proportionality -> inelastic deformation.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-18',
    subject: 'Physics',
    topic: 'Acceleration Due to Gravity & Uncertainty',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A student times a ball falling 1.50 m several times and obtains values ranging from 0.49 s to 0.61 s with a mean of 0.55 s. What is the uncertainty about the mean, and what type of error causes small spread around the mean?',
    options: ['±0.06 s; random error', '±0.12 s; systematic error', '±0.03 s; zero error', '±0.55 s; calibration error'],
    correctAnswer: '±0.06 s; random error',
    explanation:
      'Half the range = (0.61 − 0.49) ÷ 2 = 0.12 ÷ 2 = ±0.06 s. Unpredictable reaction-time fluctuations between repeated drops are random errors.',
    stepByStepSolution:
      'Step 1: Uncertainty = (max − min) ÷ 2 = (0.61 − 0.49) ÷ 2 = ±0.06 s.\nStep 2: Variable timing scatter is random error.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-19',
    subject: 'Physics',
    topic: 'Kinematics: Falling Object Gradient',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'From repeated drops of a steel ball, a graph of fall distance s against time squared t² is a straight line with gradient 5.0 m/s². Using s = ½ a t², what value does this give for acceleration a?',
    options: ['10.0 m/s²', '2.5 m/s²', '5.0 m/s²', '9.81 m/s²'],
    correctAnswer: '10.0 m/s²',
    explanation:
      'Comparing s = (½ a) t² with y = m x: gradient = ½ a = 5.0 -> a = 2 × 5.0 = 10.0 m/s².',
    stepByStepSolution:
      'Step 1: Gradient of s against t² equals ½ a.\nStep 2: a = 2 × gradient = 2 × 5.0 = 10.0 m/s².',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-20',
    subject: 'Physics',
    topic: 'Scalar vs Vector Quantities',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText: 'Which of the following lists contains ONLY vector quantities (having both magnitude and direction)?',
    options: [
      'Velocity, displacement, force, momentum',
      'Speed, distance, mass, energy',
      'Force, time, temperature, speed',
      'Acceleration, distance, density, volume'
    ],
    correctAnswer: 'Velocity, displacement, force, momentum',
    explanation:
      'Vectors have both size and direction: velocity, displacement, force, acceleration, and momentum are all vectors. Mass, speed, distance, time, and energy are scalars.',
    stepByStepSolution:
      'Step 1: Check each option for direction dependence.\nStep 2: Velocity, displacement, force, and momentum are all vectors.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-21',
    subject: 'Physics',
    topic: 'Transverse & Longitudinal Waves',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText: 'How do oscillations compare to energy transfer direction in longitudinal waves such as sound?',
    options: [
      'Oscillations are parallel to the direction of energy transfer, forming compressions and rarefactions',
      'Oscillations are perpendicular to the direction of energy transfer, forming crests and troughs',
      'Particles travel continuously from the source all the way to the detector',
      'Longitudinal waves can travel rapidly through a vacuum'
    ],
    correctAnswer: 'Oscillations are parallel to the direction of energy transfer, forming compressions and rarefactions',
    explanation:
      'In longitudinal waves (like sound), particle vibrations are parallel to the wave travel direction, creating alternating high-pressure compressions and low-pressure rarefactions.',
    stepByStepSolution:
      'Step 1: Longitudinal = parallel oscillations.\nStep 2: Transverse = perpendicular oscillations.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-22',
    subject: 'Physics',
    topic: 'Electromagnetic Spectrum Uses & Hazards',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Which region of the electromagnetic spectrum has the longest wavelength, and which high-frequency waves are used in medical imaging of bones?',
    options: [
      'Radio waves have the longest wavelength; X-rays are used for imaging bones',
      'Gamma rays have the longest wavelength; microwaves image bones',
      'Infrared has the longest wavelength; visible light images bones',
      'Ultraviolet has the longest wavelength; radio waves image bones'
    ],
    correctAnswer: 'Radio waves have the longest wavelength; X-rays are used for imaging bones',
    explanation:
      'From longest to shortest wavelength: Radio, Micro, Infrared, Visible, Ultraviolet, X-rays, Gamma. X-rays pass through soft tissue but are absorbed by dense bone.',
    stepByStepSolution:
      'Step 1: Order EM spectrum by wavelength: Radio is longest.\nStep 2: Medical bone radiography uses X-rays.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-23',
    subject: 'Physics',
    topic: 'Contact vs Non-Contact Forces',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText: 'Which pair lists one contact force and one non-contact force?',
    options: [
      'Frictional force (contact) and magnetic force (non-contact)',
      'Gravitational force (contact) and electrostatic force (non-contact)',
      'Air resistance (non-contact) and tension (contact)',
      'Nuclear force (contact) and upthrust (non-contact)'
    ],
    correctAnswer: 'Frictional force (contact) and magnetic force (non-contact)',
    explanation:
      'Friction requires physical contact between surfaces, whereas magnetic, gravitational, and electrostatic forces act across space without physical contact.',
    stepByStepSolution:
      'Step 1: Contact forces: friction, air resistance, tension, normal contact.\nStep 2: Non-contact forces: gravity, magnetism, electrostatic.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-24',
    subject: 'Physics',
    topic: 'Lenses: Principal Focus & Focal Length',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Parallel light rays enter a convex lens parallel to its principal axis and converge at a single point on the axis. What is the name of this point?',
    options: ['Principal focus', 'Optical edge', 'Critical boundary', 'Magnification centre'],
    correctAnswer: 'Principal focus',
    explanation:
      'The point where parallel rays brought together by a convex lens cross on the principal axis is called the principal focus (focal point).',
    stepByStepSolution:
      'Step 1: Recall optical definitions.\nStep 2: Converging point for parallel rays = principal focus.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-fb-25',
    subject: 'Physics',
    topic: 'Bar Magnets & Field Direction',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText:
      'Two bar magnets are placed close together with the North pole of Magnet 1 facing the South pole of Magnet 2. Which way do the magnetic field lines point in the gap between them?',
    options: [
      'Straight from the North pole of Magnet 1 toward the South pole of Magnet 2',
      'From the South pole toward the North pole',
      'In concentric circles around the air gap only',
      'Magnetic field lines disappear between opposite poles'
    ],
    correctAnswer: 'Straight from the North pole of Magnet 1 toward the South pole of Magnet 2',
    explanation:
      'By convention, magnetic field lines always point away from a North pole and toward a South pole (the direction a free north-seeking plotting compass needle points).',
    stepByStepSolution:
      'Step 1: Field line rule: arrows point N -> S.\nStep 2: Facing N and S poles produce nearly uniform lines directed from N to S.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Foundation'],
    createdAt: '2026-10-01T00:00:00.000Z'
  }
];

export const AQA_PHYS_H_B_QUESTIONS: Question[] = [
  {
    id: 'aqa-phys-hb-01',
    subject: 'Physics',
    topic: 'Speed of Sound & Springs Investigation',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A thunderclap is heard 40 s after lightning strikes 13.2 km away (v = 330 m/s). Separately, a spring stretches by 0.064 m under a 4.0 N force. What is the spring constant of the spring?',
    options: ['62.5 N/m', '16.0 N/m', '0.256 N/m', '125 N/m'],
    correctAnswer: '62.5 N/m',
    explanation: 'Using Hooke’s law F = k × e: k = 4.0 ÷ 0.064 = 62.5 N/m.',
    stepByStepSolution:
      'Step 1: k = F / e.\nStep 2: k = 4.0 / 0.064 = 62.5 N/m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-02',
    subject: 'Physics',
    topic: 'Acceleration of Free Fall Practical Analysis',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A ball is dropped from rest over a height s = 1.50 m, giving repeat times from 0.49 s to 0.61 s. A graph of s against t² has gradient 5.0 m/s². What is the random timing uncertainty and the derived gravitational acceleration a?',
    options: ['Uncertainty ±0.06 s; a = 10.0 m/s²', 'Uncertainty ±0.12 s; a = 5.0 m/s²', 'Uncertainty ±0.06 s; a = 2.5 m/s²', 'Uncertainty ±0.03 s; a = 9.8 m/s²'],
    correctAnswer: 'Uncertainty ±0.06 s; a = 10.0 m/s²',
    explanation:
      'Uncertainty = (0.61 − 0.49) ÷ 2 = ±0.06 s. From s = ½ a t², gradient = ½ a = 5.0, so a = 10.0 m/s².',
    stepByStepSolution:
      'Step 1: Uncertainty = ½ × (0.61 − 0.49) = ±0.06 s.\nStep 2: a = 2 × gradient = 2 × 5.0 = 10.0 m/s².',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-03',
    subject: 'Physics',
    topic: 'Wave Frequency & Astronomy Wavelengths',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Visible light observed from a star has a wavelength of 0.60 μm (0.60 × 10⁻⁶ m). Taking the speed of light as 3.0 × 10⁸ m/s, calculate the frequency of this light wave.',
    options: ['5.0 × 10¹⁴ Hz', '1.8 × 10² Hz', '2.0 × 10⁻¹⁵ Hz', '5.0 × 10⁸ Hz'],
    correctAnswer: '5.0 × 10¹⁴ Hz',
    explanation:
      'Using c = f × λ: f = (3.0 × 10⁸) ÷ (0.60 × 10⁻⁶) = 5.0 × 10¹⁴ Hz.',
    stepByStepSolution:
      'Step 1: Convert 0.60 μm = 0.60 × 10⁻⁶ m.\nStep 2: f = v ÷ λ = (3.0 × 10⁸) ÷ (0.60 × 10⁻⁶) = 5.0 × 10¹⁴ Hz.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-04',
    subject: 'Physics',
    topic: 'Red-Shift & Circular Orbits',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A telescope satellite orbits Earth at a constant speed in a circular path. Why is its velocity continuously changing, and what does a greater red-shift in light from Galaxy B than Galaxy A tell astronomers?',
    options: [
      'Its direction of motion changes continuously under centripetal gravity (velocity is a vector); Galaxy B is receding faster and is further away than Galaxy A',
      'Gravity speeds the satellite up on one side and stops it on the other; Galaxy B is closer to Earth',
      'Speed is a vector so constant speed means zero acceleration; Galaxy B is moving toward Earth',
      'Centrifugal air drag alters wavelength; Galaxy A is older than Galaxy B'
    ],
    correctAnswer:
      'Its direction of motion changes continuously under centripetal gravity (velocity is a vector); Galaxy B is receding faster and is further away than Galaxy A',
    explanation:
      'Velocity is speed in a given direction. In a circular orbit, gravity acts toward Earth’s centre, continuously changing direction so velocity changes and the satellite accelerates. Greater red-shift means faster recession speed and greater distance.',
    stepByStepSolution:
      'Step 1: Velocity depends on direction -> changing direction means changing velocity.\nStep 2: Larger red-shift -> faster recession -> greater distance from Earth.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Space Physics', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-05',
    subject: 'Physics',
    topic: 'Skydiver Acceleration & Atmospheric Pressure',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A skydiver accelerates downward with a mean acceleration of 0.64 m/s² for 150 s from rest in a simplified free-fall segment, reaching 96 m/s. Why does atmospheric air pressure increase as the skydiver falls closer to Earth’s surface?',
    options: [
      'There is a greater weight of air above pushing down and the air density (number of molecules per unit volume) is higher nearer Earth',
      'Air molecules move slower near the ground so they collide more gently',
      'Gravity weakens near Earth’s surface, spreading molecules outward',
      'Atmospheric pressure decreases nearer the surface due to wind'
    ],
    correctAnswer:
      'There is a greater weight of air above pushing down and the air density (number of molecules per unit volume) is higher nearer Earth',
    explanation:
      'At lower altitudes, a taller column of air presses down from above, compressing air to higher density so gas particles collide more frequently with surfaces, raising pressure.',
    stepByStepSolution:
      'Step 1: Atmospheric pressure results from collisions of air molecules and weight of air above.\nStep 2: Nearer Earth -> higher air density + greater weight of air above -> higher pressure.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-06',
    subject: 'Physics',
    topic: 'Vector Diagrams & Resultant Force',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A falling skydiver experiences a net downward vertical force of 240 N while a horizontal crosswind pushes with a force of 200 N. Calculate the magnitude of the resultant force and its angle from the vertical.',
    options: [
      'Resultant ≈ 312 N; angle ≈ 40° from the vertical',
      'Resultant = 440 N; angle = 45° from the vertical',
      'Resultant = 40 N; angle = 50° from the vertical',
      'Resultant ≈ 312 N; angle ≈ 83° from the vertical'
    ],
    correctAnswer: 'Resultant ≈ 312 N; angle ≈ 40° from the vertical',
    explanation:
      'By Pythagoras’ theorem: R = √(240² + 200²) = √(57,600 + 40,000) = √97,600 ≈ 312.4 N. Angle from vertical: tan θ = 200 / 240 = 0.833 -> θ ≈ 39.8° ≈ 40°.',
    stepByStepSolution:
      'Step 1: R = √(240² + 200²) = √97,600 ≈ 312 N.\nStep 2: θ = arctan(200 / 240) ≈ 39.8° ≈ 40° from the vertical.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-07',
    subject: 'Physics',
    topic: 'Momentum, Airbags & Collision Safety',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Using momentum equations, explain how an airbag reduces the risk of injury to a driver during a sudden collision.',
    options: [
      'An airbag increases the time taken for the driver’s momentum to drop to zero, reducing the rate of change of momentum and therefore the force on the driver',
      'An airbag reduces the driver’s total change in momentum to zero before impact',
      'An airbag decreases the collision duration so deceleration happens faster',
      'An airbag increases the driver’s mass to absorb kinetic energy'
    ],
    correctAnswer:
      'An airbag increases the time taken for the driver’s momentum to drop to zero, reducing the rate of change of momentum and therefore the force on the driver',
    explanation:
      'From F = m Δv / Δt, the change in momentum (m Δv) to stop the driver is fixed; inflating a cushion increases impact time Δt, reducing average force F.',
    stepByStepSolution:
      'Step 1: Recall F = change in momentum ÷ time (F = mΔv / Δt).\nStep 2: Longer Δt -> smaller rate of change of momentum -> smaller impact force.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-08',
    subject: 'Physics',
    topic: 'SUVAT Uniform Acceleration & Braking Force',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A car of mass 1,400 kg travels at 18 m/s and brakes uniformly to a complete stop over a distance of 24 m. Calculate the magnitude of the constant braking force and describe the energy transfer in the brakes.',
    options: [
      '9,450 N; kinetic energy of the car is transferred to thermal energy in the brakes',
      '1,050 N; thermal energy is converted into gravitational potential energy',
      '18,900 N; elastic energy creates forward momentum',
      '6,750 N; kinetic energy is destroyed by friction'
    ],
    correctAnswer: '9,450 N; kinetic energy of the car is transferred to thermal energy in the brakes',
    explanation:
      'Using v² − u² = 2 a s: 0 − 18² = 2 × a × 24 -> −324 = 48 a -> a = −6.75 m/s². Braking force F = m |a| = 1,400 × 6.75 = 9,450 N. Friction does work, transferring KE to thermal energy in the brake discs/pads.',
    stepByStepSolution:
      'Step 1: v² − u² = 2 a s -> −324 = 48 a -> a = −6.75 m/s².\nStep 2: F = m a = 1,400 × 6.75 = 9,450 N.\nStep 3: Work done by friction heats the brakes (KE -> thermal store).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-09',
    subject: 'Physics',
    topic: 'Dangers of Large Decelerations',
    difficulty: 'Easy',
    educationLevel: 'GCSE',
    questionText: 'What are two major dangers caused by a very large deceleration when braking a road vehicle?',
    options: [
      'Brakes overheating (causing brake fade) and loss of steering control / skidding',
      'Battery overcharging and excess tyre pressure dropping to zero',
      'Increased engine fuel efficiency and cooler brake discs',
      'Lower air resistance and zero friction on dry tarmac'
    ],
    correctAnswer: 'Brakes overheating (causing brake fade) and loss of steering control / skidding',
    explanation:
      'Rapid dissipation of kinetic energy can overheat brake pads (reducing friction) and lock wheels, causing the vehicle to lose steering control and skid, as well as causing injury to passengers.',
    stepByStepSolution:
      'Step 1: Large energy transfer in short time heats brakes intensely.\nStep 2: Wheel locking causes skidding and loss of driver control.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-10',
    subject: 'Physics',
    topic: 'Motor Effect: F = B I l & Acceleration',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A straight wire segment of length 0.070 m and mass 0.0050 kg carries a current of 2.0 A at right angles to a uniform magnetic field of flux density 0.30 T. Calculate the initial magnetic force and initial acceleration of the wire.',
    options: [
      'Force = 0.042 N; acceleration = 8.4 m/s²',
      'Force = 0.42 N; acceleration = 84 m/s²',
      'Force = 0.042 N; acceleration = 0.21 m/s²',
      'Force = 0.021 N; acceleration = 4.2 m/s²'
    ],
    correctAnswer: 'Force = 0.042 N; acceleration = 8.4 m/s²',
    explanation:
      'Using F = B × I × l: F = 0.30 × 2.0 × 0.070 = 0.042 N. Using a = F ÷ m: a = 0.042 ÷ 0.0050 = 8.4 m/s².',
    stepByStepSolution:
      'Step 1: F = B I l = 0.30 × 2.0 × 0.070 = 0.042 N.\nStep 2: a = F ÷ m = 0.042 ÷ 0.0050 = 8.4 m/s².',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-11',
    subject: 'Physics',
    topic: 'DC Electric Motors & Split-Ring Commutator',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'In a simple DC electric motor, what is the role of the split-ring commutator, and why does the coil temporarily experience zero magnetic force when perpendicular to the field?',
    options: [
      'It reverses current direction in the coil every half turn to keep rotation continuous; when perpendicular, the commutator gap breaks the circuit so current drops to zero',
      'It reverses the permanent magnet poles every half turn; magnetic flux density becomes zero everywhere',
      'It converts DC to AC in the battery; the coil weight stops motion completely',
      'It doubles the supply voltage every rotation; wire resistance becomes infinite'
    ],
    correctAnswer:
      'It reverses current direction in the coil every half turn to keep rotation continuous; when perpendicular, the commutator gap breaks the circuit so current drops to zero',
    explanation:
      'Reversing current every 180° keeps forces on the left and right sides acting in the same rotational sense. At the vertical position, brushes sit across the split-ring gap, briefly cutting current and force, while momentum carries the coil past vertical.',
    stepByStepSolution:
      'Step 1: Split-ring commutator reverses coil current every half-revolution.\nStep 2: Brushes cross the insulating gap in the vertical plane -> zero current -> zero force temporarily.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-12',
    subject: 'Physics',
    topic: 'Fleming’s Left-Hand Rule',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'In Fleming’s Left-Hand Rule, if the First finger (magnetic field) points vertically downward and the seCond finger (conventional current) points North, which direction does the ThuMb (force/motion) point?',
    options: ['West', 'East', 'Upward', 'South'],
    correctAnswer: 'West',
    explanation:
      'Pointing your left index finger straight down (field) and middle finger forward/North (current), your thumb points to the left/West.',
    stepByStepSolution:
      'Step 1: Left hand: First finger = Field (down), seCond finger = Current (North/forward).\nStep 2: Thumb = Thrust/Force points West (to the left).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-13',
    subject: 'Physics',
    topic: 'Pressure in Fluids & Surface Area',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A bottle of oil and vinegar sits upright. The liquid exerts a normal force of 1.50 N on the circular base, creating a pressure of 774 Pa. Calculate the cross-sectional area of the base to 3 significant figures, and state the direction fluid pressure acts on container walls.',
    options: [
      '0.00194 m² (1.94 × 10⁻³ m²); normal (at right angles) to the surface',
      '1,161 m²; downward only',
      '516 m²; parallel to the base',
      '0.00194 m²; upward only'
    ],
    correctAnswer: '0.00194 m² (1.94 × 10⁻³ m²); normal (at right angles) to the surface',
    explanation:
      'Using p = F ÷ A: A = 1.50 ÷ 774 = 0.00193798... ≈ 0.00194 m². Fluid pressure always acts normal (at 90°) to any surface in contact with the fluid.',
    stepByStepSolution:
      'Step 1: A = F ÷ p = 1.50 ÷ 774 = 0.00194 m².\nStep 2: Fluid pressure acts at right angles (normal) to any surface.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-14',
    subject: 'Physics',
    topic: 'Liquid Column Pressure & Upthrust',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'In a bottle containing denser vinegar below less-dense oil, a clove of garlic floats right at the boundary between the vinegar and the oil. Why does the garlic experience an upward resultant force (upthrust) holding it at the boundary?',
    options: [
      'Pressure increases with depth and fluid density, so the denser vinegar below pushes up harder on the bottom of the garlic than the oil pushes down on the top',
      'Oil pulls the garlic upward using magnetic attraction',
      'Pressure in vinegar is always lower than pressure in oil at all depths',
      'Gravity turns off inside immiscible liquid boundaries'
    ],
    correctAnswer:
      'Pressure increases with depth and fluid density, so the denser vinegar below pushes up harder on the bottom of the garlic than the oil pushes down on the top',
    explanation:
      'From p = h ρ g, pressure at the bottom of the submerged garlic in high-density vinegar exceeds the pressure on top in lower-density oil, creating a net upward upthrust equal to its weight.',
    stepByStepSolution:
      'Step 1: Bottom of garlic is deeper and in higher-density vinegar (p = h ρ g).\nStep 2: Greater pressure underneath than on top creates net upward upthrust balancing weight.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-15',
    subject: 'Physics',
    topic: 'Transformers: Core Material & Voltage Ratio',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A step-up transformer has 345 turns on its primary coil and 6,000 turns on its secondary coil connected to a 400,000 V grid line. Why is the transformer core made of iron, and what is the primary coil potential difference?',
    options: [
      'Iron is easily magnetised (magnetically soft); primary p.d. = 23,000 V',
      'Iron is an electrical insulator; primary p.d. = 6,956,522 V',
      'Iron retains permanent magnetism forever; primary p.d. = 23,000 V',
      'Iron conducts current directly between coils; primary p.d. = 40,000 V'
    ],
    correctAnswer: 'Iron is easily magnetised (magnetically soft); primary p.d. = 23,000 V',
    explanation:
      'Iron is magnetically soft, magnetising and demagnetising easily to channel alternating flux. Using Vp / Vs = np / ns: Vp = (345 / 6,000) × 400,000 = 23,000 V.',
    stepByStepSolution:
      'Step 1: Iron core concentrates alternating magnetic field easily.\nStep 2: Vp = (345 ÷ 6,000) × 400,000 = 23,000 V.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-16',
    subject: 'Physics',
    topic: 'Electromagnetic Induction in Transformers',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'Explain how an alternating potential difference across the primary coil of a transformer induces an alternating potential difference across the secondary coil.',
    options: [
      'Alternating current in the primary produces a changing magnetic field in the iron core, which cuts the secondary coil and induces an alternating p.d. across it',
      'Electrons jump through the insulated iron core directly into the secondary wire',
      'Direct current heats the core so the secondary coil expands and generates charge',
      'The secondary coil rotates mechanically inside the stationary iron core'
    ],
    correctAnswer:
      'Alternating current in the primary produces a changing magnetic field in the iron core, which cuts the secondary coil and induces an alternating p.d. across it',
    explanation:
      'AC in the primary creates an alternating magnetic field inside the laminated soft-iron core. This constantly changing magnetic field passes through the secondary turns, inducing an alternating potential difference via the generator effect.',
    stepByStepSolution:
      'Step 1: AC in primary -> alternating magnetic field in iron core.\nStep 2: Changing magnetic field through secondary coil induces an alternating p.d.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-17',
    subject: 'Physics',
    topic: 'Transformer Power Conservation',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An ideal 100% efficient transformer steps potential difference up from 23,000 V to 400,000 V. If the secondary current delivered to the transmission cables is 575 A, calculate the current in the primary coil.',
    options: ['10,000 A', '33.1 A', '575 A', '2,500 A'],
    correctAnswer: '10,000 A',
    explanation:
      'Using Vp × Ip = Vs × Is: 23,000 × Ip = 400,000 × 575 = 230,000,000 -> Ip = 230,000,000 ÷ 23,000 = 10,000 A.',
    stepByStepSolution:
      'Step 1: Vp Ip = Vs Is.\nStep 2: Ip = (400,000 × 575) ÷ 23,000 = 10,000 A.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Magnetism', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-18',
    subject: 'Physics',
    topic: 'Liquid Column Pressure Calculation',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Calculate the pressure due to a column of water 12 m deep, given water density = 1,000 kg/m³ and gravitational field strength g = 9.8 N/kg.',
    options: ['117,600 Pa', '12,000 Pa', '816.7 Pa', '9,800 Pa'],
    correctAnswer: '117,600 Pa',
    explanation: 'Using p = h × ρ × g: p = 12 × 1,000 × 9.8 = 117,600 Pa.',
    stepByStepSolution:
      'Step 1: Recall p = h ρ g.\nStep 2: p = 12 × 1000 × 9.8 = 117,600 Pa.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-19',
    subject: 'Physics',
    topic: 'Momentum Conservation in Recoil & Collisions',
    difficulty: 'Hard',
    educationLevel: 'GCSE',
    questionText:
      'A 4.0 kg trolley moving right at 3.0 m/s collides and sticks to an initially stationary 2.0 kg trolley. Assuming no external resistive forces, calculate their combined velocity after the collision.',
    options: ['2.0 m/s to the right', '1.5 m/s to the right', '4.0 m/s to the right', '6.0 m/s to the right'],
    correctAnswer: '2.0 m/s to the right',
    explanation:
      'Total initial momentum = (4.0 × 3.0) + (2.0 × 0) = 12 kg·m/s. Combined mass = 4.0 + 2.0 = 6.0 kg. Final velocity = 12 ÷ 6.0 = 2.0 m/s.',
    stepByStepSolution:
      'Step 1: p_before = 4.0 × 3.0 = 12 kg·m/s.\nStep 2: p_after = (4.0 + 2.0) × v = 12 -> v = 2.0 m/s.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-20',
    subject: 'Physics',
    topic: 'Convex & Concave Lens Ray Diagrams',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'An object is placed further than twice the focal length (beyond 2F) in front of a convex lens. Describe the properties of the image formed.',
    options: [
      'Real, inverted, and diminished (smaller than the object)',
      'Virtual, upright, and magnified',
      'Real, upright, and same size as the object',
      'Virtual, inverted, and diminished'
    ],
    correctAnswer: 'Real, inverted, and diminished (smaller than the object)',
    explanation:
      'For an object placed beyond 2F of a converging (convex) lens, rays cross between F and 2F on the far side to form a real, inverted, diminished image (as in a camera or human eye).',
    stepByStepSolution:
      'Step 1: Object > 2F -> image lies between F and 2F.\nStep 2: Image is real (rays cross), upside down (inverted), and smaller (diminished).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-21',
    subject: 'Physics',
    topic: 'Velocity–Time Graphs & Distance Travelled',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'On a velocity–time graph, how do you determine the instantaneous acceleration at a curved section and the total distance travelled?',
    options: [
      'Acceleration equals the gradient of a tangent drawn to the curve; distance travelled equals the total area under the graph',
      'Acceleration equals the area under the curve; distance equals the y-intercept',
      'Acceleration equals velocity multiplied by time; distance equals the gradient',
      'Both acceleration and distance are given by the peak vertical coordinate'
    ],
    correctAnswer:
      'Acceleration equals the gradient of a tangent drawn to the curve; distance travelled equals the total area under the graph',
    explanation:
      'The gradient Δv/Δt of a velocity–time graph gives acceleration (using a tangent on curved sections), and the area enclosed beneath the velocity–time line represents displacement/distance travelled.',
    stepByStepSolution:
      'Step 1: Gradient of tangent = acceleration.\nStep 2: Area under velocity–time graph = distance travelled.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-22',
    subject: 'Physics',
    topic: 'Sound Waves, Ear & Ultrasound',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'Ultrasound waves (frequency > 20,000 Hz) travel at 1,500 m/s through soft tissue and reflect off a boundary inside a patient. If the reflected echo returns 0.00012 s after transmission, how deep is the boundary?',
    options: ['0.090 m (9.0 cm)', '0.180 m (18.0 cm)', '0.045 m (4.5 cm)', '0.360 m (36.0 cm)'],
    correctAnswer: '0.090 m (9.0 cm)',
    explanation:
      'Total round-trip distance = v × t = 1,500 × 0.00012 = 0.180 m. Since the pulse travelled down and back up, the boundary depth is half = 0.180 ÷ 2 = 0.090 m (9.0 cm).',
    stepByStepSolution:
      'Step 1: Total distance = 1500 × 0.00012 = 0.180 m.\nStep 2: One-way depth = 0.180 ÷ 2 = 0.090 m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-23',
    subject: 'Physics',
    topic: 'Big Bang Model & CMBR Evidence',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'In addition to galactic red-shift, what other key astronomical observation supports the Big Bang theory of an initially very hot, dense universe?',
    options: [
      'Cosmic Microwave Background Radiation (CMBR) detected uniformly from all directions in space',
      'All planets in our Solar System having identical surface temperatures',
      'Solar eclipses occurring every twelve months',
      'Comets burning fossil fuels as they approach the Sun'
    ],
    correctAnswer: 'Cosmic Microwave Background Radiation (CMBR) detected uniformly from all directions in space',
    explanation:
      'Cosmic Microwave Background Radiation (CMBR) is cooled, stretched relic thermal radiation from the hot early universe, strongly supporting the Big Bang over steady-state theories.',
    stepByStepSolution:
      'Step 1: Big Bang evidence 1 = Red-shift of distant galaxies.\nStep 2: Big Bang evidence 2 = Cosmic Microwave Background Radiation (CMBR).',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Space Physics', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-24',
    subject: 'Physics',
    topic: 'Moments, Gears & Levers',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'A small gear wheel with 12 teeth drives a larger gear wheel with 36 teeth. If the small gear turns with a moment of 15 N·m, what moment acts on the larger gear wheel?',
    options: ['45 N·m', '5 N·m', '15 N·m', '540 N·m'],
    correctAnswer: '45 N·m',
    explanation:
      'The larger gear has 3 times the number of teeth (36 ÷ 12 = 3), so its radius is 3 times larger for the same contact force at the teeth, multiplying the turning moment by 3: 15 × 3 = 45 N·m.',
    stepByStepSolution:
      'Step 1: Gear ratio = 36 ÷ 12 = 3.\nStep 2: Output moment = 15 N·m × 3 = 45 N·m.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Forces', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  },
  {
    id: 'aqa-phys-hb-25',
    subject: 'Physics',
    topic: 'Refraction Wavefront Behaviour',
    difficulty: 'Medium',
    educationLevel: 'GCSE',
    questionText:
      'When a light wave crosses diagonally from air into a denser glass block, what happens to its speed, wavelength, and frequency?',
    options: [
      'Speed decreases, wavelength decreases, and frequency stays the same',
      'Speed increases, wavelength increases, and frequency decreases',
      'Speed decreases, wavelength stays the same, and frequency decreases',
      'Speed, wavelength, and frequency all decrease'
    ],
    correctAnswer: 'Speed decreases, wavelength decreases, and frequency stays the same',
    explanation:
      'Light slows down entering optically denser glass; since frequency is determined by the source and stays constant, v = f λ requires wavelength to decrease proportionally.',
    stepByStepSolution:
      'Step 1: Entering denser medium slows light down.\nStep 2: Frequency f is unchanged, so from v = f λ, wavelength λ decreases.',
    sourceType: 'curated_seed',
    approved: true,
    tags: ['GCSE', 'AQA', 'Physics', 'Waves', 'Higher'],
    createdAt: '2026-10-01T00:00:00.000Z'
  }
];
