import { DifficultyLevel, Question, SubjectType } from '../../types';
import { SEED_QUESTIONS } from '../../data/seedQuestions';
import {
  doesQuestionMatchLevel,
  generateLevelProceduralQuestion,
  normalizeLevelKey,
  shuffleArray
} from '../../services/examEngine';
import { normalizeQuestionText, sanitizeQuestion } from '../../services/questionSanitizer';

export type ArcadeSubjectFilter = SubjectType | 'All';

const PAST_PAPER_LEAK_RE = /(june\s*202\d|nov\s*202\d|8463\/|8462\/|8300\/|mark scheme|past paper|aqa official paper)/i;

function isCleanArcadeQuestion(q: Question): boolean {
  if (!q || !q.questionText || !q.correctAnswer) return false;
  if (q.sourceType === 'past_paper') return false;
  if (
    PAST_PAPER_LEAK_RE.test(q.questionText) ||
    PAST_PAPER_LEAK_RE.test(q.topic || '') ||
    PAST_PAPER_LEAK_RE.test(q.explanation || '')
  ) {
    return false;
  }
  // Keep arcade prompts snappy (under 320 chars so rapid-fire modes stay crisp)
  return q.questionText.length <= 340;
}

export function buildArcadeQuestionDeck(options: {
  subject: ArcadeSubjectFilter;
  schoolLevel: string;
  count?: number;
  difficulty?: DifficultyLevel;
}): Question[] {
  const { subject, schoolLevel, count = 40, difficulty } = options;
  const levelKey = normalizeLevelKey(schoolLevel);
  const subjectsToUse: SubjectType[] =
    subject === 'All'
      ? ['Mathematics', 'English', 'Verbal Reasoning', 'Chemistry', 'Physics']
      : [subject];

  const seen = new Set<string>();
  const matchedPool: Question[] = [];
  const fallbackPool: Question[] = [];

  for (const rawQ of SEED_QUESTIONS) {
    if (!subjectsToUse.includes(rawQ.subject)) continue;
    if (!isCleanArcadeQuestion(rawQ)) continue;
    if (difficulty && rawQ.difficulty !== difficulty) continue;

    const cleanQ = sanitizeQuestion(rawQ);
    const key = normalizeQuestionText(cleanQ.questionText);
    if (seen.has(key)) continue;
    seen.add(key);

    if (doesQuestionMatchLevel(cleanQ, schoolLevel)) {
      matchedPool.push(cleanQ);
    } else {
      fallbackPool.push(cleanQ);
    }
  }

  const deck: Question[] = [...shuffleArray(matchedPool)];
  let procCounter = 1;

  // Supplement with crisp procedural questions matched to subject & stage
  while (deck.length < count && procCounter <= 80) {
    const subj = subjectsToUse[(procCounter - 1) % subjectsToUse.length];
    const generated = sanitizeQuestion(
      generateLevelProceduralQuestion(subj, procCounter + 10, levelKey)
    );
    if (!difficulty || generated.difficulty === difficulty) {
      const key = normalizeQuestionText(generated.questionText);
      if (!seen.has(key)) {
        seen.add(key);
        deck.push(generated);
      }
    }
    procCounter++;
  }

  if (deck.length < count) {
    for (const q of shuffleArray(fallbackPool)) {
      deck.push(q);
      if (deck.length >= count) break;
    }
  }

  return deck.slice(0, count);
}
