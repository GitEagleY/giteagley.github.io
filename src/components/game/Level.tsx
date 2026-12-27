import { useCallback, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { VoxelBlock } from './VoxelBlock';
import { BlockBurstFX, type BlockBurstFXHandle } from './BlockBurstFX';
import {
  BoosterPadBlock,
  CurvedBlock,
  KinematicMoverBlock,
  MotorRotorBlock,
  PortalPadBlock,
  PressureButtonBlock,
  PushableBlock,
  SlidingGateBlock,
  ZapperBlock,
} from './MekoramaMechanics';
import { LevelDecor } from './LevelDecor';
import { FinishLine } from './FinishLine';
import { Ball } from './Ball';
import type { BlockDefinition, LevelData, Position3D } from '../../levels/types';
import { useGameStore } from '../../store/gameStore';

interface LevelProps {
  level: LevelData;
}

export function Level({ level }: LevelProps) {
  const removedBlockIds = useGameStore((s) => s.removedBlockIds);
  const phase = useGameStore((s) => s.phase);
  const obstaclesMoving = useGameStore((s) => s.obstaclesMoving);
  const moverTimeRef = useRef(0);
  const wasRollingRef = useRef(false);
  const burstRef = useRef<BlockBurstFXHandle>(null);

  const handleBlockBurst = useCallback((position: Position3D, color: string, size: Position3D) => {
    burstRef.current?.spawn(position, color, size);
  }, []);

  // Advance shared kinematic obstacle clock only while obstaclesMoving is true;
  // reset cleanly to 0 when returning to PLAYING after a roll.
  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (phase === 'ROLLING') {
      wasRollingRef.current = true;
    } else if (phase === 'PLAYING' && wasRollingRef.current) {
      wasRollingRef.current = false;
      moverTimeRef.current = 0;
    }
    if (obstaclesMoving && (phase === 'PLAYING' || phase === 'ROLLING')) {
      moverTimeRef.current += dt;
    }
  });

  const visibleBlocks = useMemo(
    () => level.blocks.filter((b) => !removedBlockIds.has(b.id)),
    [level.blocks, removedBlockIds]
  );

  const renderBlock = (block: BlockDefinition) => {
    if (block.shape === 'curve') {
      return <CurvedBlock key={block.id} block={block} theme={level.theme} />;
    }
    switch (block.type) {
      case 'button':
        return <PressureButtonBlock key={block.id} block={block} />;
      case 'gate':
        return <SlidingGateBlock key={block.id} block={block} />;
      case 'zapper':
        return <ZapperBlock key={block.id} block={block} />;
      case 'mover':
        return <KinematicMoverBlock key={block.id} block={block} moverTimeRef={moverTimeRef} />;
      case 'rotor':
        return <MotorRotorBlock key={block.id} block={block} moverTimeRef={moverTimeRef} />;
      case 'pushable':
        return <PushableBlock key={block.id} block={block} />;
      case 'booster':
        return <BoosterPadBlock key={block.id} block={block} />;
      case 'portal':
        return <PortalPadBlock key={block.id} block={block} />;
      default:
        return <VoxelBlock key={block.id} block={block} theme={level.theme} onBlockBurst={handleBlockBurst} />;
    }
  };

  return (
    <group>
      {visibleBlocks.map(renderBlock)}
      <BlockBurstFX ref={burstRef} />
      <LevelDecor level={level} />
      <FinishLine position={level.finishPosition} />
      <Ball
        startPosition={level.ballStart}
        launchDirection={level.launchDirection}
        finishPosition={level.finishPosition}
        timeLimit={level.timeLimit}
        blocks={level.blocks}
      />
    </group>
  );
}
