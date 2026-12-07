import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell, DownloadButton } from '@/components/layout';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="not-found">
      <section className="mx-auto max-w-xl px-4 py-24 sm:px-6">
        <p className="font-mono text-xs font-medium text-accent">404</p>
        <h1 className="text-display mt-2 text-3xl text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-muted">
          The page you requested does not exist on swarmhub.org.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="/"
            className="inline-flex items-center rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Back to SwarmHub
          </a>
          <a
            href="/setup/"
            className="inline-flex items-center rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card-hover"
          >
            Setup guide
          </a>
          <DownloadButton
            variant="secondary"
            label="Latest release"
            showIcon={false}
          />
        </div>
      </section>
    </PageShell>
  </StrictMode>,
);
