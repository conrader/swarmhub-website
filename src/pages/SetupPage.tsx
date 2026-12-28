import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Maximize2,
  Smartphone,
  Terminal,
  Wrench,
} from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import { AuroraBackdrop, SpotlightCard } from '@/components/reactbits';
import {
  ALL_SCREENS,
  ScreenLightbox,
} from '@/components/screens';
import {
  AI_RUNTIMES,
  BROWSER_BOX_ENABLE_COMMAND,
  BUILD_FROM_SOURCE_COMMAND,
  HOMEBREW_COMMAND,
} from '@/data/features';
import { useReleases } from '@/lib/releases';
import { useTheme } from '@/lib/theme';
import {
  CopyCodeCard,
  DownloadBand,
  RuntimeIcon,
  ThemeDiagram,
} from './shared/PagePrimitives';

const TOC_ITEMS = [
  { id: 'install', label: 'Install' },
  { id: 'connect', label: 'Where bots run' },
  { id: 'models', label: 'Choose models' },
  { id: 'agents', label: 'First bot' },
  { id: 'iphone', label: 'iPhone' },
  { id: 'browser-box', label: 'Browser Box' },
  { id: 'updates', label: 'Updates' },
  { id: 'compatibility', label: 'Platform' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'build', label: 'Build from source' },
  { id: 'download', label: 'Download' },
];

const COMPATIBILITY_ROWS = [
  {
    component: 'Desktop app',
    supported:
      'Apple silicon or Intel Mac, macOS 14 or later (Universal, signed & notarized)',
  },
  {
    component: 'iPhone companion',
    supported:
      'iOS 18 or later over Tailscale (built with Xcode for now; one-click pairing from Mac Settings)',
  },
  {
    component: 'Workspace service',
    supported:
      'Apple silicon or Intel macOS, or x86_64 Linux (local 127.0.0.1:8787 or SSH)',
  },
  {
    component: 'Browser & alerts',
    supported:
      'Browser Box (OrbStack, Docker Desktop, or rootless Docker) + Chrome 125+ on this Mac + ntfy / Slack alerts',
  },
];

