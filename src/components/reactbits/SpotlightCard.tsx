import { type MouseEvent, type ReactNode, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
  spotlightSize?: number;
}

/**
 * Tactile 20px-radius card calibrated for Warm Charcoal (#212121) and Light (#ffffff).
 * Subtle neutral cursor sheen; disables dynamic tracking under prefers-reduced-motion.
 */
export function SpotlightCard({
  children,
  className = '',
  as: Tag = 'div',
  spotlightSize = 320,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !prefersReducedMotion && setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={`group relative overflow-hidden rounded-[20px] border border-line bg-card transition-colors duration-200 hover:border-line-strong ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-sm)' }}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: visible ? 1 : 0,
            background: `radial-gradient(${spotlightSize}px circle at ${position.x}px ${position.y}px, var(--sh-spotlight), transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
}
