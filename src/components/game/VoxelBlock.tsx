import { useRef, useState, useCallback, useMemo, useEffect, memo } from 'react';
import { RigidBody, CoefficientCombineRule } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BlockDefinition } from '../../levels/types';
import { getBlockMaterial, getBlockSize } from '../../physics/physicsConfig';
import { getVoxelTexture, type VoxelTextureKind } from './voxelTextures';
import { getSharedBoxGeometry, getSharedStandardMaterial } from './sharedAssets';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';

interface VoxelBlockProps {
  block: BlockDefinition;
  theme?: string;
}

function getDefaultColor(type: BlockDefinition['type']): string {
  switch (type) {
    case 'removable': return '#FFD700';
    case 'static': return '#4a90d9';
    case 'floor': return '#3a8c3a';
    case 'mover':
    case 'rotor':
    case 'gate':
      return '#c27849';
    case 'pushable':
      return '#b45309';
    case 'button':
      return '#ef4444';
    case 'zapper':
      return '#facc15';
    case 'booster':
      return '#22c55e';
    case 'portal':
      return '#38bdf8';
  }
}

/** Static/floor/bumper block — registers no useFrame callback for better performance. */
const StaticVoxelBlock = memo(function StaticVoxelBlock({ block, theme = 'meadow' }: VoxelBlockProps) {
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const isBumper = block.shape === 'bumper';
  const [sx, sy, sz] = getBlockSize(block);
  const mat = getBlockMaterial(block, ballSpeed);
  const baseColor = block.color ?? getDefaultColor(block.type);
  const textureKind: VoxelTextureKind = isBumper
    ? 'bumper'
    : block.type === 'floor'
      ? 'floor'
      : 'static';
  const geometry = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const material = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: textureKind,
        color: baseColor,
        theme,
        emissive: isBumper ? '#10b981' : '#000000',
        emissiveIntensity: isBumper ? 0.16 : 0,
        metalness: isBumper ? 0.42 : 0.08,
        roughness: isBumper ? 0.42 : 0.78,
      }),
    [textureKind, baseColor, theme, isBumper]
  );

  return (
    <RigidBody
      type="fixed"
      position={block.position}
      rotation={block.rotation ?? [0, 0, 0]}
      colliders="cuboid"
      restitution={mat.restitution}
      restitutionCombineRule={mat.useMaxRestitution ? CoefficientCombineRule.Max : CoefficientCombineRule.Average}
      friction={mat.friction}
    >
      <mesh
        geometry={geometry}
        material={material}
        castShadow={block.type !== 'floor'}
        receiveShadow
      />
    </RigidBody>
  );
});

/** Removable golden block — pulses gently and can be tapped during PLANNING. */
const RemovableVoxelBlock = memo(function RemovableVoxelBlock({ block, theme = 'meadow' }: VoxelBlockProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const elapsedRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const phase = useGameStore((s) => s.phase);
  const removeBlock = useGameStore((s) => s.removeBlock);
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const sfxVolume = useAudioStore((s) => s.sfxVolume);
  const muted = useAudioStore((s) => s.muted);

  const isInteractive = phase === 'PLAYING';
  const isHovered = hovered && isInteractive;
  const [sx, sy, sz] = getBlockSize(block);
  const mat = getBlockMaterial(block, ballSpeed);
  const baseColor = block.color ?? getDefaultColor(block.type);
  const texture = useMemo(
    () => getVoxelTexture('removable', baseColor, theme),
    [baseColor, theme]
  );
  const geometry = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: texture ? '#ffffff' : baseColor,
        map: texture ?? undefined,
        emissive: '#FF8C00',
        emissiveIntensity: 0.3,
        metalness: 0.32,
        roughness: 0.48,
      }),
    [texture, baseColor]
  );

  useEffect(() => {
    const m = meshRef.current?.material as THREE.MeshStandardMaterial | undefined;
    if (m) {
      m.color.set(isHovered ? '#FFFBEB' : (texture ? '#ffffff' : baseColor));
    }
  }, [isHovered, texture, baseColor]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (meshRef.current) {
      const m = meshRef.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = isHovered
        ? 0.65
        : 0.22 + Math.sin(elapsedRef.current * 2.5) * 0.15;
    }
  });

  const handleClick = useCallback((e: { stopPropagation: () => void }) => {
    if (!isInteractive) return;
    e.stopPropagation();
    // Remove block before audio so an audio error can never block gameplay.
    removeBlock(block.id);
    audioManager.resume();
    audioManager.playBlockPop(sfxVolume, muted);
  }, [isInteractive, removeBlock, block.id, sfxVolume, muted]);

  const handlePointerOver = useCallback(() => setHovered(true), []);
  const handlePointerOut = useCallback(() => setHovered(false), []);

  return (
    <RigidBody
      type="fixed"
      position={block.position}
      rotation={block.rotation ?? [0, 0, 0]}
      colliders="cuboid"
      restitution={mat.restitution}
      friction={mat.friction}
    >
      <mesh
        ref={meshRef}
        geometry={geometry}
        material={material}
        onPointerDown={isInteractive ? handleClick : undefined}
        onPointerOver={isInteractive ? handlePointerOver : undefined}
        onPointerOut={isInteractive ? handlePointerOut : undefined}
        castShadow
        receiveShadow
      />
    </RigidBody>
  );
});

export const VoxelBlock = memo(function VoxelBlock({ block, theme }: VoxelBlockProps) {
  return block.type === 'removable'
    ? <RemovableVoxelBlock block={block} theme={theme} />
    : <StaticVoxelBlock block={block} theme={theme} />;
});