export function SetupPage() {
  const { theme } = useTheme();
  const { detail, installInstructions, releaseNotesUrl, version } =
    useReleases();
  const [activeId, setActiveId] = useState<string>('install');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const screenIndexById = useMemo(() => {
    const map = new Map<string, number>();
    ALL_SCREENS.forEach((screen, idx) => map.set(screen.id, idx));
    return map;
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = TOC_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ==================== PAGE HEADER ==================== */}
      <AuroraBackdrop className="border-b border-line">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 font-mono text-xs font-medium text-ink-secondary">
            <Wrench className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            Setup guide · {version}
          </div>
          <h1 className="text-display mt-6 max-w-3xl text-4xl text-ink sm:text-5xl lg:text-6xl">
            Set up SwarmHub in minutes.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Install the signed macOS 14+ app, choose your Mac or an SSH server,
            connect your AI runtimes, and enable Browser Box or one-click iPhone
            access.
          </p>

          {/* Compact mobile jump nav */}
          <nav
            aria-label="Setup sections (mobile)"
            className="mt-7 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
          >
            {TOC_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  activeId === item.id
                    ? 'border-line-strong bg-ink text-canvas'
                    : 'border-line-strong bg-card text-ink-secondary hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </section>
      </AuroraBackdrop>

      {/* ==================== STICKY TOC + GUIDE CONTENT ==================== */}
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-10 lg:py-20">
        {/* Desktop sticky sidebar TOC */}
        <aside className="hidden lg:col-span-3 lg:block">
          <nav
            aria-label="On this page"
            className="sticky top-24 rounded-[20px] border border-line bg-card p-4"
          >
            <p className="mb-3 px-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              On this page
            </p>
            <ul className="space-y-1">
              {TOC_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-full px-3 py-1.5 text-sm transition-colors ${
                        isActive
                          ? 'bg-card-hover font-semibold text-ink'
                          : 'text-muted hover:bg-elevated/60 hover:text-ink'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Guide sections */}
        <div className="min-w-0 space-y-16 lg:col-span-9">
          {/* 1. #install */}
          <section id="install" className="scroll-mt-24">
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Install on your Mac
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              SwarmHub requires macOS 14 or later on an Apple silicon or Intel
              Mac. Download the latest Universal DMG or install via Homebrew
              Cask.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <DownloadButton variant="primary" />
              <a
                href={releaseNotesUrl}
                data-release-notes=""
                className="btn-pill-glass inline-flex items-center gap-1.5 px-5 py-3 text-sm"
              >
                Release notes ({version})
                <ExternalLink
                  className="h-3.5 w-3.5 text-muted"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p
              data-release-detail=""
              role="status"
              className="mt-4 font-mono text-xs text-ink-secondary"
            >
              {detail}
            </p>
            <p className="mt-2 text-sm text-muted">
              <span data-install-instructions="">{installInstructions}</span>{' '}
              The app is signed with Developer ID and notarized by Apple.
            </p>

            <CopyCodeCard
              label="Install with Homebrew"
              code={HOMEBREW_COMMAND}
              className="mt-5"
            />
          </section>

          {/* 2. #connect */}
          <section
            id="connect"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Where should your bots run?
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-start">
              <div className="space-y-4 md:col-span-7">
                <div className="rounded-[20px] border border-line bg-card p-6">
                  <h3 className="text-base font-semibold text-ink">
                    On this Mac
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Sign in to your agent CLI, then choose{' '}
                    <strong className="text-ink">Set Up This Mac</strong> in
                    SwarmHub. The app checks CLI auth health and installs Herdr
                    Core and the workspace service on{' '}
                    <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                      127.0.0.1:8787
                    </code>
                    . Keep your Mac awake for scheduled work.
                  </p>
                </div>
                <div className="rounded-[20px] border border-line bg-card p-6">
                  <h3 className="text-base font-semibold text-ink">
                    On an SSH server (always-on)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Connect your own macOS or Linux server over SSH using
                    automatic dynamic local port forwarding and Keychain-stored
                    tokens. An always-on server keeps scheduled Missions,
                    zero-token triggers, and{' '}
                    <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                      /goal
                    </code>{' '}
                    loops running while your Mac sleeps.
                  </p>
                  <a
                    href="https://github.com/conrader/swarmhub/blob/main/docs/updates.md#first-install-on-a-server"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                  >
                    First install on a server
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(screenIndexById.get('setup-where') ?? 0)
                }
                aria-label="Inspect full-size screenshot: Setup where bots run"
                className="group relative overflow-hidden rounded-[22px] border border-line-strong bg-frame p-2 text-left transition-colors hover:border-line-strong md:col-span-5"
              >
                <img
                  src={`/assets/screens/${theme}/setup-where.webp`}
                  width={1240}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  alt="SwarmHub setup window asking where bots should run: This Mac, A server, or Advanced."
                  className="block h-auto w-full rounded-[16px]"
                />
                <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Zoom
                </span>
              </button>
            </div>
          </section>

          {/* 3. #models */}
          <section
            id="models"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Choose the AI for each bot
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Use one subscription, multiple subscriptions, or an API provider.
              Switch models mid-conversation from a bot’s{' '}
              <strong className="text-ink">Details</strong> pane without losing
              context—only choose{' '}
              <strong className="text-ink">Advanced → Start fresh</strong> when
              you want an empty context.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {AI_RUNTIMES.map((rt) => (
                <SpotlightCard key={rt.id} as="article" className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-ink">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                        <RuntimeIcon id={rt.id} className="h-4 w-4" />
                      </span>
                      <h3 className="text-base font-semibold">{rt.name}</h3>
                    </div>
                    {rt.badge && (
                      <span className="rounded-full bg-pastel-lavender px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
                        {rt.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 font-mono text-xs text-ink-secondary">
                    {rt.tagline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {rt.setupNote}
                  </p>
                </SpotlightCard>
              ))}
            </div>

            <p className="mt-4 text-sm text-muted">
              Open the unified{' '}
              <strong className="text-ink">
                AI Usage Limits + Server Load
              </strong>{' '}
              popover anytime to monitor Claude, Antigravity, and Codex usage
              alongside live workspace load.
            </p>
          </section>

          {/* 4. #agents */}
          <section
            id="agents"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Create your first bot
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-start">
              <div className="space-y-4 md:col-span-7">
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Give your Main bot (<strong className="text-ink">★</strong>) a
                  name, avatar, AI runtime, and model—or import a shareable{' '}
                  <strong className="text-ink">Team Pack</strong> with pre-wired
                  specialist roles, Skillshare skills, and approval rules.
                </p>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Your Main bot learns an editable 800-character{' '}
                  <strong className="text-ink">About you</strong> context shared
                  with every bot, and can create new specialist bots as your
                  workflow grows.
                </p>
                <div
                  className="pastel-card-surface rounded-[20px] p-5"
                  style={{ backgroundColor: 'var(--sh-pastel-lavender)' }}
                >
                  <h3 className="text-sm font-semibold text-[#141414]">
                    Moving from Grok Bot?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#141414]/85">
                    Choose <strong className="text-[#141414]">Bring my Grok bot</strong>{' '}
                    during setup. SwarmHub imports its instructions and
                    preserves available local chat history as a readable archive
                    on your Mac with automatic secret filtering and
                    summarization.
                  </p>
                  <a
                    href="/vs/grok-bot/"
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#262626]"
                  >
                    Compare SwarmHub vs Grok Bot
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(screenIndexById.get('setup-main-bot') ?? 0)
                }
                aria-label="Inspect full-size screenshot: Setup main bot"
                className="group relative overflow-hidden rounded-[22px] border border-line-strong bg-frame p-2 text-left md:col-span-5"
              >
                <img
                  src={`/assets/screens/${theme}/setup-main-bot.webp`}
                  width={1240}
                  height={1280}
                  loading="lazy"
                  decoding="async"
                  alt="SwarmHub setup screen configuring Jarvis, the main bot, its AI runtime, and model."
                  className="block h-auto w-full rounded-[16px]"
                />
                <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  Zoom
                </span>
              </button>
            </div>
          </section>

          {/* 5. #iphone */}
          <section
            id="iphone"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pastel-sky text-[#141414]">
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-heading text-2xl text-ink sm:text-3xl">
                    Connect your iPhone
                  </h2>
                </div>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                  <p>
                    The native iOS 18+ companion connects directly to your
                    workspace server over Tailscale, so you can check agent
                    chats, follow threads, and handle Approvals away from your
                    desk.
                  </p>
                  <p>
                    <strong className="text-ink">Get the app:</strong> It isn’t
                    on the App Store or TestFlight yet, so for now you build it
                    from source with Xcode on a Mac.
                  </p>
                  <p>
                    <strong className="text-ink">Pair it:</strong> In SwarmHub
                    for Mac, choose{' '}
                    <strong className="text-ink">
                      Settings → Servers → Enable iPhone access
                    </strong>
                    , then scan the QR code with your iPhone.
                  </p>
                </div>
                <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    href="https://github.com/conrader/swarmhub/blob/main/Apps/iOS/README.md#install-it-on-your-iphone"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    Install with Xcode
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/conrader/swarmhub/blob/main/Apps/iOS/README.md#connect"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    iPhone connection instructions
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </p>
                <p className="mt-6 text-sm leading-relaxed text-muted">
                  <strong className="text-ink">No Xcode?</strong> Your iPhone can
                  still get one-way alerts. Install the free{' '}
                  <a
                    href="https://docs.ntfy.sh/subscribe/phone/"
                    className="font-semibold text-accent hover:underline"
                  >
                    ntfy app
                  </a>
                  , subscribe to a topic with a hard-to-guess name, and enter
                  its address on the Mac under{' '}
                  <strong className="text-ink">
                    Settings → Servers → Alerts when SwarmHub is closed
                  </strong>
                  . You answer on the Mac. The bot’s name and the start of its
                  message pass through the ntfy server, and anyone who knows the
                  topic’s name can read them.
                </p>
              </div>

              <div className="flex justify-center md:col-span-5">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(screenIndexById.get('chats') ?? 0)
                  }
                  aria-label="Inspect full-size iPhone companion screenshots"
                  className="group relative flex items-center justify-center gap-3 rounded-[22px] border border-line-strong bg-frame p-4"
                >
                  <div className="rounded-[24px] border-[4px] border-[#2c2c2e] bg-[#0b0b0c] p-0.5 shadow-xl">
                    <div className="overflow-hidden rounded-[19px]">
                      <img
                        src={`/assets/mobile/chats-${theme}.png`}
                        width={1206}
                        height={2622}
                        loading="lazy"
                        decoding="async"
                        alt="SwarmHub iPhone companion Chats screen listing your agents."
                        className="block h-[230px] w-auto object-contain"
                      />
                    </div>
                  </div>
                  <div className="rounded-[24px] border-[4px] border-[#2c2c2e] bg-[#0b0b0c] p-0.5 shadow-xl">
                    <div className="overflow-hidden rounded-[19px]">
                      <img
                        src={`/assets/mobile/approvals-${theme}.png`}
                        width={1206}
                        height={2622}
                        loading="lazy"
                        decoding="async"
                        alt="SwarmHub iPhone companion Approvals screen showing a pending request."
                        className="block h-[230px] w-auto object-contain"
                      />
                    </div>
                  </div>
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Zoom
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* 6. #browser-box */}
          <section
            id="browser-box"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Enable Browser Box
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Turn on Browser Box in{' '}
              <strong className="text-ink">
                Settings → Servers → Browser Box
              </strong>{' '}
              (works with OrbStack, Docker Desktop, or rootless Docker with
              automatic path detection). On a Linux workspace server with
              rootless Docker, you can also run:
            </p>

            <CopyCodeCard
              label="Enable Browser Box (CLI)"
              code={BROWSER_BOX_ENABLE_COMMAND}
              className="mt-4"
            />

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <p>
                <strong className="text-ink">Rootful Docker note:</strong> If
                Docker runs as root, enabling Browser Box grants the SwarmHub
                account root-equivalent access. Confirm in the app or pass{' '}
                <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                  --allow-rootful
                </code>{' '}
                explicitly.
              </p>
              <p>
                <strong className="text-ink">Designate a Browser bot:</strong>{' '}
                Pick one Browser bot in Settings (marked with a globe badge).
                Open its chat and go to{' '}
                <strong className="text-ink">Details → Desktop</strong> to watch
                live over TigerVNC, pop out a floating window, stage files in{' '}
                <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                  /files
                </code>
                , or click <strong className="text-ink">Take over</strong>{' '}
                anytime.
              </p>
              <p>
                <strong className="text-ink">Chrome on this Mac:</strong> Prefer
                your local Mac Chrome (125+)? Pair via the SwarmHub Chrome
                extension and a one-time code. Your bot stays strictly scoped to
                its own{' '}
                <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                  SwarmHub · &lt;bot&gt;
                </code>{' '}
                tab group with instant Pause and Cancel.
              </p>
            </div>

            <p className="mt-4">
              <a
                href="/features/#browser-box"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                See how Browser Box works
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </p>
          </section>

          {/* 7. #updates */}
          <section
            id="updates"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Update an existing install
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Open{' '}
                <strong className="text-ink">
                  SwarmHub → Check for Updates…
                </strong>{' '}
                to update the Mac app in place through Sparkle.{' '}
                <strong className="text-ink">
                  Settings → Software Update
                </strong>{' '}
                also self-updates the Rust{' '}
                <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                  swarmhub-herdr
                </code>{' '}
                workspace server and Herdr Core in place with Retry and rollback
                support.
              </p>
              <p>
                <a
                  href="/features/#recent-releases"
                  className="font-semibold text-accent hover:underline"
                >
                  See what’s new in SwarmHub {version}
                </a>
                .
              </p>
              <p>
                <strong className="text-ink">
                  If Check for Updates is disabled:
                </strong>{' '}
                Quit SwarmHub, download the latest signed Mac release, move the
                app into <strong className="text-ink">Applications</strong>, and
                reopen it from Finder.
              </p>
              <p>
                <strong className="text-ink">
                  Upgrading from 0.6.x or earlier?
                </strong>{' '}
                On first launch, 0.8.1+ backs up your store and removes legacy
                Hermes and OpenClaw bots from the active workspace.{' '}
                <a
                  href="https://github.com/conrader/swarmhub/blob/main/docs/releases/v0.8.0.md"
                  className="font-medium text-accent hover:underline"
                >
                  Read migration notes
                </a>
                .
              </p>
            </div>
          </section>

          {/* 8. #compatibility */}
          <section
            id="compatibility"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              Platform compatibility
            </h2>
            <div className="mt-5 overflow-x-auto rounded-[20px] border border-line bg-card">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  SwarmHub platform compatibility matrix
                </caption>
                <thead>
                  <tr className="border-b border-line bg-elevated/60">
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Component
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      Supported machines
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COMPATIBILITY_ROWS.map((row) => (
                    <tr key={row.component}>
                      <th
                        scope="row"
                        className="whitespace-nowrap px-5 py-3.5 font-semibold text-ink"
                      >
                        {row.component}
                      </th>
                      <td className="px-5 py-3.5 text-muted">
                        {row.supported}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 9. #how-it-works */}
          <section
            id="how-it-works"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <h2 className="text-heading text-2xl text-ink sm:text-3xl">
              How the pieces fit
            </h2>
            <div
              className="mt-5 flex flex-wrap items-center gap-2 rounded-[20px] border border-line bg-card px-4 py-3.5 font-mono text-xs text-ink"
              aria-label="Message flow"
            >
              <span className="rounded-full border border-line-strong bg-elevated px-3 py-1">
                SwarmHub Mac / iPhone
              </span>
              <span className="text-muted" aria-hidden="true">
                →
              </span>
              <span className="rounded-full border border-line-strong bg-elevated px-3 py-1">
                Local / SSH / Tailscale
              </span>
              <span className="text-muted" aria-hidden="true">
                →
              </span>
              <span className="rounded-full border border-line-strong bg-elevated px-3 py-1">
                Herdr Core &amp; Workspace
              </span>
              <span className="text-muted" aria-hidden="true">
                →
              </span>
              <span className="rounded-full border border-line-strong bg-elevated px-3 py-1">
                Your Agent CLI
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              The Mac app sends your message to the workspace bridge over local
              HTTP or SSH port forwarding. Herdr Core runs the agent program,
              which talks directly to your model provider and streams live tool
              calls, checklists, and replies back through hooks.{' '}
              <a
                href="https://github.com/conrader/swarmhub/blob/main/docs/architecture.md"
                className="font-semibold text-accent hover:underline"
              >
                Architecture guide
              </a>
              .
            </p>

            <div className="mt-6 space-y-5">
              <ThemeDiagram
                name="overview"
                alt="SwarmHub system overview diagram showing Mac app, iPhone app, Herdr workspace server, Browser Box, and AI runtimes."
                caption="System overview: clients, transport, workspace server, and agent runtimes."
              />
              <ThemeDiagram
                name="bots-and-helpers"
                alt="SwarmHub bots and parallel worktree helpers diagram showing a Main bot dispatching isolated Git worktree helpers and a cross-provider review helper."
                caption="Bots & parallel helpers: up to 6 isolated Git worktree helpers plus independent cross-AI code review."
              />
            </div>
          </section>

          {/* 10. #build */}
          <section
            id="build"
            className="scroll-mt-24 border-t border-line pt-12"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pastel-gold text-[#141414]">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-heading text-2xl text-ink sm:text-3xl">
                Build from source
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              On a Mac with Xcode and Swift 6, clone the repository (or check
              out any release tag) and run the local build script.
            </p>

            <CopyCodeCard
              label="Terminal · macOS"
              code={BUILD_FROM_SOURCE_COMMAND}
              className="mt-5"
            />

            <p className="mt-4">
              <a
                href="https://github.com/conrader/swarmhub"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Browse source on GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </p>
          </section>
        </div>
      </div>

      {/* 11. #download */}
      <DownloadBand
        secondaryHref="/features/"
        secondaryLabel="Explore features"
      />

      <ScreenLightbox
        screens={ALL_SCREENS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
