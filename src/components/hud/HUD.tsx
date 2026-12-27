import { memo, useCallback, useMemo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { RollButton } from './RollButton';
import { StarDisplay } from './StarDisplay';
import { useStarRating } from '../../hooks/useStarRating';
import { useArcadeControls } from '../../hooks/useArcadeControls';
import { MenuIcon, RetryIcon, SoundOnIcon, SoundMuteIcon, HelpIcon, UndoIcon } from '../ui/Icons';
import { getBallAppearance, isChaosSpeed } from '../../physics/physicsConfig';
import { audioManager } from '../../audio/audioManager';
import type { LevelData } from '../../levels/types';
import { SPEED_PRESETS } from '../../utils/constants';

interface HUDProps {
  level: LevelData;
  onReset: () => void;
  onMenu: () => void;
}

const RollingTimerStatus = memo(function RollingTimerStatus({ level }: { level: LevelData }) {
  const elapsedTime = useGameStore((s) => s.elapsedTime);
  const removedCount = useGameStore((s) => s.removedBlockIds.size);
  const stars = useStarRating(level, elapsedTime, removedCount);

  const timerColor =
    elapsedTime > level.parTime
      ? 'text-[#ef4444]'
      : elapsedTime > level.parTime * 0.8
        ? 'text-[#fbbf24]'
        : 'text-[#22c55e]';

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="flex flex-col items-center gap-1 font-pixel leading-none"
        role="timer"
        aria-live="off"
        aria-label={`Elapsed time ${elapsedTime.toFixed(1)} seconds of ${level.timeLimit}`}
      >
        <span className="text-[9px] text-[#fbbf24]">TIME</span>
        <span className="flex items-baseline gap-1.5 tabular-nums">
          <span className={`text-sm sm:text-base ${timerColor}`}>
            {elapsedTime.toFixed(1)}
          </span>
          <span className="text-[10px] text-neutral-400">/{level.timeLimit}s</span>
        </span>
      </div>
      <StarDisplay stars={stars} size="sm" />
    </div>
  );
});

const ClearedStatus = memo(function ClearedStatus({
  optimalRemovals,
  totalRemovables,
}: {
  optimalRemovals: number;
  totalRemovables: number;
}) {
  const removedCount = useGameStore((s) => s.removedBlockIds.size);
  const overOptimal = removedCount > optimalRemovals;

  return (
    <div className="flex flex-col items-center gap-1 font-pixel" aria-live="polite">
      <span className="text-[9px] text-[#fbbf24]">CLEARED</span>
      <span className="text-xs sm:text-sm">
        <strong className={overOptimal ? 'text-[#fbbf24]' : 'text-white'}>
          {removedCount}
        </strong>
        <span className="text-neutral-400 mx-1">/</span>
        <span className="text-[#22c55e]">{optimalRemovals} opt</span>
      </span>
      <span className="hidden sm:inline text-[10px] font-mono text-neutral-400">
        ({totalRemovables} golden total)
      </span>
    </div>
  );
});

const SpeedPresets = memo(function SpeedPresets() {
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const setBallSpeed = useGameStore((s) => s.setBallSpeed);
  const chaos = isChaosSpeed(ballSpeed);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div
        className="flex items-center gap-1.5 max-w-full overflow-x-auto py-0.5"
        role="group"
        aria-label="Ball launch speed"
      >
        <span className="font-pixel text-[9px] text-[#fbbf24] pixel-text-shadow px-1 shrink-0 hidden sm:inline">
          SPD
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
                      boxShadow:
                        'inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -3px 0 rgba(0,0,0,0.28), 0 3px 0 #000000',
                    }
                  : undefined
              }
              className={[
                'px-2.5 sm:px-3 py-2 font-pixel text-[9px] sm:text-[10px] min-h-[38px] shrink-0 border-2 border-black transition-colors duration-75',
                active
                  ? ''
                  : 'bg-[#140f2d] text-neutral-300 hover:bg-[#2a2159] hover:text-white',
              ].join(' ')}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
      {chaos && (
        <span className="font-pixel text-[8px] sm:text-[9px] text-[#e879f9] pixel-text-shadow text-center">
          Max Speed: High bounce &amp; unpredictable ricochets!
        </span>
      )}
    </div>
  );
});

