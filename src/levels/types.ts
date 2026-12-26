export type BlockType = 'static' | 'removable' | 'floor';

/** Collider/mesh shape: a regular voxel cube or a thin angled deflector plate. */
export type BlockShape = 'cube' | 'bumper';

export type Position3D = [number, number, number];

export interface BlockDefinition {
  /** Unique within a level. */
  id: string;
  position: Position3D;
  /** Euler XYZ rotation in radians. */
  rotation?: Position3D;
  type: BlockType;
  shape?: BlockShape;
  color?: string;
}

export interface LevelData {
  id: number;
  name: string;
  theme: string;
  /** Time (s) under which the time criterion for 3 stars is met. */
  parTime: number;
  /** Number of removals of the intended solution. */
  optimalRemovals: number;
  /** IDs of the removable blocks forming the intended optimal solution. */
  solution: string[];
  ballStart: Position3D;
  finishPosition: Position3D;
  blocks: BlockDefinition[];
  /** Hard limit (s) of one run; exceeding it fails the level. */
  timeLimit: number;
  /** Normalized direction vector for ball launch. */
  launchDirection: Position3D;
  description: string;
}
