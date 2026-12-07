import { useTheme } from '@/lib/theme';
import { useReleases } from '@/lib/releases';

export function SiteFooter() {
  const { theme } = useTheme();
  const { releaseNotesUrl, version } = useReleases();

  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Open Source note */}
          <div className="space-y-3">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink"
            >
              <img
                src={theme === 'light' ? '/assets/icon-light.svg' : '/assets/icon-dark.svg'}
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
              />
              <span>SwarmHub</span>
            </a>
            <p className="text-xs leading-relaxed text-muted">
              Open-source native Mac &amp; iPhone app for AI agent teams. Free forever under the{' '}
              <a
                href="https://github.com/conrader/swarmhub/blob/main/LICENSE"
                className="text-ink-secondary underline decoration-line-strong hover:text-ink"
              >
                MIT license
              </a>
              .
            </p>
            <p className="font-mono text-[11px] text-subtle">
              Latest stable:{' '}
              <a
                href={releaseNotesUrl}
                data-release-notes=""
                className="text-muted underline decoration-line hover:text-ink"
              >
                {version}
              </a>
            </p>
          </div>

          {/* Product */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Product
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a href="/features/" className="hover:text-ink">
                  Features
                </a>
              </li>
              <li>
                <a href="/features/#browser-box" className="hover:text-ink">
                  Browser Box
                </a>
              </li>
              <li>
                <a href="/setup/" className="hover:text-ink">
                  Setup guide
                </a>
              </li>
              <li>
                <a href="/vs/grok-bot/" className="hover:text-ink">
                  SwarmHub vs Grok Bot
                </a>
              </li>
            </ul>
          </div>

          {/* Documentation */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Documentation
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href="https://github.com/conrader/swarmhub/blob/main/docs/guide.md"
                  className="hover:text-ink"
                >
                  User guide
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/conrader/swarmhub/blob/main/docs/architecture.md"
                  className="hover:text-ink"
                >
                  Architecture
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/conrader/swarmhub/blob/main/docs/approvals.md"
                  className="hover:text-ink"
                >
                  Approvals &amp; autonomy
                </a>
              </li>
              <li>
                <a
                  href={releaseNotesUrl}
                  data-release-notes=""
                  className="hover:text-ink"
                >
                  Releases
                </a>
              </li>
            </ul>
          </div>

          {/* Community & Privacy */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Open Source &amp; Privacy
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <a
                  href="https://github.com/conrader/swarmhub"
                  className="hover:text-ink"
                >
                  GitHub repository
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/conrader/swarmhub/issues"
                  className="hover:text-ink"
                >
                  Issues &amp; feedback
                </a>
              </li>
              <li>
                <a href="/#open-source" className="hover:text-ink">
                  Cookieless privacy &amp; stats
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/conrader/swarmhub/blob/main/LICENSE"
                  className="hover:text-ink"
                >
                  MIT license
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>
            SwarmHub · MIT Open Source · Avatars inspired by{' '}
            <a
              href="https://github.com/Jakubantalik/Libraries.dev"
              className="text-muted underline decoration-line hover:text-ink"
            >
              Libraries.dev
            </a>
          </p>
          <p>Zero cookies · Cookieless SwarmHub stats · Respects Do Not Track</p>
        </div>
      </div>
    </footer>
  );
}
