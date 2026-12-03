import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  Question,
  ExamAttempt,
  PdfDocument,
  ExamDifficultyConfig,
  UserProfile,
  ArcadeStats,
  ArcadeBadgeId,
  ArcadeGameId
} from '../types';
import { SEED_QUESTIONS } from '../data/seedQuestions';
import { createInitialArcadeStats } from '../data/arcadeContent';
import { sanitizeQuestion, normalizeQuestionText } from './questionSanitizer';

const QUESTIONS_COLLECTION = 'questions';
const EXAMS_COLLECTION = 'exam_attempts';
const PDFS_COLLECTION = 'pdf_documents';
const CONFIG_COLLECTION = 'system_config';
const ARCADE_COLLECTION = 'arcade_profiles';

export const DEFAULT_PAST_PAPERS: PdfDocument[] = [
  {
    id: 'pdf-ks2-primary-maths-2025',
    name: 'Primary_KS2_Mathematics_Foundations_Paper_2025.pdf',
    size: 482000,
    uploadedAt: '2026-09-15T10:00:00.000Z',
    extractedCount: 50,
    approvedCount: 50,
    status: 'processed'
  },
  {
    id: 'pdf-gcse-aqa-maths-2025',
    name: 'AQA_GCSE_Higher_Mathematics_Full_Assessment_2025.pdf',
    size: 512000,
    uploadedAt: '2026-09-16T14:30:00.000Z',
    extractedCount: 50,
    approvedCount: 50,
    status: 'processed'
  },
  {
    id: 'pdf-alevel-adult-aptitude-2025',
    name: 'ALevel_And_University_Reasoning_Aptitude_Pack_2025.pdf',
    size: 438000,
    uploadedAt: '2026-09-17T09:15:00.000Z',
    extractedCount: 50,
    approvedCount: 50,
    status: 'processed'
  }
];

// 1. Initialize Seed Data if Question Bank is empty
export async function ensureSeedQuestionsLoaded(): Promise<number> {
  try {
    return SEED_QUESTIONS.length;
  } catch (error) {
    console.error('Error ensuring seed questions in Firestore:', error);
    return 0;
  }
}

// 2. Fetch all approved questions for exams (Combining curated multi-level bank with Firestore)
export async function getApprovedQuestions(subject?: string): Promise<Question[]> {
  const questionMap = new Map<string, Question>();

  // Load curated questions
  for (const q of SEED_QUESTIONS) {
    if (!subject || subject === 'Mixed' || q.subject === subject) {
      const sanitized = sanitizeQuestion({ ...q, difficulty: q.difficulty || 'Medium' });
      questionMap.set(normalizeQuestionText(sanitized.questionText), sanitized);
    }
  }

  try {
    let qRef;
    if (subject && subject !== 'Mixed') {
      qRef = query(
        collection(db, QUESTIONS_COLLECTION),
        where('approved', '==', true),
        where('subject', '==', subject)
      );
    } else {
      qRef = query(
        collection(db, QUESTIONS_COLLECTION),
        where('approved', '==', true)
      );
    }

    const snap = await getDocs(qRef);
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Question;
      const sanitized = sanitizeQuestion({ ...data, id: docSnap.id, difficulty: data.difficulty || 'Medium' });
      questionMap.set(normalizeQuestionText(sanitized.questionText), sanitized);
    });
  } catch (err) {
    console.warn('Firestore offline or fallback; using comprehensive local question bank:', err);
  }

  return Array.from(questionMap.values());
}

// 3. Fetch all questions for Admin review (combining curated and custom/PDF-extracted)
export async function getAllQuestionsForAdmin(): Promise<Question[]> {
  const questionMap = new Map<string, Question>();

  for (const q of SEED_QUESTIONS) {
    const sanitized = sanitizeQuestion({ ...q, difficulty: q.difficulty || 'Medium' });
    questionMap.set(normalizeQuestionText(sanitized.questionText), sanitized);
  }

  try {
    const snap = await getDocs(collection(db, QUESTIONS_COLLECTION));
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Question;
      const sanitized = sanitizeQuestion({ ...data, id: docSnap.id, difficulty: data.difficulty || 'Medium' });
      questionMap.set(normalizeQuestionText(sanitized.questionText), sanitized);
    });
  } catch (error) {
    console.error('Error getting admin questions from Firestore:', error);
  }

  return Array.from(questionMap.values());
}

// 4. Save question (AI-generated or PDF-extracted or manual)
export async function saveQuestion(questionData: Omit<Question, 'id'>): Promise<Question> {
  const docRef = doc(collection(db, QUESTIONS_COLLECTION));
  const newQ: Question = {
    ...questionData,
    id: docRef.id,
  };
  await setDoc(docRef, newQ);
  return newQ;
}

