// Real native app screen inspector + synchronized Dark/Light appearance switch + lightbox
const inspectorScreens = {
  team: {
    file: 'chat-main-bot.webp',
    caption: 'Main bot Jarvis ★ handles a role request from another bot, creates Legal immediately, and asks your approval before creating Payments.',
    alt: 'SwarmHub Mac chat showing Jarvis creating Legal and proposing Payments with Keep, Remove, and Create cards.'
  },
  steps: {
    file: 'chat-steps.webp',
    caption: 'Live command step, elapsed timer, and shell command stream directly under the active reply.',
    alt: 'SwarmHub Mac chat showing a bot running swift test as step 2 with elapsed time.'
  },
  helpers: {
    file: 'helper-view.webp',
    caption: 'Short-lived helper opened read-only: task, completed steps, latest reply, and terminal output.',
    alt: 'SwarmHub helper view showing Task, 3 completed steps, Latest reply, and Terminal output.'
  },
  projects: {
    file: 'projects.webp',
    caption: 'Remote SSH project servers, per-bot folder access, and inline key troubleshooting.',
    alt: 'SwarmHub Projects showing web-1 connected folders and SSH key instructions for lab.'
  },
  skills: {
    file: 'skills-library.webp',
    caption: 'Server-wide skillshare library synced across Claude Code and Codex with security checks before install.',
    alt: 'SwarmHub Skills Library showing 16 skills, agents, MCP servers, plugins, and hooks.'
  }
};

let activeAppearance = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
let activeScreenKey = 'team';

const mainScreenImg = document.getElementById('inspector-screen-img');
const mainScreenLink = document.getElementById('inspector-screen-link');
const mainScreenZoom = document.getElementById('inspector-zoom-link');
const mainScreenCaption = document.getElementById('inspector-screen-caption');

function syncScreens() {
  const entry = inspectorScreens[activeScreenKey];
  if (entry && mainScreenImg) {
    const src = `/assets/screens/${activeAppearance}/${entry.file}`;
    mainScreenImg.src = src;
    mainScreenImg.alt = entry.alt;
    if (mainScreenLink) mainScreenLink.href = src;
    if (mainScreenZoom) mainScreenZoom.href = src;
    if (mainScreenCaption) mainScreenCaption.textContent = entry.caption;
  }

  document.querySelectorAll('[data-screen-file]').forEach(img => {
    const src = `/assets/screens/${activeAppearance}/${img.dataset.screenFile}`;
    img.src = src;
    const link = img.closest('a');
    if (link) link.href = src;
  });

  document.querySelectorAll('[data-stage-mode]').forEach(stage => {
    stage.dataset.stageMode = activeAppearance;
  });
  document.querySelectorAll('[data-preview-theme]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.previewTheme === activeAppearance));
  });
  document.querySelectorAll('[data-screen-tab]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.screenTab === activeScreenKey));
  });
}

document.querySelectorAll('[data-screen-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!inspectorScreens[btn.dataset.screenTab]) return;
    activeScreenKey = btn.dataset.screenTab;
    syncScreens();
  });
});

document.querySelectorAll('[data-preview-theme]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!['dark', 'light'].includes(btn.dataset.previewTheme)) return;
    activeAppearance = btn.dataset.previewTheme;
    syncScreens();
  });
});

// Lightbox modal
const dialog = document.getElementById('screenshot-dialog');
const dialogImg = document.getElementById('dialog-screenshot');
const dialogTitle = document.getElementById('dialog-title');

function openLightbox(href, title, alt) {
  if (!dialog?.showModal || !dialogImg) return false;
  dialogImg.src = href;
  dialogImg.alt = alt || title || 'SwarmHub screenshot';
  if (dialogTitle) dialogTitle.textContent = `${title || 'SwarmHub for Mac'} · ${activeAppearance === 'dark' ? 'Dark' : 'Light'}`;
  dialog.showModal();
  return true;
}

[mainScreenLink, mainScreenZoom].forEach(el => {
  el?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const entry = inspectorScreens[activeScreenKey];
    if (openLightbox(el.href, 'SwarmHub for Mac', entry?.alt)) event.preventDefault();
  });
});

document.querySelectorAll('[data-zoom-image]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const img = link.querySelector('img');
    if (openLightbox(link.href, link.dataset.zoomTitle, img?.alt)) event.preventDefault();
  });
});

document.getElementById('close-screenshot')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    dialog.close();
  }
});

syncScreens();

// Copy button on Setup code blocks
document.querySelectorAll('[data-copy-target]').forEach(btn => {
  btn.addEventListener('click', async () => {
    const code = btn.closest('.code-card')?.querySelector('pre code')?.textContent;
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.trim());
      const orig = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = orig; }, 1600);
    } catch { /* clipboard unavailable */ }
  });
});

