import { create } from 'zustand';

export type GamePhase = 'MENU' | 'LEVEL_SELECT' | 'PLAYING' | 'ROLLING' | 'WIN' | 'FAIL';

interface GameState {
  phase: GamePhase;
  currentLevelId: number;
  removedBlockIds: Set<string>;
  elapsedTime: number;
  ballReady: boolean;
  setPhase: (phase: GamePhase) => void;
  setCurrentLevel: (id: number) => void;
  removeBlock: (id: string) => void;
  resetLevel: () => void;
  setElapsedTime: (t: number) => void;
  setBallReady: (ready: boolean) => void;
}

export const useGameStore = create<GameState>()((set) => ({
  phase: 'MENU',
  currentLevelId: 1,
  removedBlockIds: new Set(),
  elapsedTime: 0,
  ballReady: false,
  setPhase: (phase) => set({ phase }),
  setCurrentLevel: (id) =>
    set({
      currentLevelId: id,
      phase: 'PLAYING',
      removedBlockIds: new Set(),
      elapsedTime: 0,
      ballReady: false,
    }),
  removeBlock: (id) =>
    set((state) => ({
      removedBlockIds: new Set([...state.removedBlockIds, id]),
    })),
  resetLevel: () =>
    set(() => ({
      removedBlockIds: new Set(),
      elapsedTime: 0,
      phase: 'PLAYING',
      ballReady: false,
    })),
  setElapsedTime: (t) => set({ elapsedTime: t }),
  setBallReady: (ready) => set({ ballReady: ready }),
}));
