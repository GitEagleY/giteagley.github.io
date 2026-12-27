import { create } from 'zustand';
import { BALL_LAUNCH_SPEED } from '../utils/constants';
import { logger } from '../utils/logger';

export type GamePhase = 'MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'ROLLING' | 'WIN' | 'FAIL';
export type FailReason = 'fell' | 'stuck' | 'timeout' | 'zapped';

interface GameState {
  phase: GamePhase;
  currentLevelId: number;
  removedBlockIds: Set<string>;
  removalHistory: string[];
  activatedButtonIds: Set<string>;
  obstaclesMoving: boolean;
  elapsedTime: number;
  ballSpeed: number;
  failReason: FailReason | null;
  tutorialOpen: boolean;
  setCurrentLevel: (id: number) => void;
  startRoll: () => void;
  finishRun: (outcome: 'WIN' | FailReason, finalTime: number) => boolean;
  removeBlock: (id: string) => void;
  undoLastRemoval: () => string | null;
  activateButton: (buttonId: string) => void;
  toggleObstaclesMoving: () => void;
  setObstaclesMoving: (moving: boolean) => void;
  resetLevel: () => void;
  leaveGame: (target: 'MENU' | 'LEVEL_SELECT') => void;
  setElapsedTime: (t: number) => void;
  setBallSpeed: (speed: number) => void;
  openTutorial: () => void;
  closeTutorial: () => void;
}

export const useGameStore = create<GameState>()((set, get) => ({
  phase: 'MENU',
  currentLevelId: 1,
  removedBlockIds: new Set(),
  removalHistory: [],
  activatedButtonIds: new Set(),
  obstaclesMoving: true,
  elapsedTime: 0,
  ballSpeed: BALL_LAUNCH_SPEED,
  failReason: null,
  tutorialOpen: false,

  setCurrentLevel: (id) => {
    logger.debug('phase -> PLAYING (level', id, ')');
    set({
      currentLevelId: id,
      phase: 'PLAYING',
      removedBlockIds: new Set(),
      removalHistory: [],
      activatedButtonIds: new Set(),
      obstaclesMoving: true,
      elapsedTime: 0,
      failReason: null,
    });
  },

  startRoll: () => {
    if (get().phase !== 'PLAYING') {
      logger.debug('startRoll ignored in phase', get().phase);
      return;
    }
    logger.debug('phase PLAYING -> ROLLING');
    set({ phase: 'ROLLING', elapsedTime: 0, failReason: null });
  },

  finishRun: (outcome, finalTime) => {
    if (get().phase !== 'ROLLING') {
      logger.debug('finishRun ignored in phase', get().phase, outcome);
      return false;
    }
    if (outcome === 'WIN') {
      logger.debug('phase ROLLING -> WIN', { finalTime });
      set({ phase: 'WIN', elapsedTime: finalTime, failReason: null });
    } else {
      logger.debug('phase ROLLING -> FAIL', { outcome, finalTime });
      set({ phase: 'FAIL', elapsedTime: finalTime, failReason: outcome });
    }
    return true;
  },

  removeBlock: (id) => {
    const state = get();
    if (state.phase !== 'PLAYING') return;
    if (state.removedBlockIds.has(id)) return;
    const next = new Set(state.removedBlockIds);
    next.add(id);
    set({ removedBlockIds: next, removalHistory: [...state.removalHistory, id] });
  },

  undoLastRemoval: () => {
    const state = get();
    if (state.phase !== 'PLAYING' || state.removalHistory.length === 0) return null;
    const nextHistory = state.removalHistory.slice(0, -1);
    const restoredId = state.removalHistory[state.removalHistory.length - 1];
    const nextRemoved = new Set(state.removedBlockIds);
    nextRemoved.delete(restoredId);
    set({ removedBlockIds: nextRemoved, removalHistory: nextHistory });
    return restoredId;
  },

  activateButton: (buttonId) => {
    const state = get();
    if (state.activatedButtonIds.has(buttonId)) return;
    const next = new Set(state.activatedButtonIds);
    next.add(buttonId);
    set({ activatedButtonIds: next });
  },

  toggleObstaclesMoving: () => set((state) => ({ obstaclesMoving: !state.obstaclesMoving })),
  setObstaclesMoving: (moving) => set({ obstaclesMoving: moving }),

  resetLevel: () => {
    logger.debug('resetLevel -> PLAYING');
    set({
      removedBlockIds: new Set(),
      removalHistory: [],
      activatedButtonIds: new Set(),
      obstaclesMoving: true,
      elapsedTime: 0,
      phase: 'PLAYING',
      failReason: null,
    });
  },

  leaveGame: (target) => {
    logger.debug('leaveGame ->', target);
    set({
      phase: target,
      removedBlockIds: new Set(),
      removalHistory: [],
      activatedButtonIds: new Set(),
      obstaclesMoving: true,
      elapsedTime: 0,
      failReason: null,
      tutorialOpen: false,
    });
  },

  setElapsedTime: (t) => set({ elapsedTime: t }),
  setBallSpeed: (speed) => set({ ballSpeed: speed }),
  openTutorial: () => set({ tutorialOpen: true }),
  closeTutorial: () => set({ tutorialOpen: false }),
}));