// Active TOC link on Setup page
const tocLinks = [...document.querySelectorAll('.setup-index a[href^="#"]')];
if (tocLinks.length && 'IntersectionObserver' in window) {
  const sections = tocLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (!visible.length) return;
    const id = '#' + visible[0].target.id;
    tocLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === id));
  }, { rootMargin: '-14% 0px -68% 0px' });
  sections.forEach(s => io.observe(s));
}

async function loadStarCount() {
  const badges = document.querySelectorAll('.star-count');
  if (!badges.length) return;
  try {
    const response = await fetch('https://img.shields.io/github/stars/conrader/swarmhub.json', {
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) return;
    const { message: count } = await response.json();
    // Shields abbreviates larger counts (e.g. "1.2k") and can return an error message.
    if (typeof count !== 'string' || !/^\d+(?:\.\d+)?[kmb]?$/i.test(count)) return;
    const label = count + (count === '1' ? ' star' : ' stars');
    badges.forEach(badge => {
      badge.textContent = label;
      badge.hidden = false;
    });
  } catch { /* The static Star links also work without a count. */ }
}

loadStarCount();

// ==================== GITHUB LATEST MAC RELEASE RESOLVER ====================
const latestReleasePage = 'https://github.com/conrader/swarmhub/releases/latest';
const latestReleaseAPI = 'https://api.github.com/repos/conrader/swarmhub/releases/latest';

function resetDownload() {
  document.querySelectorAll('[data-download], [data-release-notes]').forEach(link => { link.href = latestReleasePage; });
  document.querySelectorAll('[data-release-detail]').forEach(el => { el.textContent = 'macOS 14+ · Latest stable release on GitHub'; });
  document.querySelectorAll('[data-install-instructions]').forEach(el => {
    el.textContent = 'Open the DMG or unzip the download, move SwarmHub to Applications, and launch the app.';
  });
  document.querySelectorAll('[data-version]').forEach(el => { el.textContent = 'v0.8'; });
  updateDownloadMetadata(latestReleasePage);
}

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
    document.querySelectorAll('[data-version]').forEach(el => { el.textContent = release.tag_name; });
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
    const rank = asset => (/\.dmg$/i.test(asset.name) ? 0 : 2) + (/arm64|aarch64|universal/i.test(asset.name) ? 0 : 1);
    installers.sort((a, b) => rank(a) - rank(b));
    if (installers.length) setDownload(installers[0], release.tag_name);
  } catch { /* Fallback links remain usable. */ }
  finally { clearTimeout(timeout); }
}

function hasArm(name) { return /(?:^|[-_. ])(?:arm64|aarch64)(?:[-_. ]|$)/i.test(name); }
function hasIntel(name) { return /(?:^|[-_. ])(?:x64|x86[_-]64|amd64|intel)(?:[-_. ]|$)/i.test(name); }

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
  document.querySelectorAll('[data-release-detail]').forEach(el => { el.textContent = detail; });
  document.querySelectorAll('[data-install-instructions]').forEach(el => {
    el.textContent = (isDMG ? 'Open the DMG' : 'Unzip the download') + ', move SwarmHub to Applications, and launch the app.';
  });
  updateDownloadMetadata(asset.browser_download_url, version);
}

function updateDownloadMetadata(url, version) {
  document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    try {
      const data = JSON.parse(script.textContent);
      for (const item of data['@graph'] || [data]) {
        if (item['@type'] === 'SoftwareApplication') {
          item.downloadUrl = url;
          if (version) item.softwareVersion = version;
          else delete item.softwareVersion;
        }
      }
      script.textContent = JSON.stringify(data);
    } catch { /* ignore */ }
  });
}

resolveDownload();
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  resolveDownload();
});

// Mobile menu close helpers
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

// Cookieless, zero-IP anonymous pageview & download counts (respects Do Not Track; zero cookies/storage/PII)
const statsEndpoint = "https://stats.swarmhub.org/v1/web-events";
function sendWebStat(eventName) {
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;
  if (location.protocol !== "https:" || location.hostname !== "swarmhub.org") return;
  const versionEl = document.querySelector("[data-version]");
  const payload = JSON.stringify({
    path: location.pathname || "/",
    event: eventName,
    version: (versionEl && versionEl.textContent ? versionEl.textContent.trim() : "")
  });
  fetch(statsEndpoint, {
    method: "POST",
    credentials: "omit",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: payload
  }).catch(() => {});
}
sendWebStat("pageview");
document.querySelectorAll("[data-download]").forEach(link => {
  link.addEventListener("click", () => sendWebStat("download"));
});
