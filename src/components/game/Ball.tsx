import { useRef, useCallback } from 'react';
import { RigidBody, BallCollider, type RapierRigidBody } from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import { BALL_RADIUS } from '../../utils/constants';
import {
  BALL_MASS,
  RunTracker,
  checkMechanicTriggers,
  computeChaosRicochet,
  computeLaunchVelocity,
  evaluateSpecialPads,
  getBallAppearance,
  getBallMaterial,
  isChaosSpeed,
} from '../../physics/physicsConfig';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';
import type { BlockDefinition, Position3D } from '../../levels/types';

interface BallProps {
  startPosition: Position3D;
  launchDirection: Position3D;
  finishPosition: Position3D;
  timeLimit: number;
  blocks: readonly BlockDefinition[];
}

const HUD_TIME_UPDATE_INTERVAL = 0.1;

export function Ball({ startPosition, launchDirection, finishPosition, timeLimit, blocks }: BallProps) {
  const rigidBodyRef = useRef<RapierRigidBody>(null!);
  const phase = useGameStore((s) => s.phase);
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const finishRun = useGameStore((s) => s.finishRun);
  const setElapsedTime = useGameStore((s) => s.setElapsedTime);
  const activateButton = useGameStore((s) => s.activateButton);
  const sfxVolume = useAudioStore((s) => s.sfxVolume);
  const muted = useAudioStore((s) => s.muted);

  const launchedRef = useRef(false);
  const trackerRef = useRef<RunTracker | null>(null);
  const lastHudSyncRef = useRef(0);
  const padCooldownsRef = useRef<Map<string, number>>(new Map());

  const chaos = isChaosSpeed(ballSpeed);
  const material = getBallMaterial(ballSpeed);
  const appearance = getBallAppearance(ballSpeed);

  // Chaotic ricochet behavior on maximum speed
  const handleCollision = useCallback(() => {
    const rb = rigidBodyRef.current;
    if (!rb || !launchedRef.current || useGameStore.getState().phase !== 'ROLLING') return;
    const next = computeChaosRicochet(rb.linvel(), ballSpeed, Math.random);
    if (next) rb.setLinvel(next, true);
  }, [ballSpeed]);

  // Both reset and launch run inside useFrame to eliminate effect-vs-frame races.
  // Run time accumulates from clamped frame delta so backgrounded tabs do not penalize the player.
  useFrame((_, rawDelta) => {
    const rb = rigidBodyRef.current;
    if (!rb) return;
    const dt = Math.min(rawDelta, 0.05);

    if (phase === 'PLAYING') {
      if (launchedRef.current || trackerRef.current) {
        launchedRef.current = false;
        trackerRef.current = null;
        lastHudSyncRef.current = 0;
        padCooldownsRef.current.clear();
        rb.setTranslation(
          { x: startPosition[0], y: startPosition[1], z: startPosition[2] },
          true
        );
        rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
        rb.setAngvel({ x: 0, y: 0, z: 0 }, true);
      }
      return;
    }

    if (phase !== 'ROLLING') return;

    if (!launchedRef.current) {
      launchedRef.current = true;
      trackerRef.current = new RunTracker({ finishPosition, timeLimit });
      lastHudSyncRef.current = 0;
      const launch = computeLaunchVelocity(launchDirection, ballSpeed, Math.random);
      rb.setLinvel(launch.linvel, true);
      if (launch.angvel) rb.setAngvel(launch.angvel, true);
      return;
    }

    const tracker = trackerRef.current;
    if (!tracker) return;

    const pos = rb.translation();
    const triggers = checkMechanicTriggers(
      pos,
      blocks,
      useGameStore.getState().activatedButtonIds
    );
    if (triggers.newlyActivatedButtons.length > 0) {
      for (const btnId of triggers.newlyActivatedButtons) {
        activateButton(btnId);
      }
      audioManager.playSwitchClick(sfxVolume, muted);
    }
    if (triggers.zapped) {
      const applied = finishRun('zapped', tracker.time);
      if (applied) {
        audioManager.playZap(sfxVolume, muted);
      }
      return;
    }

    const special = evaluateSpecialPads(
      pos,
      rb.linvel(),
      blocks,
      tracker.time,
      padCooldownsRef.current
    );
    if (special.boost) {
      rb.setLinvel(special.boost.linvel, true);
      audioManager.playBooster(sfxVolume, muted);
    } else if (special.portal) {
      rb.setTranslation(special.portal.position, true);
      rb.setLinvel(special.portal.linvel, true);
      audioManager.playPortalWarp(sfxVolume, muted);
    }

    const outcome = tracker.update(rb.translation(), rb.linvel(), dt);
    if (outcome) {
      // Commit state transition before playing audio so an audio error can never block WIN/FAIL.
      const applied = finishRun(outcome, tracker.time);
      if (applied) {
        if (outcome === 'WIN') {
          audioManager.playLevelComplete(sfxVolume, muted);
        } else {
          audioManager.playBallFall(sfxVolume, muted);
        }
      }
      return;
    }

    if (tracker.time - lastHudSyncRef.current >= HUD_TIME_UPDATE_INTERVAL) {
      lastHudSyncRef.current = tracker.time;
      setElapsedTime(tracker.time);
    }
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      position={startPosition}
      colliders={false}
      linearDamping={material.linearDamping}
      angularDamping={material.angularDamping}
      ccd={true}
      onCollisionEnter={chaos ? handleCollision : undefined}
    >
      <BallCollider
        args={[BALL_RADIUS]}
        mass={BALL_MASS}
        restitution={material.restitution}
        friction={material.friction}
      />
      <mesh castShadow>
        <sphereGeometry args={[BALL_RADIUS, 24, 24]} />
        <meshStandardMaterial
          color={appearance.color}
          emissive={appearance.emissive}
          emissiveIntensity={appearance.emissiveIntensity}
          metalness={appearance.metalness}
          roughness={appearance.roughness}
          envMapIntensity={1.3}
        />
      </mesh>
    </RigidBody>
  );
}
