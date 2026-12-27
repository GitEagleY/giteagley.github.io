import { describe, it, expect } from 'vitest';
import { LEVELS } from '../../levels';
import { generateLevelDecor, THEME_DECOR_KINDS } from './decorGenerator';

describe('generateLevelDecor', () => {
  it('produces deterministic output for every level', () => {
    for (const level of LEVELS) {
      const a = generateLevelDecor(level);
      const b = generateLevelDecor(level);
      expect(a).toEqual(b);
    }
  });

  LEVELS.forEach((level) => {
    describe(`Level ${level.id}: ${level.name} (${level.theme})`, () => {
      const decor = generateLevelDecor(level);
      const allowedKinds = new Set(THEME_DECOR_KINDS[level.theme] ?? THEME_DECOR_KINDS.meadow);

      it('generates between 4 and 8 decor clusters using theme-appropriate kinds', () => {
        expect(decor.length).toBeGreaterThanOrEqual(4);
        expect(decor.length).toBeLessThanOrEqual(8);
        for (const item of decor) {
          expect(allowedKinds.has(item.kind)).toBe(true);
        }
      });

      it('keeps all decor clear of playable blocks, ballStart, and finishPosition', () => {
        for (const item of decor) {
          const [px, , pz] = item.position;
          for (const block of level.blocks) {
            expect(Math.hypot(block.position[0] - px, block.position[2] - pz)).toBeGreaterThanOrEqual(2.0);
          }
          expect(Math.hypot(level.ballStart[0] - px, level.ballStart[2] - pz)).toBeGreaterThanOrEqual(2.0);
          expect(
            Math.hypot(level.finishPosition[0] - px, level.finishPosition[2] - pz)
          ).toBeGreaterThanOrEqual(2.0);
        }
      });

      it('keeps decor islands separated from each other', () => {
        for (let i = 0; i < decor.length; i++) {
          for (let j = i + 1; j < decor.length; j++) {
            const dist = Math.hypot(
              decor[i].position[0] - decor[j].position[0],
              decor[i].position[2] - decor[j].position[2]
            );
            expect(dist).toBeGreaterThanOrEqual(2.2);
          }
        }
      });
    });
  });
});
