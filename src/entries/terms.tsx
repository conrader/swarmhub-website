import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { TermsPage } from '@/pages/TermsPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="terms">
      <TermsPage />
    </PageShell>
  </StrictMode>,
);
