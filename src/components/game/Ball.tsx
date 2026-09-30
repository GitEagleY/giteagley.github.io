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
        rigidBodyRef.current.setTranslation(
          { x: startPosition[0], y: startPosition[1], z: startPosition[2] },
          true
        );
        rigidBodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        rigidBodyRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
    }

    if (phase === 'ROLLING' && !hasLaunched.current && rigidBodyRef.current) {
      hasLaunched.current = true;
      // Brisk, dynamic, satisfying rolling speed — fast and engaging
      const rollSpeed = 5.2;
      rigidBodyRef.current.setLinvel(
        {
          x: launchDirection[0] * rollSpeed,
          y: (launchDirection[1] || 0) * rollSpeed,
          z: launchDirection[2] * rollSpeed,
        },
        true
      );
    }
  }, [phase, startPosition, launchDirection]);

  useFrame(() => {
    if (!rigidBodyRef.current || phase !== 'ROLLING') return;

    const pos = rigidBodyRef.current.translation();

    // Win detection: proximity to finish position
    const dx = pos.x - finishPosition[0];
    const dz = pos.z - finishPosition[2];
    const distToFinish = Math.sqrt(dx * dx + dz * dz);
    if (distToFinish < 0.95 && Math.abs(pos.y - finishPosition[1]) < 1.2 && !hasWon.current) {
      hasWon.current = true;
      audioManager.playLevelComplete(sfxVolume, muted);
      setPhase('WIN');
    }

    // Fail detection (fell off the world)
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
      colliders="ball"
      mass={1.5}
      restitution={0.15}
      friction={0.5}
      linearDamping={0.04}
      angularDamping={0.05}
      ccd={true}
    >
      <mesh castShadow>
        <sphereGeometry args={[BALL_RADIUS, 32, 32]} />
        <meshStandardMaterial
          color="#E4E4E7"
          metalness={0.94}
          roughness={0.06}
          envMapIntensity={1.3}
        />
      </mesh>
    </RigidBody>
  );
}
