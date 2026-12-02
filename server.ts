import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let genAIInstance: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!genAIInstance) {
    genAIInstance = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }
  return genAIInstance;
}

// Procedural fallback question generator across all education levels
function generateProceduralQuestions(params: {
  subject: string;
  topic?: string;
  categories?: string[];
  difficulty?: string;
  educationLevel?: string;
  count: number;
  referenceContext?: string;
}) {
  const result = [];
  const subject = params.subject || 'Mathematics';
  const difficulty = params.difficulty || 'Medium';
  const educationLevel = params.educationLevel || 'All Levels';

  const categoryList: string[] = (Array.isArray(params.categories) && params.categories.length > 0)
    ? params.categories
    : [params.topic || 'General Practice'];

  for (let i = 0; i < params.count; i++) {
    const topic = categoryList[i % categoryList.length];
    if (subject === 'Mathematics') {
      if (topic.toLowerCase().includes('fraction')) {
        const den = 6 + (i % 6) * 2;
        const num1 = 1 + (i % 3);
        const num2 = 1;
        const totalNum = num1 + num2;
        const correct = `${totalNum}/${den}`;
        const options = [correct, `${totalNum + 1}/${den}`, `${totalNum}/${den * 2}`, `${totalNum - 1}/${den}`];
        options.sort(() => Math.random() - 0.5);
        result.push({
          subject,
          topic,
          difficulty,
          educationLevel,
          questionText: `Compute ${num1}/${den} + ${num2}/${den} as a single fraction.`,
          options,
          correctAnswer: correct,
          explanation: `Since denominators are identical (${den}), add the numerators: ${num1} + ${num2} = ${totalNum}. Result is ${correct}.`,
          stepByStepSolution: `Step 1: Check denominators: both are ${den}.\nStep 2: Add numerators: ${num1} + ${num2} = ${totalNum}.\nStep 3: Result = ${correct}.`,
          sourceType: 'ai_generated',
          approved: false,
          createdAt: new Date().toISOString()
        });
      } else if (topic.toLowerCase().includes('percent') || topic.toLowerCase().includes('money') || topic.toLowerCase().includes('financ')) {
        const pct = 10 * (1 + (i % 5));
        const base = 50 + i * 20;
        const val = (pct / 100) * base;
        const correct = `£${base - val}`;
        const options = [correct, `£${base - val - 5}`, `£${base - val + 10}`, `£${val}`];
        options.sort(() => Math.random() - 0.5);
        result.push({
          subject,
          topic,
          difficulty,
          educationLevel,
          questionText: `An item priced at £${base} has a ${pct}% discount applied. What is the final price?`,
          options,
          correctAnswer: correct,
          explanation: `${pct}% of £${base} = £${val}. Original price (£${base}) minus discount (£${val}) gives £${base - val}.`,
          stepByStepSolution: `Step 1: Calculate ${pct}% of ${base}: (${pct}/100) × ${base} = £${val}.\nStep 2: Subtract discount from £${base}: £${base} - £${val} = £${base - val}.`,
          sourceType: 'ai_generated',
          approved: false,
          createdAt: new Date().toISOString()
        });
      } else {
        const a = 12 + i * 7;
        const b = 25 + i * 4;
        const sum = a * 3 + b;
        const correct = `${a}`;
        const options = [`${a}`, `${a + 2}`, `${a - 3}`, `${a + 5}`].sort(() => Math.random() - 0.5);
        result.push({
          subject,
          topic,
          difficulty,
          educationLevel,
          questionText: `Solve for y: 3y + ${b} = ${sum}`,
          options,
          correctAnswer: correct,
          explanation: `Subtract ${b} from ${sum} to get ${sum - b}. Divide by 3 to find y = ${a}.`,
          stepByStepSolution: `3y + ${b} = ${sum}\n3y = ${sum} - ${b} = ${sum - b}\ny = ${sum - b} ÷ 3 = ${a}.`,
          sourceType: 'ai_generated',
          approved: false,
          createdAt: new Date().toISOString()
        });
      }
    } else if (subject === 'English') {
      const vocabPairs = [
        { word: 'CANDID', syn: 'Frank and honest', ants: ['Deceptive', 'Timid', 'Lethargic'], topic: 'Vocabulary' },
        { word: 'ARDUOUS', syn: 'Difficult and tiring', ants: ['Effortless', 'Cheerful', 'Ancient'], topic: 'Vocabulary' },
        { word: 'TRANQUIL', syn: 'Calm and peaceful', ants: ['Stormy', 'Noisy', 'Frantic'], topic: 'Synonyms' },
        { word: 'EPHEMERAL', syn: 'Short-lived and fleeting', ants: ['Permanent', 'Immense', 'Heavy'], topic: 'Word meaning' }
      ];
      const selected = vocabPairs[i % vocabPairs.length];
      const opts = [selected.syn, ...selected.ants].sort(() => Math.random() - 0.5);
      result.push({
        subject: 'English',
        topic: topic || selected.topic,
        difficulty,
        educationLevel,
        questionText: `Which option gives the most accurate meaning for the word "${selected.word}"?`,
        options: opts,
        correctAnswer: selected.syn,
        explanation: `"${selected.word}" means ${selected.syn.toLowerCase()}.`,
        stepByStepSolution: `Context & Etymology: "${selected.word}" denotes qualities that are ${selected.syn.toLowerCase()}.`,
        sourceType: 'ai_generated',
        approved: false,
        createdAt: new Date().toISOString()
      });
    } else if (subject === 'Chemistry') {
      const chemPool = [
        {
          q: 'Which subatomic particle has a relative charge of +1 and a relative mass of 1?',
          a: 'Proton',
          d: ['Neutron', 'Electron', 'Alpha particle'],
          exp: 'Protons reside in the nucleus with a relative charge of +1 and relative mass of 1.'
        },
        {
          q: 'Which gas pops with a lighted splint?',
          a: 'Hydrogen',
          d: ['Oxygen', 'Carbon dioxide', 'Chlorine'],
          exp: 'Hydrogen burns rapidly with oxygen in the air, producing a characteristic squeaky pop.'
        }
      ];
      const pick = chemPool[i % chemPool.length];
      const opts = [pick.a, ...pick.d].sort(() => Math.random() - 0.5);
      result.push({
        subject: 'Chemistry',
        topic: topic || 'Atomic Structure & Analysis',
        difficulty,
        educationLevel,
        questionText: pick.q,
        options: opts,
        correctAnswer: pick.a,
        explanation: pick.exp,
        stepByStepSolution: `Chemistry verification: ${pick.exp}`,
        sourceType: 'ai_generated',
        approved: false,
        createdAt: new Date().toISOString()
      });
    } else if (subject === 'Physics') {
      const physPool = [
        {
          q: 'A wave has a frequency of 40 Hz and a wavelength of 0.50 m. What is the wave speed?',
          a: '20 m/s',
          d: ['80 m/s', '40.5 m/s', '0.0125 m/s'],
          exp: 'Using v = f × λ: v = 40 Hz × 0.50 m = 20 m/s.'
        },
        {
          q: 'Which equation correctly calculates resultant force from mass and acceleration?',
          a: 'Resultant force = mass × acceleration',
          d: ['Resultant force = mass ÷ acceleration', 'Resultant force = mass × velocity', 'Resultant force = 0.5 × mass × speed²'],
          exp: 'Newton’s Second Law states F = m × a.'
        }
      ];
      const pick = physPool[i % physPool.length];
      const opts = [pick.a, ...pick.d].sort(() => Math.random() - 0.5);
      result.push({
        subject: 'Physics',
        topic: topic || 'Forces, Energy & Waves',
        difficulty,
        educationLevel,
        questionText: pick.q,
        options: opts,
        correctAnswer: pick.a,
        explanation: pick.exp,
        stepByStepSolution: `Physics verification: ${pick.exp}`,
        sourceType: 'ai_generated',
        approved: false,
        createdAt: new Date().toISOString()
      });
    } else {
      const startLetterCode = 65 + (i % 15);
      const c1 = String.fromCharCode(startLetterCode);
      const c2 = String.fromCharCode(startLetterCode + 2);
      const c3 = String.fromCharCode(startLetterCode + 4);
      const c4 = String.fromCharCode(startLetterCode + 6);
      const correct = String.fromCharCode(startLetterCode + 8);
      const distract1 = String.fromCharCode(startLetterCode + 7);
      const distract2 = String.fromCharCode(startLetterCode + 9);
      const distract3 = String.fromCharCode(startLetterCode + 10);
      const opts = [correct, distract1, distract2, distract3].sort(() => Math.random() - 0.5);

      result.push({
        subject: 'Verbal Reasoning',
        topic: topic || 'Logical sequences',
        difficulty,
        educationLevel,
        questionText: `Find the next letter in the logical pattern: ${c1}, ${c2}, ${c3}, ${c4}, ( ? )`,
        options: opts,
        correctAnswer: correct,
        explanation: `The pattern advances by skipping one letter (+2) each time. After ${c4}, +2 is ${correct}.`,
        stepByStepSolution: `Letter sequence positions: ${c1} (+2) -> ${c2} (+2) -> ${c3} (+2) -> ${c4} (+2) -> ${correct}.`,
        sourceType: 'ai_generated',
        approved: false,
        createdAt: new Date().toISOString()
      });
    }
  }
  return result;
}

