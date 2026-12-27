interface IllustrationProps {
  className?: string;
}

const baseProps = (className: string) => ({
  'aria-hidden': true as const,
  focusable: false as const,
  viewBox: '0 0 24 24',
  shapeRendering: 'crispEdges' as const,
  className,
});

/** E-APP: Cracked purple/red voxel cube representing a fatal system crash. */
export const CrackedVoxelArt = ({ className = 'w-16 h-16' }: IllustrationProps) => (
  <svg {...baseProps(className)}>
    {/* Top face */}
    <rect x="6" y="3" width="12" height="2" fill="#ef4444" />
    <rect x="4" y="5" width="16" height="2" fill="#dc2626" />
    <rect x="3" y="7" width="18" height="2" fill="#b91c1c" />
    {/* Front/body */}
    <rect x="3" y="9" width="18" height="10" fill="#7f1d1d" />
    <rect x="4" y="19" width="16" height="2" fill="#450a0a" />
    {/* Side highlight */}
    <rect x="4" y="9" width="2" height="9" fill="#ef4444" />
    <rect x="18" y="9" width="2" height="9" fill="#450a0a" />
    {/* Jagged crack */}
    <path
      d="M11 4h2v2h-1v2h2v2h-2v2h1v2h-2v2h1v2h-2v-3h1v-2h-1v-2h1V9h-1V6h1z"
      fill="#0b0718"
    />
    {/* Flying debris pixels */}
    <rect x="1" y="4" width="2" height="2" fill="#fca5a5" />
    <rect x="21" y="6" width="2" height="2" fill="#ef4444" />
    <rect x="20" y="2" width="1" height="1" fill="#fbbf24" />
    {/* Pixel glow highlights */}
    <rect x="6" y="5" width="3" height="1" fill="#fca5a5" />
  </svg>
);

/** E-3D: Fallen metallic sphere above broken track voxels. */
export const DroppedBallArt = ({ className = 'w-16 h-16' }: IllustrationProps) => (
  <svg {...baseProps(className)}>
    {/* Broken floor tiles */}
    <rect x="2" y="16" width="7" height="3" fill="#22c55e" />
    <rect x="2" y="19" width="7" height="2" fill="#14532d" />
    <rect x="15" y="16" width="7" height="3" fill="#22c55e" />
    <rect x="15" y="19" width="7" height="2" fill="#14532d" />
    {/* Falling sphere */}
    <rect x="9" y="5" width="6" height="2" fill="#e4e4e7" />
    <rect x="7" y="7" width="10" height="4" fill="#d4d4d8" />
    <rect x="8" y="11" width="8" height="2" fill="#71717a" />
    <rect x="9" y="13" width="6" height="1" fill="#52525b" />
    {/* Specular shine */}
    <rect x="9" y="7" width="2" height="2" fill="#ffffff" />
    {/* Cracks/error spark on sphere */}
    <rect x="13" y="8" width="2" height="1" fill="#ef4444" />
    <rect x="12" y="9" width="2" height="1" fill="#ef4444" />
    {/* Motion drop lines */}
    <rect x="11" y="2" width="2" height="2" fill="#fca5a5" />
    <rect x="10" y="17" width="4" height="1" fill="#ef4444" />
    <rect x="11" y="19" width="2" height="2" fill="#ef4444" />
  </svg>
);

/** E-GL / E-GL-NA: Pixel GPU chip with warning X. */
export const DeadGpuChipArt = ({ className = 'w-16 h-16' }: IllustrationProps) => (
  <svg {...baseProps(className)}>
    {/* Pins top & bottom */}
    <rect x="7" y="2" width="2" height="3" fill="#fbbf24" />
    <rect x="11" y="2" width="2" height="3" fill="#fbbf24" />
    <rect x="15" y="2" width="2" height="3" fill="#fbbf24" />
    <rect x="7" y="19" width="2" height="3" fill="#fbbf24" />
    <rect x="11" y="19" width="2" height="3" fill="#fbbf24" />
    <rect x="15" y="19" width="2" height="3" fill="#fbbf24" />
    {/* Pins left & right */}
    <rect x="2" y="7" width="3" height="2" fill="#fbbf24" />
    <rect x="2" y="11" width="3" height="2" fill="#fbbf24" />
    <rect x="2" y="15" width="3" height="2" fill="#fbbf24" />
    <rect x="19" y="7" width="3" height="2" fill="#fbbf24" />
    <rect x="19" y="11" width="3" height="2" fill="#fbbf24" />
    <rect x="19" y="15" width="3" height="2" fill="#fbbf24" />
    {/* Chip body */}
    <rect x="5" y="5" width="14" height="14" fill="#3b2f8a" />
    <rect x="6" y="6" width="12" height="12" fill="#1c153d" />
    {/* Red/amber X */}
    <path
      d="M8 8h2v2h1v1h2v-1h1V8h2v2h-2v1h-1v2h1v1h2v2h-2v-2h-1v-1h-2v1h-1v2H8v-2h2v-1h1v-2h-1v-1H8z"
      fill="#ef4444"
    />
  </svg>
);

/** E-NET: Disconnected arcade plug with warning sparks. */
export const DisconnectedCableArt = ({ className = 'w-16 h-16' }: IllustrationProps) => (
  <svg {...baseProps(className)}>
    {/* Left cord + plug */}
    <rect x="1" y="11" width="4" height="2" fill="#6d5ce7" />
    <rect x="5" y="8" width="4" height="8" fill="#fbbf24" />
    <rect x="6" y="9" width="2" height="6" fill="#f59e0b" />
    <rect x="9" y="9" width="2" height="2" fill="#e4e4e7" />
    <rect x="9" y="13" width="2" height="2" fill="#e4e4e7" />
    {/* Right cord + socket */}
    <rect x="19" y="11" width="4" height="2" fill="#6d5ce7" />
    <rect x="15" y="8" width="4" height="8" fill="#fbbf24" />
    <rect x="16" y="9" width="2" height="6" fill="#b45309" />
    <rect x="14" y="9" width="1" height="2" fill="#0b0718" />
    <rect x="14" y="13" width="1" height="2" fill="#0b0718" />
    {/* Electric gap sparks */}
    <rect x="11" y="5" width="2" height="2" fill="#fef08a" />
    <rect x="12" y="7" width="1" height="2" fill="#fbbf24" />
    <rect x="12" y="15" width="1" height="2" fill="#fbbf24" />
    <rect x="11" y="17" width="2" height="2" fill="#fef08a" />
  </svg>
);
