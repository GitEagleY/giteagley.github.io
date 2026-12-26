import { useEffect, useRef } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useProgressStore } from '../../store/progressStore';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { StarDisplay } from '../hud/StarDisplay';
import { calculateStars } from '../../hooks/useStarRating';
import { getNextLevelId } from '../../levels';
import { TrophyIcon, ArrowRightIcon, RetryIcon, MenuIcon, CheckIcon } from './Icons';
import type { LevelData } from '../../levels/types';

interface WinScreenProps {
  level: LevelData;
  onNextLevel: () => void;
  onRetry: () => void;
  onMenu: () => void;
}

export function WinScreen({ level, onNextLevel, onRetry, onMenu }: WinScreenProps) {
  const elapsedTime = useGameStore((s) => s.elapsedTime);
  const removedCount = useGameStore((s) => s.removedBlockIds.size);
  const saveStars = useProgressStore((s) => s.saveStars);
  const unlockLevel = useProgressStore((s) => s.unlockLevel);

  const stars = calculateStars(level, elapsedTime, removedCount);
  const nextLevelId = getNextLevelId(level.id);
  const savedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useRef<HTMLButtonElement>(null);

  useFocusTrap({ containerRef: dialogRef, initialFocusRef: primaryBtnRef, onEscape: onMenu });

  useEffect(() => {
    if (savedRef.current) return;
    savedRef.current = true;
    saveStars(level.id, stars);
    if (nextLevelId !== null) unlockLevel(nextLevelId);
  }, [level.id, nextLevelId, saveStars, unlockLevel, stars]);

  const underTime = elapsedTime <= level.parTime;
  const underRemovals = removedCount <= level.optimalRemovals;

  return (
    <div
      ref={dialogRef}
      className="absolute inset-0 flex items-center justify-center bg-black/80 z-50 pointer-events-auto p-4 select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-title"
    >
      <div className="pixel-box-green p-6 max-w-sm w-full text-center relative my-auto animate-modal">
        <div className="w-14 h-14 mx-auto mb-3 bg-[#14532d] border-2 border-[#22c55e] flex items-center justify-center">
          <TrophyIcon className="w-8 h-8 text-[#fbbf24]" />
        </div>

        <span className="inline-block font-pixel text-[9px] uppercase tracking-wider text-[#22c55e]">
          Level {level.id} Cleared
        </span>
        <h2 id="win-title" className="font-pixel text-lg sm:text-xl text-[#fbbf24] pixel-text-shadow mt-2 mb-4">
          {stars === 3 ? 'Flawless!' : stars === 2 ? 'Great Job!' : 'Completed!'}
        </h2>

        <div className="flex justify-center mb-5 scale-125">
          <StarDisplay stars={stars} size="lg" />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[#0b0718] p-3 border-2 border-[#3b2f8a] flex flex-col items-center gap-1">
            <span className="font-pixel text-[8px] uppercase text-[#fbbf24]">Time</span>
            <div className={`font-pixel text-sm ${underTime ? 'text-[#22c55e]' : 'text-white'}`}>
              {elapsedTime.toFixed(1)}s
            </div>
            <div className="text-[11px] font-mono text-neutral-300 flex items-center gap-1">
              Par: {level.parTime}s {underTime && <CheckIcon className="w-3 h-3 text-[#22c55e]" />}
            </div>
          </div>

          <div className="bg-[#0b0718] p-3 border-2 border-[#3b2f8a] flex flex-col items-center gap-1">
            <span className="font-pixel text-[8px] uppercase text-[#fbbf24]">Removed</span>
            <div className={`font-pixel text-sm ${underRemovals ? 'text-[#22c55e]' : 'text-white'}`}>
              {removedCount}
            </div>
            <div className="text-[11px] font-mono text-neutral-300 flex items-center gap-1">
              Opt: {level.optimalRemovals} {underRemovals && <CheckIcon className="w-3 h-3 text-[#22c55e]" />}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {nextLevelId !== null ? (
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onNextLevel}
              className="pixel-btn-green w-full min-h-[50px] px-5 py-3 font-pixel text-xs tracking-wide flex items-center justify-center gap-2"
            >
              <span>NEXT LEVEL</span>
              <ArrowRightIcon className="w-4 h-4 fill-current shrink-0" />
            </button>
          ) : (
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onMenu}
              className="pixel-btn-amber w-full min-h-[50px] px-5 py-3 font-pixel text-xs tracking-wide flex items-center justify-center gap-2"
            >
              <span>ALL LEVELS CLEARED</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRetry}
              className="pixel-btn min-h-[44px] px-3 py-2 font-pixel text-[10px] flex items-center justify-center gap-1.5"
            >
              <RetryIcon className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={onMenu}
              className="pixel-btn min-h-[44px] px-3 py-2 font-pixel text-[10px] flex items-center justify-center gap-1.5"
            >
              <MenuIcon className="w-3.5 h-3.5 text-[#fbbf24] shrink-0" />
              <span>Levels</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
