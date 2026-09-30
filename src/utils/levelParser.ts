import type { BlockDefinition, LevelData } from '../levels/types';

export interface ParsedLevel {
  staticBlocks: BlockDefinition[];
  removableBlocks: BlockDefinition[];
  floorBlocks: BlockDefinition[];
}

export function parseLevel(level: LevelData): ParsedLevel {
  return {
    staticBlocks: level.blocks.filter(b => b.type === 'static'),
    removableBlocks: level.blocks.filter(b => b.type === 'removable'),
    floorBlocks: level.blocks.filter(b => b.type === 'floor' || b.type === 'start'),
  };
}
