import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { FeaturesPage } from '@/pages/FeaturesPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="features">
      <FeaturesPage />
    </PageShell>
  </StrictMode>,
);
