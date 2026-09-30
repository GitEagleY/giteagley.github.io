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
    <div className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none">
      {/* Semantic Header with clear spacing and back navigation */}
      <header className="w-full flex items-center justify-between px-6 py-5 bg-neutral-900/80 border-b border-emerald-950/60 backdrop-blur-md z-20">
        <button
          onPointerDown={onBack}
          aria-label="Back to Main Menu"
          className="min-h-[44px] px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 hover:text-white rounded-xl active:scale-95 transition-all flex items-center gap-2 font-medium text-sm border border-neutral-700/60 shadow-sm"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
          Back
        </button>

        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <span className="text-emerald-400">Select</span> Level
        </h1>

        {/* Balance layout */}
        <div className="w-[72px]" />
      </header>

      {/* Main scrollable list */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 gap-3.5 max-w-lg mx-auto pb-10">
          {ALL_LEVELS.map((level) => {
            const isUnlocked = unlockedLevels.includes(level.id);
            const stars = (levelStars[level.id] ?? 0) as 0 | 1 | 2 | 3;

            return (
              <button
                key={level.id}
                onPointerDown={() => isUnlocked && onSelectLevel(level.id)}
                disabled={!isUnlocked}
                className={`
                  w-full min-h-[84px] rounded-2xl p-4 text-left transition-all duration-150
                  flex items-center justify-between gap-4 border
                  ${
                    isUnlocked
                      ? 'bg-neutral-900/90 border-emerald-500/25 hover:border-emerald-400/60 hover:bg-neutral-850 hover:shadow-lg hover:shadow-emerald-950/40 active:scale-[0.98] cursor-pointer'
                      : 'bg-neutral-900/40 border-neutral-800/40 opacity-55 cursor-not-allowed'
                  }
                `}
                style={{ WebkitTapHighlightColor: 'transparent' }}
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Level Number or Lock Badge */}
                  <div
                    className={`
                      w-13 h-13 rounded-xl flex items-center justify-center shrink-0 font-bold text-lg
                      ${
                        isUnlocked
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
                          : 'bg-neutral-800 text-neutral-500'
                      }
                    `}
                  >
                    {isUnlocked ? (
                      level.id
                    ) : (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-neutral-500">
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
                      </svg>
                    )}
                  </div>

                  {/* Level Info */}
                  <div className="min-w-0">
                    <div className="font-semibold text-base sm:text-lg text-white truncate">
                      {level.name}
                    </div>
                    <div className="text-xs sm:text-sm text-neutral-400 truncate">
                      {level.description}
                    </div>
                    <div className="text-[11px] text-emerald-400/80 mt-1 font-mono">
                      Par: {level.parTime}s · Optimal: {level.optimalRemovals} removals
                    </div>
                  </div>
                </div>

                {/* Stars */}
                {isUnlocked && (
                  <div className="shrink-0">
                    <StarDisplay stars={stars} size="sm" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
