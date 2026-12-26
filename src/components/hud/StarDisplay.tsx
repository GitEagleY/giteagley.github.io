interface StarDisplayProps {
  stars: 0 | 1 | 2 | 3;
  size?: 'sm' | 'lg';
}

/**
 * 8-bit pixel star display inspired by classic arcade UI kits:
 * gold filled star with crisp dark outline and top highlight when earned.
 */
export function StarDisplay({ stars, size = 'sm' }: StarDisplayProps) {
  const starSize = size === 'lg' ? 'w-7 h-7' : 'w-4 h-4';
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`${stars} out of 3 stars`}
    >
      {[1, 2, 3].map((s) => {
        const active = s <= stars;
        const fill = active ? '#fbbf24' : '#1c153d';
        const hi = active ? '#fef08a' : '#2d2263';
        const outline = active ? '#000000' : '#4c3f99';
        return (
          <svg
            key={s}
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 11 11"
            shapeRendering="crispEdges"
            className={starSize}
          >
            {/* Dark pixel outline */}
            <path
              fill={outline}
              d="M5 0h1v2h1v1h3v2H9v1H8v2h1v2H7V9H4v1H2V8h1V6H2V5H1V3h3V2h1z"
            />
            {/* Inner fill */}
            <path
              fill={fill}
              d="M5 2h1v1h1v1h2v1H8v1H7v2H6V7H5v1H4V6H3V5H2V4h2V3h1z"
            />
            {/* Highlight pixel */}
            <rect x="5" y="3" width="1" height="2" fill={hi} />
          </svg>
        );
      })}
    </div>
  );
}
