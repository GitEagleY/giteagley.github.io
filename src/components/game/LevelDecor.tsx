import { memo, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { LevelData } from '../../levels/types';
import { generateLevelDecor, type DecorKind, type DecorPlacement } from './decorGenerator';
import { getThemePalette, type ThemePalette } from './voxelTextures';
import { getSharedBoxGeometry, getSharedStandardMaterial } from './sharedAssets';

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
          <mesh
            position={[0, 0.55, 0]}
            geometry={getSharedBoxGeometry(0.26, 1.1, 0.26)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.75 })}
            castShadow
            receiveShadow
          />
          {/* Top cap */}
          <mesh
            position={[0, 1.14, 0]}
            geometry={getSharedBoxGeometry(0.2, 0.1, 0.2)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.75 })}
          />
          {/* Left arm */}
          <mesh
            position={[-0.24, 0.52, 0]}
            geometry={getSharedBoxGeometry(0.24, 0.18, 0.2)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.75 })}
            castShadow
          />
          <mesh
            position={[-0.32, 0.72, 0]}
            geometry={getSharedBoxGeometry(0.18, 0.36, 0.2)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.75 })}
            castShadow
          />
          {/* Right arm */}
          <mesh
            position={[0.24, 0.68, 0]}
            geometry={getSharedBoxGeometry(0.22, 0.18, 0.2)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.75 })}
            castShadow
          />
          <mesh
            position={[0.31, 0.86, 0]}
            geometry={getSharedBoxGeometry(0.18, 0.3, 0.2)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.75 })}
            castShadow
          />
        </group>
      );

    case 'bush':
      return (
        <group>
          <mesh
            position={[0, 0.18, 0]}
            geometry={getSharedBoxGeometry(0.68, 0.36, 0.58)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.82 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[-0.12, 0.42, 0.04]}
            geometry={getSharedBoxGeometry(0.38, 0.24, 0.36)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.8 })}
            castShadow
          />
          <mesh
            position={[0.16, 0.34, -0.1]}
            geometry={getSharedBoxGeometry(0.26, 0.2, 0.26)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.8 })}
            castShadow
          />
        </group>
      );

    case 'pine':
      return (
        <group>
          <mesh
            position={[0, 0.22, 0]}
            geometry={getSharedBoxGeometry(0.2, 0.44, 0.2)}
            material={getSharedStandardMaterial({ color: '#6b4226', roughness: 0.88 })}
            castShadow
          />
          <mesh
            position={[0, 0.56, 0]}
            geometry={getSharedBoxGeometry(0.78, 0.32, 0.78)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.8 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.88, 0]}
            geometry={getSharedBoxGeometry(0.56, 0.32, 0.56)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.78 })}
            castShadow
          />
          <mesh
            position={[0, 1.18, 0]}
            geometry={getSharedBoxGeometry(0.32, 0.28, 0.32)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.75 })}
            castShadow
          />
        </group>
      );

    case 'autumnTree':
      return (
        <group>
          <mesh
            position={[0, 0.36, 0]}
            geometry={getSharedBoxGeometry(0.24, 0.72, 0.24)}
            material={getSharedStandardMaterial({ color: '#5c3a21', roughness: 0.9 })}
            castShadow
          />
          <mesh
            position={[0, 0.88, 0]}
            geometry={getSharedBoxGeometry(0.84, 0.42, 0.84)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.78 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0.08, 1.18, -0.06]}
            geometry={getSharedBoxGeometry(0.58, 0.34, 0.58)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.76 })}
            castShadow
          />
          <mesh
            position={[-0.08, 1.38, 0.08]}
            geometry={getSharedBoxGeometry(0.34, 0.2, 0.34)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.72 })}
          />
        </group>
      );

    case 'spruce':
      return (
        <group>
          <mesh
            position={[0, 0.22, 0]}
            geometry={getSharedBoxGeometry(0.2, 0.44, 0.2)}
            material={getSharedStandardMaterial({ color: '#4a3728', roughness: 0.9 })}
            castShadow
          />
          <mesh
            position={[0, 0.54, 0]}
            geometry={getSharedBoxGeometry(0.8, 0.28, 0.8)}
            material={getSharedStandardMaterial({ color: palette.primary, roughness: 0.8 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0, 0.71, 0]}
            geometry={getSharedBoxGeometry(0.72, 0.09, 0.72)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.55 })}
          />
          <mesh
            position={[0, 0.92, 0]}
            geometry={getSharedBoxGeometry(0.56, 0.28, 0.56)}
            material={getSharedStandardMaterial({ color: palette.secondary, roughness: 0.8 })}
            castShadow
          />
          <mesh
            position={[0, 1.09, 0]}
            geometry={getSharedBoxGeometry(0.48, 0.09, 0.48)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.55 })}
          />
          <mesh
            position={[0, 1.28, 0]}
            geometry={getSharedBoxGeometry(0.28, 0.26, 0.28)}
            material={getSharedStandardMaterial({ color: palette.accent, roughness: 0.5 })}
          />
        </group>
      );

    case 'iceRock':
      return (
        <group>
          <mesh
            position={[-0.1, 0.24, 0]}
            geometry={getSharedBoxGeometry(0.48, 0.48, 0.46)}
            material={getSharedStandardMaterial({ color: '#7dd3fc', metalness: 0.25, roughness: 0.28 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0.18, 0.36, 0.08]}
            geometry={getSharedBoxGeometry(0.3, 0.72, 0.3)}
            material={getSharedStandardMaterial({ color: '#bae6fd', metalness: 0.2, roughness: 0.22 })}
            castShadow
          />
          <mesh
            position={[-0.16, 0.54, -0.04]}
            geometry={getSharedBoxGeometry(0.2, 0.22, 0.2)}
            material={getSharedStandardMaterial({ color: '#f0f9ff', roughness: 0.2 })}
          />
        </group>
      );

    case 'crystal':
      return (
        <group>
          <mesh
            position={[0, 0.46, 0]}
            geometry={getSharedBoxGeometry(0.28, 0.82, 0.28)}
            material={getSharedStandardMaterial({
              color: palette.primary,
              emissive: palette.emissive,
              emissiveIntensity: 0.65,
              metalness: 0.2,
              roughness: 0.25,
            })}
            castShadow
          />
          <mesh
            position={[0, 0.94, 0]}
            geometry={getSharedBoxGeometry(0.16, 0.18, 0.16)}
            material={getSharedStandardMaterial({
              color: palette.accent,
              emissive: palette.emissive,
              emissiveIntensity: 0.8,
              roughness: 0.2,
            })}
          />
          <mesh
            position={[-0.24, 0.26, 0.14]}
            rotation={[0, 0, 0.22]}
            geometry={getSharedBoxGeometry(0.18, 0.46, 0.18)}
            material={getSharedStandardMaterial({
              color: palette.secondary,
              emissive: palette.emissive,
              emissiveIntensity: 0.45,
              roughness: 0.3,
            })}
            castShadow
          />
          <mesh
            position={[0.24, 0.2, -0.12]}
            rotation={[0, 0, -0.25]}
            geometry={getSharedBoxGeometry(0.16, 0.36, 0.16)}
            material={getSharedStandardMaterial({
              color: palette.primary,
              emissive: palette.emissive,
              emissiveIntensity: 0.5,
              roughness: 0.3,
            })}
            castShadow
          />
        </group>
      );

    case 'basalt':
      return (
        <group>
          <mesh
            position={[0, 0.36, 0]}
            geometry={getSharedBoxGeometry(0.48, 0.72, 0.48)}
            material={getSharedStandardMaterial({ color: '#3f3f46', roughness: 0.88 })}
            castShadow
            receiveShadow
          />
          <mesh
            position={[0.2, 0.2, 0.18]}
            geometry={getSharedBoxGeometry(0.28, 0.4, 0.28)}
            material={getSharedStandardMaterial({ color: '#52525b', roughness: 0.85 })}
            castShadow
          />
          <mesh
            position={[-0.08, 0.78, -0.06]}
            geometry={getSharedBoxGeometry(0.24, 0.22, 0.24)}
            material={getSharedStandardMaterial({
              color: '#7f1d1d',
              emissive: '#ef4444',
              emissiveIntensity: 0.35,
              roughness: 0.7,
            })}
          />
        </group>
      );
  }
}

