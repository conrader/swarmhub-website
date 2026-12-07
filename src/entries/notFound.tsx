import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { NotFoundPage } from '@/pages/NotFoundPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="not-found">
      <NotFoundPage />
    </PageShell>
  </StrictMode>,
);
