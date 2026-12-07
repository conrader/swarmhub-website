import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell } from '@/components/layout';
import { BlurText } from '@/components/reactbits';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="features">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <BlurText
          as="h1"
          text="Features"
          className="text-display text-3xl text-ink sm:text-4xl"
        />
        <p className="mt-4 max-w-2xl text-muted">
          Watch a bot browse with Browser Box, review inline approvals in Needs Attention, and coordinate parallel worktree helpers.
        </p>
      </section>
    </PageShell>
  </StrictMode>,
);
