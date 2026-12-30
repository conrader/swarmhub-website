import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { LATEST_SHIPPED_VERSION } from '@/data/releases';

// Faithful TypeScript port of dist/app.js lines 150–259
export const LATEST_RELEASE_PAGE =
  'https://github.com/conrader/swarmhub/releases/latest';
export const LATEST_RELEASE_API =
  'https://api.github.com/repos/conrader/swarmhub/releases/latest';
export const GITHUB_STARS_API =
  'https://img.shields.io/github/stars/conrader/swarmhub.json';

/** Shown until GitHub answers, and when it does not. */
export const DEFAULT_VERSION = LATEST_SHIPPED_VERSION;
export const DEFAULT_DETAIL = 'macOS 14+ · Latest stable release on GitHub';
export const DEFAULT_INSTALL_INSTRUCTIONS =
  'Open the DMG or unzip the download, move SwarmHub to Applications, and launch the app.';

interface GitHubAsset {
  name: string;
  state: string;
  browser_download_url: string;
  size?: number;
}

interface GitHubRelease {
  draft?: boolean;
  prerelease?: boolean;
  tag_name?: string;
  assets?: GitHubAsset[];
}

export interface ReleasesState {
  downloadUrl: string;
  releaseNotesUrl: string;
  version: string;
  detail: string;
  installInstructions: string;
  stars: string | null;
  starCount: string | null;
  loading: boolean;
}

const INITIAL_STATE: ReleasesState = {
  downloadUrl: LATEST_RELEASE_PAGE,
  releaseNotesUrl: LATEST_RELEASE_PAGE,
  version: DEFAULT_VERSION,
  detail: DEFAULT_DETAIL,
  installInstructions: DEFAULT_INSTALL_INSTRUCTIONS,
  stars: null,
  starCount: null,
  loading: true,
};

function hasArm(name: string): boolean {
  return /(?:^|[-_. ])(?:arm64|aarch64)(?:[-_. ]|$)/i.test(name);
}

function hasIntel(name: string): boolean {
  return /(?:^|[-_. ])(?:x64|x86[_-]64|amd64|intel)(?:[-_. ]|$)/i.test(name);
}

function isValidMacInstaller(asset: GitHubAsset, tagName: string): boolean {
  if (
    asset.state !== 'uploaded' ||
    !/^SwarmHub(?:[-_. ].*)?\.(dmg|zip)$/i.test(asset.name)
  ) {
    return false;
  }
  if (/(?:^|[-_. ])(?:windows|win32|win64|linux)(?:[-_. ]|$)/i.test(asset.name)) {
    return false;
  }
  if (hasIntel(asset.name) && !hasArm(asset.name) && !/universal/i.test(asset.name)) {
    return false;
  }
  try {
    const url = new URL(asset.browser_download_url);
    return (
      url.origin === 'https://github.com' &&
      !url.username &&
      !url.password &&
      url.pathname.startsWith(
        '/conrader/swarmhub/releases/download/' +
          encodeURIComponent(tagName) +
          '/',
      )
    );
  } catch {
    return false;
  }
}

function rankAsset(asset: GitHubAsset): number {
  return (
    (/\.dmg$/i.test(asset.name) ? 0 : 2) +
    (/arm64|aarch64|universal/i.test(asset.name) ? 0 : 1)
  );
}

export function updateDownloadMetadata(url: string, version?: string): void {
  if (typeof document === 'undefined') return;
  document
    .querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
    .forEach((script) => {
      try {
        const raw = script.textContent;
        if (!raw) return;
        const data = JSON.parse(raw) as Record<string, unknown>;
        const items: unknown[] = Array.isArray(data['@graph'])
          ? (data['@graph'] as unknown[])
          : [data];

        const updateItem = (node: unknown) => {
          if (!node || typeof node !== 'object') return;
          const record = node as Record<string, unknown>;
          if (record['@type'] === 'SoftwareApplication') {
            record.downloadUrl = url;
            // Without an answer from GitHub, the version from the build stays.
            if (version) record.softwareVersion = version.replace(/^v/, '');
          }
          if (record.about) {
            if (Array.isArray(record.about)) {
              record.about.forEach(updateItem);
            } else {
              updateItem(record.about);
            }
          }
        };

        items.forEach(updateItem);
        script.textContent = JSON.stringify(data);
      } catch {
        // Ignore malformed JSON-LD blocks
      }
    });
}

