import level1 from './level1';
import level2 from './level2';
import level3 from './level3';
import level4 from './level4';
import level5 from './level5';
import level6 from './level6';
import level7 from './level7';
import level8 from './level8';
import type { LevelData } from './types';

export const LEVELS: readonly LevelData[] = [
  level1,
  level2,
  level3,
  level4,
  level5,
  level6,
  level7,
  level8,
];

export const LEVEL_COUNT = LEVELS.length;

const LEVELS_BY_ID: ReadonlyMap<number, LevelData> = new Map(LEVELS.map((l) => [l.id, l]));

export function getLevel(id: number): LevelData {
  return LEVELS_BY_ID.get(id) ?? LEVELS[0];
}

export function getNextLevelId(currentId: number): number | null {
  const idx = LEVELS.findIndex((l) => l.id === currentId);
  if (idx === -1 || idx + 1 >= LEVELS.length) return null;
  return LEVELS[idx + 1].id;
}
