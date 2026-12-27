import { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { LevelData } from '../../levels/types';
import { generateLevelDecor, type DecorKind, type DecorPlacement } from './decorGenerator';
import { getThemePalette, getVoxelTexture, type ThemePalette } from './voxelTextures';

interface LevelDecorProps {
  level: LevelData;
}

/** Crisp Google Dino-style voxel props built purely from box primitives (no RigidBody). */
function VoxelProp({
  kind,
  palette,
}: {
  kind: DecorKind;
  palette: ThemePalette;
}) {
  switch (kind) {
    case 'cactus':
      return (
        <group>
          {/* Main trunk */}
          <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.26, 1.1, 0.26]} />
            <meshStandardMaterial color={palette.primary} roughness={0.75} />
          </mesh>
          {/* Top cap */}
          <mesh position={[0, 1.14, 0]} castShadow>
            <boxGeometry args={[0.2, 0.1, 0.2]} />
            <meshStandardMaterial color={palette.accent} roughness={0.75} />
          </mesh>
          {/* Left arm */}
          <mesh position={[-0.24, 0.52, 0]} castShadow>
            <boxGeometry args={[0.24, 0.18, 0.2]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.75} />
          </mesh>
          <mesh position={[-0.32, 0.72, 0]} castShadow>
            <boxGeometry args={[0.18, 0.36, 0.2]} />
            <meshStandardMaterial color={palette.primary} roughness={0.75} />
          </mesh>
          {/* Right arm */}
          <mesh position={[0.24, 0.68, 0]} castShadow>
            <boxGeometry args={[0.22, 0.18, 0.2]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.75} />
          </mesh>
          <mesh position={[0.31, 0.86, 0]} castShadow>
            <boxGeometry args={[0.18, 0.3, 0.2]} />
            <meshStandardMaterial color={palette.primary} roughness={0.75} />
          </mesh>
        </group>
      );

    case 'bush':
      return (
        <group>
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.36, 0.58]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.82} />
          </mesh>
          <mesh position={[-0.12, 0.42, 0.04]} castShadow>
            <boxGeometry args={[0.38, 0.24, 0.36]} />
            <meshStandardMaterial color={palette.primary} roughness={0.8} />
          </mesh>
          <mesh position={[0.16, 0.34, -0.1]} castShadow>
            <boxGeometry args={[0.26, 0.2, 0.26]} />
            <meshStandardMaterial color={palette.accent} roughness={0.8} />
          </mesh>
        </group>
      );

    case 'pine':
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.2, 0.44, 0.2]} />
            <meshStandardMaterial color="#6b4226" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.32, 0.78]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.88, 0]} castShadow>
            <boxGeometry args={[0.56, 0.32, 0.56]} />
            <meshStandardMaterial color={palette.primary} roughness={0.78} />
          </mesh>
          <mesh position={[0, 1.18, 0]} castShadow>
            <boxGeometry args={[0.32, 0.28, 0.32]} />
            <meshStandardMaterial color={palette.accent} roughness={0.75} />
          </mesh>
        </group>
      );

    case 'autumnTree':
      return (
        <group>
          <mesh position={[0, 0.36, 0]} castShadow>
            <boxGeometry args={[0.24, 0.72, 0.24]} />
            <meshStandardMaterial color="#5c3a21" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.42, 0.84]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.78} />
          </mesh>
          <mesh position={[0.08, 1.18, -0.06]} castShadow>
            <boxGeometry args={[0.58, 0.34, 0.58]} />
            <meshStandardMaterial color={palette.primary} roughness={0.76} />
          </mesh>
          <mesh position={[-0.08, 1.38, 0.08]} castShadow>
            <boxGeometry args={[0.34, 0.2, 0.34]} />
            <meshStandardMaterial color={palette.accent} roughness={0.72} />
          </mesh>
        </group>
      );

    case 'spruce':
      return (
        <group>
          <mesh position={[0, 0.22, 0]} castShadow>
            <boxGeometry args={[0.2, 0.44, 0.2]} />
            <meshStandardMaterial color="#4a3728" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.28, 0.8]} />
            <meshStandardMaterial color={palette.primary} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.71, 0]} castShadow>
            <boxGeometry args={[0.72, 0.09, 0.72]} />
            <meshStandardMaterial color={palette.accent} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.92, 0]} castShadow>
            <boxGeometry args={[0.56, 0.28, 0.56]} />
            <meshStandardMaterial color={palette.secondary} roughness={0.8} />
          </mesh>
          <mesh position={[0, 1.09, 0]} castShadow>
            <boxGeometry args={[0.48, 0.09, 0.48]} />
            <meshStandardMaterial color={palette.accent} roughness={0.55} />
          </mesh>
          <mesh position={[0, 1.28, 0]} castShadow>
            <boxGeometry args={[0.28, 0.26, 0.28]} />
            <meshStandardMaterial color={palette.accent} roughness={0.5} />
          </mesh>
        </group>
      );

    case 'iceRock':
      return (
        <group>
          <mesh position={[-0.1, 0.24, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.48, 0.48, 0.46]} />
            <meshStandardMaterial color="#7dd3fc" metalness={0.25} roughness={0.28} />
          </mesh>
          <mesh position={[0.18, 0.36, 0.08]} castShadow>
            <boxGeometry args={[0.3, 0.72, 0.3]} />
            <meshStandardMaterial color="#bae6fd" metalness={0.2} roughness={0.22} />
          </mesh>
          <mesh position={[-0.16, 0.54, -0.04]} castShadow>
            <boxGeometry args={[0.2, 0.22, 0.2]} />
            <meshStandardMaterial color="#f0f9ff" roughness={0.2} />
          </mesh>
        </group>
      );

    case 'crystal':
      return (
        <group>
          <mesh position={[0, 0.46, 0]} castShadow>
            <boxGeometry args={[0.28, 0.82, 0.28]} />
            <meshStandardMaterial
              color={palette.primary}
              emissive={palette.emissive}
              emissiveIntensity={0.65}
              metalness={0.2}
              roughness={0.25}
            />
          </mesh>
          <mesh position={[0, 0.94, 0]} castShadow>
            <boxGeometry args={[0.16, 0.18, 0.16]} />
            <meshStandardMaterial
              color={palette.accent}
              emissive={palette.emissive}
              emissiveIntensity={0.8}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[-0.24, 0.26, 0.14]} rotation={[0, 0, 0.22]} castShadow>
            <boxGeometry args={[0.18, 0.46, 0.18]} />
            <meshStandardMaterial
              color={palette.secondary}
              emissive={palette.emissive}
              emissiveIntensity={0.45}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0.24, 0.2, -0.12]} rotation={[0, 0, -0.25]} castShadow>
            <boxGeometry args={[0.16, 0.36, 0.16]} />
            <meshStandardMaterial
              color={palette.primary}
              emissive={palette.emissive}
              emissiveIntensity={0.5}
              roughness={0.3}
            />
          </mesh>
        </group>
      );

    case 'basalt':
      return (
        <group>
          <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.48, 0.72, 0.48]} />
            <meshStandardMaterial color="#3f3f46" roughness={0.88} />
          </mesh>
          <mesh position={[0.2, 0.2, 0.18]} castShadow>
            <boxGeometry args={[0.28, 0.4, 0.28]} />
            <meshStandardMaterial color="#52525b" roughness={0.85} />
          </mesh>
          <mesh position={[-0.08, 0.78, -0.06]} castShadow>
            <boxGeometry args={[0.24, 0.22, 0.24]} />
            <meshStandardMaterial
              color="#7f1d1d"
              emissive="#ef4444"
              emissiveIntensity={0.35}
              roughness={0.7}
            />
          </mesh>
        </group>
      );
  }
}

