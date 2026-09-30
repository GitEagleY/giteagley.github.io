import { STAR_THRESHOLDS } from '../utils/constants';
import type { LevelData } from '../levels/types';

export function calculateStars(
  level: LevelData,
  elapsedTime: number,
  blocksRemoved: number
): 0 | 1 | 2 | 3 {
  const underTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.THREE_STAR_TIME_MULTIPLIER;
  const underRemovals = blocksRemoved <= level.optimalRemovals * STAR_THRESHOLDS.THREE_STAR_REMOVALS_MULTIPLIER;

  if (underTime && underRemovals) return 3;
  if (underTime || underRemovals) return 2;
  return 1;
}

export function useStarRating(level: LevelData, elapsedTime: number, blocksRemoved: number): 0 | 1 | 2 | 3 {
  return calculateStars(level, elapsedTime, blocksRemoved);
}
