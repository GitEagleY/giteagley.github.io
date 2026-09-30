import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { LevelData } from '../../levels/types';

interface CameraRigProps {
  level: LevelData;
}

export function CameraRig({ level }: CameraRigProps) {
  const { camera } = useThree();

  useEffect(() => {
    const center = new THREE.Vector3(
      level.finishPosition[0] / 2,
      0,
      level.finishPosition[2] / 2,
    );
    camera.position.set(center.x + 18, 18, center.z + 18);
    camera.lookAt(center);
  }, [camera, level]);

  return null;
}
