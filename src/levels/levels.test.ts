import { describe, it, expect } from 'vitest';
import level1 from './level1';
import level2 from './level2';
import level3 from './level3';
import level4 from './level4';
import level5 from './level5';
import type { LevelData, BlockDefinition } from './types';

const ALL_LEVELS: LevelData[] = [level1, level2, level3, level4, level5];

describe('Levels validation', () => {
  ALL_LEVELS.forEach(level => {
    describe(`Level ${level.id}: ${level.name}`, () => {
      it('has a start position and a launch direction', () => {
        expect(level.ballStart).toBeDefined();
        expect(level.launchDirection).toBeDefined();
      });

      it('has a valid finish position', () => {
        expect(level.finishPosition).toBeDefined();
        expect(level.finishPosition.length).toBe(3);
      });

      it('has a realistic par time', () => {
        expect(level.parTime).toBeGreaterThan(0);
        expect(level.parTime).toBeLessThan(60);
      });

      it('contains blocks', () => {
        expect(level.blocks.length).toBeGreaterThan(0);
      });

      it('has no duplicate block positions', () => {
        const positions = new Set<string>();
        for (const block of level.blocks) {
          const key = `${block.position[0]},${block.position[1]},${block.position[2]}`;
          expect(positions.has(key)).toBe(false);
          positions.add(key);
        }
      });
      
      it('has solvable optimal removals', () => {
        const removableBlocks = level.blocks.filter((b: BlockDefinition) => b.type === 'removable');
        expect(level.optimalRemovals).toBeLessThanOrEqual(removableBlocks.length);
        expect(level.optimalRemovals).toBeGreaterThanOrEqual(0);
      });
    });
  });
});
