import { memo, useMemo } from 'react';
import { useProgressStore } from '../../store/progressStore';
import { StarDisplay } from '../hud/StarDisplay';
import { ArrowLeftIcon, LockIcon, StarIcon, PlayIcon } from './Icons';
import { LEVELS } from '../../levels';
import type { LevelData } from '../../levels/types';

const MAX_STARS = LEVELS.length * 3;
const REMOVABLE_COUNTS = new Map<number, number>(
  LEVELS.map((lvl) => [lvl.id, lvl.blocks.filter((b) => b.type === 'removable').length])
);

interface LevelCardProps {
  level: LevelData;
  isUnlocked: boolean;
  stars: 0 | 1 | 2 | 3;
  onSelectLevel: (id: number) => void;
  onPrefetchGame?: () => void;
}

const LevelCard = memo(function LevelCard({
  level,
  isUnlocked,
  stars,
  onSelectLevel,
  onPrefetchGame,
}: LevelCardProps) {
  const totalRemovables = REMOVABLE_COUNTS.get(level.id) ?? 0;

  return (
    <li className="flex">
      <button
        type="button"
        disabled={!isUnlocked}
        onClick={() => isUnlocked && onSelectLevel(level.id)}
        onPointerEnter={isUnlocked ? onPrefetchGame : undefined}
        onFocus={isUnlocked ? onPrefetchGame : undefined}
        aria-label={isUnlocked ? `Play Level ${level.id}: ${level.name}` : `Level ${level.id} is locked`}
        className={[
          'w-full relative p-5 text-left transition-transform duration-100 flex flex-col justify-between gap-4 min-h-[192px]',
          isUnlocked
            ? 'pixel-box hover:-translate-y-1 active:translate-y-0.5 cursor-pointer group'
            : 'bg-[#110c24] border-2 border-[#2a2159] opacity-60 cursor-not-allowed',
        ].join(' ')}
      >
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <div
                className={[
                  'w-10 h-10 border-2 border-black flex items-center justify-center font-pixel text-xs shrink-0',
                  isUnlocked
                    ? 'bg-[#fbbf24] text-[#451a03] group-hover:bg-[#fcd34d]'
                    : 'bg-[#1c153d] text-neutral-400',
                ].join(' ')}
              >
                {isUnlocked ? level.id : <LockIcon className="w-4 h-4" />}
              </div>
              <div className="min-w-0">
                <span className="inline-block font-pixel text-[8px] uppercase text-[#22c55e]">
                  {level.theme}
                </span>
                <h2 className="font-bold text-sm sm:text-base text-white leading-snug mt-0.5">
                  {level.name}
                </h2>
              </div>
            </div>

            {isUnlocked ? (
              <StarDisplay stars={stars} size="sm" />
            ) : (
              <span className="font-pixel text-[8px] uppercase px-1.5 py-1 bg-[#1c153d] text-neutral-400">
                Locked
              </span>
            )}
          </div>

          <p className="text-xs text-neutral-300 leading-relaxed">
            {level.description}
          </p>
        </div>

        <div className="pt-3 border-t-2 border-[#2a2159] flex items-center justify-between gap-2 text-[11px] font-mono">
          <div className="flex items-center gap-3 text-neutral-400">
            <span>
              Par: <strong className="text-white">{level.parTime}s</strong>
            </span>
            <span>
              Opt: <strong className="text-[#fbbf24]">{level.optimalRemovals}</strong>
              <span className="text-neutral-400">/{totalRemovables}</span>
            </span>
          </div>

          {isUnlocked && (
            <span className="inline-flex items-center gap-1.5 text-[#22c55e] font-pixel text-[9px]">
              <PlayIcon className="w-3 h-3 fill-current" />
              <span>Play</span>
            </span>
          )}
        </div>
      </button>
    </li>
  );
});

interface LevelSelectProps {
  onSelectLevel: (id: number) => void;
  onBack: () => void;
  onPrefetchGame?: () => void;
}

