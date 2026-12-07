import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export interface StarBorderProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  roundedClassName?: string;
  disabled?: boolean;
}

/**
 * Subtle animated hairline border glow for primary CTA buttons.
 * Respects prefers-reduced-motion with a crisp static accent hairline.
 */
export function StarBorder({
  children,
  className = '',
  innerClassName = '',
  roundedClassName = 'rounded-xl',
  disabled = false,
}: StarBorderProps) {
  const prefersReducedMotion = useReducedMotion();
  const animate = !disabled && !prefersReducedMotion;

  return (
    <div
      className={`relative inline-flex overflow-hidden p-[1px] ${roundedClassName} ${className}`}
      style={{
        backgroundColor: 'var(--sh-accent-border)',
      }}
    >
      {animate && (
        <span
          aria-hidden="true"
          className="sh-star-border-ring pointer-events-none absolute -inset-[120%] opacity-85"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 265deg, var(--sh-accent) 315deg, rgba(255,255,255,0.85) 340deg, transparent 360deg)',
          }}
        />
      )}
      <div
        className={`relative z-10 inline-flex w-full items-center justify-center ${roundedClassName} ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
