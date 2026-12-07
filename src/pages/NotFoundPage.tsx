import { ArrowLeft, BookOpen, Compass, Layers } from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import { AuroraBackdrop } from '@/components/reactbits';
import { useReleases } from '@/lib/releases';

export function NotFoundPage() {
  const { version } = useReleases();

  return (
    <AuroraBackdrop>
      <section className="mx-auto max-w-2xl px-4 py-20 sm:px-6 sm:py-28">
        <div
          className="rounded-3xl border border-line-strong bg-surface p-8 sm:p-10"
          style={{ boxShadow: 'var(--sh-shadow-md)' }}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            404 · Not found
          </span>
          <h1 className="text-display mt-5 text-3xl text-ink sm:text-4xl">
            Page not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            The page you requested does not exist on{' '}
            <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
              swarmhub.org
            </code>
            . Jump back to the overview, explore features, or grab the latest
            Mac release ({version}).
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to SwarmHub
            </a>
            <DownloadButton
              variant="secondary"
              label={`Download ${version}`}
            />
          </div>

          <div className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
            <a
              href="/features/"
              className="group flex items-start gap-3 rounded-xl border border-line bg-card p-3.5 transition-colors hover:border-line-strong hover:bg-card-hover"
            >
              <Layers
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">Features</p>
                <p className="mt-0.5 text-xs text-muted">
                  Browser Box, Fleet Todos, parallel helpers &amp; releases.
                </p>
              </div>
            </a>
            <a
              href="/setup/"
              className="group flex items-start gap-3 rounded-xl border border-line bg-card p-3.5 transition-colors hover:border-line-strong hover:bg-card-hover"
            >
              <BookOpen
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">Setup guide</p>
                <p className="mt-0.5 text-xs text-muted">
                  Homebrew install, SSH servers, Browser Box &amp; iPhone.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </AuroraBackdrop>
  );
}
