import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { calculateStars } from '../../hooks/useStarRating';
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

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-md z-50 pointer-events-auto p-4 select-none">
      <div className="bg-neutral-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl shadow-emerald-950/50">
        {/* Trophy SVG Icon */}
        <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
            <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0011 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 003.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z" />
          </svg>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Level Complete!</h2>
        <p className="text-sm text-neutral-400 mt-1 mb-5">{level.name}</p>

        {/* Stars */}
        <div className="flex justify-center mb-6">
          <StarDisplay stars={stars} size="lg" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-neutral-850 border border-neutral-800 rounded-2xl p-3">
            <div className="text-emerald-400 font-bold font-mono text-xl">{elapsedTime.toFixed(1)}s</div>
            <div className="text-xs text-neutral-400 mt-0.5">Time</div>
          </div>
          <div className="bg-neutral-850 border border-neutral-800 rounded-2xl p-3">
            <div className="text-white font-bold font-mono text-xl">{removedBlockIds.size}</div>
            <div className="text-xs text-neutral-400 mt-0.5">Blocks Removed</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5">
          {level.id < 5 && (
            <button
              onPointerDown={onNextLevel}
              className="w-full min-h-[50px] bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-bold text-base rounded-xl py-3 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/60"
            >
              Next Level
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
              </svg>
            </button>
          )}

          <button
            onPointerDown={onRetry}
            className="w-full min-h-[46px] bg-neutral-800 hover:bg-neutral-750 text-neutral-200 hover:text-white font-semibold rounded-xl py-2.5 active:scale-[0.98] transition-all flex items-center justify-center gap-2 border border-neutral-700/60"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-emerald-400">
              <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
            </svg>
            Restart Level
          </button>

          <button
            onPointerDown={onMenu}
            className="w-full min-h-[42px] text-neutral-400 hover:text-neutral-200 font-medium rounded-xl py-2 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
            </svg>
            Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
