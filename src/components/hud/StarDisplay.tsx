interface StarDisplayProps {
  stars: 0 | 1 | 2 | 3;
  size?: 'sm' | 'lg';
}

export function StarDisplay({ stars, size = 'sm' }: StarDisplayProps) {
  const starSize = size === 'lg' ? 'w-7 h-7' : 'w-4 h-4';
  return (
    <div
      className="flex gap-1"
      role="img"
      aria-label={`${stars} out of 3 stars`}
    >
      {[1, 2, 3].map((s) => (
        <span
          key={s}
          className={s <= stars ? 'text-[#eab308]' : 'text-[#3f4642]'}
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
