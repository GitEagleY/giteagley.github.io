import * as THREE from 'three';
import { getVoxelTexture, type VoxelTextureKind } from './voxelTextures';

const boxGeometryCache = new Map<string, THREE.BoxGeometry>();
const cylinderGeometryCache = new Map<string, THREE.CylinderGeometry>();
const materialCache = new Map<string, THREE.MeshStandardMaterial>();

export interface SharedMaterialOptions {
  kind?: VoxelTextureKind;
  color: string;
  theme?: string;
  metalness?: number;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  transparent?: boolean;
  opacity?: number;
}

/**
 * Returns a cached BoxGeometry keyed by rounded dimensions so identical voxel
 * blocks share a single GPU buffer across the level and across level switches.
 */
export function getSharedBoxGeometry(w: number, h: number, d: number): THREE.BoxGeometry {
  const key = `${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}`;
  let geom = boxGeometryCache.get(key);
  if (!geom) {
    geom = new THREE.BoxGeometry(w, h, d);
    boxGeometryCache.set(key, geom);
  }
  return geom;
}

/**
 * Returns a cached CylinderGeometry keyed by its defining dimensions and segment count.
 */
export function getSharedCylinderGeometry(
  radiusTop: number,
  radiusBottom: number,
  height: number,
  radialSegments: number
): THREE.CylinderGeometry {
  const key = `${radiusTop.toFixed(3)}:${radiusBottom.toFixed(3)}:${height.toFixed(3)}:${radialSegments}`;
  let geom = cylinderGeometryCache.get(key);
  if (!geom) {
    geom = new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments);
    cylinderGeometryCache.set(key, geom);
  }
  return geom;
}

/**
 * Returns a cached MeshStandardMaterial reusing procedural textures from
 * `getVoxelTexture(...)` when `kind` is specified. Safe for reuse across levels
 * without duplicating GPU material programs or texture bindings.
 */
export function getSharedStandardMaterial(
  opts: SharedMaterialOptions
): THREE.MeshStandardMaterial {
  const {
    kind,
    color,
    theme = 'meadow',
    metalness = 0,
    roughness = 1,
    emissive = '#000000',
    emissiveIntensity = 0,
    transparent = false,
    opacity = 1,
  } = opts;

  const key = `${kind ?? 'none'}|${color}|${theme}|${metalness}|${roughness}|${emissive}|${emissiveIntensity}|${transparent}|${opacity}`;
  let mat = materialCache.get(key);
  if (!mat) {
    const texture = kind ? getVoxelTexture(kind, color, theme) : null;
    mat = new THREE.MeshStandardMaterial({
      color: texture ? '#ffffff' : color,
      map: texture ?? undefined,
      metalness,
      roughness,
      emissive,
      emissiveIntensity,
      transparent,
      opacity,
    });
    materialCache.set(key, mat);
  }
  return mat;
}
