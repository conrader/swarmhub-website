import { useEffect, useState } from 'react';

/** Seconds since the component appeared, standing still while paused. */
export function useDemoClock(paused = false): number {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [paused]);
  return seconds;
}

export function formatDuration(total: number): string {
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m`;
  return minutes > 0 ? `${minutes}m ${String(total % 60).padStart(2, '0')}s` : `${total}s`;
}
