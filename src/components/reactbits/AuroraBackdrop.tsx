import type { ReactNode } from 'react';

export interface AuroraBackdropProps {
  className?: string;
  children?: ReactNode;
  showGrid?: boolean;
}

/**
 * Clean architectural masked dot-grid backdrop inspired by OpenBot.
 * Understated monochrome texture on #1a1a1a / #f5f5f6 with zero neon glow.
 */
export function AuroraBackdrop({
  className = '',
  children,
  showGrid = true,
}: AuroraBackdropProps) {
  return (
    <div className={`relative overflow-x-clip ${className}`}>
      {showGrid && (
        <div
          aria-hidden="true"
          className="dot-grid-masked pointer-events-none absolute inset-0 -z-10 select-none"
        />
      )}
      {children}
    </div>
  );
}
