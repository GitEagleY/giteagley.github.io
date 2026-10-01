import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Position3D } from '../../levels/types';

interface FinishLineProps {
  position: Position3D;
}

export function FinishLine({ position }: FinishLineProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.5 + Math.sin(elapsedRef.current * 3) * 0.5;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[0.9, 0.15, 0.9]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={1}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>
      {/* Flag pole */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1, 8]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Flag */}
      <mesh position={[0.2, 0.85, 0]}>
        <boxGeometry args={[0.4, 0.25, 0.02]} />
        <meshStandardMaterial color="#ff4444" />
      </mesh>
    </group>
  );
}
