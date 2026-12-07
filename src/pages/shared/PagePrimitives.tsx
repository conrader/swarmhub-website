import { useState } from 'react';
import { Check, Copy, Star, Terminal } from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import { Magnet } from '@/components/reactbits';
import { useReleases } from '@/lib/releases';
import { useTheme } from '@/lib/theme';
import { HOMEBREW_COMMAND, type RuntimeId } from '@/data/features';

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function RuntimeIcon({
  id,
  className = 'h-5 w-5',
}: {
  id: RuntimeId;
  className?: string;
}) {
  if (id === 'codex') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="m8 10 3 2.5L8 15m5 0h3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'claude') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3.5v17M4.6 7.8l14.8 8.4M19.4 7.8 4.6 16.2"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'antigravity') {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.8c1 4.8 4.4 8.2 9.2 9.2-4.8 1-8.2 4.4-9.2 9.2-1-4.8-4.4-8.2-9.2-9.2 4.8-1 8.2-4.4 9.2-9.2Z"
        />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="2.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path fill="currentColor" d="M4.5 5.5h6.8v13H4.5z" />
    </svg>
  );
}

function useCopyText(text: string) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return { copied, copy };
}

export function CopyCodeCard({
  label,
  code,
  className = '',
}: {
  label: string;
  code: string;
  className?: string;
}) {
  const { copied, copy } = useCopyText(code);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-line-strong bg-surface ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-sm)' }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
          <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? `Copied ${label}` : `Copy ${label}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-card px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:bg-card-hover"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span className="text-sage">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-3.5 py-3 text-xs leading-relaxed text-ink sm:text-[13px]">
        <code>{code}</code>
      </pre>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Command copied to clipboard' : ''}
      </span>
    </div>
  );
}

export function HomebrewChip({ className = '' }: { className?: string }) {
  const { copied, copy } = useCopyText(HOMEBREW_COMMAND);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={
        copied
          ? 'Homebrew install command copied'
          : 'Copy Homebrew install command'
      }
      className={`group inline-flex max-w-full items-center gap-2.5 rounded-xl border border-line-strong bg-surface px-3.5 py-2 text-left font-mono text-xs text-ink transition-colors hover:border-accent-border hover:bg-card ${className}`}
    >
      <span className="select-none text-accent" aria-hidden="true">
        $
      </span>
      <code className="truncate text-ink-secondary">{HOMEBREW_COMMAND}</code>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-card px-2 py-0.5 font-sans text-[11px] font-medium text-ink">
        {copied ? (
          <>
            <Check className="h-3 w-3 text-sage" aria-hidden="true" />
            <span className="text-sage">Copied</span>
          </>
        ) : (
          <>
            <Copy
              className="h-3 w-3 text-muted transition-colors group-hover:text-ink"
              aria-hidden="true"
            />
            <span>Copy</span>
          </>
        )}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Homebrew command copied to clipboard' : ''}
      </span>
    </button>
  );
}

export function GitHubStarLink({
  className = '',
  withMagnet = false,
}: {
  className?: string;
  withMagnet?: boolean;
}) {
  const { stars } = useReleases();

  const link = (
    <a
      href="https://github.com/conrader/swarmhub"
      className={`inline-flex items-center gap-2 rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card-hover ${className}`}
    >
      <GitHubIcon className="h-4 w-4 text-ink" />
      <span>Star on GitHub</span>
      {stars && (
        <span className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-xs text-ink-secondary">
          <Star className="h-3 w-3 text-amber" aria-hidden="true" />
          {stars}
        </span>
      )}
    </a>
  );

  return withMagnet ? <Magnet maxPull={6}>{link}</Magnet> : link;
}

export function ThemeDiagram({
  name,
  alt,
  caption,
}: {
  name: 'overview' | 'bots-and-helpers';
  alt: string;
  caption?: string;
}) {
  const { theme } = useTheme();
  const src = `/assets/diagrams/${name}-${theme}.svg`;

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="overflow-x-auto">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-4xl"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center text-xs text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function DownloadBand({
  secondaryHref = '/setup/',
  secondaryLabel = 'Setup guide',
  showInstallInstructions = true,
}: {
  secondaryHref?: string;
  secondaryLabel?: string;
  showInstallInstructions?: boolean;
}) {
  const { detail, installInstructions, releaseNotesUrl, version } =
    useReleases();

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface p-6 sm:p-10"
        style={{ boxShadow: 'var(--sh-shadow-md)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-64 w-80 rounded-full opacity-[0.09] blur-[90px] dark:opacity-[0.16]"
          style={{
            background:
              'radial-gradient(circle, #5b93ff 0%, rgba(62, 207, 142, 0.5) 60%, transparent 75%)',
          }}
        />
        <div className="relative z-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
                $0 · Free forever
              </span>
              <span className="inline-flex items-center rounded-full border border-line-strong bg-card px-3 py-1 text-xs font-medium text-ink-secondary">
                MIT open source
              </span>
            </div>
            <h2
              id="download-heading"
              className="text-heading text-2xl text-ink sm:text-3xl"
            >
              Download SwarmHub for Mac
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              Use your own login or API key for Claude Code, Codex, Antigravity
              CLI (beta), or OpenCode. Your provider handles billing—SwarmHub
              charges no subscription fee and no token markup.
            </p>
            <p
              data-release-detail=""
              className="mt-4 font-mono text-xs text-ink-secondary"
            >
              {detail}
            </p>
            {showInstallInstructions && (
              <p className="mt-1.5 text-xs text-muted">
                <span data-install-instructions="">{installInstructions}</span>{' '}
                Signed with Developer ID and notarized by Apple.{' '}
                <a
                  href={releaseNotesUrl}
                  data-release-notes=""
                  className="font-medium text-accent underline decoration-accent/40 hover:decoration-accent"
                >
                  Release notes ({version})
                </a>
                .
              </p>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <DownloadButton variant="primary" />
              <a
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card-hover"
              >
                {secondaryLabel}
              </a>
            </div>
            <CopyCodeCard
              label="Install with Homebrew"
              code={HOMEBREW_COMMAND}
            />
            <div className="flex flex-wrap items-center gap-3">
              <GitHubStarLink className="w-full justify-center sm:w-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
