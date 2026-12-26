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
      className="absolute inset-0 flex items-center justify-center bg-black/75 z-50 pointer-events-auto p-4 select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-title"
    >
      <div className="voxel-panel border-[#22c55e] rounded-[2px] p-6 max-w-sm w-full text-center relative my-auto animate-modal">
        <div className="w-14 h-14 mx-auto mb-3 rounded-[2px] bg-[#14532d] border-2 border-[#22c55e] flex items-center justify-center">
          <TrophyIcon className="w-7 h-7 text-[#22c55e]" />
        </div>

        <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#22c55e] font-bold bg-[#111312] px-2 py-0.5 rounded-[2px] border border-[#2e3330]">
          Level {level.id} Cleared
        </span>
        <h2 id="win-title" className="text-2xl font-black text-white tracking-tight mt-2 mb-3">
          {stars === 3 ? 'Flawless!' : stars === 2 ? 'Great Job!' : 'Completed!'}
        </h2>

        <div className="flex justify-center mb-5 scale-110">
          <StarDisplay stars={stars} size="lg" />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-[#111312] rounded-[2px] p-3 border-2 border-[#2e3330] flex flex-col items-center">
            <span className="text-[11px] font-mono uppercase text-neutral-400 mb-1">Time</span>
            <div className={`font-mono text-xl font-black ${underTime ? 'text-[#22c55e]' : 'text-neutral-200'}`}>
              {elapsedTime.toFixed(1)}s
            </div>
            <div className="text-[11px] text-neutral-400 mt-0.5 flex items-center gap-1">
              Par: {level.parTime}s {underTime && <CheckIcon className="w-3 h-3 text-[#22c55e]" />}
            </div>
          </div>

          <div className="bg-[#111312] rounded-[2px] p-3 border-2 border-[#2e3330] flex flex-col items-center">
            <span className="text-[11px] font-mono uppercase text-neutral-400 mb-1">Removed</span>
            <div className={`font-mono text-xl font-black ${underRemovals ? 'text-[#22c55e]' : 'text-neutral-200'}`}>
              {removedCount}
            </div>
            <div className="text-[11px] text-neutral-400 mt-0.5 flex items-center gap-1">
              Opt: {level.optimalRemovals} {underRemovals && <CheckIcon className="w-3 h-3 text-[#22c55e]" />}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {nextLevelId !== null ? (
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onNextLevel}
              className="voxel-btn-primary w-full min-h-[48px] px-6 py-3 rounded-[2px] font-black text-base tracking-wide flex items-center justify-center gap-2"
            >
              <span>NEXT LEVEL</span>
              <ArrowRightIcon className="w-4 h-4 fill-current shrink-0" />
            </button>
          ) : (
            <button
              ref={primaryBtnRef}
              type="button"
              onClick={onMenu}
              className="voxel-btn-primary w-full min-h-[48px] px-6 py-3 rounded-[2px] font-black text-base tracking-wide flex items-center justify-center gap-2"
            >
              <span>ALL LEVELS CLEARED</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="voxel-btn-secondary min-h-[44px] px-4 py-2 rounded-[2px] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <RetryIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={onMenu}
              className="voxel-btn-secondary min-h-[44px] px-4 py-2 rounded-[2px] font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <MenuIcon className="w-3.5 h-3.5 shrink-0" />
              <span>Levels</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
