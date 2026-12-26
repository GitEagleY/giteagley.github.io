import { useRef, useState, useCallback, memo } from 'react';
import { RigidBody, CoefficientCombineRule } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BlockDefinition } from '../../levels/types';
import { getBlockMaterial, getBlockSize } from '../../physics/physicsConfig';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';

interface VoxelBlockProps {
  block: BlockDefinition;
}

function getDefaultColor(type: BlockDefinition['type']): string {
  switch (type) {
    case 'removable': return '#FFD700';
    case 'static': return '#4a90d9';
    case 'floor': return '#3a8c3a';
  }
}

/** Static/floor/bumper block — registers no useFrame callback for better performance. */
const StaticVoxelBlock = memo(function StaticVoxelBlock({ block }: VoxelBlockProps) {
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const isBumper = block.shape === 'bumper';
  const size = getBlockSize(block);
  const mat = getBlockMaterial(block, ballSpeed);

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
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={block.color ?? getDefaultColor(block.type)}
          emissive={isBumper ? '#10b981' : '#000000'}
          emissiveIntensity={isBumper ? 0.18 : 0}
          metalness={isBumper ? 0.4 : 0.12}
          roughness={0.68}
        />
      </mesh>
    </RigidBody>
  );
});

/** Removable golden block — pulses gently and can be tapped during PLANNING. */
const RemovableVoxelBlock = memo(function RemovableVoxelBlock({ block }: VoxelBlockProps) {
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
  const size = getBlockSize(block);
  const mat = getBlockMaterial(block, ballSpeed);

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
        onPointerDown={isInteractive ? handleClick : undefined}
        onPointerOver={isInteractive ? handlePointerOver : undefined}
        onPointerOut={isInteractive ? handlePointerOut : undefined}
        castShadow
        receiveShadow
      >
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={isHovered ? '#FFFBEB' : (block.color ?? getDefaultColor(block.type))}
          emissive="#FF8C00"
          emissiveIntensity={0.3}
          metalness={0.35}
          roughness={0.45}
        />
      </mesh>
    </RigidBody>
  );
});

export const VoxelBlock = memo(function VoxelBlock({ block }: VoxelBlockProps) {
  return block.type === 'removable'
    ? <RemovableVoxelBlock block={block} />
    : <StaticVoxelBlock block={block} />;
});
