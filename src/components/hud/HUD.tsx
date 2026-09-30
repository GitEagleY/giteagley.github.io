import { useGameStore } from '../../store/gameStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useStarRating } from '../../hooks/useStarRating';
import { useMemo } from 'react';
import type { LevelData } from '../../levels/types';

// Import all levels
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
    return 'text-green-400';
  }, [elapsedTime, level.parTime]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col">
      {/* Top bar */}
      <div className="flex justify-between items-start p-4 pointer-events-auto">
        <div className="bg-black/60 rounded-xl px-4 py-2 text-white">
          <div className="text-xs text-gray-400 uppercase tracking-widest">Level {currentLevelId}</div>
          <div className="text-lg font-bold">{level.name}</div>
          <div className="text-xs text-gray-300">{level.description}</div>
        </div>
        <div className="flex flex-col items-end gap-2">
          {isRolling && (
            <div className={`bg-black/60 rounded-xl px-4 py-2 font-mono text-2xl font-bold ${timerColor}`}>
              {elapsedTime.toFixed(1)}s
            </div>
          )}
          {isRolling && (
            <div className="bg-black/60 rounded-xl px-3 py-1">
              <StarDisplay stars={stars} />
            </div>
          )}
        </div>
      </div>

      {/* Removed blocks counter during PLAYING */}
      {phase === 'PLAYING' && (
        <div className="flex justify-center mt-2">
          <div className="bg-black/60 rounded-xl px-4 py-1 text-white text-sm">
            Blocks removed: {removedBlockIds.size} / {level.optimalRemovals} optimal
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom controls */}
      <div className="flex justify-between items-end p-4 pointer-events-auto">
        <div className="flex gap-2">
          <button
            onPointerDown={onMenu}
            className="min-h-[48px] min-w-[48px] bg-black/60 hover:bg-black/80 text-white rounded-xl px-4 py-2 text-sm font-medium transition-all active:scale-95"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            ☰ Menu
          </button>
        </div>

        <RollButton />

        <button
          onPointerDown={onReset}
          className="min-h-[48px] min-w-[48px] bg-black/60 hover:bg-black/80 text-white rounded-xl px-4 py-2 text-sm font-medium transition-all active:scale-95"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          🔄 Reset
        </button>
      </div>
    </div>
  );
}
