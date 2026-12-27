import { memo, useCallback, useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import {
  RigidBody,
  CuboidCollider,
  CoefficientCombineRule,
  type RapierRigidBody,
} from '@react-three/rapier';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { BlockDefinition } from '../../levels/types';
import {
  CURVE_DEFAULT_RADIUS,
  CURVE_HEIGHT,
  CURVE_THICKNESS,
  PUSHABLE_ANGULAR_DAMPING,
  PUSHABLE_FRICTION,
  PUSHABLE_LINEAR_DAMPING,
  PUSHABLE_MASS,
  PUSHABLE_RESTITUTION,
  computeMoverPosition,
  computeRotorAngle,
  getBlockMaterial,
  getBlockSize,
  getCurveSegments,
} from '../../physics/physicsConfig';
import { getVoxelTexture } from './voxelTextures';
import {
  getSharedBoxGeometry,
  getSharedCylinderGeometry,
  getSharedStandardMaterial,
} from './sharedAssets';
import { useGameStore } from '../../store/gameStore';
import { useAudioStore } from '../../store/audioStore';
import { audioManager } from '../../audio/audioManager';

/** Smooth 90° curved Mekorama corner wall backed by 5 tangential Rapier colliders. */
export const CurvedBlock = memo(function CurvedBlock({
  block,
  theme = 'meadow',
}: {
  block: BlockDefinition;
  theme?: string;
}) {
  const ballSpeed = useGameStore((s) => s.ballSpeed);
  const radius = block.curveRadius ?? CURVE_DEFAULT_RADIUS;
  const segments = useMemo(() => getCurveSegments(radius), [radius]);
  const mat = getBlockMaterial(block, ballSpeed);
  const baseColor = block.color ?? '#c27849';
  const material = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'static',
        color: baseColor,
        theme,
        metalness: 0.28,
        roughness: 0.55,
      }),
    [baseColor, theme]
  );

  // Smooth extruded quarter-ring arc matching the collider chords
  const arcGeometry = useMemo(() => {
    const innerR = radius - CURVE_THICKNESS / 2;
    const outerR = radius + CURVE_THICKNESS / 2;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, 0, Math.PI / 2, false);
    shape.absarc(0, 0, innerR, Math.PI / 2, 0, true);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: CURVE_HEIGHT,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 1,
      curveSegments: 14,
    });
    // ExtrudeGeometry builds in XY (+Z depth); rotate so arc lies in XZ with Y height centered
    geom.rotateX(Math.PI / 2);
    geom.translate(0, CURVE_HEIGHT / 2, 0);
    return geom;
  }, [radius]);

  useEffect(() => {
    return () => {
      arcGeometry.dispose();
    };
  }, [arcGeometry]);

  return (
    <RigidBody
      type="fixed"
      position={block.position}
      rotation={block.rotation ?? [0, 0, 0]}
      colliders={false}
    >
      {segments.map((seg, i) => (
        <CuboidCollider
          key={i}
          args={[seg.size[0] / 2, seg.size[1] / 2, seg.size[2] / 2]}
          position={seg.localPosition}
          rotation={[0, seg.localRotationY, 0]}
          restitution={mat.restitution}
          restitutionCombineRule={CoefficientCombineRule.Max}
          friction={mat.friction}
        />
      ))}

      <mesh geometry={arcGeometry} material={material} castShadow receiveShadow />
    </RigidBody>
  );
});

