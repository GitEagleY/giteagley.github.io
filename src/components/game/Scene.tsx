import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Physics } from '@react-three/rapier';
import { Level } from './Level';
import { ErrorScreen } from '../ui/ErrorScreen';
import { DeadGpuChipArt } from '../ui/ErrorIllustrations';
import { GRAVITY } from '../../utils/constants';
import { isWebGLSupported } from '../../utils/errorHelpers';
import { logger } from '../../utils/logger';
import type { LevelData, Position3D } from '../../levels/types';

interface SceneProps {
  level: LevelData;
  /** When false, rendering and physics pause to save CPU/GPU while menus are open. */
  active: boolean;
  onBackToMenu?: () => void;
}

function getLevelCenter(level: LevelData): Position3D {
  let minX = Infinity, maxX = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  for (const b of level.blocks) {
    const [x, , z] = b.position;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  if (!Number.isFinite(minX)) return [0, 0, 0];
  return [(minX + maxX) / 2, 0, (minZ + maxZ) / 2];
}

function CameraSetup({
  center,
  controlsRef,
}: {
  center: Position3D;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const [cx, , cz] = center;

  useEffect(() => {
    camera.position.set(cx + 14, 15, cz + 14);
    camera.lookAt(cx, 0, cz);
    if (controlsRef.current) {
      controlsRef.current.target.set(cx, 0, cz);
      controlsRef.current.update();
    }
  }, [camera, cx, cz, controlsRef]);

  return null;
}

export function Scene({ level, active, onBackToMenu }: SceneProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const webglSupported = useMemo(() => isWebGLSupported(), []);

  const center = useMemo(() => getLevelCenter(level), [level]);
  const [cx, , cz] = center;

  useEffect(() => () => cleanupRef.current?.(), []);

  if (!webglSupported) {
    const actions = [
      ...(onBackToMenu
        ? [{ label: 'Back to Menu', variant: 'primary' as const, onClick: onBackToMenu }]
        : []),
      {
        label: 'Reload Page',
        variant: onBackToMenu ? ('secondary' as const) : ('primary' as const),
        onClick: () => window.location.reload(),
      },
    ];
    return (
      <ErrorScreen
        code="E-GL-NA"
        title="WebGL Unavailable"
        description="Your browser or graphics driver does not support WebGL, which is required for 3D rendering."
        illustration={<DeadGpuChipArt />}
        variant="red"
        actions={actions}
      />
    );
  }

  return (
    <div className="relative w-full h-full">
      <Canvas
        role="img"
        aria-label={`3D puzzle viewport for Level ${level.id}: ${level.name}`}
        shadows
        frameloop={active ? 'always' : 'never'}
        camera={{ fov: 42, near: 0.1, far: 200, position: [cx + 14, 15, cz + 14] }}
        gl={{
          antialias: true,
          powerPreference: 'default',
          failIfMajorPerformanceCaveat: false,
          preserveDrawingBuffer: false,
        }}
        dpr={[1, 1.5]}
        style={{ width: '100%', height: '100%' }}
        onCreated={({ gl }) => {
          cleanupRef.current?.();
          const canvas = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            logger.warn('WebGL context lost');
            setContextLost(true);
          };
          const onRestored = () => {
            logger.info('WebGL context restored');
            setContextLost(false);
          };
          canvas.addEventListener('webglcontextlost', onLost);
          canvas.addEventListener('webglcontextrestored', onRestored);
          cleanupRef.current = () => {
            canvas.removeEventListener('webglcontextlost', onLost);
            canvas.removeEventListener('webglcontextrestored', onRestored);
          };
        }}
      >
        <color attach="background" args={['#050807']} />
        <fog attach="fog" args={['#050807', 25, 70]} />
        <Stars radius={70} depth={40} count={450} factor={3} saturation={0} fade speed={0.6} />
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[12, 18, 12]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
          shadow-camera-left={-16}
          shadow-camera-right={16}
          shadow-camera-top={16}
          shadow-camera-bottom={-16}
          shadow-camera-near={2}
          shadow-camera-far={50}
        />
        <hemisphereLight args={['#86efac', '#064e3b', 0.65]} />

        <Suspense fallback={null}>
          <Physics key={level.id} gravity={[0, GRAVITY, 0]} paused={!active}>
            <Level key={level.id} level={level} />
          </Physics>
        </Suspense>

        <CameraSetup center={center} controlsRef={controlsRef} />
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
          touches={{ ONE: 0, TWO: 2 }}
        />
      </Canvas>

      {contextLost && (
        <ErrorScreen
          code="E-GL"
          title="3D Graphics Paused"
          description="WebGL context was lost. Waiting for the browser to restore it — or reload to recover."
          illustration={<DeadGpuChipArt />}
          variant="gold"
          ariaLive="assertive"
          actions={[
            { label: 'Reload Page', variant: 'amber', onClick: () => window.location.reload() },
            ...(onBackToMenu
              ? [{ label: 'Back to Menu', variant: 'secondary' as const, onClick: onBackToMenu }]
              : []),
          ]}
        />
      )}
    </div>
  );
}
