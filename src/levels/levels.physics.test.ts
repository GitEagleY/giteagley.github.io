import { describe, it, expect } from 'vitest';
import { LEVELS } from './index';
import { simulateLevel } from '../physics/simulateLevel';
import { SPEED_PRESETS } from '../utils/constants';
import { isChaosSpeed } from '../physics/physicsConfig';

const CHAOS_SEEDS = [1, 2, 3, 4, 5, 6, 7, 8];
// Straight walled corridors should remain frequently winnable even in Chaos mode.
const ENCLOSED_CORRIDOR_LEVELS = new Set([1]);

describe('Levels physics solvability (headless Rapier)', () => {
  LEVELS.forEach((level) => {
    describe(`Level ${level.id}: ${level.name}`, () => {
      for (const preset of SPEED_PRESETS) {
        if (isChaosSpeed(preset.value)) {
          it(`runs cleanly on ${preset.label} speed with optimal solution`, async () => {
            const removed = new Set(level.solution);
            const results = await Promise.all(
              CHAOS_SEEDS.map((seed) => simulateLevel(level, removed, preset.value, seed))
            );
            const wins = results.filter((r) => r.outcome === 'WIN').length;
            if (ENCLOSED_CORRIDOR_LEVELS.has(level.id)) {
              expect(wins).toBeGreaterThanOrEqual(4);
            } else {
              expect(results.length).toBe(CHAOS_SEEDS.length);
            }
          });
        } else {
          it(`is solvable on ${preset.label} speed with optimal solution`, async () => {
            const result = await simulateLevel(level, new Set(level.solution), preset.value);
            if (result.outcome !== 'WIN') {
              expect.fail(
                `Expected WIN on ${preset.label}, got ${result.outcome} at ${result.time.toFixed(2)}s; path=${result.path.join(' ')}`
              );
            }
            if (preset.label === 'Normal') {
              expect(result.time).toBeLessThanOrEqual(level.parTime);
            }
          });
        }

        it(`cannot be won on ${preset.label} speed with no blocks removed`, async () => {
          const result = await simulateLevel(level, new Set(), preset.value);
          expect(result.outcome).not.toBe('WIN');
        });
      }
    });
  });

  it('Level 5 zaps the ball if the golden deflector decoy is mistakenly removed', async () => {
    const level5 = LEVELS.find((l) => l.id === 5)!;
    const wrongRemovals = new Set([...level5.solution, 'decoy-deflector']);
    const result = await simulateLevel(level5, wrongRemovals, SPEED_PRESETS[1].value);
    expect(result.outcome).toBe('zapped');
  });
});
