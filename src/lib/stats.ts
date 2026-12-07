// Cookieless, zero-IP anonymous pageview & download counts
// Respects Do Not Track; zero cookies, storage, or PII.
// Faithful port of dist/app.js lines 276–298.

export const STATS_ENDPOINT = 'https://stats.swarmhub.org/v1/web-events';

export type WebStatEvent = 'pageview' | 'download';

declare global {
  interface Window {
    doNotTrack?: string;
  }
}

function isDoNotTrackEnabled(): boolean {
  if (typeof navigator !== 'undefined' && navigator.doNotTrack === '1') {
    return true;
  }
  if (typeof window !== 'undefined' && window.doNotTrack === '1') {
    return true;
  }
  return false;
}

function isProductionOrigin(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.protocol === 'https:' &&
    window.location.hostname === 'swarmhub.org'
  );
}

function resolveVersionString(version?: string): string {
  if (typeof version === 'string' && version.trim().length > 0) {
    return version.trim();
  }
  if (typeof document !== 'undefined') {
    const versionEl = document.querySelector('[data-version]');
    if (versionEl?.textContent) {
      return versionEl.textContent.trim();
    }
  }
  return '';
}

export function sendWebStat(eventName: WebStatEvent, version?: string): void {
  if (isDoNotTrackEnabled()) return;
  if (!isProductionOrigin()) return;

  const payload = JSON.stringify({
    path: window.location.pathname || '/',
    event: eventName,
    version: resolveVersionString(version),
  });

  fetch(STATS_ENDPOINT, {
    method: 'POST',
    credentials: 'omit',
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: payload,
  }).catch(() => {
    // Analytics failures must never disrupt UX
  });
}

export function trackPageview(version?: string): void {
  sendWebStat('pageview', version);
}

export function trackDownload(version?: string): void {
  sendWebStat('download', version);
}
