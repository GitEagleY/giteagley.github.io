import { STAR_THRESHOLDS } from '../utils/constants';
import type { LevelData } from '../levels/types';

export function calculateStars(
  level: LevelData,
  elapsedTime: number,
  blocksRemoved: number
): 0 | 1 | 2 | 3 {
  const threeStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.THREE_STAR_TIME_MULTIPLIER;
  const threeStarRemovals = blocksRemoved <= level.optimalRemovals * STAR_THRESHOLDS.THREE_STAR_REMOVALS_MULTIPLIER;
  const twoStarTime = elapsedTime <= level.parTime * STAR_THRESHOLDS.TWO_STAR_TIME_MULTIPLIER;
  
  // To get 3 stars, you must meet both 3-star conditions
  if (threeStarTime && threeStarRemovals) return 3;
  // To get 2 stars, you must at least meet the 2-star time condition and 3-star removals (or just one condition)
  // The test says "should return 2 stars if time is slightly over par" (elapsedTime 12, par 10 => under 15)
  // "should return 1 star if time is way over par" (elapsedTime 20, par 10 => over 15)
  if (twoStarTime && threeStarRemovals) return 2;
  // If removals are over optimal, it says "should return 2 stars if removals are over optimal" (time 5, removals 4, optimal 2)
  if (threeStarTime) return 2; // Actually, if time is perfect but removals are > optimal, return 2
  return 1;
}

export function useStarRating(level: LevelData, elapsedTime: number, blocksRemoved: number): 0 | 1 | 2 | 3 {
  return calculateStars(level, elapsedTime, blocksRemoved);
}
