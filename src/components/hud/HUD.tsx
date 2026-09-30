import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useStarRating } from '../../hooks/useStarRating';
import { MenuIcon, RetryIcon, SoundOnIcon, SoundMuteIcon } from '../ui/Icons';
import { useMemo } from 'react';
import type { LevelData } from '../../levels/types';

import level1 from '../../levels/level1';
import level2 from '../../levels/level2';
import level3 from '../../levels/level3';
import level4 from '../../levels/level4';
import level5 from '../../levels/level5';

const LEVELS: Record<number, LevelData> = { 1: level1, 2: level2, 3: level3, 4: level4, 5: level5 };

interface HUDProps {
  onReset: () => void;
  onMenu: () => void;
}

export function HUD({ onReset, onMenu }: HUDProps) {
  const { phase, currentLevelId, elapsedTime, removedBlockIds } = useGameStore();
  const { muted, toggleMute } = useAudioStore();
  const level = LEVELS[currentLevelId];
  const isRolling = phase === 'ROLLING';
  useGameTimer(isRolling);

  const stars = useStarRating(level, elapsedTime, removedBlockIds.size);

  const timerColor = useMemo(() => {
    if (elapsedTime > level.parTime) return 'text-red-400';
    if (elapsedTime > level.parTime * 0.8) return 'text-yellow-400';
    return 'text-emerald-400';
  }, [elapsedTime, level.parTime]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between select-none z-30 p-3 sm:p-5 pt-[calc(0.75rem+var(--sat))] pb-[calc(0.75rem+var(--sab))]">
      {/* Top Floating HUD Bar */}
      <div className="w-full max-w-5xl mx-auto flex items-start justify-between gap-3 pointer-events-auto">
        {/* Level Info Pill */}
        <div className="glass-panel-glow rounded-2xl px-3.5 sm:px-4 py-2 sm:py-2.5 max-w-[200px] sm:max-w-xs shadow-lg">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800/50">
              Lvl {currentLevelId}
            </span>
            <span className="text-[10px] text-neutral-400 uppercase font-mono">{level.theme}</span>
          </div>
          <h2 className="text-sm sm:text-base font-bold text-white tracking-tight truncate mt-0.5">
            {level.name}
          </h2>
        </div>

        {/* Center: Live Timer and Stars during ROLLING, or Removal goal during PLAYING */}
        <div className="flex flex-col items-center">
          {isRolling ? (
            <div className="glass-panel-glow rounded-2xl px-4 py-2 flex flex-col items-center shadow-xl border-emerald-500/40">
              <div className={`font-mono text-2xl sm:text-3xl font-black ${timerColor} tracking-tight leading-none`}>
                {elapsedTime.toFixed(1)}<span className="text-xs text-neutral-400 ml-0.5">s</span>
              </div>
              <div className="mt-1">
                <StarDisplay stars={stars} size="sm" />
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs sm:text-sm font-medium shadow-md border-emerald-900/60">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-neutral-300">
                Removed: <strong className="text-white">{removedBlockIds.size}</strong>
                <span className="text-neutral-500 mx-1">/</span>
                <span className="text-emerald-400 font-mono">{level.optimalRemovals} opt</span>
              </span>
            </div>
          )}
        </div>

        {/* Top-Right Quick Utilities: Mute & Quick Restart */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="glass-panel w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-neutral-300 hover:text-white hover:border-emerald-500/50 active:scale-95 transition-all shadow-md"
          >
            {muted ? <SoundMuteIcon className="w-4 h-4 text-neutral-500" /> : <SoundOnIcon className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={onReset}
            aria-label="Restart Level"
            className="glass-panel w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-neutral-300 hover:text-white hover:border-emerald-500/50 active:scale-95 transition-all shadow-md group"
          >
            <RetryIcon className="w-4 h-4 text-neutral-300 group-hover:text-emerald-400 group-hover:rotate-180 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Center 3D view is completely unblocked */}
      <div className="flex-1" />

      {/* Bottom Floating Navigation & Controls Bar */}
      <div className="w-full max-w-4xl mx-auto flex items-end justify-between gap-3 pointer-events-auto">
        {/* Return to Level Select / Menu button */}
        <button
          onClick={onMenu}
          aria-label="Return to level select"
          className="glass-panel min-h-[46px] sm:min-h-[50px] px-3.5 sm:px-4 py-2.5 rounded-2xl text-neutral-200 hover:text-white hover:border-emerald-500/50 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm font-semibold shadow-lg"
        >
          <MenuIcon className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Levels</span>
        </button>

        {/* Big Roll Action Button */}
        <div className="flex justify-center">
          <RollButton />
        </div>

        {/* Restart Button with text */}
        <button
          onClick={onReset}
          aria-label="Restart current level"
          className="glass-panel min-h-[46px] sm:min-h-[50px] px-3.5 sm:px-4 py-2.5 rounded-2xl text-neutral-200 hover:text-white hover:border-emerald-500/50 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm font-semibold shadow-lg"
        >
          <RetryIcon className="w-4 h-4 text-emerald-400" />
          <span className="hidden sm:inline">Restart</span>
        </button>
      </div>
    </div>
  );
}
