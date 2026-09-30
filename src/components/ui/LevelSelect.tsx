import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { ArrowLeftIcon, LockIcon, StarIcon } from './Icons';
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
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);
  const maxStars = ALL_LEVELS.length * 3;

  return (
    <div
      className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <img src="./level-select-bg.jpg" alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/60 to-neutral-950/95" />
      </div>

      {/* Sticky header */}
      <header className="relative z-10 glass-panel border-b border-emerald-950/60">
        <div className="flex items-center gap-3 px-4 sm:px-6 py-3 max-w-4xl mx-auto">
          <button
            onClick={onBack}
            aria-label="Back to main menu"
            className="flex items-center gap-1.5 min-w-[44px] min-h-[44px] px-3 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-700/50 hover:border-emerald-500/40 active:scale-95 transition-all text-sm font-semibold text-neutral-200 hover:text-white"
          >
            <ArrowLeftIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <h1 className="flex-1 text-center text-lg sm:text-xl font-black tracking-tight">
            SELECT <span className="text-emerald-400">LEVEL</span>
          </h1>

          <div className="flex items-center gap-1.5 glass-panel px-2.5 py-1.5 rounded-full border border-emerald-500/20 text-xs font-mono shrink-0">
            <StarIcon className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
            <strong className="text-white">{totalStars}</strong>
            <span className="text-neutral-500">/{maxStars}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="px-4 sm:px-6 pb-3 max-w-4xl mx-auto">
          <div className="h-0.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-500 rounded-full"
              style={{ width: `${Math.round((totalStars / maxStars) * 100)}%` }}
            />
          </div>
        </div>
      </header>

      {/* Level cards grid */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {ALL_LEVELS.map((level) => {
            const isUnlocked = unlockedLevels.includes(level.id);
            const stars = (levelStars[level.id] ?? 0) as 0 | 1 | 2 | 3;

            return (
              <button
                key={level.id}
                onClick={() => isUnlocked && onSelectLevel(level.id)}
                disabled={!isUnlocked}
                aria-label={isUnlocked ? `Play ${level.name}` : `Level ${level.id} is locked`}
                className={[
                  'relative rounded-2xl p-4 text-left transition-all duration-200 border flex flex-col gap-2.5',
                  isUnlocked
                    ? 'glass-panel-glow border-emerald-500/25 hover:border-emerald-400/60 hover:shadow-xl hover:shadow-emerald-950/30 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer group'
                    : 'bg-neutral-900/30 border-neutral-800/30 opacity-40 cursor-not-allowed',
                ].join(' ')}
              >
                {/* Top row: number badge + star rating */}
                <div className="flex items-center justify-between">
                  <div className={[
                    'w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shrink-0 transition-colors',
                    isUnlocked
                      ? 'bg-emerald-500 text-neutral-950 group-hover:bg-emerald-400 shadow-sm shadow-emerald-950/40'
                      : 'bg-neutral-800 text-neutral-500',
                  ].join(' ')}>
                    {isUnlocked ? level.id : <LockIcon className="w-4 h-4" />}
                  </div>
                  {isUnlocked && <StarDisplay stars={stars} size="sm" />}
                </div>

                {/* Name & info */}
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/80 font-semibold">
                    {level.theme}
                  </span>
                  <h2 className="font-bold text-sm sm:text-base text-white mt-0.5 leading-tight truncate">
                    {level.name}
                  </h2>
                  <p className="text-xs text-neutral-400 mt-1 leading-relaxed line-clamp-2">
                    {level.description}
                  </p>
                </div>

                {/* Footer stats */}
                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 border-t border-neutral-800/50 pt-2">
                  <span>Par: <strong className="text-neutral-300">{level.parTime}s</strong></span>
                  <span>Optimal: <strong className="text-emerald-400">{level.optimalRemovals}</strong></span>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
