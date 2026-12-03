import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Grid2x2Check,
  Play,
  RotateCcw,
  ArrowLeft,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { ArcadeGameState, ArcadeMissedItem } from '../../types';
import {
  ARCADE_GAMES,
  getMatchPairsFor,
  MatchPairItem
} from '../../data/arcadeContent';
import { ArcadeSubjectFilter } from './arcadeEngine';
import { shuffleArray } from '../../services/examEngine';
import { ArcadeResultCard } from './ArcadeResultCard';
import {
  playClick,
  playMatch,
  playRoundComplete,
  playWrong
} from '../../utils/arcadeSound';

interface PairMatchGameProps {
  schoolLevel: string;
  initialSubject: ArcadeSubjectFilter;
  highScore: number;
  onCompleteRun: (payload: {
    gameId: 'pair_match';
    score: number;
    xpEarned: number;
    bestStreak: number;
    missedItems: ArcadeMissedItem[];
  }) => void;
  onExit: () => void;
}

export const PairMatchGame: React.FC<PairMatchGameProps> = ({
  schoolLevel,
  initialSubject,
  highScore,
  onCompleteRun,
  onExit
}) => {
  const meta = ARCADE_GAMES.find(g => g.id === 'pair_match')!;
  const [subject, setSubject] = useState<ArcadeSubjectFilter>(initialSubject);
  const [gameState, setGameState] = useState<ArcadeGameState>('TITLE_MENU');

  const [pairs, setPairs] = useState<MatchPairItem[]>([]);
  const [leftItems, setLeftItems] = useState<MatchPairItem[]>([]);
  const [rightItems, setRightItems] = useState<MatchPairItem[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [wrongBanner, setWrongBanner] = useState<string | null>(null);

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [moves, setMoves] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [missedItems, setMissedItems] = useState<ArcadeMissedItem[]>([]);
  const [finalScore, setFinalScore] = useState(0);

  const reportedRef = useRef(false);

  const startBoard = useCallback(() => {
    playClick();
    const rawPairs = shuffleArray(getMatchPairsFor(subject, schoolLevel)).slice(0, 6);
    reportedRef.current = false;
    setPairs(rawPairs);
    setLeftItems(shuffleArray(rawPairs));
    setRightItems(shuffleArray(rawPairs));
    setMatchedIds([]);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setWrongBanner(null);
    setElapsedSeconds(0);
    setMoves(0);
    setStreak(0);
    setBestStreak(0);
    setMissedItems([]);
    setFinalScore(0);
    setGameState('PLAYING');
  }, [subject, schoolLevel]);

  // Elapsed timer
  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const t = window.setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [gameState]);

  const checkPair = useCallback(
    (leftId: string, rightId: string) => {
      setMoves(prev => prev + 1);
      const leftObj = pairs.find(p => p.id === leftId);
      const rightObj = pairs.find(p => p.id === rightId);
      if (!leftObj || !rightObj) return;

      if (leftId === rightId) {
        playMatch();
        const nextMatched = [...matchedIds, leftId];
        const nextStreak = streak + 1;
        setMatchedIds(nextMatched);
        setStreak(nextStreak);
        setBestStreak(prev => Math.max(prev, nextStreak));
        setSelectedLeftId(null);
        setSelectedRightId(null);
        setWrongBanner(null);

        if (nextMatched.length === pairs.length) {
          const wrongMoves = Math.max(0, moves + 1 - pairs.length);
          const timeBonus = Math.max(0, 120 - elapsedSeconds * 2);
          const computedScore = Math.max(
            60,
            pairs.length * 35 + timeBonus - wrongMoves * 12
          );
          setFinalScore(computedScore);
          setGameState('ROUND_SUMMARY');
        }
      } else {
        playWrong();
        setStreak(0);
        setWrongBanner(
          `Not a match: "${leftObj.left}" does not pair with "${rightObj.right}".`
        );
        setMissedItems((prev) => {
          if (prev.some(m => m.id === `${leftObj.id}-miss`)) return prev;
          return [
            ...prev,
            {
              id: `${leftObj.id}-miss`,
              gameId: 'pair_match',
              subject: leftObj.subject,
              topic: 'Concept & Formula Matching',
              prompt: `Match partner for "${leftObj.left}"`,
              userAnswer: rightObj.right,
              correctAnswer: leftObj.right,
              explanation: leftObj.explanation
            }
          ];
        });
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }
    },
    [pairs, matchedIds, streak, moves, elapsedSeconds]
  );

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    playClick();
    setWrongBanner(null);
    if (selectedRightId) {
      checkPair(id, selectedRightId);
    } else {
      setSelectedLeftId(prev => (prev === id ? null : id));
    }
  };

  const handleSelectRight = (id: string) => {
    if (matchedIds.includes(id)) return;
    playClick();
    setWrongBanner(null);
    if (selectedLeftId) {
      checkPair(selectedLeftId, id);
    } else {
      setSelectedRightId(prev => (prev === id ? null : id));
    }
  };

  useEffect(() => {
    if (gameState === 'ROUND_SUMMARY' && !reportedRef.current) {
      reportedRef.current = true;
      playRoundComplete();
      const xpEarned = Math.max(20, Math.round(finalScore * 0.45));
      onCompleteRun({
        gameId: 'pair_match',
        score: finalScore,
        xpEarned,
        bestStreak,
        missedItems
      });
    }
  }, [gameState, finalScore, bestStreak, missedItems, onCompleteRun]);

  if (gameState === 'TITLE_MENU') {
    const subjectChoices: ArcadeSubjectFilter[] = [
      'Physics',
      'Chemistry',
      'Mathematics',
      'English',
      'Verbal Reasoning',
      'All'
    ];
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-12 h-12 rounded-xl ${meta.accentBg} ${meta.accentText} flex items-center justify-center shrink-0`}>
              <Grid2x2Check className="w-6 h-6" />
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
            Select Matching Deck ({schoolLevel})
          </div>
          <div className="flex flex-wrap gap-2">
            {subjectChoices.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubject(s)}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subject === s
                    ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {s === 'All' ? 'Mixed Subjects' : s}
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
                <span className="font-black text-emerald-700 dark:text-emerald-400 tabular-nums">{i + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={startBoard}
            className="min-h-[44px] px-6 py-3 rounded-xl bg-emerald-700 dark:bg-emerald-600 hover:bg-emerald-800 dark:hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Start Match Board</span>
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
    const xpEarned = Math.max(20, Math.round(finalScore * 0.45));
    return (
      <ArcadeResultCard
        title={meta.title}
        outcomeLabel={`Board Cleared in ${elapsedSeconds}s`}
        score={finalScore}
        xpEarned={xpEarned}
        correctCount={pairs.length}
        totalAttempted={moves}
        bestStreak={bestStreak}
        isNewHighScore={finalScore > highScore && finalScore > 0}
        missedItems={missedItems}
        onPlayAgain={startBoard}
        onExitToHub={onExit}
      />
    );
  }

  // PLAYING STATE
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="px-5 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <div className="flex items-center gap-1.5 text-emerald-300">
            <CheckCircle2 className="w-4 h-4" />
            <span>Matched: {matchedIds.length} / {pairs.length}</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-300">
            <Clock className="w-4 h-4" />
            <span>{elapsedSeconds}s</span>
          </div>
          <div className="text-slate-300">Moves: {moves}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startBoard}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Board</span>
          </button>
          <button
            type="button"
            onClick={() => setGameState('TITLE_MENU')}
            className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            Quit
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Select a prompt card on the left, then tap its matching definition or formula on the right.
          </p>
          {wrongBanner && (
            <span className="text-xs font-bold text-rose-700 dark:text-rose-400">
              {wrongBanner}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Left Column */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Concept / Quantity
            </div>
            {leftItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeftId === item.id;
              return (
                <button
                  key={`L-${item.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(item.id)}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 transition-colors ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 opacity-75 cursor-default'
                      : isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-700 dark:border-blue-400 text-blue-950 dark:text-blue-100 cursor-pointer'
                      : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-blue-400 cursor-pointer'
                  }`}
                >
                  <span>{item.left}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Formula / Partner
            </div>
            {rightItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedRightId === item.id;
              return (
                <button
                  key={`R-${item.id}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(item.id)}
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl border-2 text-left text-sm font-bold flex items-center justify-between gap-2 transition-colors ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 opacity-75 cursor-default'
                      : isSelected
                      ? 'bg-blue-50 dark:bg-blue-950/70 border-blue-700 dark:border-blue-400 text-blue-950 dark:text-blue-100 cursor-pointer'
                      : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-emerald-400 cursor-pointer'
                  }`}
                >
                  <span>{item.right}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
