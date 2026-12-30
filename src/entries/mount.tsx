import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import type { NavRouteId } from '@/components/layout';
import { AppRoot } from './AppRoot';

/** Hydrates the prerendered page; on the dev server, where the root is empty, renders it afresh. */
export function mount(route: NavRouteId, page: ReactNode): void {
  const container = document.getElementById('root')!;
  const app = <AppRoot route={route}>{page}</AppRoot>;
  if (container.firstElementChild) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}