/** Mekorama floor pressure button (red glowing star pad → emerald when pressed). */
export const PressureButtonBlock = memo(function PressureButtonBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const activated = useGameStore((s) =>
    block.buttonId ? s.activatedButtonIds.has(block.buttonId) : false
  );
  const pedestalGeom = useMemo(() => getSharedBoxGeometry(0.88, 0.14, 0.88), []);
  const pedestalMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'button',
        color: '#a89f91',
        theme: 'copper',
        roughness: 0.7,
      }),
    []
  );
  const padGeom = useMemo(() => getSharedCylinderGeometry(0.28, 0.32, 0.1, 12), []);
  const padMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: activated ? '#22c55e' : '#ef4444',
        emissive: activated ? '#22c55e' : '#ef4444',
        emissiveIntensity: activated ? 0.8 : 0.9,
        roughness: 0.25,
      }),
    [activated]
  );
  const beamGeom = useMemo(() => getSharedCylinderGeometry(0.035, 0.06, 1.0, 8), []);
  const beamMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#ef4444',
        emissive: '#ef4444',
        emissiveIntensity: 1.2,
        transparent: true,
        opacity: 0.55,
      }),
    []
  );

  return (
    <group position={block.position}>
      {/* Low pedestal plate */}
      <mesh
        position={[0, -0.02, 0]}
        geometry={pedestalGeom}
        material={pedestalMat}
        receiveShadow
        castShadow
      />
      {/* Glowing circular button pad */}
      <mesh
        position={[0, activated ? 0.04 : 0.09, 0]}
        geometry={padGeom}
        material={padMat}
        castShadow
      />
      {/* Signature Mekorama vertical red beacon beam while unpressed */}
      {!activated && (
        <mesh position={[0, 0.65, 0]} geometry={beamGeom} material={beamMat} />
      )}
    </group>
  );
});

/** Copper sliding gate controlled by a floor pressure button. */
export const SlidingGateBlock = memo(function SlidingGateBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const isOpen = useGameStore((s) =>
    block.controlledBy ? s.activatedButtonIds.has(block.controlledBy) : false
  );
  const [sx, sy, sz] = getBlockSize(block);
  const baseColor = block.color ?? '#c27849';
  const gateGeom = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const gateMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'copperSlider',
        color: baseColor,
        theme: 'copper',
        metalness: 0.32,
        roughness: 0.5,
      }),
    [baseColor]
  );
  const sillGeom = useMemo(
    () => getSharedBoxGeometry(sx, 0.1, sz),
    [sx, sz]
  );
  const sillMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#475569',
        roughness: 0.7,
        metalness: 0.3,
      }),
    []
  );

  // When opened, unmount the fixed collider and show a retracted flush sill
  if (isOpen) {
    return (
      <mesh
        position={[block.position[0], block.position[1] - 0.44, block.position[2]]}
        geometry={sillGeom}
        material={sillMat}
        receiveShadow
      />
    );
  }

  return (
    <RigidBody
      type="fixed"
      position={block.position}
      rotation={block.rotation ?? [0, 0, 0]}
      colliders="cuboid"
      restitution={0.45}
      friction={0.1}
    >
      <mesh geometry={gateGeom} material={gateMat} castShadow receiveShadow />
    </RigidBody>
  );
});

/** Mekorama electric zapper hazard pad with animated blue pixel lightning arcs. */
export const ZapperBlock = memo(function ZapperBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const disabled = useGameStore((s) =>
    block.controlledBy ? s.activatedButtonIds.has(block.controlledBy) : false
  );
  const arcRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const baseGeom = useMemo(() => getSharedBoxGeometry(0.78, 0.16, 0.78), []);
  const baseMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'zapper',
        color: '#facc15',
        theme: 'factory',
        roughness: 0.5,
        metalness: 0.2,
      }),
    []
  );
  const prongGeom = useMemo(() => getSharedBoxGeometry(0.08, 0.28, 0.08), []);
  const prongMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.7,
        roughness: 0.25,
      }),
    []
  );
  const arcMainGeom = useMemo(() => getSharedBoxGeometry(0.42, 0.07, 0.07), []);
  const arcMainMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#38bdf8',
        emissive: '#38bdf8',
        emissiveIntensity: 1.6,
      }),
    []
  );
  const arcTopGeom = useMemo(() => getSharedBoxGeometry(0.16, 0.09, 0.07), []);
  const arcTopMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#e0f2fe',
        emissive: '#38bdf8',
        emissiveIntensity: 2.0,
      }),
    []
  );

  useFrame((_, delta) => {
    if (disabled || !arcRef.current) return;
    elapsedRef.current += delta;
    arcRef.current.rotation.y = elapsedRef.current * 4.5;
    const s = 0.88 + Math.sin(elapsedRef.current * 18) * 0.18;
    arcRef.current.scale.set(1, s, 1);
  });

  return (
    <group position={block.position}>
      {/* Hazard striped base */}
      <mesh
        position={[0, 0.04, 0]}
        geometry={baseGeom}
        material={baseMat}
        castShadow
        receiveShadow
      />
      {/* Two metallic emitter prongs */}
      <mesh position={[-0.2, 0.24, 0]} geometry={prongGeom} material={prongMat} castShadow />
      <mesh position={[0.2, 0.24, 0]} geometry={prongGeom} material={prongMat} castShadow />
      {/* Active crackling blue arc */}
      {!disabled && (
        <group ref={arcRef} position={[0, 0.34, 0]}>
          <mesh geometry={arcMainGeom} material={arcMainMat} />
          <mesh position={[0, 0.07, 0]} geometry={arcTopGeom} material={arcTopMat} />
        </group>
      )}
    </group>
  );
});

