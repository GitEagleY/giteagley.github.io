import { forwardRef, useImperativeHandle, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Position3D } from '../../levels/types';
import { getSharedBoxGeometry, getSharedStandardMaterial } from './sharedAssets';

export interface BlockBurstFXHandle {
  spawn: (position: Position3D, color: string, size: Position3D) => void;
}

interface Shard {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  age: number;
  life: number;
  baseScale: number;
  isFlash: boolean;
}

const SHARD_COUNT = 9;
const SHARD_GRAVITY = -14;
const SHARD_LIFE = 0.34;
const FLASH_LIFE = 0.12;

// Deterministic burst directions around the destroyed voxel for crisp, balanced shatter feel.
const BURST_DIRS: ReadonlyArray<[number, number, number]> = [
  [0, 1.0, 0],
  [0.85, 0.72, 0.25],
  [-0.85, 0.7, 0.3],
  [0.3, 0.65, 0.85],
  [-0.35, 0.68, -0.82],
  [0.72, 0.45, -0.7],
  [-0.75, 0.42, -0.65],
  [0.65, 0.92, -0.35],
  [-0.6, 0.88, 0.55],
];

/**
 * Pure Three.js voxel shatter & flash particle burst (zero Rapier colliders).
 * Reuses shared geometries/materials from sharedAssets.ts for minimal GC/GPU overhead.
 */
export const BlockBurstFX = forwardRef<BlockBurstFXHandle>(function BlockBurstFX(_, ref) {
  const groupRef = useRef<THREE.Group>(null);
  const shardsRef = useRef<Shard[]>([]);

  useImperativeHandle(ref, () => ({
    spawn: (position, color, size) => {
      const group = groupRef.current;
      if (!group) return;

      const flashGeo = getSharedBoxGeometry(size[0], size[1], size[2]);
      const flashMat = getSharedStandardMaterial({
        color: '#fef9c3',
        emissive: '#fbbf24',
        emissiveIntensity: 1.4,
        metalness: 0.1,
        roughness: 0.25,
      });
      const flashMesh = new THREE.Mesh(flashGeo, flashMat);
      flashMesh.position.set(position[0], position[1], position[2]);
      flashMesh.scale.setScalar(1.06);
      group.add(flashMesh);
      shardsRef.current.push({
        mesh: flashMesh,
        vx: 0,
        vy: 0.8,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        age: 0,
        life: FLASH_LIFE,
        baseScale: 1.06,
        isFlash: true,
      });

      const shardGeo = getSharedBoxGeometry(0.26, 0.26, 0.26);
      const shardMat = getSharedStandardMaterial({
        color,
        emissive: '#f59e0b',
        emissiveIntensity: 0.45,
        metalness: 0.28,
        roughness: 0.45,
      });

      for (let i = 0; i < SHARD_COUNT; i++) {
        const [dx, dy, dz] = BURST_DIRS[i % BURST_DIRS.length];
        const jitter = 0.88 + Math.random() * 0.28;
        const speed = 3.2 * jitter;
        const mesh = new THREE.Mesh(shardGeo, shardMat);
        mesh.position.set(
          position[0] + dx * 0.18,
          position[1] + dy * 0.12,
          position[2] + dz * 0.18
        );
        const baseScale = 0.85 + Math.random() * 0.35;
        mesh.scale.setScalar(baseScale);
        group.add(mesh);

        shardsRef.current.push({
          mesh,
          vx: dx * speed,
          vy: (dy * 3.8 + 1.4) * jitter,
          vz: dz * speed,
          rx: (Math.random() - 0.5) * 12,
          ry: (Math.random() - 0.5) * 12,
          rz: (Math.random() - 0.5) * 12,
          age: 0,
          life: SHARD_LIFE * (0.85 + Math.random() * 0.25),
          baseScale,
          isFlash: false,
        });
      }
    },
  }));

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const list = shardsRef.current;
    if (list.length === 0) return;

    const group = groupRef.current;
    for (let i = list.length - 1; i >= 0; i--) {
      const s = list[i];
      s.age += dt;
      const t = s.age / s.life;

      if (t >= 1) {
        group?.remove(s.mesh);
        list.splice(i, 1);
        continue;
      }

      if (s.isFlash) {
        // Quick squash-and-stretch flash pop
        const pop = 1 + t * 0.22;
        s.mesh.scale.set(pop, Math.max(0.05, (1 - t) * pop), pop);
        s.mesh.position.y += s.vy * dt;
      } else {
        s.vy += SHARD_GRAVITY * dt;
        s.mesh.position.x += s.vx * dt;
        s.mesh.position.y += s.vy * dt;
        s.mesh.position.z += s.vz * dt;
        s.mesh.rotation.x += s.rx * dt;
        s.mesh.rotation.y += s.ry * dt;
        s.mesh.rotation.z += s.rz * dt;
        const shrink = s.baseScale * Math.max(0, 1 - t * t);
        s.mesh.scale.setScalar(shrink);
      }
    }
  });

  return <group ref={groupRef} name="block-burst-fx" />;
});
