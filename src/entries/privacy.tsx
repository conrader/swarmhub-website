import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { PrivacyPage } from '@/pages/PrivacyPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="privacy">
      <PrivacyPage />
    </PageShell>
  </StrictMode>,
);
