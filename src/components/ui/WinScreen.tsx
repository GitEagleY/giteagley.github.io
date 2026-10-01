import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { calculateStars } from '../../hooks/useStarRating';
import { TrophyIcon, ArrowRightIcon, RetryIcon, MenuIcon, CheckIcon } from './Icons';
import { useEffect, useRef } from 'react';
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
  // useRef guard prevents double-fire if the component re-renders while WIN is active
  const savedRef = useRef(false);

  useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;
    saveStars(level.id, Math.max(1, stars) as 1 | 2 | 3);
    if (level.id < 5) unlockLevel(level.id + 1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const underTime = elapsedTime <= level.parTime;
  const underRemovals = removedBlockIds.size <= level.optimalRemovals;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-xl z-50 pointer-events-auto p-4 select-none overflow-y-auto">
      <div className="glass-panel-glow border-emerald-500/40 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl relative my-auto animate-modal">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-28 h-28 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Trophy icon */}
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-b from-emerald-500/20 to-transparent border border-emerald-400/30 flex items-center justify-center">
          <TrophyIcon className="w-7 h-7 text-emerald-400" />
        </div>

        <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/50">
          Level {level.id} Cleared
        </span>
        <h2 className="text-xl font-black text-white tracking-tight mt-2 mb-4">
          {level.name}
        </h2>

        {/* Stars */}
        <div className="flex justify-center mb-5">
          <StarDisplay stars={stars} size="lg" />
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className="glass-panel rounded-xl p-3 text-left">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Time</span>
              {underTime && <CheckIcon className="w-3 h-3 text-emerald-400" />}
            </div>
            <div className="text-lg font-black font-mono text-white">{elapsedTime.toFixed(1)}s</div>
            <div className="text-[9px] text-neutral-500 font-mono">Par: {level.parTime}s</div>
          </div>
          <div className="glass-panel rounded-xl p-3 text-left">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Blocks</span>
              {underRemovals && <CheckIcon className="w-3 h-3 text-emerald-400" />}
            </div>
            <div className="text-lg font-black font-mono text-white">{removedBlockIds.size}</div>
            <div className="text-[9px] text-neutral-500 font-mono">Optimal: {level.optimalRemovals}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          {level.id < 5 ? (
            <button
              onClick={onNextLevel}
              className="w-full h-12 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base tracking-wide shadow-lg shadow-emerald-950/60 active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-b-4 border-emerald-700"
            >
              NEXT LEVEL
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onMenu}
              className="w-full h-12 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-neutral-950 font-black text-base tracking-wide shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 border-b-4 border-emerald-700"
            >
              ALL DONE! 🎉
            </button>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onRetry}
              className="h-11 px-3 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-200 hover:text-white font-semibold text-xs border border-neutral-700/50 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <RetryIcon className="w-3.5 h-3.5 text-emerald-400" />
              Retry
            </button>
            <button
              onClick={onMenu}
              className="h-11 px-3 rounded-xl glass-panel hover:bg-neutral-800 text-neutral-200 hover:text-white font-semibold text-xs border border-neutral-700/50 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              <MenuIcon className="w-3.5 h-3.5 text-neutral-400" />
              Levels
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
