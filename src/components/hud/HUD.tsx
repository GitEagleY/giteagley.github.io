import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useGameTimer } from '../../hooks/useGameTimer';
import { useStarRating } from '../../hooks/useStarRating';
import { MenuIcon, RetryIcon, SoundOnIcon, SoundMuteIcon } from '../ui/Icons';
import { useMemo } from 'react';
import type { LevelData } from '../../levels/types';
import { SPEED_PRESETS } from '../../utils/constants';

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
  const { phase, currentLevelId, elapsedTime, removedBlockIds, ballSpeed, setBallSpeed } = useGameStore();
  const { muted, toggleMute } = useAudioStore();
  const level = LEVELS[currentLevelId] ?? level1;
  const isRolling = phase === 'ROLLING';
  useGameTimer(isRolling);

  const stars = useStarRating(level, elapsedTime, removedBlockIds.size);
  const totalRemovables = useMemo(
    () => level.blocks.filter((b) => b.type === 'removable').length,
    [level.blocks]
  );

  const timerColor = useMemo(() => {
    if (elapsedTime > level.parTime) return 'text-red-400';
    if (elapsedTime > level.parTime * 0.8) return 'text-yellow-400';
    return 'text-emerald-400';
  }, [elapsedTime, level.parTime]);

  const overOptimal = removedBlockIds.size > level.optimalRemovals;
  const isChaosSpeed = ballSpeed >= 13;

  return (
    <div
      className="absolute inset-0 pointer-events-none flex flex-col justify-between select-none z-30"
      style={{
        paddingTop: 'max(10px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(10px, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(10px, env(safe-area-inset-right, 0px))',
      }}
    >
      {/* ── Top HUD Bar ─────────────────────────────────────────── */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-start justify-between gap-2 pointer-events-auto">
        {/* Level Info Card */}
        <div className="glass-panel-glow rounded-2xl px-3.5 py-2 min-w-0 shadow-lg border border-emerald-500/25">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold bg-emerald-950/90 px-2 py-0.5 rounded-md border border-emerald-700/50 shrink-0">
              Lv {currentLevelId}
            </span>
            <span className="text-[10px] text-neutral-400 uppercase font-mono truncate max-w-[90px] sm:max-w-[140px]">
              {level.theme}
            </span>
          </div>
          <h2 className="text-xs sm:text-sm font-extrabold text-white tracking-tight truncate mt-0.5 max-w-[135px] sm:max-w-[220px]">
            {level.name}
          </h2>
        </div>

        {/* Center Status Pill: Timer (rolling) or Removals Counter (planning) */}
        <div className="flex flex-col items-center mx-auto sm:mx-0 order-3 sm:order-2 w-full sm:w-auto justify-center">
          {isRolling ? (
            <div className="glass-panel-glow rounded-2xl px-5 py-2 flex items-center sm:flex-col gap-3 sm:gap-1 shadow-xl border border-emerald-500/30">
              <div className={`font-mono text-xl sm:text-2xl font-black ${timerColor} leading-none tabular-nums`}>
                {elapsedTime.toFixed(1)}
                <span className="text-xs text-neutral-400 ml-0.5">s</span>
              </div>
              <StarDisplay stars={stars} size="sm" />
            </div>
          ) : (
            <div className="glass-panel-glow rounded-2xl px-3.5 py-2 text-xs font-medium shadow-md border border-emerald-500/25 flex items-center gap-2.5">
              <span className="text-neutral-300">
                Cleared:{' '}
                <strong className={overOptimal ? 'text-amber-400 font-bold' : 'text-white font-bold'}>
                  {removedBlockIds.size}
                </strong>
                <span className="text-neutral-500 mx-1">/</span>
                <span className="text-emerald-400 font-mono font-semibold">{level.optimalRemovals} opt</span>
              </span>
              <span className="hidden sm:inline-block w-px h-3.5 bg-neutral-700" />
              <span className="hidden sm:inline text-[11px] font-mono text-neutral-400">
                ({totalRemovables} golden total)
              </span>
            </div>
          )}
        </div>

        {/* Top-Right Quick Utility Actions */}
        <div className="flex items-center gap-2 order-2 sm:order-3 shrink-0">
          <button
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="glass-panel min-w-[42px] min-h-[42px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:border-emerald-400/50 active:scale-95 transition-all text-xs font-semibold text-neutral-200"
          >
            {muted ? (
              <SoundMuteIcon className="w-4 h-4 text-neutral-400 shrink-0" />
            ) : (
              <SoundOnIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span className="hidden md:inline">{muted ? 'Muted' : 'Audio'}</span>
          </button>
          <button
            onClick={onReset}
            aria-label="Reset level"
            className="glass-panel min-w-[42px] min-h-[42px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:border-emerald-400/50 active:scale-95 transition-all group text-xs font-semibold text-neutral-200"
          >
            <RetryIcon className="w-4 h-4 text-neutral-300 group-hover:text-emerald-400 transition-colors shrink-0" />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </header>

      {/* Spacer for 3D Viewport Interaction */}
      <div className="flex-1" />

      {/* ── Bottom Controls Dock ────────────────────────────────── */}
      <footer className="w-full max-w-5xl mx-auto flex flex-col gap-2.5 pointer-events-auto">
        {/* Ball Speed Selector — visible while planning */}
        {phase === 'PLAYING' && (
          <div className="flex flex-col items-center gap-1">
            <div className="glass-panel-glow rounded-2xl p-1.5 border border-emerald-500/25 flex items-center gap-1 sm:gap-1.5 shadow-xl max-w-full overflow-x-auto">
              <span className="text-[10px] font-mono uppercase text-neutral-300 tracking-wider px-2 shrink-0 font-semibold">
                Speed
              </span>
              {SPEED_PRESETS.map((preset) => {
                const active = ballSpeed === preset.value;
                const isChaos = preset.label === 'Chaos';
                return (
                  <button
                    key={preset.label}
                    onClick={() => setBallSpeed(preset.value)}
                    aria-pressed={active}
                    className={[
                      'px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all min-h-[36px] shrink-0',
                      active
                        ? isChaos
                          ? 'bg-amber-400 text-neutral-950 shadow-md shadow-amber-950/50'
                          : 'bg-emerald-500 text-neutral-950 shadow-md shadow-emerald-950/50'
                        : 'text-neutral-300 hover:text-white hover:bg-neutral-800/80',
                    ].join(' ')}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            {isChaosSpeed && (
              <span className="text-[11px] font-mono text-amber-300 bg-neutral-950/85 px-2.5 py-0.5 rounded-full border border-amber-500/30">
                ⚡ Max Speed: High bounce & unpredictable ricochets!
              </span>
            )}
          </div>
        )}

        {/* Action Buttons Row */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Levels Button — always shows icon + text label */}
          <button
            onClick={onMenu}
            aria-label="Go to level select"
            className="glass-panel-glow min-h-[48px] sm:min-h-[52px] px-3.5 sm:px-5 py-2.5 rounded-2xl text-neutral-100 hover:text-white hover:border-emerald-400/60 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0"
          >
            <MenuIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Levels</span>
          </button>

          {/* Center Launch Button */}
          <div className="flex-1 flex justify-center">
            <RollButton />
          </div>

          {/* Restart Button — always shows icon + text label */}
          <button
            onClick={onReset}
            aria-label="Restart current level"
            className="glass-panel-glow min-h-[48px] sm:min-h-[52px] px-3.5 sm:px-5 py-2.5 rounded-2xl text-neutral-100 hover:text-white hover:border-emerald-400/60 active:scale-95 transition-all flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0"
          >
            <RetryIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Restart</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
