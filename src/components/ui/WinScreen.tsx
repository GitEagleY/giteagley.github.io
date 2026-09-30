import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { calculateStars } from '../../hooks/useStarRating';
import { TrophyIcon, ArrowRightIcon, RetryIcon, MenuIcon, CheckIcon } from './Icons';
import { useEffect } from 'react';
import type { LevelData } from '../../levels/types';

interface WinScreenProps {
  level: LevelData;
  onNextLevel: () => void;
  onRetry: () => void;
  onMenu: () => void;
}

export function WinScreen({ level, onNextLevel, onRetry, onMenu }: WinScreenProps) {
  const { elapsedTime, removedBlockIds } = useGameStore();
  const { saveStars, unlockLevel } = useProgressStore();
  const stars = calculateStars(level, elapsedTime, removedBlockIds.size);

  useEffect(() => {
    saveStars(level.id, Math.max(1, stars) as 1 | 2 | 3);
    if (level.id < 5) unlockLevel(level.id + 1);
  }, [level.id, stars, saveStars, unlockLevel]);

  const underTime = elapsedTime <= level.parTime;
  const underRemovals = removedBlockIds.size <= level.optimalRemovals;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/85 backdrop-blur-xl z-50 pointer-events-auto p-4 select-none overflow-y-auto">
      <div className="glass-panel-glow border-emerald-500/40 rounded-3xl p-6 sm:p-8 max-w-sm sm:max-w-md w-full text-center shadow-2xl relative my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Glow halo */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Celebration Trophy Icon */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 rounded-3xl bg-gradient-to-b from-emerald-500/20 to-green-500/5 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-xl shadow-emerald-950/80">
          <TrophyIcon className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400" />
        </div>

        {/* Level Name & Title */}
        <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-800/50">
          Level {level.id} Cleared
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1.5">
          {level.name}
        </h2>

        {/* Star Rating Presentation */}
        <div className="flex justify-center my-4">
          <StarDisplay stars={stars} size="lg" />
        </div>

        {/* Objectives / Performance Breakdown */}
        <div className="grid grid-cols-2 gap-2.5 mb-5 text-left">
          {/* Time Stat Card */}
          <div className="glass-panel rounded-2xl p-3 border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-neutral-400 font-medium">Clear Time</span>
              {underTime && <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-lg sm:text-xl font-black font-mono text-white mt-0.5">
              {elapsedTime.toFixed(1)}s
            </div>
            <div className="text-[10px] text-neutral-500 mt-0.5 font-mono">
              Par: {level.parTime}s
            </div>
          </div>

          {/* Blocks Removed Stat Card */}
          <div className="glass-panel rounded-2xl p-3 border-neutral-800">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-neutral-400 font-medium">Blocks</span>
              {underRemovals && <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-lg sm:text-xl font-black font-mono text-white mt-0.5">
              {removedBlockIds.size}
            </div>
            <div className="text-[10px] text-neutral-500 mt-0.5 font-mono">
              Optimal: {level.optimalRemovals}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          {level.id < 5 ? (
            <button
              onClick={onNextLevel}
              className="w-full min-h-[52px] sm:min-h-[56px] px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base sm:text-lg tracking-wide shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
            >
              <span>NEXT LEVEL</span>
              <ArrowRightIcon className="w-5 h-5 text-neutral-950" />
            </button>
          ) : (
            <button
              onClick={onMenu}
              className="w-full min-h-[52px] sm:min-h-[56px] px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base sm:text-lg tracking-wide shadow-xl shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 border-b-4 border-emerald-700"
            >
              <span>ALL LEVELS CLEARED!</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onRetry}
              className="min-h-[46px] px-4 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-neutral-700/60 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <RetryIcon className="w-4 h-4 text-emerald-400" />
              <span>Retry</span>
            </button>

            <button
              onClick={onMenu}
              className="min-h-[46px] px-4 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-200 hover:text-white font-semibold text-xs sm:text-sm border border-neutral-700/60 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <MenuIcon className="w-4 h-4 text-neutral-400" />
              <span>Levels</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
