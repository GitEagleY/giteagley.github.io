import { useRef, useEffect, useCallback } from 'react';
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
  const phase = useGameStore((s) => s.phase);
  const setPhase = useGameStore((s) => s.setPhase);
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const { sfxVolume, muted } = useAudioStore();
  const hasLaunched = useRef(false);
  const hasFailed = useRef(false);
  const hasWon = useRef(false);
  const launchTimestamp = useRef(0);
  const stuckFrames = useRef(0);

  const isMaxSpeed = ballSpeed >= 13;

  useEffect(() => {
    if (phase === 'PLAYING') {
      hasLaunched.current = false;
      hasFailed.current = false;
      hasWon.current = false;
      stuckFrames.current = 0;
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
      launchTimestamp.current = performance.now();
      stuckFrames.current = 0;

      // On max speed, add a slight initial vertical & angular kick for chaotic bouncing
      const vy = isMaxSpeed ? 1.8 : (launchDirection[1] || 0) * ballSpeed;
      rigidBodyRef.current.setLinvel(
        {
          x: launchDirection[0] * ballSpeed,
          y: vy,
          z: launchDirection[2] * ballSpeed,
        },
        true
      );

      if (isMaxSpeed) {
        rigidBodyRef.current.setAngvel(
          {
            x: (Math.random() - 0.5) * 18,
            y: (Math.random() - 0.5) * 18,
            z: (Math.random() - 0.5) * 18,
          },
          true
        );
      }
    }
  }, [phase, startPosition, launchDirection, ballSpeed, isMaxSpeed]);

  // Chaotic ricochet behavior on maximum speed
  const handleCollision = useCallback(() => {
    if (!rigidBodyRef.current || phase !== 'ROLLING' || !isMaxSpeed) return;
    const vel = rigidBodyRef.current.linvel();
    const horizontalSpeed = Math.hypot(vel.x, vel.z);

    // If hitting a wall/block or bouncing at max speed, inject unpredictable ricochet & hop
    if (horizontalSpeed > 1.2) {
      const jitterAngle = (Math.random() - 0.5) * 0.55; // +/- ~16 deg unpredictable deflection
      const cos = Math.cos(jitterAngle);
      const sin = Math.sin(jitterAngle);
      const boost = 1.06;
      const nx = (vel.x * cos - vel.z * sin) * boost;
      const nz = (vel.x * sin + vel.z * cos) * boost;
      const clampedMag = Math.min(Math.hypot(nx, nz), ballSpeed * 1.25);
      const newMag = Math.hypot(nx, nz);
      const scale = newMag > 0.001 ? clampedMag / newMag : 1;

      rigidBodyRef.current.setLinvel(
        {
          x: nx * scale,
          y: Math.max(vel.y, 1.4 + Math.random() * 2.2),
          z: nz * scale,
        },
        true
      );
    }
  }, [phase, isMaxSpeed, ballSpeed]);

  useFrame(() => {
    if (!rigidBodyRef.current || phase !== 'ROLLING') return;
    const pos = rigidBodyRef.current.translation();
    const vel = rigidBodyRef.current.linvel();

    const dx = pos.x - finishPosition[0];
    const dz = pos.z - finishPosition[2];
    if (Math.sqrt(dx * dx + dz * dz) < 0.98 && Math.abs(pos.y - finishPosition[1]) < 1.35 && !hasWon.current) {
      hasWon.current = true;
      audioManager.playLevelComplete(sfxVolume, muted);
      setPhase('WIN');
      return;
    }

    if (pos.y < FAIL_Y_THRESHOLD && !hasFailed.current) {
      hasFailed.current = true;
      audioManager.playBallFall(sfxVolume, muted);
      setPhase('FAIL');
      return;
    }

    // Detect if ball is stuck against an unremoved obstacle after launch
    const speed = Math.hypot(vel.x, vel.y, vel.z);
    const timeSinceLaunch = performance.now() - launchTimestamp.current;
    if (timeSinceLaunch > 800 && speed < 0.12) {
      stuckFrames.current += 1;
      if (stuckFrames.current > 90 && !hasFailed.current) {
        hasFailed.current = true;
        audioManager.playBallFall(sfxVolume, muted);
        setPhase('FAIL');
      }
    } else {
      stuckFrames.current = 0;
    }
  });

  // Restitution and damping scale with selected speed
  const restitution = isMaxSpeed
    ? 0.95
    : Math.min(0.28 + (ballSpeed / 15) * 0.52, 0.82);
  const linDamp = isMaxSpeed ? 0.0 : Math.max(0.005, 0.03 - (ballSpeed / 15) * 0.025);
  const friction = isMaxSpeed ? 0.02 : 0.08;

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={startPosition}
      colliders="ball"
      mass={1.5}
      restitution={restitution}
      friction={friction}
      linearDamping={linDamp}
      angularDamping={isMaxSpeed ? 0.0 : 0.02}
      ccd={true}
      onCollisionEnter={handleCollision}
    >
      <mesh castShadow>
        {/* 24 segments is imperceptibly different from 32 but measurably faster */}
        <sphereGeometry args={[BALL_RADIUS, 24, 24]} />
        <meshStandardMaterial
          color={isMaxSpeed ? '#FDE047' : '#E4E4E7'}
          emissive={isMaxSpeed ? '#F59E0B' : '#000000'}
          emissiveIntensity={isMaxSpeed ? 0.35 : 0}
          metalness={0.94}
          roughness={0.06}
          envMapIntensity={1.3}
        />
      </mesh>
    </RigidBody>
  );
}