export const LevelDecor = memo(function LevelDecor({ level }: LevelDecorProps) {
  const placements = useMemo(() => generateLevelDecor(level), [level]);
  const palette = useMemo(() => getThemePalette(level.theme), [level.theme]);

  const plinthSideMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'static',
        color: palette.plinthSide,
        theme: level.theme,
        roughness: 0.85,
        metalness: 0.05,
      }),
    [palette.plinthSide, level.theme]
  );
  const plinthTopMat = useMemo(
    () =>
      getSharedStandardMaterial({
        kind: 'floor',
        color: palette.plinthTop,
        theme: level.theme,
        roughness: 0.78,
        metalness: 0.06,
      }),
    [palette.plinthTop, level.theme]
  );
  const pebbleMat = useMemo(
    () =>
      getSharedStandardMaterial({
        color: palette.pebble,
        roughness: 0.85,
      }),
    [palette.pebble]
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
            <mesh
              position={[0, -ph / 2 - capH, 0]}
              geometry={getSharedBoxGeometry(pw, ph, pd)}
              material={plinthSideMat}
              receiveShadow
              castShadow
            />
            <mesh
              position={[0, -capH / 2, 0]}
              geometry={getSharedBoxGeometry(pw + 0.08, capH, pd + 0.08)}
              material={plinthTopMat}
              receiveShadow
              castShadow
            />

            {/* Google Dino-style tiny pebbles on the plinth surface */}
            {p.pebbles.map((peb, pi) => (
              <mesh
                key={pi}
                position={peb.offset}
                geometry={getSharedBoxGeometry(peb.size[0], peb.size[1], peb.size[2])}
                material={pebbleMat}
                receiveShadow
              />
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
