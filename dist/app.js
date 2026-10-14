const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
    if (event.key === 'ArrowLeft') next = tabs[(index + tabs.length - 1) % tabs.length];
    if (event.key === 'Home') next = tabs[0];
    if (event.key === 'End') next = tabs[tabs.length - 1];
    if (next) { event.preventDefault(); activateTab(next); next.focus(); }
  });
});

const approve = document.getElementById('demo-approve');
const decline = document.getElementById('demo-decline');
const reset = document.getElementById('demo-reset');
const feedback = document.getElementById('approval-feedback');
function demoDecision(approved) {
  feedback.textContent = approved ? 'Approved. Your agent can continue. This was an example only.' : 'Declined. The action is denied. This was an example only.';
  approve.disabled = true;
  decline.disabled = true;
  reset.hidden = false;
  reset.focus();
}
approve?.addEventListener('click', () => demoDecision(true));
decline?.addEventListener('click', () => demoDecision(false));
reset?.addEventListener('click', () => {
  feedback.textContent = 'Try a decision. This is an example, so no action is sent.';
  approve.disabled = false;
  decline.disabled = false;
  reset.hidden = true;
  approve.focus();
});

const dialog = document.getElementById('screenshot-dialog');
document.getElementById('show-screenshot')?.addEventListener('click', () => dialog.showModal());
document.getElementById('close-screenshot')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

// A configured DMG takes precedence; otherwise discover the newest published DMG.
// No guessed release URL: retain the honest release-page fallback on API errors.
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
    const releases = await response.json();
    for (const release of releases) {
      if (release.draft) continue;
      const dmg = release.assets?.find(asset => /\.dmg$/i.test(asset.name) && asset.state === 'uploaded');
      if (dmg) { setDownload(dmg.browser_download_url, release.tag_name, dmg.size); return; }
    }
  } catch { /* The source-build and release-page links remain available. */ }
}
function setDownload(url, version, size) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:') return;
  const detail = ['macOS 14+', version, size ? `${Math.round(size / 1024 / 1024)} MB` : null, 'DMG installer'].filter(Boolean).join(' · ');
  document.querySelectorAll('[data-download]').forEach(link => {
    link.href = parsed.href;
    link.removeAttribute('target');
  });
  document.querySelector('[data-download-label]').textContent = 'Download for Mac';
  document.querySelector('[data-release-detail]').textContent = detail;
  document.querySelectorAll('.hero-actions .primary, .header .button').forEach(link => {
    link.href = parsed.href;
  });
  const readiness = document.querySelector('.faq details:last-child p');
  if (readiness) readiness.textContent = 'SwarmHub is in early development. The Mac DMG is available to download. Features depend on your connected server’s capabilities. Windows and Linux versions are planned.';
  const installation = document.querySelector('#install > div > p');
  if (installation) installation.textContent = 'SwarmHub requires macOS 14 or later. Download the Mac DMG below, then follow the release’s installation notes.';
}
resolveDownload();
