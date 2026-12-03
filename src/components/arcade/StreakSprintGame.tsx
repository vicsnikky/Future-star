import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Zap,
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  Flame,
  Clock,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import {
  ArcadeGameState,
  ArcadeMissedItem,
  Question,
  SubjectType
} from '../../types';
import { ARCADE_GAMES } from '../../data/arcadeContent';
import { ArcadeSubjectFilter, buildArcadeQuestionDeck } from './arcadeEngine';
import { ArcadeResultCard } from './ArcadeResultCard';
import { ArcadeCanvasStage } from './ArcadeCanvasStage';
import {
  playClick,
  playCombo,
  playCorrect,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';

interface StreakSprintGameProps {
  schoolLevel: string;
  initialSubject: ArcadeSubjectFilter;
  highScore: number;
  onCompleteRun: (payload: {
    gameId: 'streak_sprint';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
  onPracticeMissedQuestions?: (questions: Question[]) => void;
}

const ROUND_SECONDS = 60;

export const StreakSprintGame: React.FC<StreakSprintGameProps> = ({
  schoolLevel,
  initialSubject,
  highScore,
  onCompleteRun,
  onExit,
  onPracticeMissedQuestions
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'streak_sprint')!;
  const [subject, setSubject] = useState<ArcadeSubjectFilter>(initialSubject);
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [deck, setDeck] = useState<Question[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [isFeedbackLocked, setIsFeedbackLocked] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [burstPositive, setBurstPositive] = useState(true);

  const reportedRef = useRef(false);
  const feedbackTimeoutRef = useRef<number | null>(null);

  const clearFeedbackTimeout = () => {
    if (feedbackTimeoutRef.current !== null) {
      window.clearTimeout(feedbackTimeoutRef.current);
      feedbackTimeoutRef.current = null;
    }
  };

  const startNewGame = useCallback(() => {
    clearFeedbackTimeout();
    playClick();
    const freshDeck = buildArcadeQuestionDeck({
      subject,
      schoolLevel,
      count: 45
    });
    reportedRef.current = false;
    setDeck(freshDeck);
    setQIndex(0);
    setTimeLeft(ROUND_SECONDS);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAttemptedCount(0);
    setMissedItems([]);
    setSelectedOpt(null);
    setIsFeedbackLocked(false);
    setGameState('PLAYING');
  }, [subject, schoolLevel]);

  // Countdown timer
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setGameState('ROUND_SUMMARY');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => clearFeedbackTimeout();
  }, []);

  // Finalize & report once when round ends
  useEffect(() => {
    if (gameState === 'ROUND_SUMMARY' && !reportedRef.current) {
      reportedRef.current = true;
      playRoundComplete();
      const xpEarned = Math.max(15, Math.round(score * 0.4) + correctCount * 8);
      onCompleteRun({
        gameId: 'streak_sprint',
        score,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, score, correctCount, bestStreak, missedItems, onCompleteRun]);

  const multiplier =
    streak >= 9 ? 5 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  const currentQuestion = deck[qIndex % Math.max(1, deck.length)];

  const handleChooseOption = useCallback(
    (opt: string) => {
      if (gameState !== 'PLAYING' || isFeedbackLocked || !currentQuestion) return;
      setSelectedOpt(opt);
      setIsFeedbackLocked(true);

      const isCorrect =
        opt.trim().toLowerCase() === currentQuestion.correctAnswer.trim().toLowerCase();

      setAttemptedCount(prev => prev + 1);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const nextMult =
          nextStreak >= 9 ? 5 : nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
        const earned = 10 * nextMult;

        if (nextStreak >= 3) {
          playCombo(nextStreak);
        } else {
          playCorrect();
        }

        setStreak(nextStreak);
        setBestStreak(prev => Math.max(prev, nextStreak));
        setCorrectCount(prev => prev + 1);
        setScore(prev => prev + earned);
        setBurstPositive(true);
        setBurstKey(prev => prev + 1);
      } else {
        playWrong();
        setStreak(0);
        setBurstPositive(false);
        setBurstKey(prev => prev + 1);
        setMissedItems(prev => [
          ...prev,
          {
            id: currentQuestion.id,
            gameId: 'streak_sprint',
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
      }

      feedbackTimeoutRef.current = window.setTimeout(() => {
        setSelectedOpt(null);
        setIsFeedbackLocked(false);
        setQIndex(prev => prev + 1);
      }, isCorrect ? 380 : 750);
    },
    [gameState, isFeedbackLocked, currentQuestion, streak]
  );

  // Keyboard shortcuts 1-4 / A-D
  useEffect(() => {
    if (gameState !== 'PLAYING' || !currentQuestion) return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const map: Record<string, number> = {
        '1': 0,
        a: 0,
        '2': 1,
        b: 1,
        '3': 2,
        c: 2,
        '4': 3,
        d: 3
      };
      if (k in map && currentQuestion.options[map[k]]) {
        e.preventDefault();
        handleChooseOption(currentQuestion.options[map[k]]);
      } else if (e.key === ' ') {
        e.preventDefault();
        setGameState('PAUSED');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, currentQuestion, handleChooseOption]);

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
              <Zap className="w-6 h-6" />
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
            Select Subject Track ({schoolLevel})
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectChoices.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === s
                    ? 'bg-blue-900 dark:bg-blue-600 text-white'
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
            Rules &amp; Controls
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {meta.howToPlay.map((rule, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-blue-900 dark:text-blue-300 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={startNewGame}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 dark:hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start 60s Sprint</span>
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

  if (gameState === 'ROUND_SUMMARY') {
    const xpEarned = Math.max(15, Math.round(score * 0.4) + correctCount * 8);
    return (
      <ArcadeResultCard
        title={meta.title}
        outcomeLabel="Time Complete"
        score={score}
        xpEarned={xpEarned}
        correctCount={correctCount}
        totalAttempted={attemptedCount}
        bestStreak={bestStreak}
        isNewHighScore={score > highScore && score > 0}
        missedItems={missedItems}
        onPlayAgain={startNewGame}
        onExitToHub={onExit}
        onPracticeMissedQuestions={onPracticeMissedQuestions}
      />
    );
  }

  if (gameState === 'PAUSED') {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-5">
        <h3 className="text-2xl font-black text-slate-900 dark:text-slate-100">Sprint Paused</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
          {timeLeft} seconds remaining · Current score: {score}
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => setGameState('PLAYING')}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-blue-900 dark:bg-blue-600 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>Resume Sprint</span>
          </button>
          <button
            type="button"
            onClick={startNewGame}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart</span>
          </button>
          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm cursor-pointer"
          >
            Quit to Setup
          </button>
        </div>
      </div>
    );
  }

  // PLAYING STATE
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      {/* Unobtrusive Top HUD */}
      <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <div
            className={`flex items-center gap-1.5 ${
              timeLeft <= 10 ? 'text-rose-400' : 'text-amber-300'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{timeLeft}s</span>
          </div>
          <div className="text-white">
            Score: <span className="font-black text-amber-300">{score}</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-300">
            <Flame className="w-4 h-4" />
            <span>{streak} streak ({multiplier}×)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setGameState('PAUSED')}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pause className="w-3.5 h-3.5" />
            <span>Pause</span>
          </button>
          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            End
          </button>
        </div>
      </div>

      {/* Timer Progress Bar */}
      <div className="h-1.5 bg-slate-200 dark:bg-slate-800">
        <div
          className={`h-full transition-all duration-300 ${
            timeLeft <= 10 ? 'bg-rose-500' : 'bg-blue-700 dark:bg-blue-500'
          }`}
          style={{ width: `${Math.max(0, (timeLeft / ROUND_SECONDS) * 100)}%` }}
        />
      </div>

      {/* 2D Animated Momentum & Particle Canvas */}
      <ArcadeCanvasStage
        variant="sprint"
        progressCount={correctCount}
        streak={streak}
        multiplier={multiplier}
        burstKey={burstKey}
        burstPositive={burstPositive}
      />

      {/* Active Question Stage */}
      {currentQuestion && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
            <span>
              {currentQuestion.subject} · {currentQuestion.topic}
            </span>
            <span className="tabular-nums">Question #{qIndex + 1}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
            {currentQuestion.questionText}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQuestion.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx] || String(idx + 1);
              const isChosen = selectedOpt === opt;
              const isCorrectAnswer =
                opt.trim().toLowerCase() ===
                currentQuestion.correctAnswer.trim().toLowerCase();

              let cardClasses =
                'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-blue-500 dark:hover:border-blue-400';

              if (isFeedbackLocked) {
                if (isCorrectAnswer) {
                  cardClasses =
                    'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200';
                } else if (isChosen) {
                  cardClasses =
                    'bg-rose-50 dark:bg-rose-950/70 border-rose-500 text-rose-900 dark:text-rose-200';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  disabled={isFeedbackLocked}
                  onClick={() => handleChooseOption(opt)}
                  className={`min-h-[54px] p-4 rounded-xl border-2 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${cardClasses}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-black shrink-0">
                      {letter}
                    </span>
                    <span className="text-sm font-bold leading-snug break-words">
                      {opt}
                    </span>
                  </div>
                  {isFeedbackLocked && isCorrectAnswer && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {isFeedbackLocked && isChosen && !isCorrectAnswer && (
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tip: Press keys 1–4 or A–D to answer quickly · Spacebar to pause.
          </p>
        </div>
      )}
    </div>
  );
};
