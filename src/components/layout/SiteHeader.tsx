import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Star, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { useReleases } from '@/lib/releases';
import { DownloadButton } from './DownloadButton';

export type NavRouteId =
  | 'home'
  | 'features'
  | 'setup'
  | 'vs-grok-bot'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface SiteHeaderProps {
  activeRoute: NavRouteId;
}

interface NavLinkItem {
  id: NavRouteId | 'github';
  label: string;
  href: string;
  external?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'features', label: 'Features', href: '/features/' },
  { id: 'setup', label: 'Setup', href: '/setup/' },
  { id: 'vs-grok-bot', label: 'vs Grok Bot', href: '/vs/grok-bot/' },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/conrader/swarmhub',
    external: true,
  },
];

export function SiteHeader({ activeRoute }: SiteHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { version, releaseNotesUrl, stars } = useReleases();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-3 z-40 px-4 sm:top-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="chrome-pill flex h-13 items-center justify-between gap-2 rounded-full px-3 sm:h-14 sm:px-4">
          {/* Left: Brand + compact version link */}
          <div className="flex items-center gap-2">
            <a
              href="/"
              aria-label="SwarmHub home"
              className="inline-flex items-center gap-2 rounded-full px-1.5 py-1 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-85"
            >
              <img
                src={
                  theme === 'light'
                    ? '/assets/icon-light.svg'
                    : '/assets/icon-dark.svg'
                }
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px]"
              />
              <span>SwarmHub</span>
            </a>

            <a
              href={releaseNotesUrl}
              data-release-notes=""
              data-version=""
              className="font-mono-tabular hidden rounded-full border border-line bg-elevated/80 px-2 py-0.5 text-[10px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink lg:inline-flex"
              title="View release notes on GitHub"
            >
              {version}
            </a>
          </div>

          {/* Center: Clean nav links inside the floating pill */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = item.id === activeRoute;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-card-hover text-ink'
                      : 'text-muted hover:bg-card-hover/60 hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'github' && stars && (
                    <span className="font-mono-tabular inline-flex items-center gap-0.5 rounded-full bg-elevated px-1.5 py-0.5 text-[10px] text-ink-secondary">
                      <Star
                        className="h-2.5 w-2.5 text-amber"
                        aria-hidden="true"
                      />
                      {stars.replace(/\s+stars?$/i, '')}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + Download Pill + Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              aria-pressed={theme === 'light'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-elevated/80 text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <div className="hidden sm:inline-flex">
              <DownloadButton
                variant="compact"
                label="Download"
                showIcon={false}
              />
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-elevated/80 text-ink transition-colors hover:border-line-strong md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Floating Mobile Menu Sheet */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="chrome-pill mt-2.5 rounded-[24px] p-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <a
                href="/"
                aria-current={activeRoute === 'home' ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  activeRoute === 'home'
                    ? 'bg-card-hover text-ink'
                    : 'text-muted hover:bg-card-hover/60 hover:text-ink'
                }`}
              >
                Overview
              </a>
              {NAV_LINKS.map((item) => {
                const isActive = item.id === activeRoute;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-card-hover text-ink'
                        : 'text-muted hover:bg-card-hover/60 hover:text-ink'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.id === 'github' && stars && (
                      <span className="font-mono text-xs text-subtle">
                        {stars}
                      </span>
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="mt-3 border-t border-line pt-3">
              <DownloadButton
                variant="primary"
                label="Download for Mac"
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
