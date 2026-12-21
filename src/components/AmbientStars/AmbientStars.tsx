import { useMemo } from 'react';

interface StarSpec {
  id: number;
  leftPercent: number;
  topPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
}

const DEFAULT_STARS: readonly StarSpec[] = [
  { id: 1, leftPercent: 8, topPercent: 14, sizePx: 3, durationSec: 5.5, delaySec: 0 },
  { id: 2, leftPercent: 24, topPercent: 78, sizePx: 4, durationSec: 7.2, delaySec: 1.1 },
  { id: 3, leftPercent: 46, topPercent: 9, sizePx: 2, durationSec: 6.4, delaySec: 0.4 },
  { id: 4, leftPercent: 68, topPercent: 22, sizePx: 3, durationSec: 8.0, delaySec: 2.0 },
  { id: 5, leftPercent: 88, topPercent: 15, sizePx: 4, durationSec: 6.0, delaySec: 0.8 },
  { id: 6, leftPercent: 92, topPercent: 68, sizePx: 3, durationSec: 7.5, delaySec: 1.6 },
  { id: 7, leftPercent: 14, topPercent: 48, sizePx: 2, durationSec: 5.8, delaySec: 2.3 },
];

export interface AmbientStarsProps {
  count?: number;
}

/**
 * Purely decorative background twinkle layer.
 * Positioned behind content (z-0), non-interactive, stable across renders,
 * and disabled automatically under prefers-reduced-motion.
 */
export function AmbientStars({ count = DEFAULT_STARS.length }: AmbientStarsProps) {
  const stars = useMemo(
    () => DEFAULT_STARS.slice(0, Math.max(0, Math.min(count, DEFAULT_STARS.length))),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {stars.map(star => (
        <span
          key={star.id}
          className="ambient-star absolute rounded-full bg-accent/70 shadow-[0_0_8px_2px_rgb(100_210_210_/_0.45)]"
          style={
            {
              left: `${star.leftPercent}%`,
              top: `${star.topPercent}%`,
              width: `${star.sizePx}px`,
              height: `${star.sizePx}px`,
              '--twinkle-duration': `${star.durationSec}s`,
              '--twinkle-delay': `${star.delaySec}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
