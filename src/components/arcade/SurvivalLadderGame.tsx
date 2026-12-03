import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Heart,
  Play,
  ArrowLeft,
  Flame,
  TrendingUp,
  CheckCircle2,
  XCircle,
  ChevronRight
} from 'lucide-react';
import { ArcadeGameState, ArcadeMissedItem, Question } from '../../types';
import { ARCADE_GAMES } from '../../data/arcadeContent';
import { ArcadeSubjectFilter, buildArcadeQuestionDeck } from './arcadeEngine';
import { ArcadeResultCard } from './ArcadeResultCard';
import { ArcadeCanvasStage } from './ArcadeCanvasStage';
import {
  playClick,
  playCombo,
  playCorrect,
  playGameOver,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';

interface SurvivalLadderGameProps {
  schoolLevel: string;
  initialSubject: ArcadeSubjectFilter;
  highScore: number;
  onCompleteRun: (payload: {
    gameId: 'survival_ladder';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
  onPracticeMissedQuestions?: (questions: Question[]) => void;
}

const MAX_LIVES = 3;

export const SurvivalLadderGame: React.FC<SurvivalLadderGameProps> = ({
  schoolLevel,
  initialSubject,
  highScore,
  onCompleteRun,
  onExit,
  onPracticeMissedQuestions
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'survival_ladder')!;
  const [subject, setSubject] = useState<ArcadeSubjectFilter>(initialSubject);
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [ladderDeck, setLadderDeck] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [lives, setLives] = useState(MAX_LIVES);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);

  // When wrong, hold on worked solution until user clicks "Continue Climb"
  const [reviewingMistake, setReviewingMistake] = useState<{
    question: Question;
    picked: string;
  } | null>(null);
  const [correctFlash, setCorrectFlash] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [burstPositive, setBurstPositive] = useState(true);

  const reportedRef = useRef(false);
  const flashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  const startLadder = useCallback(() => {
    if (flashTimerRef.current !== null) {
      window.clearTimeout(flashTimerRef.current);
    }
    playClick();
    const easy = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 6,
      difficulty: 'Easy'
    });
    const med = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 8,
      difficulty: 'Medium'
    });
    const hard = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 10,
      difficulty: 'Hard'
    });
    const mixedFallback = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 15
    });

    const combined = [...easy, ...med, ...hard];
    const usedIds = new Set(combined.map(q => q.id));
    for (const q of mixedFallback) {
      if (!usedIds.has(q.id)) {
        combined.push(q);
      }
    }

    reportedRef.current = false;
    setLadderDeck(combined.slice(0, 24));
    setQIndex(0);
    setLives(MAX_LIVES);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAttemptedCount(0);
    setMissedItems([]);
    setReviewingMistake(null);
    setCorrectFlash(null);
    setGameState('PLAYING');
  }, [subject, schoolLevel]);

  const currentTier = Math.min(4, Math.floor(correctCount / 3) + 1);
  const tierLabels = ['Tier 1 · Foundation', 'Tier 2 · Developing', 'Tier 3 · Higher', 'Tier 4 · Master'];
  const currentQuestion = ladderDeck[qIndex];

  useEffect(() => {
    if ((gameState === 'GAME_OVER' || gameState === 'ROUND_SUMMARY') && !reportedRef.current) {
      reportedRef.current = true;
      if (gameState === 'GAME_OVER') {
        playGameOver();
      } else {
        playRoundComplete();
      }
      const xpEarned = Math.max(15, Math.round(score * 0.5) + correctCount * 10);
      onCompleteRun({
        gameId: 'survival_ladder',
        score,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, score, correctCount, bestStreak, missedItems, onCompleteRun]);

  const advanceNextQuestion = () => {
    setReviewingMistake(null);
    setCorrectFlash(null);
    if (lives <= 0) {
      setGameState('GAME_OVER');
      return;
    }
    if (qIndex + 1 >= ladderDeck.length) {
      setGameState('ROUND_SUMMARY');
      return;
    }
    setQIndex(prev => prev + 1);
  };

  const handleSelectOption = (opt: string) => {
    if (gameState !== 'PLAYING' || reviewingMistake || correctFlash || !currentQuestion) return;
    setAttemptedCount(prev => prev + 1);
    const isCorrect =
      opt.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();

    if (isCorrect) {
      const nextStreak = streak + 1;
      const pts = 20 * currentTier;
      if (nextStreak >= 3) {
        playCombo(nextStreak);
      } else {
        playCorrect();
      }
      setScore(prev => prev + pts);
      setStreak(nextStreak);
      setBestStreak(prev => Math.max(prev, nextStreak));
      setCorrectCount(prev => prev + 1);
      setCorrectFlash(opt);
      setBurstPositive(true);
      setBurstKey(prev => prev + 1);

      flashTimerRef.current = window.setTimeout(() => {
        setCorrectFlash(null);
        if (qIndex + 1 >= ladderDeck.length) {
          setGameState('ROUND_SUMMARY');
        } else {
          setQIndex(prev => prev + 1);
        }
      }, 450);
    } else {
      playWrong();
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      setBurstPositive(false);
      setBurstKey(prev => prev + 1);
      setMissedItems(prev => [
        ...prev,
        {
          id: currentQuestion.id,
          gameId: 'survival_ladder',
          subject: currentQuestion.subject,
          topic: currentQuestion.topic,
          prompt: currentQuestion.questionText,
          userAnswer: opt,
          correctAnswer: currentQuestion.correctAnswer,
          explanation:
            currentQuestion.stepByStepSolution || currentQuestion.explanation,
          questionObj: currentQuestion
        }
      ]);
      setReviewingMistake({ question: currentQuestion, picked: opt });
    }
  };

  if (gameState === 'TITLE_MENU') {
    const subjectChoices: ArcadeSubjectFilter[] = [
      'All',
      'Mathematics',
      'English',
      'Verbal Reasoning',
      'Chemistry',
      'Physics'
    ];
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-12 h-12 rounded-xl ${meta.accentBg} ${meta.accentText} flex items-center justify-center shrink-0`}>
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {meta.subtitle}
              </p>
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-100">
                {meta.title}
              </h2>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-300 tabular-nums">
            Personal Best: <span className="text-blue-900 dark:text-blue-300 font-black">{highScore}</span> pts
          </div>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {meta.tagline}
        </p>

        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Select Climb Subject ({schoolLevel})
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectChoices.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === s
                    ? 'bg-rose-700 dark:bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {s === 'All' ? 'All Subjects Mix' : s}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            How to Play
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {meta.howToPlay.map((rule, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-rose-700 dark:text-rose-400 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startLadder}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-rose-700 dark:bg-rose-600 hover:bg-rose-800 dark:hover:bg-rose-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Survival Climb</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] px-5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Arcade Hub</span>
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'GAME_OVER' || gameState === 'ROUND_SUMMARY') {
    const xpEarned = Math.max(15, Math.round(score * 0.5) + correctCount * 10);
    return (
      <ArcadeResultCard
        title={meta.title}
        outcomeLabel={gameState === 'GAME_OVER' ? 'Out of Lives' : 'Summit Cleared'}
        score={score}
        xpEarned={xpEarned}
        correctCount={correctCount}
        totalAttempted={attemptedCount}
        bestStreak={bestStreak}
        isNewHighScore={score > highScore && score > 0}
        missedItems={missedItems}
        onPlayAgain={startLadder}
        onExitToHub={onExit}
        onPracticeMissedQuestions={onPracticeMissedQuestions}
      />
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <div className="flex items-center gap-1.5 text-rose-400">
            <div className="flex items-center gap-1">
              {Array.from({ length: MAX_LIVES }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < lives ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                  }`}
                />
              ))}
            </div>
            <span className="ml-1">Lives: {lives}/{MAX_LIVES}</span>
          </div>
          <div>
            Score: <span className="font-black text-amber-300">{score}</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-300">
            <Flame className="w-4 h-4" />
            <span>{streak} streak</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setGameState('TITLE_MENU')}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          Quit Climb
        </button>
      </div>

      {/* 2D Animated Climber Ascent Canvas */}
      <ArcadeCanvasStage
        variant="ladder"
        progressCount={correctCount}
        streak={streak}
        burstKey={burstKey}
        burstPositive={burstPositive}
      />

      {currentQuestion && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400 flex-wrap">
            <span className="text-blue-900 dark:text-blue-300">
              {tierLabels[currentTier - 1]} (+{20 * currentTier} pts/question)
            </span>
            <span>
              {currentQuestion.subject} · {currentQuestion.topic}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
            {currentQuestion.questionText}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx] || String(idx + 1);
              const isCorrectAns =
                opt.trim().toLowerCase() ===
                currentQuestion.correctAnswer.trim().toLowerCase();
              const isPickedWrong = reviewingMistake?.picked === opt;
              const isFlashedRight = correctFlash === opt;

              let style =
                'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-blue-500';
              if (reviewingMistake) {
                if (isCorrectAns) {
                  style =
                    'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isPickedWrong) {
                  style =
                    'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200';
                }
              } else if (isFlashedRight) {
                style =
                  'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200';
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={Boolean(reviewingMistake) || Boolean(correctFlash)}
                  onClick={() => handleSelectOption(opt)}
                  className={`min-h-[54px] p-4 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${style}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-black shrink-0">
                      {letter}
                    </span>
                    <span className="text-sm font-bold leading-snug break-words">
                      {opt}
                    </span>
                  </div>
                  {(reviewingMistake || correctFlash) && isCorrectAns && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isPickedWrong && (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {reviewingMistake && (
            <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300">
                Life Lost · Worked Method Explanation
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                {reviewingMistake.question.stepByStepSolution ||
                  reviewingMistake.question.explanation}
              </p>
              <button
                type="button"
                onClick={advanceNextQuestion}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{lives > 0 ? 'Continue Climb' : 'See Climb Summary'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
