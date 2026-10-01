import { useMemo } from 'react';
import { VoxelBlock } from './VoxelBlock';
import { FinishLine } from './FinishLine';
import { Ball } from './Ball';
import type { LevelData } from '../../levels/types';
import { useGameStore } from '../../store/gameStore';

interface LevelProps {
  level: LevelData;
}

export function Level({ level }: LevelProps) {
  // Subscribe to removedBlockIds as a serialised string key so the
  // memoised block list only re-computes when the actual removed-set changes.
  const removedBlockIds = useGameStore((s) => s.removedBlockIds);

  const visibleBlocks = useMemo(() =>
    level.blocks.filter(b => !removedBlockIds.has(b.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level.blocks, removedBlockIds]
  );

  return (
    <group>
      {visibleBlocks.map((block) => (
        <VoxelBlock key={block.id} block={block} />
      ))}
      <FinishLine position={level.finishPosition} />
      <Ball
        startPosition={level.ballStart}
        launchDirection={level.launchDirection}
        finishPosition={level.finishPosition}
      />
    </group>
  );
}
