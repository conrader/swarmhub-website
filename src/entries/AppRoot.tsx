import { type ReactNode, StrictMode } from 'react';
import { type NavRouteId, PageShell } from '@/components/layout';

/** The one tree that both the prerender and the browser render, so that they match. */
export function AppRoot({ route, children }: { route: NavRouteId; children: ReactNode }) {
  return (
    <StrictMode>
      <PageShell activeRoute={route}>{children}</PageShell>
    </StrictMode>
  );
}
