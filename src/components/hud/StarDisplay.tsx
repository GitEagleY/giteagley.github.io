interface StarDisplayProps {
  stars: 0 | 1 | 2 | 3;
  size?: 'sm' | 'lg';
}

export function StarDisplay({ stars, size = 'sm' }: StarDisplayProps) {
  const starSize = size === 'lg' ? 'w-8 h-8' : 'w-5 h-5';
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`${stars} out of 3 stars`}
    >
      {[1, 2, 3].map((s) => (
        <span
          key={s}
          className={`transition-all duration-300 ${s <= stars ? 'opacity-100 scale-110 text-yellow-400' : 'opacity-30 scale-90 text-gray-500'}`}
          style={{ filter: s <= stars ? 'drop-shadow(0 0 6px rgba(255, 215, 0, 0.5))' : 'none' }}
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={starSize}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