/** Copper O-handled kinematic slider block; tapping toggles obstacle motion! */
export const KinematicMoverBlock = memo(function KinematicMoverBlock({
  block,
  moverTimeRef,
}: {
  block: BlockDefinition;
  moverTimeRef: MutableRefObject<number>;
}) {
  const rbRef = useRef<RapierRigidBody>(null);
  const toggleObstaclesMoving = useGameStore((s) => s.toggleObstaclesMoving);
  const obstaclesMoving = useGameStore((s) => s.obstaclesMoving);
  const sfxVolume = useAudioStore((s) => s.sfxVolume);
  const muted = useAudioStore((s) => s.muted);

  const [sx, sy, sz] = getBlockSize(block);
  const baseColor = block.color ?? '#c27849';
  const blockGeom = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const blockMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'copperSlider',
        color: baseColor,
        theme: 'copper',
        emissive: obstaclesMoving ? '#000000' : '#fbbf24',
        emissiveIntensity: obstaclesMoving ? 0 : 0.25,
        metalness: 0.35,
        roughness: 0.45,
      }),
    [baseColor, obstaclesMoving]
  );

  // Subtle rail line showing travel range
  const offset = block.moveOffset ?? [0, 0, 0];
  const railLen = Math.hypot(offset[0], offset[2]);
  const railCenter: [number, number, number] = [
    block.position[0] + offset[0] / 2,
    block.position[1] - sy / 2 + 0.03,
    block.position[2] + offset[2] / 2,
  ];
  const railRotY = Math.atan2(offset[0], offset[2]);
  const railGeom = useMemo(
    () => getSharedBoxGeometry(0.16, 0.05, railLen + 0.6),
    [railLen]
  );
  const railMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#334155',
        metalness: 0.5,
        roughness: 0.5,
      }),
    []
  );

  useFrame(() => {
    const rb = rbRef.current;
    if (!rb) return;
    const [x, y, z] = computeMoverPosition(block, moverTimeRef.current);
    rb.setNextKinematicTranslation({ x, y, z });
  });

  const handleTap = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      toggleObstaclesMoving();
      audioManager.resume();
      audioManager.playSwitchClick(sfxVolume, muted);
    },
    [toggleObstaclesMoving, sfxVolume, muted]
  );

  return (
    <>
      {railLen > 0.1 && (
        <mesh
          position={railCenter}
          rotation={[0, railRotY, 0]}
          geometry={railGeom}
          material={railMat}
          receiveShadow
        />
      )}
      <RigidBody
        ref={rbRef}
        type="kinematicPosition"
        position={computeMoverPosition(block, 0)}
        rotation={block.rotation ?? [0, 0, 0]}
        colliders="cuboid"
        restitution={0.55}
        friction={0.1}
      >
        <mesh
          geometry={blockGeom}
          material={blockMat}
          onPointerDown={handleTap}
          castShadow
          receiveShadow
        />
      </RigidBody>
    </>
  );
});

