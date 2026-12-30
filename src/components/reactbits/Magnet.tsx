import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';

export interface MagnetProps {
  children: ReactNode;
  className?: string;
  /** Maximum pull distance in pixels (default: 6px for subtle desktop tactility). */
  maxPull?: number;
  disabled?: boolean;
}

/**
 * Subtle desktop-only magnetic hover pull (6px max).
 * Automatically disabled on coarse/touch pointers and under prefers-reduced-motion.
 */
export function Magnet({
  children,
  className = '',
  maxPull = 6,
  disabled = false,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  const springX = useSpring(0, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(0, { stiffness: 320, damping: 24, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: coarse)');
    setIsCoarsePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsCoarsePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const active = !disabled && !prefersReducedMotion && !isCoarsePointer;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    springX.set(Math.max(-maxPull, Math.min(maxPull, relX * maxPull * 2)));
    springY.set(Math.max(-maxPull, Math.min(maxPull, relY * maxPull * 2)));
  };

  const handleMouseLeave = () => {
    springX.set(0);
    springY.set(0);
  };

  if (!active) {
    return <div className={`inline-flex ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-flex ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
