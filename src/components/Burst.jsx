import { useMemo } from 'react';

// Pieces fly out from one point and settle around it. Positions are chosen once per mount.
export default function Burst({ items, count = 16, radius = 180, originY = '50%', fade = false }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const distance = radius * (0.6 + Math.random() * 0.5);
        return {
          id: i,
          emoji: items[i % items.length],
          x: Math.round(Math.cos(angle) * distance),
          y: Math.round(Math.sin(angle) * distance - radius * 0.2),
          rotate: Math.round((Math.random() - 0.5) * 120),
          size: (1.1 + Math.random() * 0.7).toFixed(2),
          delay: (Math.random() * 0.2).toFixed(2),
        };
      }),
    [items, count, radius],
  );

  return (
    <div
      className={`burst${fade ? ' burst--fade' : ''}`}
      style={{ '--origin-y': originY }}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="burst-piece"
          style={{
            '--x': `${p.x}px`,
            '--y': `${p.y}px`,
            '--rotate': `${p.rotate}deg`,
            '--size': `${p.size}rem`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
