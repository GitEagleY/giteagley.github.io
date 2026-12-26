import { STAR_THRESHOLDS } from '../utils/constants';
import type { LevelData } from '../levels/types';

/**
 * Deterministic star rating:
 * - 3 stars: elapsedTime <= parTime AND blocksRemoved <= optimalRemovals
 * - 2 stars: elapsedTime <= parTime * 1.5 OR blocksRemoved <= optimalRemovals
 * - 1 star:  level completed otherwise
 */
export function calculateStars(
  level: LevelData,
  elapsedTime: number,
  blocksRemoved: number
): 1 | 2 | 3 {
  const threeStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.THREE_STAR_TIME_MULTIPLIER;
  const twoStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.TWO_STAR_TIME_MULTIPLIER;
  const optimalRemovals = blocksRemoved <= level.optimalRemovals * STAR_THRESHOLDS.THREE_STAR_REMOVALS_MULTIPLIER;

  if (threeStarTime && optimalRemovals) return 3;
  if (twoStarTime || optimalRemovals) return 2;
  return 1;
}

export function useStarRating(level: LevelData, elapsedTime: number, blocksRemoved: number): 1 | 2 | 3 {
  return calculateStars(level, elapsedTime, blocksRemoved);
}
