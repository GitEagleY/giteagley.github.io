import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { useArcadeControls } from './useArcadeControls';
import { useGameStore } from '../store/gameStore';
import { useProgressStore } from '../store/progressStore';
import { SPEED_PRESETS } from '../utils/constants';

function ControlsFixture({
  onReset,
  onMenu,
  hasMovers = false,
}: {
  onReset: () => void;
  onMenu: () => void;
  hasMovers?: boolean;
}) {
  useArcadeControls({ onReset, onMenu, hasMovers });
  return null;
}

describe('useArcadeControls', () => {
  beforeEach(() => {
    useGameStore.getState().setCurrentLevel(1);
    useGameStore.getState().setBallSpeed(SPEED_PRESETS[1].value);
  });

  it('launches with Space, switches speed with 1-4, resets with R, and exits with Escape', () => {
    const onReset = vi.fn();
    const onMenu = vi.fn();
    render(<ControlsFixture onReset={onReset} onMenu={onMenu} />);

    fireEvent.keyDown(window, { key: '4' });
    expect(useGameStore.getState().ballSpeed).toBe(SPEED_PRESETS[3].value);

    fireEvent.keyDown(window, { code: 'Space' });
    expect(useGameStore.getState().phase).toBe('ROLLING');

    fireEvent.keyDown(window, { key: 'r' });
    expect(onReset).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onMenu).toHaveBeenCalledTimes(1);
  });

  it('ignores shortcuts while WIN/FAIL modal is open', () => {
    const onReset = vi.fn();
    const onMenu = vi.fn();
    render(<ControlsFixture onReset={onReset} onMenu={onMenu} />);

    useGameStore.getState().startRoll();
    useGameStore.getState().finishRun('WIN', 3);

    fireEvent.keyDown(window, { key: 'r' });
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onReset).not.toHaveBeenCalled();
    expect(onMenu).not.toHaveBeenCalled();
  });

  it('closes open tutorial on Escape without exiting to level select', () => {
    useProgressStore.getState().resetProgress();
    useGameStore.getState().openTutorial();
    const onReset = vi.fn();
    const onMenu = vi.fn();
    render(<ControlsFixture onReset={onReset} onMenu={onMenu} />);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(useGameStore.getState().tutorialOpen).toBe(false);
    expect(useProgressStore.getState().tutorialSeen).toBe(true);
    expect(onMenu).not.toHaveBeenCalled();
  });

  it('toggles moving obstacles with M key only when level has movers', () => {
    const { rerender } = render(<ControlsFixture onReset={() => {}} onMenu={() => {}} hasMovers={false} />);
    expect(useGameStore.getState().obstaclesMoving).toBe(true);

    fireEvent.keyDown(window, { key: 'm' });
    expect(useGameStore.getState().obstaclesMoving).toBe(true);

    rerender(<ControlsFixture onReset={() => {}} onMenu={() => {}} hasMovers={true} />);
    fireEvent.keyDown(window, { key: 'm' });
    expect(useGameStore.getState().obstaclesMoving).toBe(false);
  });

  it('undoes last removed block with Z or Ctrl+Z during PLAYING only', () => {
    render(<ControlsFixture onReset={() => {}} onMenu={() => {}} />);
    useGameStore.getState().removeBlock('a');
    useGameStore.getState().removeBlock('b');

    fireEvent.keyDown(window, { key: 'z' });
    expect(useGameStore.getState().removedBlockIds.has('b')).toBe(false);
    expect(useGameStore.getState().removedBlockIds.has('a')).toBe(true);

    fireEvent.keyDown(window, { key: 'z', ctrlKey: true });
    expect(useGameStore.getState().removedBlockIds.size).toBe(0);

    // Ignored during ROLLING
    useGameStore.getState().removeBlock('c');
    useGameStore.getState().startRoll();
    fireEvent.keyDown(window, { key: 'z' });
    expect(useGameStore.getState().removedBlockIds.has('c')).toBe(true);
  });
});
