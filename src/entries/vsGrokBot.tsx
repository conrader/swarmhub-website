import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { BlurText } from '@/components/reactbits';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="vs-grok-bot">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <BlurText
          as="h1"
          text="SwarmHub vs Grok Bot"
          className="text-display text-3xl text-ink sm:text-4xl"
        />
        <p className="mt-4 max-w-2xl text-muted">
          Compare SwarmHub and Grok Bot on price, model choice, hosting, Browser Box, and approvals.
        </p>
      </section>
    </PageShell>
  </StrictMode>,
);
