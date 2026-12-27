interface IconProps {
  className?: string;
}

const baseProps = (className: string) => ({
  'aria-hidden': true as const,
  focusable: false as const,
  viewBox: '0 0 12 12',
  fill: 'currentColor',
  shapeRendering: 'crispEdges' as const,
  className,
});

export const StarIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M5 1h2v2h1v1h3v2H9v1H8v2h1v2H7v-1H5v1H3V9h1V7H3V6H1V4h3V3h1z" />
  </svg>
);

export const LockIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M4 1h4v1h1v3h1v6H2V5h1V2h1zm1 2v2h2V3z" />
  </svg>
);

export const PlayIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M3 1h2v1h2v1h2v1h1v4H9v1H7v1H5v1H3z" />
  </svg>
);

export const RetryIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M4 1h4v1h2v2H8V3H4v2h1v1H2V3h1V2h1zM2 7h2v2h4V7H7V6h3v3H9v1H8v1H4v-1H2z" />
  </svg>
);

export const MenuIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <rect x="1" y="2" width="10" height="2" />
    <rect x="1" y="5" width="10" height="2" />
    <rect x="1" y="8" width="10" height="2" />
  </svg>
);

export const ArrowLeftIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M5 2h2v1H6v1H5v1h6v2H5v1h1v1h1v1H5V9H4V8H3V7H2V5h1V4h1V3h1z" />
  </svg>
);

export const ArrowRightIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M5 2h2v1h1v1h1v1h1v2H9v1H8v1H7v1H5V9h1V8h1V7H1V5h6V4H6V3H5z" />
  </svg>
);

export const TrophyIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M3 1h6v1h2v3h-1v1H9v1H7v2h2v2H3V9h2V7H3V6H2V5H1V2h2zM2 3v1h1V3zm7 0v1h1V3z" />
  </svg>
);

export const AlertCircleIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M4 1h4v1h2v2h1v4h-1v2H8v1H4v-1H2V8H1V4h1V2h2zm1 2v4h2V3zm0 5v1h2V8z" />
  </svg>
);

export const CheckIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M9 2h2v2h-1v1H9v1H8v1H7v1H6v1H4V8H3V7H2V6H1V4h2v1h1v1h1v1h1V6h1V5h1V4h1z" />
  </svg>
);

export const SoundOnIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M5 2h2v8H5V9H4V8H2V4h2V3h1zM8 4h1v4H8zm2-2h1v8h-1z" />
  </svg>
);

export const SoundMuteIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M5 2h2v8H5V9H4V8H2V4h2V3h1zM8 3h1v1h1V3h1v2h-1v2h1v2h-1V8H9v1H8V7h1V5H8z" />
  </svg>
);

export const HelpIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M3 2h6v1h1v3H9v1H7v1H5V6h2V5h1V4H4v1H2V3h1zm2 7h2v2H5z" />
  </svg>
);

export const UndoIcon = ({ className = 'w-5 h-5' }: IconProps) => (
  <svg {...baseProps(className)}>
    <path d="M4 2h2v1H5v1H4v1h5v1h1v3H9v1H5V8h3V7H4v1h1v1H4V8H3V7H2V5h1V4h1V3h1z" />
  </svg>
);
