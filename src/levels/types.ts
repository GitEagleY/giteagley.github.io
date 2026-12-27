export type BlockType =
  | 'static'
  | 'removable'
  | 'floor'
  | 'button'
  | 'gate'
  | 'zapper'
  | 'mover'
  | 'rotor'
  | 'pushable';

/** Collider/mesh shape: a regular voxel cube, thin 45° deflector, or smooth 90° curve. */
export type BlockShape = 'cube' | 'bumper' | 'curve';

export type Position3D = [number, number, number];

export type MechanicTipIcon = 'curve' | 'pushable' | 'button' | 'zapper' | 'mover' | 'rotor';

export interface MechanicTip {
  id: string;
  title: string;
  body: string;
  hint: string;
  icon: MechanicTipIcon;
}

export interface BlockDefinition {
  /** Unique within a level. */
  id: string;
  position: Position3D;
  /** Euler XYZ rotation in radians. */
  rotation?: Position3D;
  type: BlockType;
  shape?: BlockShape;
  color?: string;
  /** Identifier for a floor pressure button (type === 'button'). */
  buttonId?: string;
  /** Linked buttonId that opens a 'gate' or powers down a 'zapper'. */
  controlledBy?: string;
  /** Sliding vector from base position (for type === 'mover'). */
  moveOffset?: Position3D;
  /** Oscillation speed in rad/s (for 'mover') or angular velocity in rad/s (for 'rotor'). */
  moveSpeed?: number;
  /** Initial oscillation/rotation phase in radians (for 'mover' / 'rotor'). */
  movePhase?: number;
  /** Optional custom box dimensions [w, h, d] (e.g., rotor blade or wide gate). */
  size?: Position3D;
  /** Arc radius for shape === 'curve' (defaults to 1.45). */
  curveRadius?: number;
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
  /** Intended obstaclesMoving state for the optimal solution (defaults to true). */
  solutionObstaclesMoving?: boolean;
  /** Optional first-encounter contextual tip introducing this level's new mechanic. */
  mechanicTip?: MechanicTip;
  ballStart: Position3D;
  finishPosition: Position3D;
  blocks: BlockDefinition[];
  /** Hard limit (s) of one run; exceeding it fails the level. */
  timeLimit: number;
  /** Normalized direction vector for ball launch. */
  launchDirection: Position3D;
  description: string;
}