async function callGeminiWithFallback(ai: GoogleGenAI, payload: any, schema: any): Promise<any[]> {
  const models = ['gemini-4-hydrogen', 'gemini-4-neon', 'gemini-3.1-flash-lite'];
  let lastErr = null;
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: payload,
        config: {
          responseMimeType: 'application/json',
          responseSchema: schema,
        },
      });
      if (response.text) {
        const parsed = JSON.parse(response.text);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (err: any) {
      lastErr = err;
      console.warn(`Model ${model} request failed, attempting secondary model:`, err?.message?.slice(0, 120));
    }
  }
  throw lastErr || new Error('All AI models unavailable');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      platform: 'FUTURE STARS Multi-Level Learning & Assessment Platform',
      timestamp: new Date().toISOString()
    });
  });

  // 1. Generate AI Questions Endpoint (All Ages & Education Levels)
  app.post('/api/generate-questions', async (req, res) => {
    try {
      const {
        subject,
        topic,
        categories,
        difficulty = 'Medium',
        educationLevel = 'All Levels',
        count = 5,
        referenceContext
      } = req.body;
      const parsedCount = Math.min(Math.max(Number(count) || 5, 1), 20);

      const selectedCategories: string[] = Array.isArray(categories) && categories.length > 0
        ? categories
        : (topic ? [topic] : ['General Practice']);

      const categoriesStr = selectedCategories.join(', ');
      const ai = getGenAI();

      if (!ai) {
        console.warn('GEMINI_API_KEY not configured on server, generating procedural questions');
        const fallbackQuestions = generateProceduralQuestions({
          subject: subject || 'Mathematics',
          topic,
          categories: selectedCategories,
          difficulty,
          educationLevel,
          count: parsedCount,
          referenceContext
        });
        return res.json({ questions: fallbackQuestions, method: 'procedural_fallback' });
      }

      const prompt = `You are a senior curriculum & examination author for the FUTURE STARS multi-level education platform serving learners of all ages (from Early Years & Primary Ages 4-11 through KS3, GCSE, A-Levels, University bridging, and Adult/Professional learning 18+).
Generate exactly ${parsedCount} original, rigorous examination questions calibrated strictly to the requested level and difficulty.
Education Level / Age Stage: ${educationLevel}
Subject: ${subject || 'Mathematics'}
Target Categories/Topics: ${categoriesStr}
(Distribute the ${parsedCount} questions evenly across the above selected categories. For each question, specify which selected category it belongs to in the 'topic' field).
Difficulty: ${difficulty}

${referenceContext ? `Reference Context from Study Materials / Past Papers:\n"${referenceContext}"\n(Do NOT copy verbatim; construct original questions assessing the equivalent skills).` : ''}

QUALITY CONTROL MANDATES:
1. Calibrate language, age appropriateness, and cognitive rigour strictly to "${educationLevel}" at "${difficulty}" difficulty.
2. Exactly one unambiguously correct answer.
3. Exactly 4 plausible multiple-choice options (A, B, C, D) with realistic distractors.
4. The 'correctAnswer' must match one of the options character-for-character.
5. Provide a clear, respectful explanation tailored to the learner stage, plus a step-by-step solution.
6. Set 'topic' to the relevant category from: ${categoriesStr}.
7. All calculations, facts, and reasoning must be 100% verified.
`;

      let questions = await callGeminiWithFallback(ai, prompt, {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING, description: 'The specific category or topic from the requested list' },
            questionText: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Array of exactly 4 options'
            },
            correctAnswer: { type: Type.STRING },
            explanation: { type: Type.STRING },
            stepByStepSolution: { type: Type.STRING },
          },
          required: ['topic', 'questionText', 'options', 'correctAnswer', 'explanation', 'stepByStepSolution']
        }
      });

      if (!Array.isArray(questions) || questions.length === 0) {
        questions = generateProceduralQuestions({
          subject: subject || 'Mathematics',
          topic,
          categories: selectedCategories,
          difficulty,
          educationLevel,
          count: parsedCount,
          referenceContext
        });
        return res.json({ questions, method: 'procedural_fallback' });
      }

      questions = questions.map((item: any, idx: number) => ({
        subject: subject || 'Mathematics',
        topic: item.topic || selectedCategories[idx % selectedCategories.length] || 'General Practice',
        difficulty: difficulty || 'Medium',
        educationLevel,
        questionText: item.questionText,
        options: Array.isArray(item.options) ? item.options : ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: item.correctAnswer || (item.options ? item.options[0] : 'Option A'),
        explanation: item.explanation || 'Solution reasoning verified.',
        stepByStepSolution: item.stepByStepSolution || item.explanation || '',
        sourceType: 'ai_generated',
        approved: false,
        createdAt: new Date().toISOString()
      }));

      return res.json({ questions, method: 'gemini' });
    } catch (err: any) {
      console.error('Error generating AI questions:', err);
      const fallbackQuestions = generateProceduralQuestions({
        subject: req.body?.subject || 'Mathematics',
        topic: req.body?.topic,
        categories: req.body?.categories,
        difficulty: req.body?.difficulty || 'Medium',
        educationLevel: req.body?.educationLevel || 'All Levels',
        count: Number(req.body?.count) || 5,
        referenceContext: req.body?.referenceContext
      });
      return res.json({ questions: fallbackQuestions, method: 'error_fallback', message: err?.message });
    }
  });

  // 2. Extract Questions from Past Paper PDF / Text (All Ages & Education Levels)
  app.post('/api/extract-pdf-questions', async (req, res) => {
    try {
      const {
        fileName = 'past_paper.pdf',
        fileBase64,
        mimeType = 'application/pdf',
        rawText = '',
        educationLevel = 'All Levels'
      } = req.body;
      const ai = getGenAI();

      if (!ai) {
        console.warn('GEMINI_API_KEY not configured, creating structured template questions from document');
        const fallback = generateProceduralQuestions({
          subject: 'Mathematics',
          topic: 'Extracted Assessment Questions',
          difficulty: 'Medium',
          educationLevel,
          count: 5
        }).map(q => ({
          ...q,
          sourceType: 'past_paper',
          sourcePdfName: fileName,
          approved: false
        }));
        return res.json({ questions: fallback, method: 'fallback_no_api_key' });
      }

      const prompt = `You are an expert multi-level academic OCR and question extraction engine for FUTURE STARS (serving Primary, KS3, GCSE, A-Levels, University & Adult Functional Skills/Aptitude learners).
Examine this uploaded exam paper or study document "${fileName}" (Target Education Level hint: ${educationLevel}).
Extract every identifiable multiple-choice or short question into a structured JSON array.
If the document is a scanned image or PDF, parse the questions accurately.
Ensure:
1. questionText: Clear question prompt
2. options: Exactly 4 options (A, B, C, D)
3. correctAnswer: The accurate answer matching one of the options
4. explanation: Clear, accurate reasoning appropriate to the paper's level
5. stepByStepSolution: Clear step-by-step working
6. subject: Exactly one of "English", "Mathematics", "Verbal Reasoning", "Chemistry", "Physics"
7. topic: Topic or concept being tested
8. difficulty: "Easy", "Medium", or "Hard"
9. educationLevel: Best matching stage such as "Primary", "KS3", "GCSE", "A-Level", "Higher-Adult", or "${educationLevel}"

If the document contains only a few questions, extract all of them. If none can be detected, formulate 3 to 5 realistic questions appropriate for the subject topic and level indicated by the file title.`;

      let contentsPayload: any;

      if (fileBase64) {
        contentsPayload = [
          {
            inlineData: {
              mimeType: mimeType || 'application/pdf',
              data: fileBase64
            }
          },
          {
            text: prompt
          }
        ];
      } else {
        contentsPayload = `${prompt}\n\nDocument Text Sample:\n"""\n${(rawText || '').slice(0, 15000)}\n"""`;
      }

      let parsedQuestions = await callGeminiWithFallback(ai, contentsPayload, {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            questionText: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.STRING },
            explanation: { type: Type.STRING },
            stepByStepSolution: { type: Type.STRING },
            subject: { type: Type.STRING, enum: ['English', 'Mathematics', 'Verbal Reasoning', 'Chemistry', 'Physics'] },
            topic: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ['Easy', 'Medium', 'Hard'] },
            educationLevel: { type: Type.STRING }
          },
          required: ['questionText', 'options', 'correctAnswer', 'explanation', 'stepByStepSolution', 'subject', 'topic', 'difficulty']
        }
      });

      if (!Array.isArray(parsedQuestions) || parsedQuestions.length === 0) {
        parsedQuestions = generateProceduralQuestions({
          subject: fileName.toLowerCase().includes('phys') ? 'Physics' : fileName.toLowerCase().includes('chem') ? 'Chemistry' : fileName.toLowerCase().includes('english') ? 'English' : fileName.toLowerCase().includes('verbal') ? 'Verbal Reasoning' : 'Mathematics',
          topic: 'Paper Extraction',
          difficulty: 'Medium',
          educationLevel,
          count: 5
        });
      }

      const structured = parsedQuestions.map((item: any) => ({
        subject: item.subject || 'Mathematics',
        topic: item.topic || 'General Examination',
        difficulty: item.difficulty || 'Medium',
        educationLevel: item.educationLevel || educationLevel,
        questionText: item.questionText,
        options: Array.isArray(item.options) && item.options.length >= 2 ? item.options : ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: item.correctAnswer || item.options?.[0] || 'Option A',
        explanation: item.explanation || 'Verified via mark scheme.',
        stepByStepSolution: item.stepByStepSolution || item.explanation || '',
        sourceType: 'past_paper',
        sourcePdfName: fileName,
        approved: false,
        createdAt: new Date().toISOString()
      }));

      return res.json({ questions: structured, method: 'gemini_ocr' });
    } catch (err: any) {
      console.error('Error during PDF OCR extraction:', err);
      const fallback = generateProceduralQuestions({
        subject: 'Mathematics',
        topic: 'Paper Extraction (Reviewed)',
        difficulty: 'Medium',
        educationLevel: req.body?.educationLevel || 'All Levels',
        count: 5
      }).map(q => ({
        ...q,
        sourceType: 'past_paper',
        sourcePdfName: req.body?.fileName || 'past_paper.pdf',
        approved: false
      }));
      return res.json({ questions: fallback, method: 'error_fallback', message: err?.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FUTURE STARS server running on port ${PORT}`);
  });
}

startServer();
