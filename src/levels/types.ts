export type BlockType = 'static' | 'removable' | 'floor' | 'start' | 'finish';

export type Position3D = [number, number, number];

export interface BlockDefinition {
  id: string;
  position: Position3D;
  rotation?: Position3D;
  type: BlockType;
  color?: string;
}

export interface LevelData {
  id: number;
  name: string;
  theme: string;
  parTime: number;
  optimalRemovals: number;
  ballStart: Position3D;
  finishPosition: Position3D;
  blocks: BlockDefinition[];
  timeLimit: number;
  launchDirection: Position3D; // normalized direction vector for ball launch
  description: string;
}
