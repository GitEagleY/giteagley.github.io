import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from './store/gameStore';
import { useProgressStore } from './store/progressStore';

describe('Stores logic', () => {
  beforeEach(() => {
    useGameStore.getState().resetLevel();
    useProgressStore.getState().resetProgress();
  });

  it('gameStore: should set phase and time', () => {
    const store = useGameStore.getState();
    store.setPhase('PLAYING');
    expect(useGameStore.getState().phase).toBe('PLAYING');
    store.setElapsedTime(10);
    expect(useGameStore.getState().elapsedTime).toBe(10);
  });

  it('progressStore: should save stars', () => {
    const store = useProgressStore.getState();
    store.saveStars(1, 3);
    expect(useProgressStore.getState().levelStars[1]).toBe(3);
  });
});
