import { describe, it, expect } from 'vitest';
import { LEVELS } from './index';
import { validateLevelRules } from './levelRules';

describe('Levels static validation', () => {
  it('has unique level IDs', () => {
    const ids = LEVELS.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has unique (ballStart, finishPosition) silhouettes across Levels 6-15', () => {
    const seen = new Map<string, number>();
    for (const level of LEVELS.filter((l) => l.id >= 6 && l.id <= 15)) {
      const key = `${level.ballStart.map((n) => n.toFixed(2)).join(',')}|${level.finishPosition.map((n) => n.toFixed(2)).join(',')}`;
      const existing = seen.get(key);
      if (existing !== undefined) {
        expect.fail(
          `Level ${level.id} shares the same (ballStart, finishPosition) silhouette (${key}) with Level ${existing}`
        );
      }
      seen.set(key, level.id);
    }
  });

  LEVELS.forEach((level) => {
    describe(`Level ${level.id}: ${level.name}`, () => {
      it('has a start position and normalized launch direction', () => {
        expect(level.ballStart).toHaveLength(3);
        const [x, y, z] = level.launchDirection;
        expect(Math.hypot(x, y, z)).toBeCloseTo(1, 3);
      });

      it('has a valid finish position with floor beneath it', () => {
        expect(level.finishPosition).toHaveLength(3);
        const [fx, fy, fz] = level.finishPosition;
        const hasFloor = level.blocks.some(
          (b) =>
            b.type === 'floor' &&
            Math.abs(b.position[0] - fx) < 0.6 &&
            Math.abs(b.position[2] - fz) < 0.6 &&
            b.position[1] <= fy
        );
        expect(hasFloor).toBe(true);
      });

      it('has realistic parTime and timeLimit > parTime', () => {
        expect(level.parTime).toBeGreaterThan(0);
        expect(level.parTime).toBeLessThan(60);
        expect(level.timeLimit).toBeGreaterThan(level.parTime);
      });

      it('has unique block IDs and no duplicate block positions', () => {
        const ids = new Set<string>();
        const positions = new Set<string>();
        for (const block of level.blocks) {
          expect(ids.has(block.id)).toBe(false);
          ids.add(block.id);

          const key = block.position.map((n) => n.toFixed(3)).join(',');
          expect(positions.has(key)).toBe(false);
          positions.add(key);
        }
      });

      it('has a valid optimal solution referencing removable blocks', () => {
        const removableIds = new Set(
          level.blocks.filter((b) => b.type === 'removable').map((b) => b.id)
        );
        expect(new Set(level.solution).size).toBe(level.solution.length);
        for (const id of level.solution) {
          expect(removableIds.has(id)).toBe(true);
        }
        expect(level.optimalRemovals).toBe(level.solution.length);
        expect(level.optimalRemovals).toBeLessThanOrEqual(removableIds.size);
      });

      it('passes all formal levelRules (zero OBB overlaps, swept clearances, pads, complexity)', () => {
        expect(validateLevelRules(level)).toEqual([]);
      });
    });
  });
});
