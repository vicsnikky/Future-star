import React from 'react';
import {
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Trophy,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { ArcadeMissedItem, Question } from '../../types';

interface ArcadeResultCardProps {
  title: string;
  outcomeLabel: string;
  score: number;
  xpEarned: number;
  correctCount: number;
  totalAttempted: number;
  bestStreak: number;
  isNewHighScore: boolean;
  missedItems: ArcadeMissedItem[];
  onPlayAgain: () => void;
  onExitToHub: () => void;
  onPracticeMissedQuestions?: (questions: Question[]) => void;
}

export const ArcadeResultCard: React.FC<ArcadeResultCardProps> = ({
  title,
  outcomeLabel,
  score,
  xpEarned,
  correctCount,
  totalAttempted,
  bestStreak,
  isNewHighScore,
  missedItems,
  onPlayAgain,
  onExitToHub,
  onPracticeMissedQuestions,
}) => {
  const accuracy =
    totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;

  const practiceableQuestions = missedItems
    .map(m => m.questionObj)
    .filter((q): q is Question => Boolean(q));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 mb-1">
            <Sparkles className="w-4 h-4" />
            <span>{outcomeLabel}</span>
            {isNewHighScore && (
              <span className="ml-1 text-amber-700 dark:text-amber-300 font-extrabold">
                · New Personal Best
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/70 text-right">
            <div className="text-[11px] font-bold uppercase text-amber-800 dark:text-amber-300">
              XP Earned
            </div>
            <div className="text-xl font-black text-amber-900 dark:text-amber-200 tabular-nums">
              +{xpEarned} XP
            </div>
          </div>
        </div>
      </div>

      {/* Run Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Final Score</div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1 tabular-nums flex items-center gap-1.5">
            <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
            <span>{score}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Accuracy</div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
            {accuracy}%
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Correct</div>
          <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
            {correctCount} / {totalAttempted}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Best Streak</div>
          <div className="text-2xl font-black text-blue-900 dark:text-blue-300 mt-1 tabular-nums">
            {bestStreak}×
          </div>
        </div>
      </div>

      {/* Primary Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onPlayAgain}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 dark:hover:bg-blue-500 text-white font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Play Again</span>
        </button>

        {onPracticeMissedQuestions && practiceableQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => onPracticeMissedQuestions(practiceableQuestions)}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Practise Missed ({practiceableQuestions.length})</span>
          </button>
        )}

        <button
          type="button"
          onClick={onExitToHub}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Arcade Hub</span>
        </button>
      </div>

      {/* Missed Review Section */}
      {missedItems.length > 0 ? (
        <div className="pt-2 space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Review &amp; Learn from Mistakes ({missedItems.length})
          </h3>
          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {missedItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                  <span>{item.subject} · {item.topic}</span>
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {item.prompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  <div className="flex items-start gap-1.5 text-rose-700 dark:text-rose-400 font-semibold">
                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Your pick: {item.userAnswer}</span>
                  </div>
                  <div className="flex items-start gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Correct: {item.correctAnswer}</span>
                  </div>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 leading-relaxed">
                  {item.explanation}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-3 text-sm text-emerald-900 dark:text-emerald-300 font-semibold">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>Flawless round — zero mistakes to review!</span>
        </div>
      )}
    </div>
  );
};
