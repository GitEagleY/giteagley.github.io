import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { useAudioStore } from '../store/audioStore';
import { SPEED_PRESETS } from '../utils/constants';
import { audioManager } from '../audio/audioManager';

interface UseArcadeControlsOptions {
  onReset: () => void;
  onMenu: () => void;
  hasMovers?: boolean;
}

/**
 * Classic arcade keyboard shortcuts during gameplay:
 * - Space: launch the ball (when in PLAYING)
 * - R: restart the level (when in PLAYING or ROLLING)
 * - Z / Ctrl+Z / Cmd+Z: undo last removed block (when in PLAYING)
 * - M: toggle moving obstacles / rotors (when level has movers)
 * - 1-4: switch ball launch speed preset (when in PLAYING)
 * - Escape: close tutorial if open, otherwise return to level select
 */
export function useArcadeControls({ onReset, onMenu, hasMovers = false }: UseArcadeControlsOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      const { phase, startRoll, setBallSpeed, toggleObstaclesMoving, undoLastRemoval } =
        useGameStore.getState();
      if (phase === 'WIN' || phase === 'FAIL') return;

      // Support Z, Ctrl+Z, and Cmd+Z to undo the last removed block during PLANNING.
      const isUndoKey =
        (event.key === 'z' || event.key === 'Z') &&
        phase === 'PLAYING' &&
        !event.shiftKey;
      if (isUndoKey) {
        event.preventDefault();
        const restored = undoLastRemoval();
        if (restored) {
          const { sfxVolume, muted } = useAudioStore.getState();
          audioManager.resume();
          audioManager.playBlockUndo(sfxVolume, muted);
        }
        return;
      }

      if (event.ctrlKey || event.metaKey) return;

      if (event.code === 'Space' && phase === 'PLAYING') {
        event.preventDefault();
        audioManager.resume();
        startRoll();
        return;
      }

      if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        onReset();
        return;
      }

      if ((event.key === 'm' || event.key === 'M') && hasMovers) {
        event.preventDefault();
        toggleObstaclesMoving();
        const { sfxVolume, muted } = useAudioStore.getState();
        audioManager.resume();
        audioManager.playSwitchClick(sfxVolume, muted);
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        if (useGameStore.getState().tutorialOpen) {
          useProgressStore.getState().markTutorialSeen();
          useGameStore.getState().closeTutorial();
          return;
        }
        onMenu();
        return;
      }

      if (phase === 'PLAYING') {
        const idx = Number(event.key) - 1;
        if (idx >= 0 && idx < SPEED_PRESETS.length) {
          event.preventDefault();
          setBallSpeed(SPEED_PRESETS[idx].value);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onReset, onMenu, hasMovers]);
}
