import type { LevelData, Position3D } from '../../levels/types';

export type DecorKind =
  | 'cactus'      // meadow — Google Dino pixel cactus
  | 'bush'        // meadow — blocky stepped bush / tuft
  | 'pine'        // meadow — compact tiered voxel pine
  | 'autumnTree'  // autumn — bark trunk + amber/orange/rust canopy
  | 'spruce'      // snowy — snow-capped voxel spruce
  | 'iceRock'     // snowy — stepped ice crystal/rock
  | 'crystal'     // volcanic — glowing lava crystal cluster
  | 'basalt';     // volcanic — dark stepped basalt spire

export interface DecorPebble {
  offset: Position3D;
  size: Position3D;
}

export interface DecorPlacement {
  id: string;
  kind: DecorKind;
  /** World-space center of the plinth top surface. */
  position: Position3D;
  /** Plinth box dimensions [width, height, depth]. */
  plinthSize: Position3D;
  /** Quarter-turn Y rotation (0, π/2, π, 3π/2) for crisp voxel alignment. */
  rotationY: number;
  scale: number;
  /** Deterministic phase offset for subtle idle animation. */
  phase: number;
  /** Small Google Dino-style pebbles/tufts sitting on the plinth. */
  pebbles: DecorPebble[];
}

export const THEME_DECOR_KINDS: Record<string, readonly DecorKind[]> = {
  meadow: ['cactus', 'bush', 'pine'],
  autumn: ['autumnTree', 'bush'],
  snowy: ['spruce', 'iceRock'],
  volcanic: ['crystal', 'basalt'],
  copper: ['bush', 'pine', 'cactus'],
  clockwork: ['pine', 'iceRock', 'bush'],
  factory: ['basalt', 'crystal'],
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getBounds(level: LevelData) {
  let minX = Infinity, maxX = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  let minY = Infinity;

  for (const b of level.blocks) {
    const [x, y, z] = b.position;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
    if (y < minY) minY = y;
  }

  if (!Number.isFinite(minX)) {
    return { minX: -2, maxX: 2, minZ: -2, maxZ: 2, minY: 0, cx: 0, cz: 0 };
  }

  return {
    minX,
    maxX,
    minZ,
    maxZ,
    minY,
    cx: (minX + maxX) / 2,
    cz: (minZ + maxZ) / 2,
  };
}

/**
 * Generates deterministic, purely decorative voxel islands around a level's outer perimeter.
 * Guarantees clearance from all playable blocks, ballStart, finishPosition, and the front-right
 * camera sightline so gameplay readability is never obstructed.
 */
export function generateLevelDecor(level: LevelData): DecorPlacement[] {
  const rng = mulberry32(level.id * 9973 + 17);
  const kinds = THEME_DECOR_KINDS[level.theme] ?? THEME_DECOR_KINDS.meadow;
  const { minX, maxX, minZ, maxZ, minY, cx, cz } = getBounds(level);

  const halfW = (maxX - minX) / 2;
  const halfD = (maxZ - minZ) / 2;

  const targetCount = 6;
  const placements: DecorPlacement[] = [];

  // Candidate angles placed mostly around the back/sides so the default camera at (+14, 15, +14)
  // keeps a completely unobstructed view of golden removable blocks and hidden tunnels.
  const angleCandidates = [
    -Math.PI * 0.85,
    -Math.PI * 0.62,
    -Math.PI * 0.38,
    -Math.PI * 0.14,
    Math.PI * 0.12,
    Math.PI * 0.72,
    Math.PI * 0.92,
    Math.PI * 0.52,
  ];

  const isClearOfLevel = (px: number, pz: number, minDist: number): boolean => {
    for (const b of level.blocks) {
      if (Math.hypot(b.position[0] - px, b.position[2] - pz) < minDist) return false;
    }
    if (Math.hypot(level.ballStart[0] - px, level.ballStart[2] - pz) < minDist) return false;
    if (Math.hypot(level.finishPosition[0] - px, level.finishPosition[2] - pz) < minDist) return false;
    return true;
  };

  for (let i = 0; i < angleCandidates.length && placements.length < targetCount; i++) {
    const jitter = (rng() - 0.5) * 0.18;
    const angle = angleCandidates[i] + jitter;

    // Push outside the bounding box by 2.4–3.6 units
    const pad = 2.4 + rng() * 1.2;
    const rx = halfW + pad;
    const rz = halfD + pad;

    const px = Math.round((cx + Math.cos(angle) * rx) * 2) / 2;
    const pz = Math.round((cz + Math.sin(angle) * rz) * 2) / 2;

    if (!isClearOfLevel(px, pz, 2.0)) continue;
    if (placements.some((p) => Math.hypot(p.position[0] - px, p.position[2] - pz) < 2.2)) {
      continue;
    }

    const kind = kinds[placements.length % kinds.length];
    const plinthW = rng() > 0.45 ? 1.8 : 1.4;
    const plinthD = rng() > 0.45 ? 1.8 : 1.4;
    const plinthH = 0.8 + Math.floor(rng() * 3) * 0.35;
    const py = minY - 0.45 + (rng() - 0.5) * 0.45;
    const quarterTurns = Math.floor(rng() * 4);
    const scale = 0.88 + rng() * 0.24;

    const pebbleCount = rng() > 0.3 ? 2 : 1;
    const pebbles: DecorPebble[] = [];
    for (let k = 0; k < pebbleCount; k++) {
      const side = k === 0 ? -1 : 1;
      const sx = 0.18 + rng() * 0.12;
      const sy = 0.1 + rng() * 0.1;
      const sz = 0.18 + rng() * 0.12;
      pebbles.push({
        offset: [
          side * (0.38 + rng() * 0.18),
          sy / 2,
          (rng() - 0.5) * 0.55,
        ],
        size: [sx, sy, sz],
      });
    }

    placements.push({
      id: `decor-${level.id}-${placements.length}`,
      kind,
      position: [px, py, pz],
      plinthSize: [plinthW, plinthH, plinthD],
      rotationY: (quarterTurns * Math.PI) / 2,
      scale,
      phase: rng() * Math.PI * 2,
      pebbles,
    });
  }

  return placements;
}
