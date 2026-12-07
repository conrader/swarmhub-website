import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="home">
      <HomePage />
    </PageShell>
  </StrictMode>,
);
