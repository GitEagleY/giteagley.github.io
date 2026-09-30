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
    timeLimit: 30,
    description: '',
    ballStart: [0, 0, 0],
    finishPosition: [1, 1, 1],
    launchDirection: [1, 0, 0],
    blocks: [],
  };

  it('should return 3 stars for perfect time and removals', () => {
    expect(calculateStars(dummyLevel, 5, 2)).toBe(3);
  });

  it('should return 2 stars if time is slightly over par', () => {
    expect(calculateStars(dummyLevel, 12, 2)).toBe(2);
  });

  it('should return 1 star if time is way over par', () => {
    expect(calculateStars(dummyLevel, 20, 2)).toBe(1);
  });

  it('should return 2 stars if removals are over optimal', () => {
    expect(calculateStars(dummyLevel, 5, 4)).toBe(2);
  });
});
