import React, { useState, useCallback } from 'react';
import {
  Gamepad2,
  Zap,
  Grid2x2Check,
  Atom,
  TrendingUp,
  KeyRound,
  Trophy,
  Flame,
  Award,
  Volume2,
  VolumeX,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Lock,
  BookOpen,
  Rocket
} from 'lucide-react';
import {
  ArcadeGameId,
  ArcadeMissedItem,
  ArcadeStats,
  Question
} from '../types';
import { ARCADE_BADGES, ARCADE_GAMES } from '../data/arcadeContent';
import { ArcadeSubjectFilter } from './arcade/arcadeEngine';
import { evaluateArcadeBadges } from '../services/dbService';
import { isArcadeMuted, setArcadeMuted } from '../utils/arcadeSound';
import { StarlightFlight3DGame } from './arcade/StarlightFlight3DGame';
import { StreakSprintGame } from './arcade/StreakSprintGame';
import { PairMatchGame } from './arcade/PairMatchGame';
import { ScienceHunterGame } from './arcade/ScienceHunterGame';
import { SurvivalLadderGame } from './arcade/SurvivalLadderGame';
import { CipherBreakerGame } from './arcade/CipherBreakerGame';

interface PlayAndLearnArcadeProps {
  stats: ArcadeStats;
  defaultLevel?: string;
  initialGameId?: ArcadeGameId | null;
  onUpdateStats: (nextStats: ArcadeStats) => void;
  onBack: () => void;
  onPracticeMissedQuestions?: (questions: Question[]) => void;
}

const EDUCATION_LEVELS = [
  'All Levels (Mixed Progression)',
  'Early Years & Primary (Ages 4–11)',
  'Secondary KS3 (Ages 11–14)',
  'GCSE & High School (Ages 14–16)',
  'Sixth Form & A-Levels (Ages 16–18)',
  'Higher Education & Adult Learning (Ages 18+)'
];

const SUBJECT_OPTIONS: ArcadeSubjectFilter[] = [
  'All',
  'Mathematics',
  'English',
  'Verbal Reasoning',
  'Chemistry',
  'Physics'
];

