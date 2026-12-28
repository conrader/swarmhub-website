import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Server,
  Smartphone,
  Star,
  Terminal,
} from 'lucide-react';
import { AppleIcon, DownloadButton } from '@/components/layout';
import { Magnet } from '@/components/reactbits';
import { useReleases } from '@/lib/releases';
import { useTheme } from '@/lib/theme';
import { trackDownload } from '@/lib/stats';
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

export function useCopyText(text: string) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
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
      className={`overflow-hidden rounded-[20px] border border-line bg-card ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-sm)' }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
          <Terminal className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
          {label}
        </span>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? `Copied ${label}` : `Copy ${label}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-3 py-1 text-xs font-medium text-ink transition-colors hover:bg-card-hover"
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
      <pre className="overflow-x-auto bg-frame-inset/70 px-4 py-3.5 text-xs leading-relaxed text-ink sm:text-[13px]">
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
      className={`group inline-flex max-w-full items-center gap-2.5 rounded-full border border-line-strong bg-card px-4 py-2 text-left font-mono text-xs text-ink transition-colors hover:border-line-strong hover:bg-card-hover ${className}`}
    >
      <span className="select-none text-muted" aria-hidden="true">
        $
      </span>
      <code className="truncate text-ink-secondary">{HOMEBREW_COMMAND}</code>
      <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-elevated px-2.5 py-0.5 font-sans text-[11px] font-medium text-ink">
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
  label = 'Star on GitHub',
}: {
  className?: string;
  withMagnet?: boolean;
  label?: string;
}) {
  const { stars } = useReleases();

  const link = (
    <a
      href="https://github.com/conrader/swarmhub"
      className={`btn-pill-glass inline-flex items-center gap-2 px-5 py-3 text-sm ${className}`}
    >
      <GitHubIcon className="h-4 w-4 text-ink" />
      <span>{label}</span>
      {stars && (
        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-elevated/80 px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
          <Star className="h-3 w-3 text-amber" aria-hidden="true" />
          {stars.replace(/\s+stars?$/i, '')}
        </span>
      )}
    </a>
  );

  return withMagnet ? <Magnet maxPull={5}>{link}</Magnet> : link;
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
    <figure className="overflow-hidden rounded-[20px] border border-line bg-card p-5 sm:p-6">
      <div className="overflow-x-auto">
        <img
          src={src}
          alt={alt}
          decoding="async"
          className="mx-auto h-auto w-full max-w-4xl"
        />
      </div>
      {caption && (
        <figcaption className="mt-4 text-center text-xs text-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * 4-card Matte Pastel Color-Block Download & Install Grid.
 * Every pastel surface is paired with crisp #141414 ink for high WCAG contrast.
 */
export function ColorBlockDownloadGrid() {
  const { downloadUrl, version } = useReleases();
  const { copied, copy } = useCopyText(HOMEBREW_COMMAND);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* 1. macOS App (.dmg) — Lavender #d6adf2 */}
      <article
        className="pastel-card-surface flex min-w-0 flex-col justify-between rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-1"
        style={{ backgroundColor: 'var(--sh-pastel-lavender)' }}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white">
              <AppleIcon className="h-4 w-4" />
            </span>
            <span className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
              {version}
            </span>
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#141414]">
            macOS App (.dmg)
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#141414]/85">
            Universal Apple Silicon &amp; Intel build for macOS 14+. Signed with
            Developer ID and notarized by Apple.
          </p>
        </div>

        <div className="mt-6 pt-2">
          <a
            href={downloadUrl}
            data-download=""
            onClick={() => trackDownload(version)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
          >
            <AppleIcon className="h-4 w-4" />
            <span data-download-label="">Download .dmg</span>
          </a>
        </div>
      </article>

      {/* 2. Homebrew Cask — Mint #61c985 */}
      <article
        className="pastel-card-surface flex min-w-0 flex-col justify-between rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-1"
        style={{ backgroundColor: 'var(--sh-pastel-mint)' }}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
              1-line CLI
            </span>
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#141414]">
            Homebrew Cask
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#141414]/85">
            Install and keep SwarmHub updated from Terminal with a single
            Homebrew command.
          </p>
          <div className="mt-3 overflow-hidden rounded-xl border border-[#141414]/14 bg-[#141414]/10 px-3 py-2 font-mono text-[11px] text-[#141414]">
            <code className="block truncate">{HOMEBREW_COMMAND}</code>
          </div>
        </div>

        <div className="mt-5 pt-1">
          <button
            type="button"
            onClick={copy}
            aria-label={
              copied
                ? 'Homebrew command copied'
                : 'Copy Homebrew install command'
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#61c985]" aria-hidden="true" />
                <span>Copied command</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy brew install</span>
              </>
            )}
          </button>
          <span className="sr-only" aria-live="polite">
            {copied ? 'Homebrew command copied to clipboard' : ''}
          </span>
        </div>
      </article>

      {/* 3. Linux SSH Host — Warm Gold #e3b866 */}
      <article
        className="pastel-card-surface flex min-w-0 flex-col justify-between rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-1"
        style={{ backgroundColor: 'var(--sh-pastel-gold)' }}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white">
              <Server className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
              Linux · musl
            </span>
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#141414]">
            Linux SSH Host
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#141414]/85">
            Run headless{' '}
            <code className="rounded bg-[#141414]/10 px-1 py-0.5 text-xs font-semibold text-[#141414]">
              swarmhub-herdr
            </code>{' '}
            static musl binaries on always-on Linux or Mac SSH servers.
          </p>
        </div>

        <div className="mt-6 pt-2">
          <a
            href="/setup/#connect"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
          >
            <span>Server setup guide</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </article>

      {/* 4. iPhone Companion — Sky #74b9ff */}
      <article
        className="pastel-card-surface flex min-w-0 flex-col justify-between rounded-[20px] p-6 transition-transform duration-200 hover:-translate-y-1"
        style={{ backgroundColor: 'var(--sh-pastel-sky)' }}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] text-white">
              <Smartphone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
              iOS 18+
            </span>
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#141414]">
            iPhone Companion
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#141414]/85">
            Monitor bots, track Fleet Todos, approve Needs Attention cards, and
            chat over Tailscale from anywhere. Built with Xcode for now; not on
            the App Store or TestFlight yet.
          </p>
        </div>

        <div className="mt-6 pt-2">
          <a
            href="/setup/#iphone"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
          >
            <span>Install and pair</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </div>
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
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-22"
    >
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
          $0 · Free forever · MIT open source
        </p>
        <h2
          id="download-heading"
          className="text-section-heading mt-3 text-ink"
        >
          Install SwarmHub everywhere you work.
        </h2>
        <p className="mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
          Bring your existing Claude Code, Codex, Antigravity CLI, or OpenCode
          subscriptions. Zero SwarmHub subscription fee, zero token markup.
        </p>
      </div>

      <ColorBlockDownloadGrid />

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[20px] border border-line bg-card px-5 py-4 sm:flex-row">
        <div className="text-center sm:text-left">
          <p
            data-release-detail=""
            className="font-mono text-xs text-ink-secondary"
          >
            {detail}
          </p>
          {showInstallInstructions && (
            <p className="mt-1 text-xs text-muted">
              <span data-install-instructions="">{installInstructions}</span>{' '}
              <a
                href={releaseNotesUrl}
                data-release-notes=""
                className="font-medium text-accent hover:underline"
              >
                Release notes ({version})
              </a>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={secondaryHref}
            className="btn-pill-glass inline-flex items-center justify-center px-4 py-2 text-xs font-medium"
          >
            {secondaryLabel}
          </a>
          <DownloadButton variant="compact" label={`Download ${version}`} />
        </div>
      </div>
    </section>
  );
}
