import { describe, it, expect } from 'vitest';
import { simulateLevel } from './simulateLevel';
import type { LevelData } from '../levels/types';

function makeBaseLevel(overrides: Partial<LevelData>): LevelData {
  return {
    id: 99,
    name: 'Fixture',
    theme: 'meadow',
    parTime: 10,
    optimalRemovals: 0,
    solution: [],
    timeLimit: 12,
    ballStart: [0, 1.5, -2],
    finishPosition: [0, 0.5, 3],
    launchDirection: [0, 0, 1],
    description: 'Isolated physics fixture',
    blocks: [],
    ...overrides,
  };
}

const lineFloor = (x: number, zStart: number, zEnd: number) =>
  Array.from({ length: zEnd - zStart + 1 }, (_, i) => ({
    id: `f-${x}-${zStart + i}`,
    position: [x, 0, zStart + i] as [number, number, number],
    type: 'floor' as const,
  }));

describe('Isolated obstacle physics (headless Rapier)', () => {
  it('bumper deflects +Z trajectory 90° to +X', async () => {
    const level = makeBaseLevel({
      finishPosition: [3, 0.5, 0],
      blocks: [
        ...lineFloor(0, -2, 0),
        { id: 'fx-1', position: [1, 0, 0], type: 'floor' },
        { id: 'fx-2', position: [2, 0, 0], type: 'floor' },
        { id: 'fx-3', position: [3, 0, 0], type: 'floor' },
        {
          id: 'bump',
          position: [-0.325, 1, 0.325],
          rotation: [0, -Math.PI / 4, 0],
          type: 'static',
          shape: 'bumper',
        },
      ],
    });
    const res = await simulateLevel(level, new Set(), 6.5);
    expect(res.outcome).toBe('WIN');
  });

  it('curve guides the sphere smoothly around a 90° turn on Slow, Normal, and Fast', async () => {
    const level = makeBaseLevel({
      ballStart: [0, 1.5, -3],
      finishPosition: [3, 0.5, 0],
      blocks: [
        ...lineFloor(0, -3, 0),
        { id: 'fx-1', position: [1, 0, 0], type: 'floor' },
        { id: 'fx-2', position: [2, 0, 0], type: 'floor' },
        { id: 'fx-3', position: [3, 0, 0], type: 'floor' },
        {
          id: 'curve-test',
          position: [0.45, 1, -0.45],
          rotation: [0, -Math.PI / 2, 0],
          type: 'static',
          shape: 'curve',
          curveRadius: 0.9,
        },
      ],
    });
    for (const speed of [3.5, 6.5, 10.0]) {
      const res = await simulateLevel(level, new Set(), speed);
      if (res.outcome !== 'WIN') {
        expect.fail(`curve failed at speed=${speed}: ${res.outcome} path=${res.path.join(' ')}`);
      }
      expect(res.outcome).toBe('WIN');
    }
  });

  it('pushable crate is shoved forward by the heavier sphere without bouncing it back', async () => {
    const level = makeBaseLevel({
      finishPosition: [0, 0.5, 3],
      blocks: [
        ...lineFloor(0, -2, 4),
        { id: 'crate', position: [0, 0.92, 0.5], type: 'pushable' },
        { id: 'back', position: [0, 1, 5], type: 'static' },
      ],
    });
    const res = await simulateLevel(level, new Set(), 3.5);
    expect(res.outcome).toBe('WIN');
  });

  it('floor button opens linked sliding gate (blocked without button)', async () => {
    const blocked = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        { id: 'gate', position: [0, 1, 1], type: 'gate', controlledBy: 'b1' },
      ],
    });
    expect((await simulateLevel(blocked, new Set(), 6.5)).outcome).not.toBe('WIN');

    const withButton = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        { id: 'btn', position: [0, 0.5, -0.5], type: 'button', buttonId: 'b1' },
        { id: 'gate', position: [0, 1, 1], type: 'gate', controlledBy: 'b1' },
      ],
    });
    const res = await simulateLevel(withButton, new Set(), 6.5);
    expect(res.outcome).toBe('WIN');
    expect(res.activatedButtons).toContain('b1');
  });

  it('zapper kills ball when active and is safe once linked button is pressed', async () => {
    const active = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        { id: 'zap', position: [0, 0.5, 1], type: 'zapper', controlledBy: 'b1' },
      ],
    });
    expect((await simulateLevel(active, new Set(), 6.5)).outcome).toBe('zapped');

    const disabled = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        { id: 'btn', position: [0, 0.5, -0.5], type: 'button', buttonId: 'b1' },
        { id: 'zap', position: [0, 0.5, 1], type: 'zapper', controlledBy: 'b1' },
      ],
    });
    const res = await simulateLevel(disabled, new Set(), 6.5);
    expect(res.outcome).toBe('WIN');
    expect(res.activatedButtons).toContain('b1');
  });

  it('mover blocks when parked in lane and clears when parked off-lane', async () => {
    const level = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        {
          id: 'mv',
          position: [0, 1, 1],
          type: 'mover',
          moveOffset: [1.5, 0, 0],
          moveSpeed: 0,
        },
      ],
    });
    expect((await simulateLevel(level, new Set(), 6.5, 1, false)).outcome).not.toBe('WIN');

    const clearLevel = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        {
          id: 'mv',
          position: [1.5, 1, 1],
          type: 'mover',
          moveOffset: [-1.5, 0, 0],
          moveSpeed: 2,
        },
      ],
    });
    expect((await simulateLevel(clearLevel, new Set(), 6.5, 1, false)).outcome).toBe('WIN');
  });

  it('rotor blocks perpendicularly and allows passage when aligned parallel to lane', async () => {
    const blocking = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        { id: 'rot', position: [1.15, 0.9, 1], type: 'rotor', size: [2.1, 0.7, 0.28], movePhase: 0 },
      ],
    });
    expect((await simulateLevel(blocking, new Set(), 6.5, 1, false)).outcome).not.toBe('WIN');

    const aligned = makeBaseLevel({
      blocks: [
        ...lineFloor(0, -2, 3),
        {
          id: 'rot',
          position: [1.15, 0.9, 1],
          type: 'rotor',
          size: [2.1, 0.7, 0.28],
          movePhase: Math.PI / 2,
        },
      ],
    });
    expect((await simulateLevel(aligned, new Set(), 6.5, 1, false)).outcome).toBe('WIN');
  });

  it('booster jump pad launches sphere across a 2-tile chasm (falls without booster)', async () => {
    const gapFloors = [...lineFloor(0, -2, 0), ...lineFloor(0, 3, 5)];
    const withoutBooster = makeBaseLevel({ finishPosition: [0, 0.5, 4], blocks: gapFloors });
    expect((await simulateLevel(withoutBooster, new Set(), 3.5)).outcome).toBe('fell');

    const withBooster = makeBaseLevel({
      finishPosition: [0, 0.5, 4],
      blocks: [
        ...gapFloors,
        {
          id: 'boost-1',
          position: [0, 0.5, 0],
          type: 'booster',
          boostDirection: [0, 0, 1],
          boostSpeed: 9.0,
          boostUp: 4.0,
        },
      ],
    });
    const res = await simulateLevel(withBooster, new Set(), 3.5);
    expect(res.outcome).toBe('WIN');
    expect(res.usedBoosters).toContain('boost-1');
  });

  it('portal warps sphere across disconnected islands and redirects velocity 90°', async () => {
    const level = makeBaseLevel({
      finishPosition: [10, 0.5, 0],
      blocks: [
        ...lineFloor(0, -2, 0),
        { id: 'fi-1', position: [7, 0, 0], type: 'floor' },
        { id: 'fi-2', position: [8, 0, 0], type: 'floor' },
        { id: 'fi-3', position: [9, 0, 0], type: 'floor' },
        { id: 'fi-4', position: [10, 0, 0], type: 'floor' },
        {
          id: 'p-in',
          position: [0, 0.5, 0],
          type: 'portal',
          portalId: 'A',
          targetPortalId: 'B',
          exitDirection: [1, 0, 0],
        },
        {
          id: 'p-out',
          position: [7, 0.5, 0],
          type: 'portal',
          portalId: 'B',
          targetPortalId: 'A',
          exitDirection: [1, 0, 0],
        },
      ],
    });
    const res = await simulateLevel(level, new Set(), 6.5);
    expect(res.outcome).toBe('WIN');
    expect(res.usedPortals).toContain('A');
  });
});
