const dialog = document.getElementById('screenshot-dialog');
const screenshot = document.getElementById('product-screenshot');
const dialogScreenshot = document.getElementById('dialog-screenshot');
document.querySelectorAll('[data-preview-theme]').forEach(button => {
  button.addEventListener('click', () => {
    const theme = button.dataset.previewTheme;
    if (!['dark', 'light'].includes(theme)) return;
    const source = 'assets/swarmhub-' + theme + '.png';
    screenshot.src = source;
    dialogScreenshot.src = source;
    document.querySelectorAll('[data-preview-theme]').forEach(item => {
      item.setAttribute('aria-pressed', String(item === button));
    });
  });
});
document.getElementById('show-screenshot')?.addEventListener('click', () => dialog.showModal());
document.getElementById('close-screenshot')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

const mobileDialog = document.getElementById('mobile-screenshot-dialog');
const mobileDialogImage = document.getElementById('mobile-dialog-image');
let mobileTheme = 'dark';
document.querySelectorAll('[data-mobile-theme]').forEach(button => {
  button.addEventListener('click', () => {
    const theme = button.dataset.mobileTheme;
    if (!['dark', 'light'].includes(theme)) return;
    mobileTheme = theme;
    document.querySelectorAll('[data-mobile-screen]').forEach(card => {
      const img = card.querySelector('img');
      img.src = 'assets/mobile/' + card.dataset.mobileScreen + '-' + theme + '.png';
      img.alt = img.alt.replace(/(dark|light) appearance/, theme + ' appearance');
    });
    document.querySelectorAll('[data-mobile-theme]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
document.querySelectorAll('[data-mobile-screen]').forEach(button => {
  button.addEventListener('click', () => {
    mobileDialogImage.src = 'assets/mobile/' + button.dataset.mobileScreen + '-' + mobileTheme + '.png';
    mobileDialogImage.alt = button.querySelector('img').alt;
    document.getElementById('mobile-screenshot-title').textContent = 'iOS · ' + button.closest('figure').querySelector('h3').textContent;
    mobileDialog.showModal();
  });
});
document.getElementById('close-mobile-screenshot')?.addEventListener('click', () => mobileDialog.close());
mobileDialog?.addEventListener('click', event => {
  const rect = mobileDialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) mobileDialog.close();
});

// A configured DMG takes precedence; otherwise use a real published release.
async function resolveDownload() {
  try {
    const configuration = await fetch('/release.json').then(response => {
      if (!response.ok) throw new Error('Configuration unavailable');
      return response.json();
    });
    if (configuration.dmg_url) {
      setDownload(configuration.dmg_url, configuration.version, configuration.size_bytes);
      return;
    }
    const response = await fetch('https://api.github.com/repos/conrader/swarmhub/releases?per_page=20', { signal: AbortSignal.timeout(6000) });
    if (!response.ok) return;
    for (const release of await response.json()) {
      if (release.draft) continue;
      const dmg = release.assets?.find(asset => /\.dmg$/i.test(asset.name) && asset.state === 'uploaded');
      if (dmg) { setDownload(dmg.browser_download_url, release.tag_name, dmg.size); return; }
    }
  } catch { /* Keep the release-page and source-build links available. */ }
}
function setDownload(url, version, size) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:') return;
  const platform = /arm64/i.test(parsed.pathname) ? 'Apple silicon' : null;
  const detail = ['macOS 14+', platform, version, size ? Math.round(size / 1024 / 1024) + ' MB' : null, 'DMG installer'].filter(Boolean).join(' · ');
  document.querySelectorAll('[data-download]').forEach(link => {
    link.href = parsed.href;
    link.removeAttribute('target');
  });
  document.querySelector('[data-download-label]').textContent = 'Download for Mac';
  document.querySelector('[data-release-detail]').textContent = detail;
  document.querySelectorAll('.hero-actions .primary, .header .button').forEach(link => { link.href = parsed.href; });
  const readiness = document.querySelector('.faq details:last-child p');
  if (readiness) readiness.textContent = 'SwarmHub is in early development. The Mac DMG is available to download. Features depend on your connected server’s capabilities. Windows and Linux versions are planned.';
  const installation = document.querySelector('#install > div > p');
  if (installation) installation.textContent = 'SwarmHub requires macOS 14 or later' + (platform ? ' on an Apple silicon Mac' : '') + '. Download the Mac DMG below, then follow the release’s installation notes.';
}
resolveDownload();
