interface StarDisplayProps {
  stars: 0 | 1 | 2 | 3;
  size?: 'sm' | 'lg';
}

export function StarDisplay({ stars, size = 'sm' }: StarDisplayProps) {
  const starSize = size === 'lg' ? 'text-4xl' : 'text-xl';
  return (
    <div className={`flex gap-1 ${starSize}`}>
      {[1, 2, 3].map((s) => (
        <span
          key={s}
          className={`transition-all duration-300 ${s <= stars ? 'opacity-100 scale-110' : 'opacity-30 scale-90'}`}
          style={{ filter: s <= stars ? 'drop-shadow(0 0 6px #FFD700)' : 'none' }}
        >
          ⭐
        </span>
      ))}
    </div>
  );
}
