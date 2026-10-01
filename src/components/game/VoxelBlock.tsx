import { useRef, useState } from 'react';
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

export function VoxelBlock({ block }: VoxelBlockProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const elapsedRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const { phase, removeBlock, removedBlockIds, ballSpeed } = useGameStore();
  const { sfxVolume, muted } = useAudioStore();

  const isRemoved = removedBlockIds.has(block.id);
  const isRemovable = block.type === 'removable';
  const isBumper = block.id.startsWith('bounce') || block.id.startsWith('splitter');
  const isFloor = block.type === 'floor' || block.type === 'start';
  const isInteractive = isRemovable && phase === 'PLAYING';
  const isMaxSpeed = ballSpeed >= 13;

  // Pulse animation for removable blocks using delta accumulation instead of deprecated THREE.Clock
  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (meshRef.current && isRemovable && !isRemoved) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = hovered
        ? 0.65
        : 0.22 + Math.sin(elapsedRef.current * 2.5) * 0.15;
    }
  });

  if (isRemoved) return null;

  const getColor = () => {
    if (block.color) return block.color;
    switch (block.type) {
      case 'removable': return '#FFD700';
      case 'static': return '#4a90d9';
      case 'floor': return '#3a8c3a';
      default: return '#808080';
    }
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    if (!isInteractive) return;
    e.stopPropagation();
    audioManager.playBlockPop(sfxVolume, muted);
    removeBlock(block.id);
  };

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
        onPointerOver={isInteractive ? () => setHovered(true) : undefined}
        onPointerOut={isInteractive ? () => setHovered(false) : undefined}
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
}