// 5. Update Question (Edit or Approve/Reject)
export async function updateQuestion(id: string, updates: Partial<Question>): Promise<void> {
  const docRef = doc(db, QUESTIONS_COLLECTION, id);
  await updateDoc(docRef, updates);
}

// 6. Delete Question
export async function deleteQuestion(id: string): Promise<void> {
  const docRef = doc(db, QUESTIONS_COLLECTION, id);
  await deleteDoc(docRef);
}

// 7. Save or Update Active Exam Attempt (Auto-save)
export async function saveExamAttempt(attempt: ExamAttempt): Promise<void> {
  // Local persistence cache backup
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    const list: ExamAttempt[] = rawLocal ? JSON.parse(rawLocal) : [];
    const idx = list.findIndex(e => e.id === attempt.id);
    if (idx >= 0) {
      list[idx] = attempt;
    } else {
      list.unshift(attempt);
    }
    localStorage.setItem('fs_saved_exams', JSON.stringify(list.slice(0, 100)));
  } catch (err) {
    console.warn('LocalStorage save error:', err);
  }

  // Firestore sync
  try {
    const docRef = doc(db, EXAMS_COLLECTION, attempt.id);
    await setDoc(docRef, attempt, { merge: true });
  } catch (err) {
    console.warn('Firestore exam save error (saved to local cache):', err);
  }
}

// 8. Get Active / In-progress exam for a student
export async function getActiveExam(studentId: string): Promise<ExamAttempt | null> {
  try {
    const q = query(
      collection(db, EXAMS_COLLECTION),
      where('studentId', '==', studentId),
      where('status', '==', 'in_progress')
    );
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs[0].data() as ExamAttempt;
    }
  } catch (e) {
    console.error('Error fetching active exam from Firestore:', e);
  }

  // Fallback to local
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    if (rawLocal) {
      const list: ExamAttempt[] = JSON.parse(rawLocal);
      const found = list.find(e => e.studentId === studentId && e.status === 'in_progress');
      if (found) return found;
    }
  } catch {}

  return null;
}

// 9. Get student exam history
export async function getStudentExamHistory(studentId: string): Promise<ExamAttempt[]> {
  const attemptMap = new Map<string, ExamAttempt>();

  // Check local cache
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    if (rawLocal) {
      const list: ExamAttempt[] = JSON.parse(rawLocal);
      list
        .filter(e => (e.studentId === studentId || e.studentEmail === studentId) && e.status === 'completed')
        .forEach(e => attemptMap.set(e.id, e));
    }
  } catch {}

  // Fetch Firestore
  try {
    const q = query(
      collection(db, EXAMS_COLLECTION),
      where('studentId', '==', studentId),
      where('status', '==', 'completed')
    );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data() as ExamAttempt;
      attemptMap.set(data.id, data);
    });
  } catch (e) {
    console.error('Error fetching student exam history:', e);
  }

  const results = Array.from(attemptMap.values());
  results.sort((a, b) => new Date(b.submittedAt || b.startTime).getTime() - new Date(a.submittedAt || a.startTime).getTime());
  return results;
}

// 10. Get all completed exams for Admin stats (Combines registered & guest/unregistered)
export async function getAllCompletedExams(): Promise<ExamAttempt[]> {
  const attemptMap = new Map<string, ExamAttempt>();

  // Check local cache
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    if (rawLocal) {
      const list: ExamAttempt[] = JSON.parse(rawLocal);
      list
        .filter(e => e.status === 'completed')
        .forEach(e => attemptMap.set(e.id, e));
    }
  } catch {}

  // Fetch Firestore
  try {
    const q = query(
      collection(db, EXAMS_COLLECTION),
      where('status', '==', 'completed')
    );
    const snap = await getDocs(q);
    snap.forEach((docSnap) => {
      const data = docSnap.data() as ExamAttempt;
      attemptMap.set(data.id, data);
    });
  } catch (e) {
    console.error('Error fetching admin exam stats:', e);
  }

  const results = Array.from(attemptMap.values());
  results.sort((a, b) => new Date(b.submittedAt || b.startTime).getTime() - new Date(a.submittedAt || a.startTime).getTime());
  return results;
}