/** Mekorama spinning motor rotor blade; tapping toggles obstacle motion! */
export const MotorRotorBlock = memo(function MotorRotorBlock({
  block,
  moverTimeRef,
}: {
  block: BlockDefinition;
  moverTimeRef: MutableRefObject<number>;
}) {
  const rbRef = useRef<RapierRigidBody>(null);
  const toggleObstaclesMoving = useGameStore((s) => s.toggleObstaclesMoving);
  const obstaclesMoving = useGameStore((s) => s.obstaclesMoving);
  const sfxVolume = useAudioStore((s) => s.sfxVolume);
  const muted = useAudioStore((s) => s.muted);

  const [sx, sy, sz] = getBlockSize(block);
  const baseColor = block.color ?? '#c27849';
  const bladeGeom = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const bladeMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'copperSlider',
        color: baseColor,
        theme: 'factory',
        emissive: obstaclesMoving ? '#000000' : '#fbbf24',
        emissiveIntensity: obstaclesMoving ? 0 : 0.25,
        metalness: 0.38,
        roughness: 0.42,
      }),
    [baseColor, obstaclesMoving]
  );
  const hubGeom = useMemo(
    () => getSharedCylinderGeometry(0.24, 0.28, sy + 0.14, 10),
    [sy]
  );
  const hubMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#334155',
        metalness: 0.65,
        roughness: 0.3,
      }),
    []
  );
  const quatRef = useRef(new THREE.Quaternion());
  const eulerRef = useRef(new THREE.Euler());

  useFrame(() => {
    const rb = rbRef.current;
    if (!rb) return;
    const angle = computeRotorAngle(block, moverTimeRef.current);
    eulerRef.current.set(0, angle, 0);
    quatRef.current.setFromEuler(eulerRef.current);
    rb.setNextKinematicRotation(quatRef.current);
  });

  const handleTap = useCallback(
    (e: { stopPropagation: () => void }) => {
      e.stopPropagation();
      toggleObstaclesMoving();
      audioManager.resume();
      audioManager.playSwitchClick(sfxVolume, muted);
    },
    [toggleObstaclesMoving, sfxVolume, muted]
  );

  return (
    <RigidBody
      ref={rbRef}
      type="kinematicPosition"
      position={block.position}
      rotation={[0, computeRotorAngle(block, 0), 0]}
      colliders="cuboid"
      restitution={0.75}
      friction={0.05}
    >
      <mesh
        geometry={bladeGeom}
        material={bladeMat}
        onPointerDown={handleTap}
        castShadow
        receiveShadow
      />
      {/* Central motor hub */}
      <mesh position={[0, 0.08, 0]} geometry={hubGeom} material={hubMat} castShadow />
    </RigidBody>
  );
});

