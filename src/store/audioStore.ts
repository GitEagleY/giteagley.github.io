import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AudioState {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  setMusicVolume: (v: number) => void;
  setSfxVolume: (v: number) => void;
  toggleMute: () => void;
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      musicVolume: 0.7,
      sfxVolume: 0.8,
      muted: false,
      setMusicVolume: (v) => set({ musicVolume: v }),
      setSfxVolume: (v) => set({ sfxVolume: v }),
      toggleMute: () => set((state) => ({ muted: !state.muted })),
    }),
    { name: 'voxelRollingAudio' }
  )
);
