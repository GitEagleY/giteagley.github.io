import { useMemo } from 'react';
import { VoxelBlock } from './VoxelBlock';
import { LevelDecor } from './LevelDecor';
import { FinishLine } from './FinishLine';
import { Ball } from './Ball';
import type { LevelData } from '../../levels/types';
import { useGameStore } from '../../store/gameStore';

interface LevelProps {
  level: LevelData;
}

export function Level({ level }: LevelProps) {
  const removedBlockIds = useGameStore((s) => s.removedBlockIds);

  const visibleBlocks = useMemo(
    () => level.blocks.filter((b) => !removedBlockIds.has(b.id)),
    [level.blocks, removedBlockIds]
  );

  return (
    <group>
      {visibleBlocks.map((block) => (
        <VoxelBlock key={block.id} block={block} theme={level.theme} />
      ))}
      <LevelDecor level={level} />
      <FinishLine position={level.finishPosition} />
      <Ball
        startPosition={level.ballStart}
        launchDirection={level.launchDirection}
        finishPosition={level.finishPosition}
        timeLimit={level.timeLimit}
      />
    </group>
  );
}
