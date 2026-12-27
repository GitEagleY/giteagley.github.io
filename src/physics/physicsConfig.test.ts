import { describe, it, expect } from 'vitest';
import {
  CURVE_SEGMENTS,
  checkMechanicTriggers,
  computeMoverPosition,
  computeRotorAngle,
  getBallAppearance,
  getCurveSegments,
} from './physicsConfig';
import { SPEED_PRESETS } from '../utils/constants';
import type { BlockDefinition } from '../levels/types';

describe('getBallAppearance', () => {
  it('assigns a unique color to every speed preset', () => {
    const colors = SPEED_PRESETS.map((p) => getBallAppearance(p.value).color.toLowerCase());
    expect(new Set(colors).size).toBe(SPEED_PRESETS.length);
  });

  it('never reuses removable block gold (#FFD700) or bumper green (#4ade80)', () => {
    for (const preset of SPEED_PRESETS) {
      const color = getBallAppearance(preset.value).color.toLowerCase();
      expect(color).not.toBe('#ffd700');
      expect(color).not.toBe('#4ade80');
    }
  });
});

describe('Mekorama physics helpers', () => {
  it('generates smooth tangential curve segments along a quarter-circle arc', () => {
    const segments = getCurveSegments(1.2);
    expect(segments).toHaveLength(CURVE_SEGMENTS);
    for (const seg of segments) {
      const r = Math.hypot(seg.localPosition[0], seg.localPosition[2]);
      expect(r).toBeCloseTo(1.2, 4);
    }
  });

  it('computes deterministic mover positions and rotor angles', () => {
    const mover: BlockDefinition = {
      id: 'm1',
      position: [1, 1, 2],
      type: 'mover',
      moveOffset: [2, 0, 0],
      moveSpeed: Math.PI,
      movePhase: 0,
    };
    expect(computeMoverPosition(mover, 0)).toEqual([1, 1, 2]);
    const peak = computeMoverPosition(mover, 1);
    expect(peak[0]).toBeCloseTo(3, 5);

    const rotor: BlockDefinition = {
      id: 'r1',
      position: [0, 1, 0],
      type: 'rotor',
      moveSpeed: 2,
      movePhase: 0.5,
    };
    expect(computeRotorAngle(rotor, 1.5)).toBeCloseTo(3.5, 5);
  });

  it('activates floor buttons and disables linked zappers', () => {
    const blocks: BlockDefinition[] = [
      { id: 'b1', position: [0, 0.5, 0], type: 'button', buttonId: 'btn-a' },
      { id: 'z1', position: [0, 0.5, 3], type: 'zapper', controlledBy: 'btn-a' },
    ];

    // Touching active zapper fails
    const hitActive = checkMechanicTriggers({ x: 0, y: 0.85, z: 3 }, blocks, new Set());
    expect(hitActive.zapped).toBe(true);

    // Rolling over button activates it
    const press = checkMechanicTriggers({ x: 0, y: 0.85, z: 0 }, blocks, new Set());
    expect(press.newlyActivatedButtons).toEqual(['btn-a']);
    expect(press.zapped).toBe(false);

    // Touching zapper after button activation is safe
    const passSafe = checkMechanicTriggers({ x: 0, y: 0.85, z: 3 }, blocks, new Set(['btn-a']));
    expect(passSafe.zapped).toBe(false);
  });
});