/** Dynamic Rapier pushable wooden/bronze crate that the metallic ball physically shoves! */
export const PushableBlock = memo(function PushableBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const rbRef = useRef<RapierRigidBody>(null);
  const phase = useGameStore((s) => s.phase);
  const needsResetRef = useRef(false);

  const [sx, sy, sz] = getBlockSize(block);
  const baseColor = block.color ?? '#b45309';
  const crateGeom = useMemo(
    () => getSharedBoxGeometry(sx, sy, sz),
    [sx, sy, sz]
  );
  const crateMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'pushable',
        color: baseColor,
        theme: 'copper',
        metalness: 0.18,
        roughness: 0.72,
      }),
    [baseColor]
  );

  useFrame(() => {
    const rb = rbRef.current;
    if (!rb) return;
    if (phase === 'ROLLING') {
      needsResetRef.current = true;
      return;
    }
    if (phase === 'PLAYING' && needsResetRef.current) {
      needsResetRef.current = false;
      rb.setTranslation(
        { x: block.position[0], y: block.position[1], z: block.position[2] },
        true
      );
      rb.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
      rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
      rb.setAngvel({ x: 0, y: 0, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={rbRef}
      type="dynamic"
      position={block.position}
      rotation={block.rotation ?? [0, 0, 0]}
      colliders={false}
      linearDamping={PUSHABLE_LINEAR_DAMPING}
      angularDamping={PUSHABLE_ANGULAR_DAMPING}
      ccd={true}
    >
      <CuboidCollider
        args={[sx / 2, sy / 2, sz / 2]}
        mass={PUSHABLE_MASS}
        friction={PUSHABLE_FRICTION}
        restitution={PUSHABLE_RESTITUTION}
      />
      <mesh geometry={crateGeom} material={crateMat} castShadow receiveShadow />
    </RigidBody>
  );
});

/** Directional spring/booster jump pad that launches the sphere across chasms. */
export const BoosterPadBlock = memo(function BoosterPadBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const tex = useMemo(() => getVoxelTexture('booster', '#22c55e', 'meadow'), []);
  const dir = block.boostDirection ?? [0, 0, 1];
  const rotY = Math.atan2(dir[0], dir[2]);
  const elapsedRef = useRef(0);
  const glowRef = useRef<THREE.Mesh>(null);
  const padGeom = useMemo(() => getSharedBoxGeometry(0.88, 0.14, 0.88), []);
  const padMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: tex ? '#ffffff' : '#22c55e',
        map: tex ?? undefined,
        emissive: '#22c55e',
        emissiveIntensity: 0.45,
        roughness: 0.35,
      }),
    [tex]
  );
  const rimGeom = useMemo(() => getSharedBoxGeometry(0.7, 0.1, 0.12), []);
  const rimMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#fbbf24',
        metalness: 0.45,
        roughness: 0.35,
      }),
    []
  );

  useEffect(() => {
    return () => {
      padMat.dispose();
    };
  }, [padMat]);

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (!glowRef.current) return;
    const mat = glowRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.4 + Math.sin(elapsedRef.current * 5) * 0.25;
  });

  return (
    <group position={block.position} rotation={[0, rotY, 0]}>
      <mesh
        ref={glowRef}
        position={[0, -0.02, 0]}
        geometry={padGeom}
        material={padMat}
        receiveShadow
        castShadow
      />
      {/* Raised spring rim */}
      <mesh position={[0, 0.08, -0.32]} geometry={rimGeom} material={rimMat} castShadow />
    </group>
  );
});

/** Paired Mekorama-style glowing teleport pipe / warp portal ring. */
export const PortalPadBlock = memo(function PortalPadBlock({
  block,
}: {
  block: BlockDefinition;
}) {
  const color = block.portalColor ?? '#38bdf8';
  const ringRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const collarGeom = useMemo(() => getSharedCylinderGeometry(0.46, 0.5, 0.14, 12), []);
  const collarMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: '#334155',
        metalness: 0.6,
        roughness: 0.35,
      }),
    []
  );
  const coreGeom = useMemo(() => getSharedCylinderGeometry(0.34, 0.34, 0.06, 12), []);
  const coreMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.85,
      }),
    [color]
  );
  const haloMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 1.2,
        roughness: 0.2,
      }),
    [color]
  );

  useFrame((_, delta) => {
    elapsedRef.current += delta;
    if (!ringRef.current) return;
    ringRef.current.rotation.z = elapsedRef.current * 2.2;
  });

  return (
    <group position={block.position}>
      {/* Stone/metal collar base */}
      <mesh
        position={[0, -0.02, 0]}
        geometry={collarGeom}
        material={collarMat}
        receiveShadow
        castShadow
      />
      {/* Glowing warp core */}
      <mesh position={[0, 0.06, 0]} geometry={coreGeom} material={coreMat} />
      {/* Slowly rotating floating halo ring */}
      <mesh ref={ringRef} position={[0, 0.38, 0]} rotation={[Math.PI / 2, 0, 0]} material={haloMat}>
        <torusGeometry args={[0.38, 0.055, 6, 14]} />
      </mesh>
    </group>
  );
});
