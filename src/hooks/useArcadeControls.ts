import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { SPEED_PRESETS } from '../utils/constants';
import { audioManager } from '../audio/audioManager';

interface UseArcadeControlsOptions {
  onReset: () => void;
  onMenu: () => void;
}

/**
 * Classic arcade keyboard shortcuts during gameplay:
 * - Space: launch the ball (when in PLAYING)
 * - R: restart the level (when in PLAYING or ROLLING)
 * - 1-4: switch ball launch speed preset (when in PLAYING)
 * - Escape: return to level select (when no modal dialog is open)
 */
export function useArcadeControls({ onReset, onMenu }: UseArcadeControlsOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      const { phase, startRoll, setBallSpeed } = useGameStore.getState();
      if (phase === 'WIN' || phase === 'FAIL') return;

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
  }, [onReset, onMenu]);
}
