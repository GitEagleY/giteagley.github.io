import { useGameStore } from '../../store/gameStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useStarRating } from '../../hooks/useStarRating';
import { useMemo } from 'react';
import type { LevelData } from '../../levels/types';

import level1 from '../../levels/level1';
import level2 from '../../levels/level2';
import level3 from '../../levels/level3';
import level4 from '../../levels/level4';
import level5 from '../../levels/level5';

const LEVELS: Record<number, LevelData> = { 1: level1, 2: level2, 3: level3, 4: level4, 5: level5 };

interface HUDProps {
  onReset: () => void;
  onMenu: () => void;
}

export function HUD({ onReset, onMenu }: HUDProps) {
  const { phase, currentLevelId, elapsedTime, removedBlockIds } = useGameStore();
  const level = LEVELS[currentLevelId];
  const isRolling = phase === 'ROLLING';
  useGameTimer(isRolling);

  const stars = useStarRating(level, elapsedTime, removedBlockIds.size);

  const timerColor = useMemo(() => {
    if (elapsedTime > level.parTime) return 'text-red-400';
    if (elapsedTime > level.parTime * 0.8) return 'text-yellow-400';
    return 'text-emerald-400';
  }, [elapsedTime, level.parTime]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col select-none">
      {/* Top status bar */}
      <div className="flex justify-between items-start p-4 sm:p-5 pointer-events-auto">
        {/* Level details */}
        <div className="bg-neutral-900/85 backdrop-blur-md border border-neutral-800 rounded-2xl px-4 py-2.5 text-white shadow-lg">
          <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">
            Level {currentLevelId}
          </div>
          <div className="text-base sm:text-lg font-bold tracking-tight">{level.name}</div>
          <div className="text-xs text-neutral-400">{level.description}</div>
        </div>

        {/* Rolling Timer and Stars */}
        <div className="flex flex-col items-end gap-2">
          {isRolling && (
            <div
              className={`bg-neutral-900/85 backdrop-blur-md border border-neutral-800 rounded-2xl px-4 py-2 font-mono text-xl sm:text-2xl font-bold shadow-lg ${timerColor}`}
            >
              {elapsedTime.toFixed(1)}s
            </div>
          )}
          {isRolling && (
            <div className="bg-neutral-900/85 backdrop-blur-md border border-neutral-800 rounded-xl px-3 py-1.5 shadow-lg">
              <StarDisplay stars={stars} size="sm" />
            </div>
          )}
        </div>
      </div>

      {/* Removed blocks counter during PLAYING */}
      {phase === 'PLAYING' && (
        <div className="flex justify-center mt-1">
          <div className="bg-neutral-900/85 backdrop-blur-md border border-emerald-950/70 rounded-full px-4 py-1.5 text-neutral-200 text-xs sm:text-sm font-medium shadow-md flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Blocks removed: <span className="font-bold text-white">{removedBlockIds.size}</span>
            <span className="text-neutral-500">/</span>
            <span className="text-emerald-400 font-mono">{level.optimalRemovals} optimal</span>
          </div>
        </div>
      )}

      {/* Flexible spacer */}
      <div className="flex-1" />

      {/* Bottom controls */}
      <div className="flex justify-between items-end p-4 sm:p-5 pointer-events-auto">
        {/* Menu button */}
        <button
          onPointerDown={onMenu}
          aria-label="Return to Level Select"
          className="min-h-[48px] px-4 py-2.5 bg-neutral-900/85 hover:bg-neutral-800 backdrop-blur-md border border-neutral-700/60 text-neutral-200 hover:text-white rounded-2xl text-sm font-medium transition-all active:scale-95 flex items-center gap-2 shadow-lg"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
          </svg>
          <span className="hidden sm:inline">Levels</span>
        </button>

        {/* Big Roll action button */}
        <RollButton />

        {/* Restart button */}
        <button
          onPointerDown={onReset}
          aria-label="Restart current level"
          className="min-h-[48px] px-4 py-2.5 bg-neutral-900/85 hover:bg-neutral-800 backdrop-blur-md border border-neutral-700/60 text-neutral-200 hover:text-white rounded-2xl text-sm font-medium transition-all active:scale-95 flex items-center gap-2 shadow-lg"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-emerald-400">
            <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
          </svg>
          <span>Restart</span>
        </button>
      </div>
    </div>
  );
}
