import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { BlurText } from '@/components/reactbits';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="setup">
      <section id="install" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <BlurText
          as="h1"
          text="Setup"
          className="text-display text-3xl text-ink sm:text-4xl"
        />
        <p className="mt-4 max-w-2xl text-muted">
          Install SwarmHub on macOS 14+, choose where your bots run, and send your first task.
        </p>
      </section>
    </PageShell>
  </StrictMode>,
);
