import { describe, it, expect } from 'vitest';
import { calculateStars } from './useStarRating';
import type { LevelData } from '../levels/types';

describe('useStarRating hook logic', () => {
  const dummyLevel: LevelData = {
    id: 1,
    name: 'Test Level',
    theme: 'meadow',
    parTime: 10,
    optimalRemovals: 2,
    solution: ['a', 'b'],
    timeLimit: 30,
    description: '',
    ballStart: [0, 0, 0],
    finishPosition: [1, 1, 1],
    launchDirection: [1, 0, 0],
    blocks: [],
  };

  it('returns 3 stars for par time and optimal removals', () => {
    expect(calculateStars(dummyLevel, 5, 2)).toBe(3);
    expect(calculateStars(dummyLevel, 10, 2)).toBe(3);
  });

  it('returns 2 stars if time is slightly over par (<= 1.5x) or optimal removals met', () => {
    expect(calculateStars(dummyLevel, 12, 2)).toBe(2);
    expect(calculateStars(dummyLevel, 20, 2)).toBe(2);
    expect(calculateStars(dummyLevel, 5, 4)).toBe(2);
    expect(calculateStars(dummyLevel, 15, 4)).toBe(2);
  });

  it('returns 1 star if both time > 1.5x par and removals > optimal', () => {
    expect(calculateStars(dummyLevel, 20, 4)).toBe(1);
  });
});
