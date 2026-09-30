import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import level1 from '../../levels/level1';
import level2 from '../../levels/level2';
import level3 from '../../levels/level3';
import level4 from '../../levels/level4';
import level5 from '../../levels/level5';
import type { LevelData } from '../../levels/types';

const ALL_LEVELS: LevelData[] = [level1, level2, level3, level4, level5];

interface LevelSelectProps {
  onSelectLevel: (id: number) => void;
  onBack: () => void;
}

export function LevelSelect({ onSelectLevel, onBack }: LevelSelectProps) {
  const { unlockedLevels, levelStars } = useProgressStore();

  return (
    <div className="absolute inset-0 flex flex-col bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="flex items-center p-6 gap-4">
        <button
          onPointerDown={onBack}
          className="min-h-[48px] min-w-[48px] bg-gray-700 hover:bg-gray-600 text-white rounded-xl px-4 py-2 active:scale-95 transition-all"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-white">Select Level</h1>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-6">
        <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
          {ALL_LEVELS.map((level) => {
            const isUnlocked = unlockedLevels.includes(level.id);
            const stars = levelStars[level.id] ?? 0;
            return (
              <button
                key={level.id}
                onPointerDown={() => isUnlocked && onSelectLevel(level.id)}
                disabled={!isUnlocked}
                className={`
                  min-h-[80px] rounded-2xl p-4 text-left transition-all active:scale-95
                  flex items-center justify-between
                  ${isUnlocked
                    ? 'bg-gray-700 hover:bg-gray-600 text-white cursor-pointer'
                    : 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  }
                `}
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${isUnlocked ? 'bg-blue-500' : 'bg-gray-700'}`}>
                    {isUnlocked ? level.id : '🔒'}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{level.name}</div>
                    <div className="text-sm text-gray-400">{level.description}</div>
                    <div className="text-xs text-gray-500 mt-0.5">Par: {level.parTime}s · Optimal: {level.optimalRemovals} blocks</div>
                  </div>
                </div>
                {isUnlocked && <StarDisplay stars={stars as 0 | 1 | 2 | 3} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
