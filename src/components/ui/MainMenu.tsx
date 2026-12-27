import { useEffect, useState } from 'react';
import { useProgressStore } from '../../store/progressStore';
import { useAudioStore } from '../../store/audioStore';
import { LEVEL_COUNT } from '../../levels';
import { PlayIcon, MenuIcon, StarIcon, SoundOnIcon, SoundMuteIcon, TrophyIcon, HelpIcon } from './Icons';

interface MainMenuProps {
  onPlay: () => void;
  onLevelSelect: () => void;
  onHowToPlay: () => void;
  onPrefetchGame?: () => void;
}

export function MainMenu({ onPlay, onLevelSelect, onHowToPlay, onPrefetchGame }: MainMenuProps) {
  const levelStars = useProgressStore((s) => s.levelStars);
  const unlockedLevels = useProgressStore((s) => s.unlockedLevels);
  const muted = useAudioStore((s) => s.muted);
  const toggleMute = useAudioStore((s) => s.toggleMute);
  const totalStars = Object.values(levelStars).reduce((a, b) => a + b, 0 as number);
  const maxStars = LEVEL_COUNT * 3;
  const [selected, setSelected] = useState<0 | 1 | 2>(0);

  // Classic arcade cabinet menu navigation: ArrowUp / ArrowDown + Enter
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelected((s) => ((s + 2) % 3) as 0 | 1 | 2);
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelected((s) => ((s + 1) % 3) as 0 | 1 | 2);
      } else if (event.key === 'Enter') {
        const active = document.activeElement;
        if (active && active.tagName === 'BUTTON') return;
        event.preventDefault();
        if (selected === 0) onPlay();
        else if (selected === 1) onLevelSelect();
        else onHowToPlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, onPlay, onLevelSelect, onHowToPlay]);

  return (
    <div
      className="absolute inset-0 flex flex-col bg-[#0b0718] text-white select-none overflow-y-auto overflow-x-hidden"
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(12px, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(12px, env(safe-area-inset-right, 0px))',
      }}
    >
      {/* Background image + midnight indigo tint + subtle CRT scanlines & grid */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <img
          src="/menu-bg.jpg"
          alt=""
          width={1280}
          height={714}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[#0b0718]/70" />
        <div className="absolute inset-0 crt-overlay" />
      </div>

      {/* Top Arcade Status Row (floating Pac-Man style, no heavy box) */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between px-3 sm:px-6 py-2 sm:py-4 shrink-0 gap-3">
        <div
          className="inline-flex items-center gap-4 sm:gap-6 font-pixel text-[10px] sm:text-xs pixel-text-shadow"
          aria-label={`${unlockedLevels.length} of ${LEVEL_COUNT} levels unlocked, ${totalStars} of ${maxStars} stars collected`}
        >
          <div className="flex flex-col items-start gap-1">
            <span className="text-[#fbbf24] flex items-center gap-1.5">
              <TrophyIcon className="w-3.5 h-3.5 shrink-0" />
              <span>STAGES</span>
            </span>
            <span className="text-white">
              {unlockedLevels.length}/{LEVEL_COUNT}
            </span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <span className="text-[#fbbf24] flex items-center gap-1.5">
              <StarIcon className="w-3.5 h-3.5 shrink-0" />
              <span>STARS</span>
            </span>
            <span className="text-white">
              {totalStars}/{maxStars}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute audio' : 'Mute audio'}
          className="pixel-btn min-w-[44px] min-h-[44px] px-3 py-2 flex items-center gap-2 font-pixel text-[10px] text-white"
        >
          {muted ? (
            <>
              <SoundMuteIcon className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="hidden sm:inline">Muted</span>
            </>
          ) : (
            <>
              <SoundOnIcon className="w-4 h-4 text-[#22c55e] shrink-0" />
              <span className="hidden sm:inline">Sound On</span>
            </>
          )}
        </button>
      </header>

      {/* Main Hero Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-4 my-auto">
        <div className="w-full max-w-md flex flex-col items-center text-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <div className="pixel-box-gold w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-13 h-13 sm:w-15 sm:h-15" aria-hidden="true" focusable="false">
                <polygon points="50,15 80,32 50,50 20,32" fill="#34d399" />
                <polygon points="20,32 50,50 50,82 20,64" fill="#059669" />
                <polygon points="50,50 80,32 80,64 50,82" fill="#047857" />
                <circle cx="50" cy="30" r="12" fill="#e4e4e7" />
                <circle cx="46" cy="26" r="3.5" fill="#ffffff" />
              </svg>
            </div>

            <span className="font-pixel text-[9px] sm:text-[10px] tracking-wider text-[#22c55e] pixel-text-shadow">
              3D Isometric Physics Puzzle
            </span>
          </div>

          <h1 className="font-pixel text-2xl sm:text-4xl leading-snug tracking-tight text-white pixel-title-shadow">
            VOXEL{' '}
            <span className="text-[#fbbf24]">ROLLING</span>
          </h1>

          <nav aria-label="Main menu" className="w-full flex flex-col gap-3.5 pt-1">
            <button
              type="button"
              onClick={onPlay}
              onPointerEnter={() => {
                setSelected(0);
                onPrefetchGame?.();
              }}
              onFocus={() => {
                setSelected(0);
                onPrefetchGame?.();
              }}
              className="pixel-btn-green w-full min-h-[54px] px-5 py-3.5 font-pixel text-xs sm:text-sm tracking-wide flex items-center justify-center gap-3"
            >
              <span
                aria-hidden="true"
                className={selected === 0 ? 'pixel-blink' : 'opacity-0'}
              >
                &gt;
              </span>
              <PlayIcon className="w-4 h-4 fill-current shrink-0" />
              <span>PLAY NOW</span>
            </button>
            <button
              type="button"
              onClick={onLevelSelect}
              onPointerEnter={() => {
                setSelected(1);
                onPrefetchGame?.();
              }}
              onFocus={() => {
                setSelected(1);
                onPrefetchGame?.();
              }}
              className="pixel-btn w-full min-h-[50px] px-5 py-3 font-pixel text-xs sm:text-sm tracking-wide flex items-center justify-center gap-3"
            >
              <span
                aria-hidden="true"
                className={selected === 1 ? 'pixel-blink text-[#fbbf24]' : 'opacity-0'}
              >
                &gt;
              </span>
              <MenuIcon className="w-4 h-4 text-[#fbbf24] shrink-0" />
              <span>SELECT LEVEL</span>
            </button>
            <button
              type="button"
              onClick={onHowToPlay}
              onPointerEnter={() => {
                setSelected(2);
                onPrefetchGame?.();
              }}
              onFocus={() => {
                setSelected(2);
                onPrefetchGame?.();
              }}
              className="pixel-btn w-full min-h-[48px] px-5 py-2.5 font-pixel text-xs tracking-wide flex items-center justify-center gap-3"
            >
              <span
                aria-hidden="true"
                className={selected === 2 ? 'pixel-blink text-[#38bdf8]' : 'opacity-0'}
              >
                &gt;
              </span>
              <HelpIcon className="w-4 h-4 text-[#38bdf8] shrink-0" />
              <span>HOW TO PLAY</span>
            </button>
          </nav>
        </div>
      </main>

      <footer className="relative z-10 text-center px-4 py-2 text-xs text-neutral-300 pixel-text-shadow shrink-0">
        Drag to rotate camera · Tap golden blocks to remove · Avoid decoy removals for 3★
      </footer>
    </div>
  );
}