export function LevelSelect({ onSelectLevel, onBack, onPrefetchGame }: LevelSelectProps) {
  const unlockedLevels = useProgressStore((s) => s.unlockedLevels);
  const levelStars = useProgressStore((s) => s.levelStars);

  const unlockedSet = useMemo(() => new Set(unlockedLevels), [unlockedLevels]);
  const totalStars = useMemo(
    () => Object.values(levelStars).reduce((a, b) => a + b, 0 as number),
    [levelStars]
  );
  const progressPct = useMemo(
    () => Math.round((totalStars / MAX_STARS) * 100),
    [totalStars]
  );
  const progressSegments = useMemo(
    () =>
      LEVELS.map((lvl) => {
        const lvlStars = (levelStars[lvl.id] ?? 0) as 0 | 1 | 2 | 3;
        const color =
          lvlStars === 3
            ? 'bg-[#fbbf24]'
            : lvlStars > 0
              ? 'bg-[#22c55e]'
              : 'bg-[#1c153d]';
        return { id: lvl.id, color };
      }),
    [levelStars]
  );

  return (
    <div
      className="absolute inset-0 flex flex-col bg-[#0b0718] text-white select-none overflow-hidden"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* Skip link for keyboard navigation */}
      <a
        href="#levels-grid"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#fbbf24] focus:text-[#0b0718] focus:font-pixel focus:text-[10px]"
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

      {/* Background + midnight indigo tint + CRT scanlines/grid */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/level-select-bg.jpg"
          alt=""
          width={1280}
          height={714}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-[#0b0718]/78" />
        <div className="absolute inset-0 crt-overlay" />
      </div>

      {/* Header */}
      <header className="relative z-10 bg-[#140f2d]/95 border-b-4 border-[#3b2f8a] shrink-0">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to main menu"
              className="pixel-btn inline-flex items-center gap-2 min-h-[44px] px-3 py-2 font-pixel text-[10px] shrink-0"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5 text-[#fbbf24] shrink-0" />
              <span>Menu</span>
            </button>

            <div className="text-center min-w-0">
              <h1 className="font-pixel text-xs sm:text-lg tracking-tight text-[#fbbf24] pixel-text-shadow">
                SELECT STAGE
              </h1>
              <p className="text-[11px] text-neutral-300 hidden sm:block mt-1">
                Complete levels under par time with optimal removals for 3 stars
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 font-pixel text-[10px] sm:text-xs pixel-text-shadow shrink-0">
              <StarIcon className="w-4 h-4 text-[#fbbf24] shrink-0" />
              <strong className="text-white">{totalStars}</strong>
              <span className="text-neutral-400">/{MAX_STARS}</span>
            </div>
          </div>

          {/* Responsive segmented 8-bit level mastery bar (1 block per stage) */}
          <div className="w-full flex items-center gap-3">
            <div
              className="flex-1 flex gap-1 p-1 bg-[#0b0718] border-2 border-[#3b2f8a]"
              role="progressbar"
              aria-label="Overall star progress"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              {progressSegments.map((seg) => (
                <span key={seg.id} className={`flex-1 h-2.5 ${seg.color}`} />
              ))}
            </div>
            <span className="font-pixel text-[10px] text-[#22c55e] shrink-0">
              {progressPct}%
            </span>
          </div>
        </div>
      </header>

      {/* Scrollable Level Cards Grid */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-6 sm:py-8">
        <ul id="levels-grid" className="w-full max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0">
          {LEVELS.map((level) => (
            <LevelCard
              key={level.id}
              level={level}
              isUnlocked={unlockedSet.has(level.id)}
              stars={(levelStars[level.id] ?? 0) as 0 | 1 | 2 | 3}
              onSelectLevel={onSelectLevel}
              onPrefetchGame={onPrefetchGame}
            />
          ))}
        </ul>
      </main>
    </div>
  );
}
