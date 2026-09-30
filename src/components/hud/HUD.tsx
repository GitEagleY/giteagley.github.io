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

const SPEED_PRESETS = [
  { label: 'Slow', value: 3.0 },
  { label: 'Normal', value: 5.2 },
  { label: 'Fast', value: 8.0 },
] as const;

interface HUDProps {
  onReset: () => void;
  onMenu: () => void;
}

export function HUD({ onReset, onMenu }: HUDProps) {
  const { phase, currentLevelId, elapsedTime, removedBlockIds, ballSpeed, setBallSpeed } = useGameStore();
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
    <div
      className="absolute inset-0 pointer-events-none flex flex-col justify-between select-none z-30"
      style={{
        padding: '12px',
        paddingTop: 'max(12px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(12px, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(12px, env(safe-area-inset-right, 0px))',
      }}
    >
      {/* Top bar */}
      <div className="w-full max-w-4xl mx-auto flex items-start justify-between gap-2 pointer-events-auto">
        {/* Level info */}
        <div className="glass-panel-glow rounded-xl px-3 py-2 min-w-0 shadow-md max-w-[155px] sm:max-w-[210px]">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded-full border border-emerald-800/50 shrink-0">
              Lv {currentLevelId}
            </span>
            <span className="text-[9px] text-neutral-500 uppercase font-mono truncate">{level.theme}</span>
          </div>
          <h2 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate mt-0.5">
            {level.name}
          </h2>
        </div>

        {/* Center: timer or removal count */}
        <div className="flex flex-col items-center">
          {isRolling ? (
            <div className="glass-panel-glow rounded-xl px-4 py-2 flex flex-col items-center shadow-xl">
              <div className={`font-mono text-2xl sm:text-3xl font-black ${timerColor} leading-none`}>
                {elapsedTime.toFixed(1)}<span className="text-[10px] text-neutral-400 ml-0.5">s</span>
              </div>
              <div className="mt-1">
                <StarDisplay stars={stars} size="sm" />
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-full px-3 py-1.5 text-xs font-medium shadow-sm border border-emerald-900/40">
              <span className="text-neutral-400">
                Removed: <strong className="text-white">{removedBlockIds.size}</strong>
                <span className="text-neutral-600 mx-1">/</span>
                <span className="text-emerald-400 font-mono">{level.optimalRemovals} opt</span>
              </span>
            </div>
          )}
        </div>

        {/* Right utilities */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center hover:border-emerald-500/40 active:scale-95 transition-all"
          >
            {muted
              ? <SoundMuteIcon className="w-4 h-4 text-neutral-500" />
              : <SoundOnIcon className="w-4 h-4 text-emerald-400" />}
          </button>
          <button
            onClick={onReset}
            aria-label="Restart level"
            className="glass-panel w-10 h-10 rounded-xl flex items-center justify-center hover:border-emerald-500/40 active:scale-95 transition-all group"
          >
            <RetryIcon className="w-4 h-4 text-neutral-300 group-hover:text-emerald-400 transition-colors" />
          </button>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom section */}
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-2 pointer-events-auto">
        {/* Speed selector — only during PLAYING */}
        {phase === 'PLAYING' && (
          <div className="flex items-center justify-center gap-2">
            <span className="text-[10px] font-mono uppercase text-neutral-500 tracking-wider shrink-0">Speed</span>
            <div className="flex items-center gap-1 glass-panel rounded-xl p-1 border border-neutral-800/60">
              {SPEED_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => setBallSpeed(preset.value)}
                  aria-pressed={ballSpeed === preset.value}
                  className={[
                    'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all min-w-[52px] min-h-[36px]',
                    ballSpeed === preset.value
                      ? 'bg-emerald-500 text-neutral-950 shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800',
                  ].join(' ')}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Controls row */}
        <div className="flex items-end justify-between gap-2">
          <button
            onClick={onMenu}
            aria-label="Go to level select"
            className="glass-panel min-h-[44px] px-3 sm:px-4 py-2 rounded-xl text-neutral-200 hover:text-white hover:border-emerald-500/40 active:scale-95 transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <MenuIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Levels</span>
          </button>

          <div className="flex justify-center">
            <RollButton />
          </div>

          <button
            onClick={onReset}
            aria-label="Restart current level"
            className="glass-panel min-h-[44px] px-3 sm:px-4 py-2 rounded-xl text-neutral-200 hover:text-white hover:border-emerald-500/40 active:scale-95 transition-all flex items-center gap-1.5 text-xs font-semibold"
          >
            <RetryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Restart</span>
          </button>
        </div>
      </div>
    </div>
  );
}
