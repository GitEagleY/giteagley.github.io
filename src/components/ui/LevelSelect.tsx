import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { ArrowLeftIcon, LockIcon, StarIcon, PlayIcon } from './Icons';
import { LEVELS } from '../../levels';

interface LevelSelectProps {
  onSelectLevel: (id: number) => void;
  onBack: () => void;
  onPrefetchGame?: () => void;
}

export function LevelSelect({ onSelectLevel, onBack, onPrefetchGame }: LevelSelectProps) {
  const unlockedLevels = useProgressStore((s) => s.unlockedLevels);
  const levelStars = useProgressStore((s) => s.levelStars);
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);
  const maxStars = LEVELS.length * 3;
  const progressPct = Math.round((totalStars / maxStars) * 100);

  return (
    <div
      className="absolute inset-0 flex flex-col bg-[#111312] text-white select-none overflow-hidden"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* Skip link for keyboard navigation */}
      <a
        href="#levels-grid"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[2px] focus:bg-[#22c55e] focus:text-[#0a0c0b] focus:font-bold"
      >
        Skip to levels list
      </a>

      {/* Hidden semantic breadcrumb trail */}
      <nav aria-label="Breadcrumb" className="sr-only">
        <ol>
          <li><a href="/">Home</a></li>
          <li aria-current="page">Select Stage</li>
        </ol>
      </nav>

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/level-select-bg.jpg"
          alt=""
          width={1280}
          height={714}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      {/* Sticky Header */}
      <header className="relative z-10 voxel-panel-flat border-x-0 border-t-0 shrink-0">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to main menu"
              className="voxel-btn-secondary inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-[2px] text-xs sm:text-sm font-bold shrink-0"
            >
              <ArrowLeftIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
              <span>Menu</span>
            </button>

            <div className="text-center min-w-0">
              <h1 className="text-base sm:text-2xl font-black tracking-tight text-white">
                SELECT <span className="text-[#22c55e]">STAGE</span>
              </h1>
              <p className="text-[11px] text-neutral-400 hidden sm:block">
                Complete levels under par time with optimal removals for 3 stars
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-[#111312] border-2 border-[#2e3330] px-3 py-2 rounded-[2px] text-xs sm:text-sm font-mono shrink-0">
              <StarIcon className="w-4 h-4 text-[#eab308] shrink-0" />
              <strong className="text-white font-bold">{totalStars}</strong>
              <span className="text-neutral-400">/{maxStars}</span>
            </div>
          </div>

          {/* Flat Progress Bar */}
          <div className="w-full flex items-center gap-3">
            <div
              className="flex-1 h-2 bg-[#111312] border-2 border-[#2e3330] overflow-hidden"
              role="progressbar"
              aria-label="Overall star progress"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-[#22c55e] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-[#22c55e] font-bold shrink-0">
              {progressPct}%
            </span>
          </div>
        </div>
      </header>

      {/* Scrollable Level Cards Grid */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-5 sm:py-8">
        <ul id="levels-grid" className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 list-none p-0 m-0">
          {LEVELS.map((level) => {
            const isUnlocked = unlockedLevels.includes(level.id);
            const stars = (levelStars[level.id] ?? 0) as 0 | 1 | 2 | 3;
            const totalRemovables = level.blocks.filter((b) => b.type === 'removable').length;

            return (
              <li key={level.id} className="flex">
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onSelectLevel(level.id)}
                  onPointerEnter={isUnlocked ? onPrefetchGame : undefined}
                  onFocus={isUnlocked ? onPrefetchGame : undefined}
                  aria-label={isUnlocked ? `Play Level ${level.id}: ${level.name}` : `Level ${level.id} is locked`}
                  className={[
                    'w-full relative rounded-[2px] p-5 text-left transition-colors duration-100 flex flex-col justify-between gap-4 min-h-[188px]',
                    isUnlocked
                      ? 'voxel-panel hover:border-[#22c55e] hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer group'
                      : 'bg-[#141715] border-2 border-[#252927] opacity-60 cursor-not-allowed',
                  ].join(' ')}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={[
                            'w-10 h-10 rounded-[2px] border-2 flex items-center justify-center font-black text-base shrink-0',
                            isUnlocked
                              ? 'bg-[#22c55e] border-[#16a34a] text-[#0a0c0b] group-hover:bg-[#4ade80]'
                              : 'bg-[#1f2321] border-[#2e3330] text-neutral-400',
                          ].join(' ')}
                        >
                          {isUnlocked ? level.id : <LockIcon className="w-4 h-4" />}
                        </div>
                        <div>
                          <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#22c55e] font-bold">
                            {level.theme}
                          </span>
                          <h2 className="font-extrabold text-base sm:text-lg text-white leading-snug">
                            {level.name}
                          </h2>
                        </div>
                      </div>

                      {isUnlocked ? (
                        <StarDisplay stars={stars} size="sm" />
                      ) : (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-[2px] bg-[#1f2321] border border-[#2e3330] text-neutral-400">
                          Locked
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {level.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t-2 border-[#2e3330] flex items-center justify-between gap-2 text-[11px] font-mono">
                    <div className="flex items-center gap-3 text-neutral-400">
                      <span>
                        Par: <strong className="text-white">{level.parTime}s</strong>
                      </span>
                      <span>
                        Opt: <strong className="text-[#22c55e]">{level.optimalRemovals}</strong>
                        <span className="text-neutral-400">/{totalRemovables}</span>
                      </span>
                    </div>

                    {isUnlocked && (
                      <span className="inline-flex items-center gap-1 text-[#22c55e] font-sans font-bold text-xs">
                        <PlayIcon className="w-3.5 h-3.5 fill-current" />
                        <span>Play</span>
                      </span>
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </main>
    </div>
  );
}
