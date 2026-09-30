import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Level } from './Level';
import { CameraRig } from './CameraRig';
import type { LevelData } from '../../levels/types';

interface SceneProps {
  level: LevelData;
}

export function Scene({ level }: SceneProps) {
  return (
    <Canvas
      shadows
      camera={{ fov: 45, near: 0.1, far: 200 }}
      gl={{ antialias: true }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#0f0f1a']} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <hemisphereLight args={['#87ceeb', '#2d5a27', 0.4]} />

      <Suspense fallback={null}>
        <Physics gravity={[0, -9.81, 0]}>
          <Level level={level} />
        </Physics>
        <Environment preset="sunset" />
        <EffectComposer>
          <Bloom luminanceThreshold={0.8} intensity={0.5} />
        </EffectComposer>
      </Suspense>

      <CameraRig level={level} />
      <OrbitControls
        enablePan={false}
        minDistance={8}
        maxDistance={40}
        enableDamping
        dampingFactor={0.05}
        touches={{ ONE: 1, TWO: 2 }}
      />
    </Canvas>
  );
}
