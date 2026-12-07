import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export interface AuroraBackdropProps {
  className?: string;
  children?: ReactNode;
  showGrid?: boolean;
}

/**
 * Subtle atmospheric gradient + hairline grid for hero backdrops.
 * Low opacity (0.18 dark / 0.08 light) with static fallback under prefers-reduced-motion.
 */
export function AuroraBackdrop({
  className = '',
  children,
  showGrid = true,
}: AuroraBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden"
      >
        {showGrid && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--sh-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--sh-grid-line) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
              maskImage:
                'radial-gradient(ellipse 80% 70% at 50% 0%, #000 35%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 50% 0%, #000 35%, transparent 100%)',
            }}
          />
        )}

        {/* Primary atmospheric wash */}
        <div
          className={`absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.08] blur-[110px] dark:opacity-[0.18] ${
            prefersReducedMotion ? '' : 'sh-aurora-blob'
          }`}
          style={{
            background:
              'radial-gradient(circle at 35% 40%, #5b93ff 0%, rgba(62, 207, 142, 0.45) 48%, transparent 74%)',
          }}
        />

        {/* Secondary subtle side glow */}
        <div
          className="absolute -top-16 right-[10%] h-[280px] w-[420px] rounded-full opacity-[0.05] blur-[96px] dark:opacity-[0.11]"
          style={{
            background:
              'radial-gradient(circle, rgba(91, 147, 255, 0.75) 0%, transparent 72%)',
          }}
        />
      </div>
      {children}
    </div>
  );
}
