import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Atom,
  Play,
  ArrowLeft,
  Clock,
  Flame,
  Lightbulb
} from 'lucide-react';
import { ArcadeGameState, ArcadeMissedItem } from '../../types';
import {
  ARCADE_GAMES,
  buildChemistryClues,
  buildPhysicsClues,
  KEY_ELEMENTS_FOR_HUNT,
  KEY_EQUATIONS_FOR_HUNT,
  ScienceClueChallenge
} from '../../data/arcadeContent';
import { shuffleArray } from '../../services/examEngine';
import { ArcadeResultCard } from './ArcadeResultCard';
import {
  playClick,
  playCombo,
  playCorrect,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';

type ScienceHuntMode = 'chemistry' | 'physics' | 'combined';

interface ScienceHunterGameProps {
  highScore: number;
  initialMode?: ScienceHuntMode;
  onCompleteRun: (payload: {
    gameId: 'science_hunter';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
}

const HUNT_DURATION = 90;

export const ScienceHunterGame: React.FC<ScienceHunterGameProps> = ({
  highScore,
  initialMode = 'combined',
  onCompleteRun,
  onExit
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'science_hunter')!;
  const [huntMode, setHuntMode] = useState<ScienceHuntMode>(initialMode);
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [clues, setClues] = useState<ScienceClueChallenge[]>([]);
  const [clueIndex, setClueIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(HUNT_DURATION);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const reportedRef = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  const clearFeedbackTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startHunt = useCallback(() => {
    clearFeedbackTimer();
    playClick();
    const chem = buildChemistryClues();
    const phys = buildPhysicsClues();
    const pool =
      huntMode === 'chemistry'
        ? shuffleArray(chem)
        : huntMode === 'physics'
        ? shuffleArray(phys)
        : shuffleArray([...chem, ...phys]);

    reportedRef.current = false;
    setClues(pool);
    setClueIndex(0);
    setShowHint(false);
    setTimeLeft(HUNT_DURATION);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAttemptedCount(0);
    setMissedItems([]);
    setFeedback(null);
    setGameState('PLAYING');
  }, [huntMode]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          setGameState('ROUND_SUMMARY');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [gameState]);

  useEffect(() => {
    return () => clearFeedbackTimer();
  }, []);

  useEffect(() => {
    if (gameState === 'ROUND_SUMMARY' && !reportedRef.current) {
      reportedRef.current = true;
      playRoundComplete();
      const xpEarned = Math.max(20, Math.round(score * 0.45) + correctCount * 10);
      onCompleteRun({
        gameId: 'science_hunter',
        score,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, score, correctCount, bestStreak, missedItems, onCompleteRun]);

  const currentClue = clues[clueIndex % Math.max(1, clues.length)];

  const handleSelectTile = (pickedId: string, pickedLabel: string) => {
    if (gameState !== 'PLAYING' || feedback !== null || !currentClue) return;
    setAttemptedCount(prev => prev + 1);
    const isHit = pickedId === currentClue.targetId;

    if (isHit) {
      const nextStreak = streak + 1;
      const pts = (showHint ? 15 : 25) + Math.min(nextStreak, 5) * 5;
      if (nextStreak >= 3) {
        playCombo(nextStreak);
      } else {
        playCorrect();
      }
      setScore(prev => prev + pts);
      setStreak(nextStreak);
      setBestStreak(prev => Math.max(prev, nextStreak));
      setCorrectCount(prev => prev + 1);
      setFeedback({ type: 'ok', text: `Correct! +${pts} pts — ${currentClue.targetLabel}` });
    } else {
      playWrong();
      setStreak(0);
      setFeedback({
        type: 'err',
        text: `Missed — Clue target was ${currentClue.targetLabel}`
      });
      setMissedItems(prev => [
        ...prev,
        {
          id: currentClue.id,
          gameId: 'science_hunter',
          subject: currentClue.mode === 'chemistry' ? 'Chemistry' : 'Physics',
          topic:
            currentClue.mode === 'chemistry'
              ? 'Periodic Table & Atomic Structure'
              : 'Physics Equations & Relationships',
          prompt: currentClue.clue,
          userAnswer: pickedLabel,
          correctAnswer: currentClue.targetLabel,
          explanation: currentClue.explanation
        }
      ]);
    }

    timeoutRef.current = window.setTimeout(() => {
      setFeedback(null);
      setShowHint(false);
      setClueIndex(prev => prev + 1);
    }, isHit ? 500 : 1050);
  };

  if (gameState === 'TITLE_MENU') {
    const modeOptions: Array<{ id: ScienceHuntMode; label: string }> = [
      { id: 'combined', label: 'Combined Science (Chem + Phys)' },
      { id: 'chemistry', label: 'Chemistry Periodic Table' },
      { id: 'physics', label: 'Physics Equations Grid' }
    ];
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-12 h-12 rounded-xl ${meta.accentBg} ${meta.accentText} flex items-center justify-center shrink-0`}>
              <Atom className="w-6 h-6" />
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
            Choose Science Board
          </div>
          <div className="flex flex-wrap gap-2">
            {modeOptions.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setHuntMode(m.id)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  huntMode === m.id
                    ? 'bg-cyan-700 dark:bg-cyan-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {m.label}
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
                <span className="font-black text-cyan-800 dark:text-cyan-400 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startHunt}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-cyan-700 dark:bg-cyan-600 hover:bg-cyan-800 dark:hover:bg-cyan-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Science Hunt</span>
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
    const xpEarned = Math.max(20, Math.round(score * 0.45) + correctCount * 10);
    return (
      <ArcadeResultCard
        title={meta.title}
        outcomeLabel="Science Hunt Complete"
        score={score}
        xpEarned={xpEarned}
        correctCount={correctCount}
        totalAttempted={attemptedCount}
        bestStreak={bestStreak}
        isNewHighScore={score > highScore && score > 0}
        missedItems={missedItems}
        onPlayAgain={startHunt}
        onExitToHub={onExit}
      />
    );
  }

  // PLAYING STATE
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <div className={`flex items-center gap-1.5 ${timeLeft <= 12 ? 'text-rose-400' : 'text-amber-300'}`}>
            <Clock className="w-4 h-4" />
            <span>{timeLeft}s</span>
          </div>
          <div>
            Score: <span className="font-black text-amber-300">{score}</span>
          </div>
          <div className="flex items-center gap-1 text-cyan-300">
            <Flame className="w-4 h-4" />
            <span>{streak} streak</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setGameState('TITLE_MENU')}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          End Hunt
        </button>
      </div>

      {currentClue && (
        <div className="p-5 sm:p-7 space-y-5">
          {/* Clue Card */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-800 dark:text-cyan-300">
                {currentClue.mode === 'chemistry'
                  ? 'Chemistry Clue — Tap Matching Element'
                  : 'Physics Clue — Tap Matching Equation'}
              </span>
              <button
                type="button"
                onClick={() => setShowHint(true)}
                className="text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hint Shown' : 'Show Hint'}</span>
              </button>
            </div>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
              {currentClue.clue}
            </p>
            {showHint && (
              <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                Hint: {currentClue.hint}
              </p>
            )}
            {feedback && (
              <div
                className={`text-xs font-bold px-3 py-2 rounded-lg ${
                  feedback.type === 'ok'
                    ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-200'
                }`}
              >
                {feedback.text}
              </div>
            )}
          </div>

          {/* Interactive Board */}
          {currentClue.mode === 'chemistry' ? (
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-2.5">
              {KEY_ELEMENTS_FOR_HUNT.map((el) => (
                <button
                  key={el.symbol}
                  type="button"
                  disabled={feedback !== null}
                  onClick={() => handleSelectTile(el.symbol, `${el.name} (${el.symbol})`)}
                  className="min-h-[76px] p-2.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-cyan-600 dark:hover:border-cyan-400 text-left flex flex-col justify-between transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{el.z}</span>
                    <span>{el.mass}</span>
                  </div>
                  <div className="text-lg font-black text-slate-900 dark:text-slate-100 leading-none my-0.5">
                    {el.symbol}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate">
                    {el.name}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {KEY_EQUATIONS_FOR_HUNT.map((eq) => (
                <button
                  key={eq.id}
                  type="button"
                  disabled={feedback !== null}
                  onClick={() =>
                    handleSelectTile(
                      String(eq.id),
                      `${eq.title} (${eq.symbolEquation || eq.wordEquation})`
                    )
                  }
                  className="min-h-[84px] p-3.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-cyan-600 dark:hover:border-cyan-400 text-left flex flex-col justify-between transition-colors cursor-pointer"
                >
                  <div className="text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                    {eq.topic}
                  </div>
                  <div className="text-base font-black text-slate-900 dark:text-slate-100 my-1">
                    {eq.symbolEquation}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium line-clamp-1">
                    {eq.tier}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