// 10b. Get all exam attempts (completed and in-progress) for comprehensive Admin tracking
export async function getAllExamAttempts(): Promise<ExamAttempt[]> {
  const attemptMap = new Map<string, ExamAttempt>();

  // Check local cache
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    if (rawLocal) {
      const list: ExamAttempt[] = JSON.parse(rawLocal);
      list.forEach(e => attemptMap.set(e.id, e));
    }
  } catch {}

  // Fetch Firestore
  try {
    const snap = await getDocs(collection(db, EXAMS_COLLECTION));
    snap.forEach((docSnap) => {
      const data = docSnap.data() as ExamAttempt;
      attemptMap.set(data.id, data);
    });
  } catch (e) {
    console.error('Error fetching all exam attempts from Firestore:', e);
  }

  const results = Array.from(attemptMap.values());
  results.sort((a, b) => new Date(b.submittedAt || b.startTime).getTime() - new Date(a.submittedAt || a.startTime).getTime());
  return results;
}

// 10c. Get all registered students and users from Firestore
export async function getAllRegisteredUsers(): Promise<UserProfile[]> {
  const usersMap = new Map<string, UserProfile>();

  try {
    const snap = await getDocs(collection(db, 'users'));
    snap.forEach((docSnap) => {
      const data = docSnap.data() as UserProfile;
      usersMap.set(data.uid || docSnap.id, {
        ...data,
        uid: data.uid || docSnap.id,
      });
    });
  } catch (e) {
    console.error('Error fetching registered users from Firestore:', e);
  }

  return Array.from(usersMap.values()).sort(
    (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

// 10d. Delete an exam attempt if admin wants to clean up test data
export async function deleteExamAttempt(attemptId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, EXAMS_COLLECTION, attemptId));
  } catch (e) {
    console.warn('Error deleting attempt from Firestore:', e);
  }
  try {
    const rawLocal = localStorage.getItem('fs_saved_exams');
    if (rawLocal) {
      const list: ExamAttempt[] = JSON.parse(rawLocal);
      const filtered = list.filter(e => e.id !== attemptId);
      localStorage.setItem('fs_saved_exams', JSON.stringify(filtered));
    }
  } catch {}
}

// 11. PDF Documents tracker
export async function getPdfDocuments(): Promise<PdfDocument[]> {
  const docMap = new Map<string, PdfDocument>();
  DEFAULT_PAST_PAPERS.forEach(d => docMap.set(d.name, d));

  try {
    const snap = await getDocs(collection(db, PDFS_COLLECTION));
    snap.forEach(d => {
      const data = { id: d.id, ...d.data() } as PdfDocument;
      docMap.set(data.name, data);
    });
  } catch (e) {
    console.error('Error getting PDF documents from Firestore:', e);
  }
  return Array.from(docMap.values());
}

export async function savePdfDocument(docData: Omit<PdfDocument, 'id'>): Promise<PdfDocument> {
  const docRef = doc(collection(db, PDFS_COLLECTION));
  const newPdf: PdfDocument = { ...docData, id: docRef.id };
  await setDoc(docRef, newPdf);
  return newPdf;
}

// 12. Exam settings config (All 50 questions strictly Hard / Grammar School Standard)
export async function getExamConfig(): Promise<ExamDifficultyConfig> {
  const defaultConf: ExamDifficultyConfig = {
    easyCount: 0,
    mediumCount: 0,
    hardCount: 50,
    negativeMarking: false,
  };
  try {
    const docRef = doc(db, CONFIG_COLLECTION, 'exam_settings');
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { ...defaultConf, ...snap.data() } as ExamDifficultyConfig;
    }
    return defaultConf;
  } catch {
    return defaultConf;
  }
}

export async function saveExamConfig(cfg: ExamDifficultyConfig): Promise<void> {
  const docRef = doc(db, CONFIG_COLLECTION, 'exam_settings');
  await setDoc(docRef, cfg, { merge: true });
}

// 13. Play & Learn Arcade profile stats (Firestore for registered users + localStorage for offline/guests)
export function evaluateArcadeBadges(
  stats: ArcadeStats,
  latestGameId?: ArcadeGameId,
  latestScore?: number
): ArcadeBadgeId[] {
  const earned = new Set<ArcadeBadgeId>(stats.unlockedBadges || []);
  if (stats.gamesPlayed >= 1) earned.add('first_run');
  if (stats.bestStreak >= 5) earned.add('streak_5');
  if (stats.bestStreak >= 12) earned.add('streak_12');
  if (stats.totalXp >= 500) earned.add('xp_500');
  if (stats.totalXp >= 2000) earned.add('xp_2000');

  if (latestGameId === 'pair_match' && (latestScore || 0) >= 200) earned.add('speed_matcher');
  if (latestGameId === 'science_hunter' && (latestScore || 0) >= 240) earned.add('science_scout');
  if (latestGameId === 'cipher_breaker' && (latestScore || 0) >= 200) earned.add('cipher_master');
  if (latestGameId === 'survival_ladder' && (latestScore || 0) >= 300) earned.add('survivor_tier3');
  if (latestGameId === 'starlight_flight_3d' && (latestScore || 0) >= 300) earned.add('starlight_ace');

  if ((stats.highScores.pair_match || 0) >= 200) earned.add('speed_matcher');
  if ((stats.highScores.science_hunter || 0) >= 240) earned.add('science_scout');
  if ((stats.highScores.cipher_breaker || 0) >= 200) earned.add('cipher_master');
  if ((stats.highScores.survival_ladder || 0) >= 300) earned.add('survivor_tier3');
  if ((stats.highScores.starlight_flight_3d || 0) >= 300) earned.add('starlight_ace');

  return Array.from(earned);
}