export const LevelDecor = memo(function LevelDecor({ level }: LevelDecorProps) {
  const placements = useMemo(() => generateLevelDecor(level), [level]);
  const palette = useMemo(() => getThemePalette(level.theme), [level.theme]);

  const plinthSideTex = useMemo(
    () => getVoxelTexture('static', palette.plinthSide, level.theme),
    [palette.plinthSide, level.theme]
  );
  const plinthTopTex = useMemo(
    () => getVoxelTexture('floor', palette.plinthTop, level.theme),
    [palette.plinthTop, level.theme]
  );

  const propRefs = useRef<Array<THREE.Group | null>>([]);
  const elapsedRef = useRef(0);

  // Single lightweight animation loop for all decorative props in the level
  useFrame((_, delta) => {
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    for (let i = 0; i < placements.length; i++) {
      const group = propRefs.current[i];
      if (!group) continue;
      const p: DecorPlacement = placements[i];

      if (p.kind === 'crystal') {
        group.position.y = Math.sin(t * 1.9 + p.phase) * 0.055;
      } else if (
        p.kind === 'cactus' ||
        p.kind === 'autumnTree' ||
        p.kind === 'pine' ||
        p.kind === 'spruce'
      ) {
        group.rotation.z = Math.sin(t * 1.1 + p.phase) * 0.022;
      }
    }
  });

  return (
    <group name={`level-decor-${level.id}`}>
      {placements.map((p, idx) => {
        const [pw, ph, pd] = p.plinthSize;
        const capH = 0.16;

        return (
          <group key={p.id} position={p.position} rotation={[0, p.rotationY, 0]}>
            {/* Mekorama two-layer miniature plinth */}
            <mesh position={[0, -ph / 2 - capH, 0]} receiveShadow castShadow>
              <boxGeometry args={[pw, ph, pd]} />
              <meshStandardMaterial
                color={plinthSideTex ? '#ffffff' : palette.plinthSide}
                map={plinthSideTex ?? undefined}
                roughness={0.85}
                metalness={0.05}
              />
            </mesh>
            <mesh position={[0, -capH / 2, 0]} receiveShadow castShadow>
              <boxGeometry args={[pw + 0.08, capH, pd + 0.08]} />
              <meshStandardMaterial
                color={plinthTopTex ? '#ffffff' : palette.plinthTop}
                map={plinthTopTex ?? undefined}
                roughness={0.78}
                metalness={0.06}
              />
            </mesh>

            {/* Google Dino-style tiny pebbles on the plinth surface */}
            {p.pebbles.map((peb, pi) => (
              <mesh key={pi} position={peb.offset} castShadow receiveShadow>
                <boxGeometry args={peb.size} />
                <meshStandardMaterial color={palette.pebble} roughness={0.85} />
              </mesh>
            ))}

            {/* Animated hero voxel prop */}
            <group
              ref={(el) => {
                propRefs.current[idx] = el;
              }}
              scale={p.scale}
            >
              <VoxelProp kind={p.kind} palette={palette} />
            </group>
          </group>
        );
      })}
    </group>
  );
});
