import { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Star, Sun, X } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { useReleases } from '@/lib/releases';
import { Magnet, PillNav, type PillNavItem } from '@/components/reactbits';
import { DownloadButton } from './DownloadButton';

export type NavRouteId = 'home' | 'features' | 'setup' | 'vs-grok-bot' | 'not-found';

export interface SiteHeaderProps {
  activeRoute: NavRouteId;
}

const NAV_ITEMS: PillNavItem[] = [
  { id: 'home', label: 'Overview', href: '/' },
  { id: 'features', label: 'Features', href: '/features/' },
  { id: 'setup', label: 'Setup', href: '/setup/' },
  { id: 'vs-grok-bot', label: 'vs Grok Bot', href: '/vs/grok-bot/' },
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
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand + Version pill */}
        <div className="flex items-center gap-2.5">
          <a
            href="/"
            aria-label="SwarmHub home"
            className="inline-flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-90"
          >
            <img
              src={theme === 'light' ? '/assets/icon-light.svg' : '/assets/icon-dark.svg'}
              alt=""
              width={24}
              height={24}
              className="h-6 w-6"
            />
            <span>SwarmHub</span>
          </a>

          <a
            href={releaseNotesUrl}
            data-release-notes=""
            data-version=""
            className="hidden rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink sm:inline-flex"
            title="View release notes on GitHub"
          >
            {version}
          </a>
        </div>

        {/* Center: Desktop PillNav */}
        <nav aria-label="Main navigation" className="hidden md:flex">
          <PillNav
            items={NAV_ITEMS}
            activeId={activeRoute}
            layoutId="site-header-nav"
            ariaLabel="Main navigation"
            size="sm"
          />
        </nav>

        {/* Right: GitHub Stars, Theme Toggle, Download CTA, Mobile Menu */}
        <div className="flex items-center gap-2">
          <Magnet maxPull={4} className="hidden lg:inline-flex">
            <a
              href="https://github.com/conrader/swarmhub"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              aria-label={stars ? `SwarmHub on GitHub (${stars})` : 'SwarmHub on GitHub'}
            >
              <Star className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span>GitHub</span>
              {stars && (
                <span className="star-count rounded bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-muted">
                  {stars}
                </span>
              )}
            </a>
          </Magnet>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            aria-pressed={theme === 'light'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden sm:inline-flex">
            <DownloadButton
              variant="compact"
              label="Download"
              withStarBorder={false}
              withMagnet={false}
            />
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-line bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeRoute;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-card text-ink'
                      : 'text-muted hover:bg-card-hover hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="https://github.com/conrader/swarmhub"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-card-hover hover:text-ink"
            >
              <span>GitHub</span>
              {stars && (
                <span className="font-mono text-xs text-subtle">{stars}</span>
              )}
            </a>
          </nav>
          <div className="mt-3 border-t border-line pt-3">
            <DownloadButton
              variant="primary"
              label="Download for Mac"
              className="w-full"
              withMagnet={false}
            />
          </div>
        </div>
      )}
    </header>
  );
}
