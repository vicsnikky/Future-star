import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  KeyRound,
  Play,
  ArrowLeft,
  Clock,
  Flame,
  Lightbulb,
  Delete,
  Check
} from 'lucide-react';
import { ArcadeGameState, ArcadeMissedItem } from '../../types';
import {
  ARCADE_GAMES,
  CipherPuzzle,
  generateCipherPuzzle
} from '../../data/arcadeContent';
import { ArcadeResultCard } from './ArcadeResultCard';
import {
  playClick,
  playCombo,
  playCorrect,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';

interface CipherBreakerGameProps {
  schoolLevel: string;
  highScore: number;
  onCompleteRun: (payload: {
    gameId: 'cipher_breaker';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
}

const CIPHER_SECONDS = 90;

export const CipherBreakerGame: React.FC<CipherBreakerGameProps> = ({
  schoolLevel,
  highScore,
  onCompleteRun,
  onExit
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'cipher_breaker')!;
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [roundIdx, setRoundIdx] = useState(0);
  const [puzzle, setPuzzle] = useState<CipherPuzzle>(() =>
    generateCipherPuzzle(0, schoolLevel)
  );
  const [userInput, setUserInput] = useState('');
  const [usedTileIndices, setUsedTileIndices] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);

  const [timeLeft, setTimeLeft] = useState(CIPHER_SECONDS);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const reportedRef = useRef(false);
  const nextTimerRef = useRef<number | null>(null);

  const clearNextTimer = () => {
    if (nextTimerRef.current !== null) {
      window.clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearNextTimer();
  }, []);

  const loadRound = useCallback(
    (nextIndex: number) => {
      setRoundIdx(nextIndex);
      setPuzzle(generateCipherPuzzle(nextIndex, schoolLevel));
      setUserInput('');
      setUsedTileIndices([]);
      setShowHint(false);
      setFeedback(null);
    },
    [schoolLevel]
  );

  const startCipherRun = useCallback(() => {
    clearNextTimer();
    playClick();
    reportedRef.current = false;
    setTimeLeft(CIPHER_SECONDS);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAttemptedCount(0);
    setMissedItems([]);
    loadRound(0);
    setGameState('PLAYING');
  }, [loadRound]);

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
    if (gameState === 'ROUND_SUMMARY' && !reportedRef.current) {
      reportedRef.current = true;
      playRoundComplete();
      const xpEarned = Math.max(20, Math.round(score * 0.45) + correctCount * 10);
      onCompleteRun({
        gameId: 'cipher_breaker',
        score,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, score, correctCount, bestStreak, missedItems, onCompleteRun]);

  const handleTileTap = (letter: string, tileIndex: number) => {
    if (usedTileIndices.includes(tileIndex) || feedback !== null) return;
    playClick();
    setUsedTileIndices(prev => [...prev, tileIndex]);
    setUserInput(prev => prev + letter);
  };

  const handleBackspace = () => {
    if (userInput.length === 0 || feedback !== null) return;
    setUserInput(prev => prev.slice(0, -1));
    setUsedTileIndices(prev => prev.slice(0, -1));
  };

  const handleClearTiles = () => {
    setUserInput('');
    setUsedTileIndices([]);
  };

  const submitAnswer = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (feedback !== null || !userInput.trim()) return;

    const normalizedUser = userInput.trim().toUpperCase();
    const normalizedAns = puzzle.answer.trim().toUpperCase();
    setAttemptedCount(prev => prev + 1);

    if (normalizedUser === normalizedAns) {
      const nextStreak = streak + 1;
      const pts = (showHint ? 20 : 35) + Math.min(nextStreak, 5) * 5;
      if (nextStreak >= 3) {
        playCombo(nextStreak);
      } else {
        playCorrect();
      }
      setScore(prev => prev + pts);
      setStreak(nextStreak);
      setBestStreak(prev => Math.max(prev, nextStreak));
      setCorrectCount(prev => prev + 1);
      setFeedback({ type: 'ok', text: `Decoded! +${pts} pts — ${puzzle.explanation}` });
    } else {
      playWrong();
      setStreak(0);
      setFeedback({
        type: 'err',
        text: `Not quite. Answer: ${puzzle.answer} — ${puzzle.explanation}`
      });
      setMissedItems(prev => [
        ...prev,
        {
          id: puzzle.id,
          gameId: 'cipher_breaker',
          subject: puzzle.kind === 'sequence' ? 'Mathematics' : 'Verbal Reasoning',
          topic:
            puzzle.kind === 'caesar'
              ? 'Letter-Shift Cipher'
              : puzzle.kind === 'anagram'
              ? 'Curriculum Vocabulary Anagram'
              : 'Number Logic Sequence',
          prompt: `${puzzle.prompt} (${puzzle.displayCode})`,
          userAnswer: normalizedUser,
          correctAnswer: puzzle.answer,
          explanation: puzzle.explanation
        }
      ]);
    }

    nextTimerRef.current = window.setTimeout(() => {
      loadRound(roundIdx + 1);
    }, normalizedUser === normalizedAns ? 700 : 1400);
  };

  const handleSkipPuzzle = () => {
    if (feedback !== null) return;
    playWrong();
    setAttemptedCount(prev => prev + 1);
    setStreak(0);
    setMissedItems(prev => [
      ...prev,
      {
        id: puzzle.id,
        gameId: 'cipher_breaker',
        subject: puzzle.kind === 'sequence' ? 'Mathematics' : 'Verbal Reasoning',
        topic:
          puzzle.kind === 'caesar'
            ? 'Letter-Shift Cipher'
            : puzzle.kind === 'anagram'
            ? 'Curriculum Vocabulary Anagram'
            : 'Number Logic Sequence',
        prompt: `${puzzle.prompt} (${puzzle.displayCode})`,
        userAnswer: 'Skipped',
        correctAnswer: puzzle.answer,
        explanation: puzzle.explanation
      }
    ]);
    setFeedback({
      type: 'err',
      text: `Skipped. Answer was "${puzzle.answer}" — ${puzzle.explanation}`
    });
    nextTimerRef.current = window.setTimeout(() => {
      loadRound(roundIdx + 1);
    }, 1300);
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-12 h-12 rounded-xl ${meta.accentBg} ${meta.accentText} flex items-center justify-center shrink-0`}>
              <KeyRound className="w-6 h-6" />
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

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            How to Play ({schoolLevel})
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {meta.howToPlay.map((rule, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-black text-purple-800 dark:text-purple-400 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startCipherRun}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-purple-700 dark:bg-purple-600 hover:bg-purple-800 dark:hover:bg-purple-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Cipher Challenge</span>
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
        outcomeLabel="Cipher Run Complete"
        score={score}
        xpEarned={xpEarned}
        correctCount={correctCount}
        totalAttempted={attemptedCount}
        bestStreak={bestStreak}
        isNewHighScore={score > highScore && score > 0}
        missedItems={missedItems}
        onPlayAgain={startCipherRun}
        onExitToHub={onExit}
      />
    );
  }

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
          <div className="flex items-center gap-1 text-purple-300">
            <Flame className="w-4 h-4" />
            <span>{streak} streak</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setGameState('TITLE_MENU')}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          End Challenge
        </button>
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-extrabold uppercase tracking-wider text-purple-800 dark:text-purple-300">
            {puzzle.kind === 'caesar'
              ? 'Cipher Code'
              : puzzle.kind === 'anagram'
              ? 'Word Anagram'
              : 'Pattern Sequence'}{' '}
            · Puzzle #{roundIdx + 1}
          </span>
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hint Revealed' : 'Reveal Hint'}</span>
          </button>
        </div>

        <p className="text-base font-bold text-slate-900 dark:text-slate-100">
          {puzzle.prompt}
        </p>

        {/* Display Code Box */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-center">
          <div className="text-2xl sm:text-3xl font-black tracking-widest text-blue-950 dark:text-blue-200 font-mono">
            {puzzle.displayCode}
          </div>
          {showHint && (
            <p className="mt-2.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
              Hint: {puzzle.hint}
            </p>
          )}
        </div>

        {/* Clickable Anagram Tiles when Anagram */}
        {puzzle.kind === 'anagram' && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {puzzle.displayCode.split('').map((ch, idx) => {
              const isUsed = usedTileIndices.includes(idx);
              return (
                <button
                  key={`tile-${idx}-${ch}`}
                  type="button"
                  disabled={isUsed || feedback !== null}
                  onClick={() => handleTileTap(ch, idx)}
                  className={`w-11 h-11 rounded-xl font-black text-base border-2 transition-colors ${
                    isUsed
                      ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-600 cursor-default'
                      : 'bg-white dark:bg-slate-900 border-purple-300 dark:border-purple-700 text-slate-900 dark:text-slate-100 hover:border-purple-600 cursor-pointer'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>
        )}

        {/* Answer Input Form */}
        <form onSubmit={submitAnswer} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              disabled={feedback !== null}
              placeholder={
                puzzle.kind === 'sequence'
                  ? 'Enter missing number...'
                  : 'Type decoded word or tap tiles...'
              }
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-700 focus:border-purple-600 focus:outline-none text-base font-bold tracking-wider uppercase text-slate-900 dark:text-slate-100"
              autoFocus
            />
            {puzzle.kind === 'anagram' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleBackspace}
                  className="min-h-[46px] px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs flex items-center gap-1 cursor-pointer"
                  aria-label="Backspace letter"
                >
                  <Delete className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleClearTiles}
                  className="min-h-[46px] px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold text-xs cursor-pointer"
                >
                  Clear
                </button>
              </div>
            )}
            <button
              type="submit"
              disabled={!userInput.trim() || feedback !== null}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-purple-700 dark:bg-purple-600 hover:bg-purple-800 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>Check</span>
            </button>
            <button
              type="button"
              disabled={feedback !== null}
              onClick={handleSkipPuzzle}
              className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skip
            </button>
          </div>
        </form>

        {feedback && (
          <div
            className={`p-3.5 rounded-xl text-xs font-bold ${
              feedback.type === 'ok'
                ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-200'
            }`}
          >
            {feedback.text}
          </div>
        )}
      </div>
    </div>
  );
};