export function HUD({ level, onReset, onMenu }: HUDProps) {
  const phase = useGameStore((s) => s.phase);
  const currentLevelId = useGameStore((s) => s.currentLevelId);
  const tutorialOpen = useGameStore((s) => s.tutorialOpen);
  const openTutorial = useGameStore((s) => s.openTutorial);
  const closeTutorial = useGameStore((s) => s.closeTutorial);
  const obstaclesMoving = useGameStore((s) => s.obstaclesMoving);
  const toggleObstaclesMoving = useGameStore((s) => s.toggleObstaclesMoving);
  const canUndo = useGameStore((s) => s.phase === 'PLAYING' && s.removalHistory.length > 0);
  const undoLastRemoval = useGameStore((s) => s.undoLastRemoval);
  const muted = useAudioStore((s) => s.muted);
  const sfxVolume = useAudioStore((s) => s.sfxVolume);
  const toggleMute = useAudioStore((s) => s.toggleMute);
  const isRolling = phase === 'ROLLING';

  const hasMovers = useMemo(
    () => level.blocks.some((b) => b.type === 'mover' || b.type === 'rotor'),
    [level.blocks]
  );

  useArcadeControls({ onReset, onMenu, hasMovers });

  const totalRemovables = useMemo(
    () => level.blocks.filter((b) => b.type === 'removable').length,
    [level.blocks]
  );

  const handleToggleTutorial = useCallback(() => {
    if (tutorialOpen) closeTutorial();
    else openTutorial();
  }, [tutorialOpen, closeTutorial, openTutorial]);

  const handleToggleMovers = useCallback(() => {
    toggleObstaclesMoving();
    audioManager.resume();
    audioManager.playSwitchClick(sfxVolume, muted);
  }, [toggleObstaclesMoving, sfxVolume, muted]);

  const handleUndo = useCallback(() => {
    const restored = undoLastRemoval();
    if (restored) {
      audioManager.resume();
      audioManager.playBlockUndo(sfxVolume, muted);
    }
  }, [undoLastRemoval, sfxVolume, muted]);

  return (
    <div
      className="absolute inset-0 pointer-events-none flex flex-col justify-between select-none z-30"
      style={{
        paddingTop: 'max(10px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(12px, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(12px, env(safe-area-inset-right, 0px))',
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

      {/* Top HUD — Pac-Man style floating two-row arcade counters directly over space */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-start justify-between gap-3 pointer-events-auto">
        <div className="min-w-0 pixel-text-shadow">
          <div className="flex items-center gap-2 font-pixel text-[9px] sm:text-[10px]">
            <span className="text-[#fbbf24] shrink-0">STAGE {currentLevelId}</span>
            <span className="text-neutral-400 uppercase truncate max-w-[90px] sm:max-w-[140px]">
              {level.theme}
            </span>
          </div>
          <h1 className="font-pixel text-[10px] sm:text-xs text-white tracking-tight truncate mt-1.5 max-w-[170px] sm:max-w-[260px]">
            {level.name}
          </h1>
        </div>

        {/* Center Status Counter */}
        <div className="flex flex-col items-center mx-auto sm:mx-0 order-3 sm:order-2 w-full sm:w-auto justify-center pixel-text-shadow">
          {isRolling ? (
            <RollingTimerStatus level={level} />
          ) : (
            <ClearedStatus
              optimalRemovals={level.optimalRemovals}
              totalRemovables={totalRemovables}
            />
          )}
        </div>

        {/* Help & Audio Controls */}
        <div className="flex items-center gap-1.5 order-2 sm:order-3">
          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={handleToggleTutorial}
              aria-pressed={tutorialOpen}
              aria-label="How to play"
              className="pixel-btn min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center font-pixel text-[10px] text-[#38bdf8]"
            >
              <HelpIcon className="w-4 h-4 shrink-0" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? 'Unmute audio' : 'Mute audio'}
            className="pixel-btn min-w-[44px] min-h-[44px] px-3 flex items-center justify-center gap-2 font-pixel text-[9px] text-white"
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
        {hasMovers && (phase === 'PLAYING' || phase === 'ROLLING') && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={handleToggleMovers}
              aria-pressed={obstaclesMoving}
              aria-label={obstaclesMoving ? 'Pause moving obstacles' : 'Resume moving obstacles'}
              className={[
                obstaclesMoving ? 'pixel-btn-amber' : 'pixel-btn',
                'min-h-[44px] px-4 py-2 font-pixel text-[9px] sm:text-[10px] tracking-wide flex items-center gap-2',
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={[
                  'w-2.5 h-2.5 border border-black inline-block',
                  obstaclesMoving ? 'bg-[#22c55e]' : 'bg-[#ef4444]',
                ].join(' ')}
              />
              <span>{obstaclesMoving ? 'MOVERS: ON (M)' : 'MOVERS: PAUSED (M)'}</span>
            </button>
          </div>
        )}

        {phase === 'PLAYING' && <SpeedPresets />}

        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={onMenu}
            aria-label="Go to level select"
            className="pixel-btn min-h-[48px] sm:min-h-[52px] px-3 sm:px-4 py-2.5 flex items-center gap-2 font-pixel text-[10px] shrink-0"
          >
            <MenuIcon className="w-4 h-4 text-[#fbbf24] shrink-0" />
            <span>Levels</span>
          </button>

          <div className="flex-1 flex justify-center">
            <RollButton />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {phase === 'PLAYING' && (
              <button
                type="button"
                onClick={handleUndo}
                disabled={!canUndo}
                aria-label="Undo last removed block"
                title="Undo (Z / Ctrl+Z)"
                className={[
                  'pixel-btn min-h-[48px] sm:min-h-[52px] px-2.5 sm:px-3 py-2.5 flex items-center gap-1.5 font-pixel text-[10px] shrink-0',
                  !canUndo ? 'opacity-45 cursor-not-allowed' : '',
                ].join(' ')}
              >
                <UndoIcon className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <span className="hidden sm:inline">Undo</span>
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              aria-label="Restart current level"
              className="pixel-btn min-h-[48px] sm:min-h-[52px] px-3 sm:px-4 py-2.5 flex items-center gap-2 font-pixel text-[10px] shrink-0"
            >
              <RetryIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
              <span>Restart</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
