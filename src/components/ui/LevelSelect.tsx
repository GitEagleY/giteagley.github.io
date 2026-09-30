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
  const progressPercent = Math.round((totalStars / maxStars) * 100);

  return (
    <div className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none overflow-hidden">
      {/* Background ambient isometric grid with soft falloff */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <img
          src="./level-select-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-20 filter brightness-70 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/70 to-neutral-950/95" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-600/10 rounded-full blur-[140px]" />
      </div>

      {/* Sticky Responsive Header */}
      <header className="w-full glass-panel border-b border-emerald-950/60 z-20 pt-[var(--sat)] px-4 sm:px-8 py-3.5 sm:py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          {/* Back button */}
          <button
            onClick={onBack}
            aria-label="Back to Main Menu"
            className="min-h-[44px] px-3.5 sm:px-4 py-2 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-700/60 hover:border-emerald-500/40 active:scale-95 transition-all flex items-center gap-2 text-sm font-semibold shadow-sm"
          >
            <ArrowLeftIcon className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Back</span>
          </button>

          {/* Title */}
          <div className="text-center">
            <h1 className="text-lg sm:text-2xl font-black tracking-tight text-white">
              SELECT <span className="text-emerald-400">LEVEL</span>
            </h1>
          </div>

          {/* Progress summary pill */}
          <div className="flex items-center gap-2 bg-neutral-900/90 border border-emerald-500/25 px-3 py-1.5 rounded-full text-xs font-medium">
            <StarIcon className="w-4 h-4 text-yellow-400 shrink-0" />
            <span className="text-neutral-300 font-mono">
              <strong className="text-white">{totalStars}</strong>/{maxStars}
            </span>
          </div>
        </div>

        {/* Mini progress bar across header */}
        <div className="max-w-5xl mx-auto mt-2.5 h-1 w-full bg-neutral-800/80 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Responsive Grid List */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-[calc(1.5rem+var(--sab))]">
          {ALL_LEVELS.map((level) => {
            const isUnlocked = unlockedLevels.includes(level.id);
            const stars = (levelStars[level.id] ?? 0) as 0 | 1 | 2 | 3;

            return (
              <button
                key={level.id}
                onClick={() => isUnlocked && onSelectLevel(level.id)}
                disabled={!isUnlocked}
                className={`
                  relative rounded-2xl p-5 text-left transition-all duration-200 border flex flex-col justify-between
                  min-h-[140px] sm:min-h-[160px]
                  ${
                    isUnlocked
                      ? 'glass-panel-glow border-emerald-500/30 hover:border-emerald-400/70 hover:shadow-xl hover:shadow-emerald-950/50 hover:-translate-y-1 active:scale-[0.98] cursor-pointer group'
                      : 'bg-neutral-900/40 border-neutral-800/40 opacity-50 cursor-not-allowed'
                  }
                `}
              >
                {/* Card Top: Number badge, Theme tag, Stars */}
                <div className="flex items-start justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <div
                      className={`
                        w-11 h-11 rounded-xl flex items-center justify-center font-black text-lg shrink-0 transition-colors
                        ${
                          isUnlocked
                            ? 'bg-emerald-500 text-neutral-950 group-hover:bg-emerald-400 shadow-md shadow-emerald-950/60'
                            : 'bg-neutral-800 text-neutral-500'
                        }
                      `}
                    >
                      {isUnlocked ? level.id : <LockIcon className="w-5 h-5 text-neutral-500" />}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/90 font-semibold px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-900/40">
                        {level.theme}
                      </span>
                      <h2 className="font-bold text-base sm:text-lg text-white mt-0.5 line-clamp-1">
                        {level.name}
                      </h2>
                    </div>
                  </div>

                  {isUnlocked && (
                    <div className="shrink-0">
                      <StarDisplay stars={stars} size="sm" />
                    </div>
                  )}
                </div>

                {/* Card Description */}
                <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 my-2.5 font-medium">
                  {level.description}
                </p>

                {/* Card Footer: Par time & removals target */}
                <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 border-t border-neutral-800/60 pt-2.5 w-full">
                  <span>Par: <strong className="text-neutral-300">{level.parTime}s</strong></span>
                  <span>Optimal: <strong className="text-emerald-400">{level.optimalRemovals} blocks</strong></span>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
