import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { SetupPage } from '@/pages/SetupPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="setup">
      <SetupPage />
    </PageShell>
  </StrictMode>,
);
