import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Physics } from '@react-three/rapier';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Level } from './Level';
import type { LevelData } from '../../levels/types';

interface SceneProps {
  level: LevelData;
}

function CameraSetup({ level, controlsRef }: { level: LevelData; controlsRef: React.RefObject<OrbitControlsImpl | null> }) {
  const { camera } = useThree();

  useEffect(() => {
    const cx = level.finishPosition[0] / 2;
    const cz = level.finishPosition[2] / 2;
    
    // Position isometric camera relative to level center
    camera.position.set(cx + 14, 15, cz + 14);
    camera.lookAt(cx, 0, cz);

    if (controlsRef.current) {
      controlsRef.current.target.set(cx, 0, cz);
      controlsRef.current.update();
    }
  }, [camera, level, controlsRef]);

  return null;
}

export function Scene({ level }: SceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const cx = level.finishPosition[0] / 2;
  const cz = level.finishPosition[2] / 2;

  return (
    <Canvas
      shadows
      camera={{ fov: 42, near: 0.1, far: 200, position: [cx + 14, 15, cz + 14] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#050807']} />
      <fog attach="fog" args={['#050807', 25, 70]} />
      <Stars radius={70} depth={40} count={600} factor={3} saturation={0} fade speed={0.6} />
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[12, 18, 12]}
        intensity={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />
      <hemisphereLight args={['#86efac', '#064e3b', 0.5]} />

      <Suspense fallback={null}>
        <Physics key={level.id} gravity={[0, -9.81, 0]}>
          <Level level={level} />
        </Physics>
        <Environment preset="forest" />
        <EffectComposer>
          <Bloom luminanceThreshold={0.85} intensity={0.4} />
        </EffectComposer>
      </Suspense>

      <CameraSetup level={level} controlsRef={controlsRef} />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        target={[cx, 0, cz]}
        enablePan={false}
        minDistance={6}
        maxDistance={35}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.8}
        touches={{ ONE: 0, TWO: 2 }} // ONE: ROTATE (0), TWO: DOLLY (2)
      />
    </Canvas>
  );
}
