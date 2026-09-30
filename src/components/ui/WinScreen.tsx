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
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-gray-900 border border-gray-700 rounded-3xl p-8 max-w-sm w-full mx-4 text-center shadow-2xl">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-white mb-2">Level Complete!</h2>
        <p className="text-gray-400 mb-6">{level.name}</p>
        <div className="flex justify-center mb-6">
          <StarDisplay stars={stars} size="lg" />
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-gray-400 mb-6">
          <div className="bg-gray-800 rounded-xl p-3">
            <div className="text-white font-bold text-lg">{elapsedTime.toFixed(1)}s</div>
            <div>Time</div>
          </div>
          <div className="bg-gray-800 rounded-xl p-3">
            <div className="text-white font-bold text-lg">{removedBlockIds.size}</div>
            <div>Blocks Removed</div>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {level.id < 5 && (
            <button
              onPointerDown={onNextLevel}
              className="w-full min-h-[52px] bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold text-lg rounded-2xl py-3 active:scale-95 transition-all"
            >
              Next Level →
            </button>
          )}
          <button
            onPointerDown={onRetry}
            className="w-full min-h-[52px] bg-gray-700 hover:bg-gray-600 text-white font-bold rounded-2xl py-3 active:scale-95 transition-all"
          >
            🔄 Retry
          </button>
          <button
            onPointerDown={onMenu}
            className="w-full min-h-[48px] text-gray-400 hover:text-white font-medium rounded-2xl py-2 active:scale-95 transition-all"
          >
            ☰ Level Select
          </button>
        </div>
      </div>
    </div>
  );
}
