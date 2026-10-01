import { useRef, useState, useCallback, memo } from 'react';
import { RigidBody } from '@react-three/rapier';
import * as THREE from 'three';
import type { BlockDefinition } from '../../levels/types';
import { BLOCK_SIZE } from '../../utils/constants';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';
import { useFrame } from '@react-three/fiber';

interface VoxelBlockProps {
  block: BlockDefinition;
}

/**
 * VoxelBlock is memoised — it only re-renders when its own `block` prop
 * changes or when the store slices it subscribes to change.
 *
 * Each block now subscribes to only its own slice of removedBlockIds
 * (a boolean selector) instead of the full Set, so removing one block
 * does NOT force every other block to re-render.
 */
export const VoxelBlock = memo(function VoxelBlock({ block }: VoxelBlockProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const elapsedRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  // Granular selectors — minimise unnecessary re-renders
  const phase = useGameStore((s) => s.phase);
  const removeBlock = useGameStore((s) => s.removeBlock);
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const { sfxVolume, muted } = useAudioStore();

  const isRemovable = block.type === 'removable';
  const isBumper = block.id.startsWith('bounce') || block.id.startsWith('splitter');
  const isFloor = block.type === 'floor' || block.type === 'start';
  const isInteractive = isRemovable && phase === 'PLAYING';
  const isMaxSpeed = ballSpeed >= 13;

  // Pulse animation for removable blocks using delta accumulation
  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (meshRef.current && isRemovable) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = hovered
        ? 0.65
        : 0.22 + Math.sin(elapsedRef.current * 2.5) * 0.15;
    }
  });

  const getColor = useCallback(() => {
    if (block.color) return block.color;
    switch (block.type) {
      case 'removable': return '#FFD700';
      case 'static': return '#4a90d9';
      case 'floor': return '#3a8c3a';
      default: return '#808080';
    }
  }, [block.color, block.type]);

  const handleClick = useCallback((e: { stopPropagation: () => void }) => {
    if (!isInteractive) return;
    e.stopPropagation();
    // Always resume AudioContext before playing — fixes silent block-pops
    // if the user taps a block before ever clicking the Roll button.
    audioManager.resume();
    audioManager.playBlockPop(sfxVolume, muted);
    removeBlock(block.id);
  }, [isInteractive, sfxVolume, muted, removeBlock, block.id]);

  const handlePointerOver = useCallback(() => setHovered(true), []);
  const handlePointerOut = useCallback(() => setHovered(false), []);

  // Physics properties tuned so ball maintains speed across turns and bounces wildly on max speed
  const restitution = isMaxSpeed
    ? isFloor ? 0.75 : 0.96
    : isBumper
      ? 0.94
      : isFloor
        ? 0.15
        : 0.55;

  const friction = isBumper ? 0.0 : isFloor ? 0.04 : 0.12;

  return (
    <RigidBody
      type="fixed"
      position={block.position}
      rotation={block.rotation || [0, 0, 0]}
      colliders="cuboid"
      restitution={restitution}
      friction={friction}
    >
      <mesh
        ref={meshRef}
        onPointerDown={isInteractive ? handleClick : undefined}
        onPointerOver={isInteractive ? handlePointerOver : undefined}
        onPointerOut={isInteractive ? handlePointerOut : undefined}
        castShadow
        receiveShadow
      >
        {isBumper ? (
          <boxGeometry args={[BLOCK_SIZE * 1.42, BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.22]} />
        ) : (
          <boxGeometry args={[BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.95]} />
        )}
        <meshStandardMaterial
          color={hovered ? '#FFFBEB' : getColor()}
          emissive={isRemovable ? '#FF8C00' : isBumper ? '#10b981' : '#000000'}
          emissiveIntensity={isRemovable ? 0.3 : isBumper ? 0.18 : 0}
          metalness={isRemovable ? 0.35 : isBumper ? 0.4 : 0.12}
          roughness={isRemovable ? 0.45 : 0.68}
        />
      </mesh>
    </RigidBody>
  );
});
