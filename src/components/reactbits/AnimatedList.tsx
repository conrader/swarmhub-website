import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface AnimatedListItem {
  id: string;
  content: ReactNode;
}

export interface AnimatedListProps {
  items: AnimatedListItem[];
  className?: string;
  itemClassName?: string;
  stagger?: number;
}

/**
 * Spring list reveal for live steps, Fleet Todos, Needs Attention queue, and activity feeds.
 * Instant, non-animated rendering under prefers-reduced-motion.
 */
export function AnimatedList({
  items,
  className = 'flex flex-col gap-2',
  itemClassName = '',
  stagger = 0.04,
}: AnimatedListProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <ul className={className}>
        {items.map((item) => (
          <li key={item.id} className={itemClassName}>
            {item.content}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={className}>
      <AnimatePresence initial={false} mode="popLayout">
        {items.map((item, index) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{
              type: 'spring',
              stiffness: 420,
              damping: 32,
              delay: Math.min(index * stagger, 0.24),
            }}
            className={itemClassName}
          >
            {item.content}
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
