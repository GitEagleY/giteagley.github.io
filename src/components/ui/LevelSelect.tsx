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
      className="absolute inset-0 flex flex-col bg-neutral-950 text-white select-none overflow-hidden"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* Skip link for keyboard navigation */}
      <a
        href="#levels-grid"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-emerald-500 focus:text-neutral-950 focus:font-bold"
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
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/60 to-neutral-950/95" />
      </div>

      {/* Sticky Header */}
      <header className="relative z-10 glass-panel border-b border-emerald-950/80 shrink-0">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to main menu"
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700/60 hover:border-emerald-500/50 active:scale-95 transition-all text-xs sm:text-sm font-semibold text-neutral-100 shrink-0"
            >
              <ArrowLeftIcon className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Menu</span>
            </button>

            <div className="text-center min-w-0">
              <h1 className="text-base sm:text-2xl font-black tracking-tight text-white">
                SELECT <span className="text-emerald-400">STAGE</span>
              </h1>
              <p className="text-[11px] text-neutral-400 hidden sm:block">
                Complete levels under par time with optimal removals for 3 stars
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 glass-panel px-3 py-2 rounded-xl border border-emerald-500/25 text-xs sm:text-sm font-mono shrink-0">
              <StarIcon className="w-4 h-4 text-yellow-400 shrink-0" />
              <strong className="text-white font-bold">{totalStars}</strong>
              <span className="text-neutral-400">/{maxStars}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full flex items-center gap-3">
            <div
              className="flex-1 h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800"
              role="progressbar"
              aria-label="Overall star progress"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-500 rounded-full"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[11px] font-mono text-emerald-400 font-semibold shrink-0">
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
                  'w-full relative rounded-2xl p-5 text-left transition-all duration-200 border flex flex-col justify-between gap-4 min-h-[188px]',
                  isUnlocked
                    ? 'glass-panel-glow border-emerald-500/30 hover:border-emerald-400/70 hover:-translate-y-0.5 active:scale-[0.99] cursor-pointer group'
                    : 'bg-neutral-900/55 border-neutral-800/60 opacity-55 cursor-not-allowed',
                ].join(' ')}
              >
                <div className="space-y-3">
                  {/* Top row: Level number badge + theme + star rating */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={[
                          'w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shrink-0 transition-colors',
                          isUnlocked
                            ? 'bg-emerald-500 text-neutral-950 group-hover:bg-emerald-400 shadow-md shadow-emerald-950/50'
                            : 'bg-neutral-800 text-neutral-400',
                        ].join(' ')}
                      >
                        {isUnlocked ? level.id : <LockIcon className="w-4 h-4" />}
                      </div>
                      <div>
                        <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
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
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-800 text-neutral-400">
                        Locked
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {level.description}
                  </p>
                </div>

                {/* Footer metadata */}
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-2 text-[11px] font-mono">
                  <div className="flex items-center gap-3 text-neutral-400">
                    <span>
                      Par: <strong className="text-white">{level.parTime}s</strong>
                    </span>
                    <span>
                      Opt: <strong className="text-emerald-400">{level.optimalRemovals}</strong>
                      <span className="text-neutral-400">/{totalRemovables}</span>
                    </span>
                  </div>

                  {isUnlocked && (
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-sans font-bold text-xs group-hover:translate-x-0.5 transition-transform">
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