export async function getArcadeStats(uid: string, isRegistered: boolean): Promise<ArcadeStats> {
  const localKey = `fs_arcade_stats_${uid}`;
  let localStats: ArcadeStats = createInitialArcadeStats(uid);

  try {
    const raw = localStorage.getItem(localKey);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ArcadeStats>;
      localStats = {
        ...createInitialArcadeStats(uid),
        ...parsed,
        uid,
        highScores: {
          ...createInitialArcadeStats(uid).highScores,
          ...(parsed.highScores || {})
        },
        unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
        recentMissed: Array.isArray(parsed.recentMissed) ? parsed.recentMissed : []
      };
    }
  } catch {
    // ignore corrupted local storage
  }

  if (isRegistered) {
    try {
      const docRef = doc(db, ARCADE_COLLECTION, uid);
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        const remote = snap.data() as Partial<ArcadeStats>;
        const merged: ArcadeStats = {
          uid,
          totalXp: Math.max(localStats.totalXp, remote.totalXp || 0),
          gamesPlayed: Math.max(localStats.gamesPlayed, remote.gamesPlayed || 0),
          bestStreak: Math.max(localStats.bestStreak, remote.bestStreak || 0),
          highScores: {
            starlight_flight_3d: Math.max(localStats.highScores.starlight_flight_3d || 0, remote.highScores?.starlight_flight_3d || 0),
            streak_sprint: Math.max(localStats.highScores.streak_sprint, remote.highScores?.streak_sprint || 0),
            pair_match: Math.max(localStats.highScores.pair_match, remote.highScores?.pair_match || 0),
            science_hunter: Math.max(localStats.highScores.science_hunter, remote.highScores?.science_hunter || 0),
            survival_ladder: Math.max(localStats.highScores.survival_ladder, remote.highScores?.survival_ladder || 0),
            cipher_breaker: Math.max(localStats.highScores.cipher_breaker, remote.highScores?.cipher_breaker || 0)
          },
          unlockedBadges: Array.from(
            new Set([
              ...(localStats.unlockedBadges || []),
              ...(Array.isArray(remote.unlockedBadges) ? remote.unlockedBadges : [])
            ])
          ),
          lastPlayedAt: remote.lastPlayedAt || localStats.lastPlayedAt,
          recentMissed:
            (localStats.recentMissed?.length || 0) >= (remote.recentMissed?.length || 0)
              ? localStats.recentMissed
              : remote.recentMissed || []
        };
        return merged;
      }
    } catch (e) {
      console.warn('Firestore arcade stats fallback to local cache:', e);
    }
  }

  return localStats;
}

export async function saveArcadeStats(stats: ArcadeStats, isRegistered: boolean): Promise<void> {
  const localKey = `fs_arcade_stats_${stats.uid}`;
  const trimmedMissed = (stats.recentMissed || []).slice(0, 20);
  const cleanPayload: ArcadeStats = {
    uid: stats.uid,
    totalXp: stats.totalXp,
    gamesPlayed: stats.gamesPlayed,
    bestStreak: stats.bestStreak,
    highScores: stats.highScores,
    unlockedBadges: stats.unlockedBadges,
    lastPlayedAt: stats.lastPlayedAt || new Date().toISOString(),
    recentMissed: trimmedMissed.map(item => ({
      id: item.id,
      gameId: item.gameId,
      subject: item.subject,
      topic: item.topic,
      prompt: item.prompt,
      userAnswer: item.userAnswer,
      correctAnswer: item.correctAnswer,
      explanation: item.explanation
    }))
  };

  try {
    localStorage.setItem(localKey, JSON.stringify({ ...stats, recentMissed: trimmedMissed }));
  } catch (err) {
    console.warn('LocalStorage arcade save error:', err);
  }

  if (isRegistered) {
    try {
      const docRef = doc(db, ARCADE_COLLECTION, stats.uid);
      await setDoc(docRef, cleanPayload, { merge: true });
    } catch (err) {
      console.warn('Firestore arcade save warning (saved locally):', err);
    }
  }
}

