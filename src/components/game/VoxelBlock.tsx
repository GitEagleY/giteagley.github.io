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
  const [hovered, setHovered] = useState(false);
  const { phase, removeBlock, removedBlockIds } = useGameStore();
  const { sfxVolume, muted } = useAudioStore();

  const isRemoved = removedBlockIds.has(block.id);
  const isRemovable = block.type === 'removable';
  const isInteractive = isRemovable && phase === 'PLAYING';

  // Pulse animation for removable blocks
  useFrame(({ clock }) => {
    if (meshRef.current && isRemovable && !isRemoved) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.2 + Math.sin(clock.elapsedTime * 2) * 0.15;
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

  return (
    <RigidBody type="fixed" position={block.position} rotation={block.rotation || [0, 0, 0]} colliders="cuboid">
      <mesh
        ref={meshRef}
        onPointerDown={isInteractive ? handleClick : undefined}
        onPointerOver={isInteractive ? () => setHovered(true) : undefined}
        onPointerOut={isInteractive ? () => setHovered(false) : undefined}
        castShadow
        receiveShadow
      >
        {block.id.startsWith('bounce') || block.id.startsWith('splitter') ? (
          <boxGeometry args={[BLOCK_SIZE * 1.42, BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.2]} />
        ) : (
          <boxGeometry args={[BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.95, BLOCK_SIZE * 0.95]} />
        )}
        <meshStandardMaterial
          color={hovered ? '#FFFFFF' : getColor()}
          emissive={isRemovable ? '#FF8C00' : '#000000'}
          emissiveIntensity={isRemovable ? 0.3 : 0}
          metalness={isRemovable ? 0.3 : 0.1}
          roughness={0.7}
        />
      </mesh>
    </RigidBody>
  );
}
