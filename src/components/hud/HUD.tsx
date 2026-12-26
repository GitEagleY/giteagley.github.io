import { useMemo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useStarRating } from '../../hooks/useStarRating';
import { MenuIcon, RetryIcon, SoundOnIcon, SoundMuteIcon } from '../ui/Icons';
import { getBallAppearance, isChaosSpeed } from '../../physics/physicsConfig';
import type { LevelData } from '../../levels/types';
import { SPEED_PRESETS } from '../../utils/constants';

interface HUDProps {
  level: LevelData;
  onReset: () => void;
  onMenu: () => void;
}

export function HUD({ level, onReset, onMenu }: HUDProps) {
  const phase = useGameStore((s) => s.phase);
  const elapsedTime = useGameStore((s) => s.elapsedTime);
  const removedBlockIds = useGameStore((s) => s.removedBlockIds);
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const setBallSpeed = useGameStore((s) => s.setBallSpeed);
  const currentLevelId = useGameStore((s) => s.currentLevelId);
  const muted = useAudioStore((s) => s.muted);
  const toggleMute = useAudioStore((s) => s.toggleMute);
  const isRolling = phase === 'ROLLING';

  const stars = useStarRating(level, elapsedTime, removedBlockIds.size);
  const totalRemovables = useMemo(
    () => level.blocks.filter((b) => b.type === 'removable').length,
    [level.blocks]
  );

  const timerColor = useMemo(() => {
    if (elapsedTime > level.parTime) return 'text-[#ef4444]';
    if (elapsedTime > level.parTime * 0.8) return 'text-[#eab308]';
    return 'text-[#22c55e]';
  }, [elapsedTime, level.parTime]);

  const overOptimal = removedBlockIds.size > level.optimalRemovals;
  const chaos = isChaosSpeed(ballSpeed);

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
      {/* Hidden semantic breadcrumb trail (keeps mobile HUD compact) */}
      <nav aria-label="Breadcrumb" className="sr-only">
        <ol>
          <li><a href="/">Home</a></li>
          <li>Select Stage</li>
          <li aria-current="page">Level {currentLevelId}: {level.name}</li>
        </ol>
      </nav>

      {/* Top HUD Bar */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-start justify-between gap-2 pointer-events-auto">
        <div className="voxel-panel-flat rounded-[2px] px-3 py-2 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#0a0c0b] font-bold bg-[#22c55e] px-1.5 py-0.5 rounded-[2px] shrink-0">
              Lv {currentLevelId}
            </span>
            <span className="text-[10px] text-neutral-400 uppercase font-mono truncate max-w-[90px] sm:max-w-[140px]">
              {level.theme}
            </span>
          </div>
          <h1 className="text-xs sm:text-sm font-extrabold text-white tracking-tight truncate mt-1 max-w-[155px] sm:max-w-[220px]">
            {level.name}
          </h1>
        </div>

        {/* Center Status Pill */}
        <div className="flex flex-col items-center mx-auto sm:mx-0 order-3 sm:order-2 w-full sm:w-auto justify-center">
          {isRolling ? (
            <div className="voxel-panel-flat rounded-[2px] px-4 py-2 flex items-center sm:flex-col gap-3 sm:gap-1">
              <div
                className="flex items-baseline gap-1 font-mono leading-none tabular-nums"
                role="timer"
                aria-live="off"
                aria-label={`Elapsed time ${elapsedTime.toFixed(1)} seconds of ${level.timeLimit}`}
              >
                <span className={`text-xl sm:text-2xl font-black ${timerColor}`}>
                  {elapsedTime.toFixed(1)}
                </span>
                <span className="text-xs text-neutral-400">/ {level.timeLimit}s</span>
              </div>
              <StarDisplay stars={stars} size="sm" />
            </div>
          ) : (
            <div
              className="voxel-panel-flat rounded-[2px] px-3.5 py-2 text-xs font-medium flex items-center gap-2.5"
              aria-live="polite"
            >
              <span className="text-neutral-300">
                Cleared:{' '}
                <strong className={overOptimal ? 'text-[#eab308] font-bold' : 'text-white font-bold'}>
                  {removedBlockIds.size}
                </strong>
                <span className="text-neutral-400 mx-1">/</span>
                <span className="text-[#22c55e] font-mono font-semibold">{level.optimalRemovals} opt</span>
              </span>
              <span className="hidden sm:inline-block w-[2px] h-3.5 bg-[#2e3330]" aria-hidden="true" />
              <span className="hidden sm:inline text-[11px] font-mono text-neutral-400">
                ({totalRemovables} golden total)
              </span>
            </div>
          )}
        </div>

        {/* Audio Mute Toggle */}
        <div className="flex items-center gap-1.5 order-2 sm:order-3">
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="voxel-btn-secondary min-w-[44px] min-h-[44px] px-3 rounded-[2px] flex items-center justify-center gap-1.5 text-xs font-bold text-neutral-200"
          >
            {muted ? (
              <SoundMuteIcon className="w-4 h-4 text-neutral-400 shrink-0" />
            ) : (
              <SoundOnIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
            )}
            <span className="hidden md:inline">{muted ? 'Muted' : 'Audio'}</span>
          </button>
        </div>
      </header>

      {/* Spacer for 3D Viewport Interaction */}
      <div className="flex-1" />

      {/* Bottom Controls Dock */}
      <footer className="w-full max-w-5xl mx-auto flex flex-col gap-2.5 pointer-events-auto">
        {phase === 'PLAYING' && (
          <div className="flex flex-col items-center gap-1.5">
            <div
              className="voxel-panel-flat rounded-[2px] p-1 flex items-center gap-1 max-w-full overflow-x-auto"
              role="group"
              aria-label="Ball launch speed"
            >
              <span className="text-[10px] font-mono uppercase text-neutral-400 tracking-wider px-2 shrink-0 font-bold">
                Speed
              </span>
              {SPEED_PRESETS.map((preset) => {
                const active = ballSpeed === preset.value;
                const app = getBallAppearance(preset.value);
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setBallSpeed(preset.value)}
                    aria-pressed={active}
                    style={
                      active
                        ? {
                            backgroundColor: app.color,
                            color: app.textColor,
                            borderColor: app.borderColor,
                          }
                        : undefined
                    }
                    className={[
                      'px-2.5 sm:px-3.5 py-1.5 rounded-[2px] text-xs font-bold min-h-[36px] shrink-0 border-2 transition-colors duration-100',
                      active
                        ? ''
                        : 'bg-[#111312] border-transparent text-neutral-300 hover:text-white hover:border-[#3f4642]',
                    ].join(' ')}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            {chaos && (
              <span className="text-[11px] font-mono text-[#e879f9] bg-[#191c1a] px-2.5 py-0.5 rounded-[2px] border-2 border-[#a21caf]">
                Max Speed: High bounce &amp; unpredictable ricochets!
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onMenu}
            aria-label="Go to level select"
            className="voxel-btn-secondary min-h-[48px] sm:min-h-[52px] px-3.5 sm:px-5 py-2.5 rounded-[2px] flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0"
          >
            <MenuIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
            <span>Levels</span>
          </button>

          <div className="flex-1 flex justify-center">
            <RollButton />
          </div>

          <button
            type="button"
            onClick={onReset}
            aria-label="Restart current level"
            className="voxel-btn-secondary min-h-[48px] sm:min-h-[52px] px-3.5 sm:px-5 py-2.5 rounded-[2px] flex items-center gap-2 text-xs sm:text-sm font-bold shrink-0"
          >
            <RetryIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
            <span>Restart</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
