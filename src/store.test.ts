import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from './store/gameStore';
import { useProgressStore, sanitizeProgress } from './store/progressStore';

describe('gameStore guarded transitions', () => {
  beforeEach(() => {
    useGameStore.getState().setCurrentLevel(1);
    useProgressStore.getState().resetProgress();
  });

  it('transitions PLAYING -> ROLLING -> WIN only through valid guards', () => {
    const store = useGameStore.getState();
    expect(store.phase).toBe('PLAYING');
    expect(store.finishRun('WIN', 3)).toBe(false);
    expect(useGameStore.getState().phase).toBe('PLAYING');

    store.startRoll();
    expect(useGameStore.getState().phase).toBe('ROLLING');

    expect(store.finishRun('WIN', 4.2)).toBe(true);
    expect(useGameStore.getState().phase).toBe('WIN');
    expect(useGameStore.getState().elapsedTime).toBe(4.2);

    // Subsequent WIN/FAIL calls must be ignored
    expect(store.finishRun('fell', 5)).toBe(false);
    expect(useGameStore.getState().phase).toBe('WIN');
  });

  it('ignores removeBlock outside PLAYING and deduplicates IDs', () => {
    const store = useGameStore.getState();
    store.removeBlock('a');
    store.removeBlock('a');
    expect(useGameStore.getState().removedBlockIds.size).toBe(1);
    expect(useGameStore.getState().removalHistory).toEqual(['a']);

    store.startRoll();
    store.removeBlock('b');
    expect(useGameStore.getState().removedBlockIds.has('b')).toBe(false);
    expect(useGameStore.getState().undoLastRemoval()).toBeNull();
  });

  it('undoes removed blocks in LIFO order during PLAYING and clears on reset', () => {
    const store = useGameStore.getState();
    store.removeBlock('a');
    store.removeBlock('b');
    expect(store.undoLastRemoval()).toBe('b');
    expect(useGameStore.getState().removedBlockIds.has('b')).toBe(false);
    expect(useGameStore.getState().removedBlockIds.has('a')).toBe(true);
    expect(useGameStore.getState().removalHistory).toEqual(['a']);

    store.resetLevel();
    expect(useGameStore.getState().removalHistory).toEqual([]);
    expect(useGameStore.getState().removedBlockIds.size).toBe(0);
  });

  it('resets run state when leaving game to menu or level select', () => {
    const store = useGameStore.getState();
    store.removeBlock('a');
    store.startRoll();
    store.setElapsedTime(5);
    store.leaveGame('LEVEL_SELECT');

    const after = useGameStore.getState();
    expect(after.phase).toBe('LEVEL_SELECT');
    expect(after.removedBlockIds.size).toBe(0);
    expect(after.elapsedTime).toBe(0);
    expect(after.failReason).toBeNull();
  });
});

describe('progressStore persistence sanitization', () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
  });

  it('keeps best star score per level', () => {
    const store = useProgressStore.getState();
    store.saveStars(1, 3);
    store.saveStars(1, 1);
    expect(useProgressStore.getState().levelStars[1]).toBe(3);
  });

  it('sanitizes corrupted localStorage payloads safely', () => {
    const result = sanitizeProgress({
      unlockedLevels: 'invalid',
      levelStars: { 1: 99, 2: 2, foo: 3, 999: 1 },
    });
    expect(result.unlockedLevels).toEqual([1]);
    expect(result.levelStars).toEqual({ 2: 2 });
    expect(result.tutorialSeen).toBe(false);
  });

  it('preserves tutorialSeen and seenTips flags and resets them on resetProgress', () => {
    expect(sanitizeProgress({ tutorialSeen: true, seenTips: ['curve', 123, 'curve'] })).toMatchObject({
      tutorialSeen: true,
      seenTips: ['curve'],
    });
    expect(sanitizeProgress({ tutorialSeen: 'yes' }).tutorialSeen).toBe(false);

    useProgressStore.getState().markTutorialSeen();
    useProgressStore.getState().markTipSeen('zapper');
    expect(useProgressStore.getState().tutorialSeen).toBe(true);
    expect(useProgressStore.getState().seenTips).toEqual(['zapper']);

    useProgressStore.getState().resetProgress();
    expect(useProgressStore.getState().tutorialSeen).toBe(false);
    expect(useProgressStore.getState().seenTips).toEqual([]);
  });

  it('tracks obstacle motion toggle, activated buttons, and zapped fail reason', () => {
    const store = useGameStore.getState();
    store.setCurrentLevel(1);
    expect(useGameStore.getState().obstaclesMoving).toBe(true);

    store.toggleObstaclesMoving();
    expect(useGameStore.getState().obstaclesMoving).toBe(false);

    store.activateButton('btn-1');
    expect(useGameStore.getState().activatedButtonIds.has('btn-1')).toBe(true);

    store.startRoll();
    expect(store.finishRun('zapped', 2.5)).toBe(true);
    expect(useGameStore.getState().failReason).toBe('zapped');

    store.resetLevel();
    expect(useGameStore.getState().obstaclesMoving).toBe(true);
    expect(useGameStore.getState().activatedButtonIds.size).toBe(0);
  });
});
