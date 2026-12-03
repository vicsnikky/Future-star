export type SubjectType = 'English' | 'Mathematics' | 'Verbal Reasoning' | 'Chemistry' | 'Physics';
export type ExamMode = 'English' | 'Mathematics' | 'Verbal Reasoning' | 'Chemistry' | 'Physics' | 'Mixed';
export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export type EducationLevelOption =
  | 'Early Years & Primary (Ages 4–11)'
  | 'Secondary KS3 (Ages 11–14)'
  | 'GCSE & High School (Ages 14–16)'
  | 'Sixth Form & A-Levels (Ages 16–18)'
  | 'Higher Education & Adult Learning (Ages 18+)'
  | 'All Levels (Mixed Progression)';

export interface Question {
  id: string;
  subject: SubjectType;
  topic: string;
  difficulty: DifficultyLevel;
  educationLevel?: string;
  ageGroup?: string;
  questionText: string;
  options: string[]; // typically A, B, C, D (and sometimes E)
  correctAnswer: string; // The text or matching option
  explanation: string;
  stepByStepSolution?: string;
  sourceType: 'past_paper' | 'ai_generated' | 'curated_seed' | 'admin_manual';
  sourcePdfName?: string;
  sourcePdfYear?: string;
  tags?: string[];
  approved: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'admin';
  educationLevel?: string;
  createdAt: string;
}

export interface ExamAttempt {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  isRegistered?: boolean;
  subject: ExamMode;
  schoolLevel?: string;
  startTime: string; // ISO string
  durationMinutes: number;
  totalQuestions: number;
  questions: Question[]; // The exact snapshot of questions presented
  studentAnswers: Record<number, string>; // question index -> chosen answer
  flaggedQuestions: number[]; // array of question indices
  status: 'in_progress' | 'completed' | 'abandoned';
  submittedAt?: string;
  timeUsedSeconds?: number;
  score?: number;
  percentage?: number;
  correctCount?: number;
  incorrectCount?: number;
  unansweredCount?: number;
  topicBreakdown?: Record<string, { total: number; correct: number }>;
}

export interface PdfDocument {
  id: string;
  name: string;
  size: number;
  uploadedAt: string;
  extractedCount: number;
  approvedCount: number;
  status: 'uploaded' | 'processing' | 'processed' | 'error';
}

export interface ExamDifficultyConfig {
  easyCount: number;
  mediumCount: number;
  hardCount: number;
  negativeMarking: boolean;
}

export type ArcadeGameId =
  | 'starlight_flight_3d'
  | 'streak_sprint'
  | 'pair_match'
  | 'science_hunter'
  | 'survival_ladder'
  | 'cipher_breaker';

export type ArcadeGameState =
  | 'TITLE_MENU'
  | 'PLAYING'
  | 'PAUSED'
  | 'ROUND_SUMMARY'
  | 'GAME_OVER';

export type ArcadeBadgeId =
  | 'first_run'
  | 'streak_5'
  | 'streak_12'
  | 'xp_500'
  | 'xp_2000'
  | 'speed_matcher'
  | 'science_scout'
  | 'cipher_master'
  | 'survivor_tier3'
  | 'starlight_ace';

export interface ArcadeBadgeDef {
  id: ArcadeBadgeId;
  title: string;
  description: string;
  criteria: string;
}

export interface ArcadeMissedItem {
  id: string;
  gameId: ArcadeGameId;
  subject: SubjectType;
  topic: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  questionObj?: Question;
}

export interface ArcadeStats {
  uid: string;
  totalXp: number;
  gamesPlayed: number;
  bestStreak: number;
  highScores: Record<ArcadeGameId, number>;
  unlockedBadges: ArcadeBadgeId[];
  lastPlayedAt?: string;
  recentMissed: ArcadeMissedItem[];
}

