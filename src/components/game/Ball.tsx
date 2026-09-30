import { useRef, useEffect } from 'react';
import { RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import { BALL_RADIUS, FAIL_Y_THRESHOLD } from '../../utils/constants';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';
import type { Position3D } from '../../levels/types';

interface BallProps {
  startPosition: Position3D;
  launchDirection: Position3D;
  finishPosition: Position3D;
}

export function Ball({ startPosition, launchDirection, finishPosition }: BallProps) {
  const rigidBodyRef = useRef<RapierRigidBody>(null!);
  const { phase, setPhase } = useGameStore();
  const { sfxVolume, muted } = useAudioStore();
  const hasLaunched = useRef(false);
  const hasFailed = useRef(false);
  const hasWon = useRef(false);

  // Reset ball state when phase changes to PLAYING
  useEffect(() => {
    if (phase === 'PLAYING') {
      hasLaunched.current = false;
      hasFailed.current = false;
      hasWon.current = false;
      if (rigidBodyRef.current) {
        rigidBodyRef.current.setTranslation({ x: startPosition[0], y: startPosition[1], z: startPosition[2] }, true);
        rigidBodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        rigidBodyRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
    }

    if (phase === 'ROLLING' && !hasLaunched.current && rigidBodyRef.current) {
      hasLaunched.current = true;
      const speed = 6;
      rigidBodyRef.current.applyImpulse(
        {
          x: launchDirection[0] * speed,
          y: launchDirection[1] * speed,
          z: launchDirection[2] * speed,
        },
        true
      );
    }
  }, [phase, startPosition, launchDirection]);

  useFrame(() => {
    if (!rigidBodyRef.current || phase !== 'ROLLING') return;

    const pos = rigidBodyRef.current.translation();

    // Win detection
    const dx = pos.x - finishPosition[0];
    const dz = pos.z - finishPosition[2];
    const distToFinish = Math.sqrt(dx * dx + dz * dz);
    if (distToFinish < 1.0 && !hasWon.current) {
      hasWon.current = true;
      audioManager.playLevelComplete(sfxVolume, muted);
      setPhase('WIN');
    }

    // Fail detection (fell off)
    if (pos.y < FAIL_Y_THRESHOLD && !hasFailed.current) {
      hasFailed.current = true;
      audioManager.playBallFall(sfxVolume, muted);
      setPhase('FAIL');
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={startPosition}
      restitution={0.3}
      friction={0.8}
      linearDamping={0.1}
      angularDamping={0.1}
      colliders="ball"
    >
      <mesh castShadow>
        <sphereGeometry args={[BALL_RADIUS, 32, 32]} />
        <meshStandardMaterial
          color="#C8C8C8"
          metalness={0.95}
          roughness={0.05}
          envMapIntensity={1}
        />
      </mesh>
    </RigidBody>
  );
}
