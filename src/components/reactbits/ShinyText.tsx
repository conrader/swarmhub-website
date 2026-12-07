import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}

/**
 * Subtle metallic shimmer pass for release pills and eyebrow callouts.
 * Falls back to crisp static ink under prefers-reduced-motion.
 */
export function ShinyText({
  children,
  className = '',
  disabled = false,
}: ShinyTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const animate = !disabled && !prefersReducedMotion;

  return (
    <span
      className={`${
        animate ? 'sh-shiny-text' : 'text-ink-secondary'
      } ${className}`}
    >
      {children}
    </span>
  );
}
