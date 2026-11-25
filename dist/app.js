const dialog = document.getElementById('screenshot-dialog');
const screenshot = document.getElementById('product-screenshot');
const dialogScreenshot = document.getElementById('dialog-screenshot');
const enlarge = document.getElementById('show-screenshot');
const themeSwitch = document.querySelector('.switch');
if (themeSwitch) themeSwitch.hidden = false;
document.querySelectorAll('[data-preview-theme]').forEach(button => {
  button.addEventListener('click', () => {
    const theme = button.dataset.previewTheme;
    if (!['dark', 'light'].includes(theme)) return;
    const source = screenshot.src.replace(/swarmhub-(dark|light)\.png$/, 'swarmhub-' + theme + '.png');
    screenshot.src = source;
    enlarge.href = source;
    dialogScreenshot.src = source;
    document.querySelectorAll('[data-preview-theme]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
});
enlarge?.addEventListener('click', event => {
  if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && dialog?.showModal) {
    event.preventDefault();
    dialog.showModal();
  }
});
document.getElementById('close-screenshot')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const latestReleasePage = 'https://github.com/conrader/swarmhub/releases/latest';
const latestReleaseAPI = 'https://api.github.com/repos/conrader/swarmhub/releases/latest';

function resetDownload() {
  document.querySelectorAll('[data-download], [data-release-notes]').forEach(link => { link.href = latestReleasePage; });
  document.querySelectorAll('[data-release-detail]').forEach(element => { element.textContent = 'macOS 14+ · Latest stable release on GitHub'; });
  document.querySelectorAll('[data-install-instructions]').forEach(element => {
    element.textContent = 'Open the DMG or unzip the download, move SwarmHub to Applications, and launch the app.';
  });
  document.querySelectorAll('[data-version]').forEach(label => { label.textContent = 'Mac release'; });
  updateDownloadMetadata(latestReleasePage);
}

// Resolve only GitHub's latest stable release, even when older releases have a DMG.
async function resolveDownload() {
  resetDownload();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(latestReleaseAPI, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) return;
    const release = await response.json();
    if (release.draft || release.prerelease || typeof release.tag_name !== 'string') return;
    document.querySelectorAll('[data-version]').forEach(label => { label.textContent = release.tag_name; });
    const notesURL = 'https://github.com/conrader/swarmhub/releases/tag/' + encodeURIComponent(release.tag_name);
    document.querySelectorAll('[data-release-notes]').forEach(link => { link.href = notesURL; });
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const installers = assets.filter(asset => {
      if (asset.state !== 'uploaded' || !/^SwarmHub(?:[-_. ].*)?\.(dmg|zip)$/i.test(asset.name)) return false;
      if (/(?:^|[-_. ])(?:windows|win32|win64|linux)(?:[-_. ]|$)/i.test(asset.name)) return false;
      if (hasIntel(asset.name) && !hasArm(asset.name) && !/universal/i.test(asset.name)) return false;
      try {
        const url = new URL(asset.browser_download_url);
        return url.origin === 'https://github.com' && !url.username && !url.password &&
          url.pathname.startsWith('/conrader/swarmhub/releases/download/' + encodeURIComponent(release.tag_name) + '/');
      } catch { return false; }
    });
    // Prefer a disk image, then Apple silicon/universal over unspecified architecture.
    const rank = asset => (/\.dmg$/i.test(asset.name) ? 0 : 2) + (/arm64|aarch64|universal/i.test(asset.name) ? 0 : 1);
    installers.sort((a, b) => rank(a) - rank(b));
    if (installers.length) {
      setDownload(installers[0], release.tag_name);
    }
  } catch { /* The version-independent latest-release links remain usable. */ }
  finally { clearTimeout(timeout); }
}
function hasArm(name) {
  return /(?:^|[-_. ])(?:arm64|aarch64)(?:[-_. ]|$)/i.test(name);
}
function hasIntel(name) {
  return /(?:^|[-_. ])(?:x64|x86[_-]64|amd64|intel)(?:[-_. ]|$)/i.test(name);
}
function setDownload(asset, version) {
  const isDMG = /\.dmg$/i.test(asset.name);
  const universal = /universal/i.test(asset.name) || (hasIntel(asset.name) && hasArm(asset.name));
  const platform = universal ? 'Universal Mac' : hasArm(asset.name) ? 'Apple silicon' : null;
  const size = Number.isFinite(asset.size) && asset.size > 0 ? Math.round(asset.size / 1024 / 1024) + ' MB' : null;
  const detail = ['macOS 14+', platform, version, size, isDMG ? 'DMG installer' : 'ZIP download'].filter(Boolean).join(' · ');
  document.querySelectorAll('[data-download]').forEach(link => {
    link.href = asset.browser_download_url;
    link.removeAttribute('target');
  });
  document.querySelectorAll('[data-release-detail]').forEach(element => { element.textContent = detail; });
  document.querySelectorAll('[data-install-instructions]').forEach(element => {
    element.textContent = (isDMG ? 'Open the DMG' : 'Unzip the download') + ', move SwarmHub to Applications, and launch the app.';
  });
  updateDownloadMetadata(asset.browser_download_url, version);
}
function updateDownloadMetadata(url, version) {
  document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    const data = JSON.parse(script.textContent);
    for (const item of data['@graph'] || [data]) {
      if (item['@type'] === 'SoftwareApplication') {
        item.downloadUrl = url;
        if (version) item.softwareVersion = version;
        else delete item.softwareVersion;
      }
    }
    script.textContent = JSON.stringify(data);
  });
}
resolveDownload();
// A restored page must not retain an installer selected before a new release.
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  resolveDownload();
});

const mobileMenu = document.querySelector('.menu');
mobileMenu?.addEventListener('click', event => {
  if (event.target.closest('a')) mobileMenu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileMenu?.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector('summary').focus();
  }
});
document.addEventListener('click', event => {
  if (mobileMenu?.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
});
