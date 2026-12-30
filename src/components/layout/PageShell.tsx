import { type ReactNode, useEffect, useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from '@/lib/theme';
import { ReleasesProvider, useReleases } from '@/lib/releases';
import { trackPageview } from '@/lib/stats';
import { SiteHeader, type NavRouteId } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

export interface PageShellProps {
  activeRoute: NavRouteId;
  children: ReactNode;
  mainClassName?: string;
}

function PageviewBeacon() {
  const { version, loading } = useReleases();
  const sentRef = useRef(false);
  const versionRef = useRef(version);
  versionRef.current = version;

  useEffect(() => {
    // Until the lookup ends, `version` is only the built-in fallback.
    if (loading || sentRef.current) return;
    sentRef.current = true;
    trackPageview(version);
  }, [loading, version]);

  useEffect(() => {
    // Flush once on quick navigation away so early exits are still counted.
    const flush = () => {
      if (sentRef.current) return;
      sentRef.current = true;
      trackPageview(versionRef.current);
    };
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, []);

  return null;
}

/**
 * Shared application shell wrapping ThemeProvider, ReleasesProvider,
 * MotionConfig (prefers-reduced-motion), cookieless pageview beacon,
 * sticky SiteHeader, main#main landmark, and SiteFooter.
 */
export function PageShell({
  activeRoute,
  children,
  mainClassName = '',
}: PageShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ReleasesProvider>
          <PageviewBeacon />
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <div className="flex min-h-dvh flex-col bg-canvas text-ink">
            <SiteHeader activeRoute={activeRoute} />
            <main id="main" className={`flex-1 ${mainClassName}`}>
              {children}
            </main>
            <SiteFooter />
          </div>
        </ReleasesProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
