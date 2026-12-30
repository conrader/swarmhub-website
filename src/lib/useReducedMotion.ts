import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void): () => void {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

/**
 * Whether the visitor asks for reduced motion. Unlike the hook in `motion/react`,
 * the first client render matches the prerendered HTML (false), and the real
 * setting follows before the browser paints.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () =>
      typeof window !== 'undefined' && Boolean(window.matchMedia)
        ? window.matchMedia(QUERY).matches
        : false,
    () => false,
  );
}