export const PlayAndLearnArcade: React.FC<PlayAndLearnArcadeProps> = ({
  stats,
  defaultLevel = 'All Levels (Mixed Progression)',
  initialGameId = null,
  onUpdateStats,
  onBack,
  onPracticeMissedQuestions
}) => {
  const [selectedLevel, setSelectedLevel] = useState<string>(defaultLevel);
  const [selectedSubject, setSelectedSubject] = useState<ArcadeSubjectFilter>('All');
  const [activeGameId, setActiveGameId] = useState<ArcadeGameId | null>(initialGameId);
  const [muted, setMuted] = useState<boolean>(() => isArcadeMuted());
  const [newlyUnlockedNotice, setNewlyUnlockedNotice] = useState<string | null>(null);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setArcadeMuted(next);
  };

  const handleCompleteRun = useCallback(
    (payload: {
      gameId: ArcadeGameId;
      score: number;
      xpEarned: number;
      bestStreak: number;
      missedItems: ArcadeMissedItem[];
    }) => {
      const prevBest = stats.highScores[payload.gameId] || 0;
      const mergedMissed = [
        ...payload.missedItems,
        ...(stats.recentMissed || [])
      ].slice(0, 20);

      const provisional: ArcadeStats = {
        ...stats,
        totalXp: stats.totalXp + payload.xpEarned,
        gamesPlayed: stats.gamesPlayed + 1,
        bestStreak: Math.max(stats.bestStreak, payload.bestStreak),
        highScores: {
          ...stats.highScores,
          [payload.gameId]: Math.max(prevBest, payload.score)
        },
        lastPlayedAt: new Date().toISOString(),
        recentMissed: mergedMissed
      };

      const nextBadges = evaluateArcadeBadges(provisional, payload.gameId, payload.score);
      const addedBadges = nextBadges.filter(b => !stats.unlockedBadges.includes(b));
      if (addedBadges.length > 0) {
        const names = addedBadges
          .map(id => ARCADE_BADGES.find(b => b.id === id)?.title)
          .filter(Boolean)
          .join(', ');
        setNewlyUnlockedNotice(`Unlocked badge: ${names}`);
      }

      const finalStats: ArcadeStats = {
        ...provisional,
        unlockedBadges: nextBadges
      };
      onUpdateStats(finalStats);
    },
    [stats, onUpdateStats]
  );

  const renderGameIcon = (id: ArcadeGameId) => {
    switch (id) {
      case 'starlight_flight_3d':
        return <Rocket className="w-6 h-6" />;
      case 'streak_sprint':
        return <Zap className="w-6 h-6" />;
      case 'pair_match':
        return <Grid2x2Check className="w-6 h-6" />;
      case 'science_hunter':
        return <Atom className="w-6 h-6" />;
      case 'survival_ladder':
        return <TrendingUp className="w-6 h-6" />;
      case 'cipher_breaker':
        return <KeyRound className="w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-900 dark:bg-blue-700 text-white flex items-center justify-center shrink-0">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-blue-800 dark:text-blue-300">
              All Ages &amp; Education Levels
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
              Play &amp; Learn Arcade
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={handleToggleMute}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={muted ? 'Unmute arcade sound effects' : 'Mute arcade sound effects'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-blue-700 dark:text-blue-400" />}
            <span>{muted ? 'Sound Off' : 'Sound On'}</span>
          </button>

          {activeGameId ? (
            <button
              type="button"
              onClick={() => setActiveGameId(null)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Arcade Games</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}
        </div>
      </div>

      {/* Real Learner Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Total Arcade XP</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1.5 tabular-nums">
            {stats.totalXp} XP
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Best Streak</span>
            <Flame className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1.5 tabular-nums">
            {stats.bestStreak}×
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Games Played</span>
            <Gamepad2 className="w-4 h-4 text-blue-700 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1.5 tabular-nums">
            {stats.gamesPlayed}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            <span>Mastery Badges</span>
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-slate-100 mt-1.5 tabular-nums">
            {stats.unlockedBadges.length} / {ARCADE_BADGES.length}
          </div>
        </div>
      </div>

      {newlyUnlockedNotice && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3 text-sm font-bold text-emerald-900 dark:text-emerald-200">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{newlyUnlockedNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setNewlyUnlockedNotice(null)}
            className="text-xs underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Active Game View OR Hub Browser */}
      {activeGameId ? (
        <div>
          {activeGameId === 'starlight_flight_3d' && (
            <StarlightFlight3DGame
              schoolLevel={selectedLevel}
              initialSubject={selectedSubject}
              highScore={stats.highScores.starlight_flight_3d || 0}
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
              onPracticeMissedQuestions={onPracticeMissedQuestions}
            />
          )}
          {activeGameId === 'streak_sprint' && (
            <StreakSprintGame
              schoolLevel={selectedLevel}
              initialSubject={selectedSubject}
              highScore={stats.highScores.streak_sprint || 0}
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
              onPracticeMissedQuestions={onPracticeMissedQuestions}
            />
          )}
          {activeGameId === 'pair_match' && (
            <PairMatchGame
              schoolLevel={selectedLevel}
              initialSubject={selectedSubject}
              highScore={stats.highScores.pair_match || 0}
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
            />
          )}
          {activeGameId === 'science_hunter' && (
            <ScienceHunterGame
              highScore={stats.highScores.science_hunter || 0}
              initialMode={
                selectedSubject === 'Chemistry'
                  ? 'chemistry'
                  : selectedSubject === 'Physics'
                  ? 'physics'
                  : 'combined'
              }
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
            />
          )}
          {activeGameId === 'survival_ladder' && (
            <SurvivalLadderGame
              schoolLevel={selectedLevel}
              initialSubject={selectedSubject}
              highScore={stats.highScores.survival_ladder || 0}
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
              onPracticeMissedQuestions={onPracticeMissedQuestions}
            />
          )}
          {activeGameId === 'cipher_breaker' && (
            <CipherBreakerGame
              schoolLevel={selectedLevel}
              highScore={stats.highScores.cipher_breaker || 0}
              onCompleteRun={handleCompleteRun}
              onExit={() => setActiveGameId(null)}
            />
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {/* Level & Subject Filters */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="arcade-level-select"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                >
                  Education Level &amp; Age Stage
                </label>
                <select
                  id="arcade-level-select"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Default Subject Focus
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECT_OPTIONS.map((subj) => (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => setSelectedSubject(subj)}
                      className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedSubject === subj
                          ? 'bg-blue-900 dark:bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      {subj === 'All' ? 'All Subjects' : subj}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 5 Interactive Game Cards */}
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mb-4">
              Choose a Learning Game
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ARCADE_GAMES.map((game) => {
                const best = stats.highScores[game.id] || 0;
                return (
                  <div
                    key={game.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 p-6 flex flex-col justify-between gap-5 transition-colors shadow-xs"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className={`w-12 h-12 rounded-xl ${game.accentBg} ${game.accentText} flex items-center justify-center shrink-0`}>
                          {renderGameIcon(game.id)}
                        </div>
                        <div className="text-right tabular-nums">
                          <div className="text-[11px] font-bold uppercase text-slate-400">
                            Best Score
                          </div>
                          <div className="text-base font-black text-slate-900 dark:text-slate-100">
                            {best} pts
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          {game.subtitle}
                          {game.dimensionLabel ? ` · ${game.dimensionLabel}` : ''} · {game.estimatedTime}
                        </p>
                        <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 mt-0.5">
                          {game.title}
                        </h3>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {game.tagline}
                      </p>

                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Covers: {game.subjectsLabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      id={`launch-arcade-${game.id}-btn`}
                      onClick={() => setActiveGameId(game.id)}
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-blue-900 dark:bg-blue-600 hover:bg-blue-800 dark:hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>Play Game</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mastery Badges */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Arcade Mastery Badges
              </h2>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                {stats.unlockedBadges.length} of {ARCADE_BADGES.length} unlocked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ARCADE_BADGES.map((badge) => {
                const unlocked = stats.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border flex items-start gap-3 ${
                      unlocked
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/70'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 opacity-80'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        unlocked
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {unlocked ? <CheckCircle2 className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {badge.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {badge.description}
                      </p>
                      <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mt-1">
                        Goal: {badge.criteria}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Arcade Mistakes Review */}
          {stats.recentMissed && stats.recentMissed.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                    Recent Missed Arcade Items ({stats.recentMissed.length})
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {stats.recentMissed.slice(0, 8).map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5"
                  >
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {item.subject} · {item.topic}
                    </div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-2">
                      {item.prompt}
                    </p>
                    <div className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                      Correct: {item.correctAnswer}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
