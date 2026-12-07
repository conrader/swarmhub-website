import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { VsGrokBotPage } from '@/pages/VsGrokBotPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="vs-grok-bot">
      <VsGrokBotPage />
    </PageShell>
  </StrictMode>,
);