async function fetchStars(): Promise<{ stars: string; starCount: string } | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(GITHUB_STARS_API, {
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const json = (await response.json()) as { message?: unknown };
    const count = json.message;
    // Shields abbreviates larger counts (e.g. "1.2k") and can return an error message.
    if (typeof count !== 'string' || !/^\d+(?:\.\d+)?[kmb]?$/i.test(count)) {
      return null;
    }
    const label = count + (count === '1' ? ' star' : ' stars');
    return { stars: label, starCount: count };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

const ReleasesContext = createContext<ReleasesState>(INITIAL_STATE);

export function ReleasesProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [state, setState] = useState<ReleasesState>(INITIAL_STATE);
  const mountedRef = useRef(true);

  const resolveDownload = useCallback(async () => {
    updateDownloadMetadata(LATEST_RELEASE_PAGE);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6000);

    try {
      const response = await fetch(LATEST_RELEASE_API, {
        signal: controller.signal,
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!response.ok) {
        if (mountedRef.current) {
          setState((prev) => ({ ...prev, loading: false }));
        }
        return;
      }

      const release = (await response.json()) as GitHubRelease;
      if (
        release.draft ||
        release.prerelease ||
        typeof release.tag_name !== 'string'
      ) {
        if (mountedRef.current) {
          setState((prev) => ({ ...prev, loading: false }));
        }
        return;
      }

      const tagName = release.tag_name;
      const releaseNotesUrl =
        'https://github.com/conrader/swarmhub/releases/tag/' +
        encodeURIComponent(tagName);

      const assets = Array.isArray(release.assets) ? release.assets : [];
      const installers = assets
        .filter((asset) => isValidMacInstaller(asset, tagName))
        .sort((a, b) => rankAsset(a) - rankAsset(b));

      if (installers.length > 0) {
        const asset = installers[0];
        const isDMG = /\.dmg$/i.test(asset.name);
        const universal =
          /universal/i.test(asset.name) ||
          (hasIntel(asset.name) && hasArm(asset.name));
        const platform = universal
          ? 'Universal Mac'
          : hasArm(asset.name)
            ? 'Apple silicon'
            : null;
        const size =
          typeof asset.size === 'number' &&
          Number.isFinite(asset.size) &&
          asset.size > 0
            ? Math.round(asset.size / 1024 / 1024) + ' MB'
            : null;
        const detail = [
          'macOS 14+',
          platform,
          tagName,
          size,
          isDMG ? 'DMG installer' : 'ZIP download',
        ]
          .filter(Boolean)
          .join(' · ');
        const installInstructions =
          (isDMG ? 'Open the DMG' : 'Unzip the download') +
          ', move SwarmHub to Applications, and launch the app.';

        updateDownloadMetadata(asset.browser_download_url, tagName);

        if (!mountedRef.current) return;
        setState((prev) => ({
          ...prev,
          downloadUrl: asset.browser_download_url,
          releaseNotesUrl,
          version: tagName,
          detail,
          installInstructions,
          loading: false,
        }));
      } else {
        updateDownloadMetadata(LATEST_RELEASE_PAGE, tagName);
        if (!mountedRef.current) return;
        setState((prev) => ({
          ...prev,
          downloadUrl: LATEST_RELEASE_PAGE,
          releaseNotesUrl,
          version: tagName,
          detail: DEFAULT_DETAIL,
          installInstructions: DEFAULT_INSTALL_INSTRUCTIONS,
          loading: false,
        }));
      }
    } catch {
      // Fallback links remain usable
      if (mountedRef.current) {
        setState((prev) => ({ ...prev, loading: false }));
      }
    } finally {
      window.clearTimeout(timeout);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    void resolveDownload();

    let cancelled = false;
    void fetchStars().then((result) => {
      if (cancelled || !result) return;
      setState((prev) => ({
        ...prev,
        stars: result.stars,
        starCount: result.starCount,
      }));
    });

    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      void resolveDownload();
    };
    window.addEventListener('pageshow', onPageShow);

    return () => {
      mountedRef.current = false;
      cancelled = true;
      window.removeEventListener('pageshow', onPageShow);
    };
  }, [resolveDownload]);

  const value = useMemo(() => state, [state]);

  return React.createElement(ReleasesContext.Provider, { value }, children);
}

export function useReleases(): ReleasesState {
  return useContext(ReleasesContext);
}
