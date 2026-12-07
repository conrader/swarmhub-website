import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface PillNavItem {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
}

export interface PillNavProps {
  items: PillNavItem[];
  activeId: string;
  onSelect?: (id: string) => void;
  layoutId?: string;
  ariaLabel?: string;
  className?: string;
  size?: 'sm' | 'md';
}

/**
 * Sliding layoutId active pill segmented control / navigation bar.
 * Supports both anchor links (href) and interactive buttons (onSelect).
 */
export function PillNav({
  items,
  activeId,
  onSelect,
  layoutId = 'pill-nav-indicator',
  ariaLabel = 'Navigation',
  className = '',
  size = 'md',
}: PillNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const paddingClass =
    size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <div
      role={onSelect ? 'tablist' : undefined}
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-0.5 rounded-xl border border-line bg-surface/80 p-1 backdrop-blur-sm ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === activeId;
        const sharedClass = `relative inline-flex items-center gap-1.5 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-2 ${paddingClass} ${
          isActive
            ? 'text-ink'
            : 'text-muted hover:text-ink'
        }`;

        const pillIndicator = isActive ? (
          prefersReducedMotion ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-0 rounded-lg border border-line-strong bg-card"
              style={{ boxShadow: 'var(--sh-shadow-sm)' }}
            />
          ) : (
            <motion.span
              layoutId={layoutId}
              aria-hidden="true"
              className="absolute inset-0 -z-0 rounded-lg border border-line-strong bg-card"
              style={{ boxShadow: 'var(--sh-shadow-sm)' }}
              transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            />
          )
        ) : null;

        const inner = (
          <>
            {pillIndicator}
            <span className="relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap">
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] leading-none text-accent">
                  {item.badge}
                </span>
              )}
            </span>
          </>
        );

        if (item.href && !onSelect) {
          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={sharedClass}
            >
              {inner}
            </a>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect?.(item.id)}
            className={sharedClass}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}
