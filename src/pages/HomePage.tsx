import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  GitBranch,
  Globe,
  Maximize2,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import {
  ALL_SCREENS,
  ScreenInspector,
  ScreenLightbox,
  getScreenSrc,
  type ScreenItem,
} from '@/components/screens';
import { AI_RUNTIMES, HOME_QUESTIONS } from '@/data/features';
import { useReleases } from '@/lib/releases';
import { useTheme } from '@/lib/theme';
import { DownloadBand, RuntimeIcon } from './shared/PagePrimitives';

interface BentoRealCard {
  id: string;
  screenId: string;
  secondaryScreenId?: string;
  title: string;
  description: string;
}

const BENTO_REAL_CARDS: BentoRealCard[] = [
  {
    id: 'parallel-helpers',
    screenId: 'helpers-sidebar',
    title: 'Parallel Helpers Sidebar',
    description:
      'Watch live helpers nested directly under Jarvis (★)—tracking working, answered, and waiting runs above your specialist bots.',
  },
  {
    id: 'helper-inspector',
    screenId: 'helper-view',
    title: 'Helper Inspector & Terminal',
    description:
      'Open any helper to inspect its assigned Task, completed Steps, Latest reply, and live Terminal output without cluttering chat.',
  },
  {
    id: 'live-steps',
    screenId: 'chat-steps',
    title: 'Live Tool Steps in Chat',
    description:
      'Follow real-time command execution, step counts, and elapsed timers right inside each bot’s conversation thread.',
  },
  {
    id: 'ssh-projects',
    screenId: 'projects',
    title: 'Projects & SSH Servers',
    description:
      'Attach folders on local or remote SSH servers with live connection status and built-in key recovery diagnostics.',
  },
  {
    id: 'skills-library',
    screenId: 'skills-library',
    title: 'Shared Skillshare Library',
    description:
      'Sync Skills, Agents, MCP servers, Plugins, and Hooks across runtimes with Needs sync and Update available tracking.',
  },
  {
    id: 'iphone-companion',
    screenId: 'chats',
    secondaryScreenId: 'approvals',
    title: 'iPhone Companion & Approvals',
    description:
      'Check in on your agent chats and resolve pending Approvals natively on iPhone when you step away from your desk.',
  },
];

interface PastelStackCard {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  bgVar: string;
  stickyTop: string;
  chips: string[];
  metrics: { label: string; value: string }[];
  ctaLabel: string;
  ctaHref: string;
}

function buildPastelStackCards(version: string): PastelStackCard[] {
  return [
    {
      id: 'free-forever',
      index: '01',
      eyebrow: 'Open source · MIT license',
      title: '$0 · Free forever (MIT)',
      description:
        'Keep your existing Claude Code, Codex, Antigravity CLI, and OpenCode subscriptions or API keys. SwarmHub runs locally with zero hosted proxy, zero subscription fee, and zero token markup.',
      bgVar: 'var(--sh-pastel-lavender)',
      stickyTop: 'md:top-24',
      chips: ['Claude Code & Codex', 'Antigravity & OpenCode', 'Shareable Team Packs'],
      metrics: [
        { label: 'SwarmHub license', value: 'MIT · $0 forever' },
        { label: 'Token markup', value: '0% · Direct to provider' },
        { label: 'Cloud lock-in', value: 'None · Local or SSH' },
      ],
      ctaLabel: 'Compare vs Grok Bot',
      ctaHref: '/vs/grok-bot/',
    },
    {
      id: 'private-browser-box',
      index: '02',
      eyebrow: 'OrbStack · Docker · Chrome on this Mac',
      title: 'Private Browser Box',
      description:
        'Give your designated Browser bot an isolated container Chrome—or pair your own Mac Chrome in a scoped tab group. Watch live over TigerVNC, autofill saved passwords blindly, and click Take over anytime.',
      bgVar: 'var(--sh-pastel-mint)',
      stickyTop: 'md:top-28',
      chips: ['TigerVNC live watch', 'Origin-locked blind logins', '1-click Take over'],
      metrics: [
        { label: 'Credential safety', value: 'Origin-locked blind fill' },
        { label: 'Native popups', value: 'Openbox WM + MCP tools' },
        { label: 'SSH tunnels', value: 'Self-healing reconnect' },
      ],
      ctaLabel: 'Explore Browser Box',
      ctaHref: '/features/#browser-box',
    },
    {
      id: 'mac-ssh-iphone',
      index: '03',
      eyebrow: 'Native SwiftUI + Rust workspace',
      title: 'Mac + SSH Servers + iPhone',
      description:
        'Run fast on your Mac at 127.0.0.1:8787 or attach always-on Linux and macOS SSH servers with dynamic port forwarding so /goal loops, Missions, and zero-token triggers keep running while your Mac sleeps.',
      bgVar: 'var(--sh-pastel-sky)',
      stickyTop: 'md:top-32',
      chips: ['macOS 14+ Universal', 'Linux musl herdr', 'iOS 18+ over Tailscale'],
      metrics: [
        { label: 'Local bridge', value: '127.0.0.1:8787 HTTP' },
        { label: 'Remote hosts', value: 'SSH + Keychain tokens' },
        { label: 'Mobile pairing', value: '1-click over Tailscale' },
      ],
      ctaLabel: 'Read setup guide',
      ctaHref: '/setup/#connect',
    },
    {
      id: 'speed-and-control',
      index: '04',
      eyebrow: `SwarmHub ${version} · Sparkle & self-updating Herdr`,
      title: 'Built for Speed & Control',
      description:
        'Coalesce rapid thoughts with 5-second Burst-Hold, route bot chatter through a priority-lane outbox with instant Stop-hook wakes, dispatch 6 isolated Git worktrees, and run prompt-free cross-AI code reviews before merging.',
      bgVar: 'var(--sh-pastel-gold)',
      stickyTop: 'md:top-36',
      chips: ['5s Burst-Hold', '6× Git worktrees', 'Cross-AI --review'],
      metrics: [
        { label: 'Concurrent helpers', value: 'Up to 6 Git worktrees' },
        { label: 'Outbox safety', value: '25s uncertain-send guard' },
        { label: 'Server updates', value: 'Self-updating + rollback' },
      ],
      ctaLabel: `See ${version} changelog`,
      ctaHref: '/features/#recent-releases',
    },
  ];
}

export function HomePage() {
  const { version } = useReleases();
  const { theme } = useTheme();
  const [bentoLightboxIndex, setBentoLightboxIndex] = useState<number | null>(
    null,
  );

  const pastelStackCards = useMemo(
    () => buildPastelStackCards(version),
    [version],
  );

  const screenIndexMap = useMemo(() => {
    const map = new Map<string, { item: ScreenItem; index: number }>();
    ALL_SCREENS.forEach((item, index) => {
      map.set(item.id, { item, index });
    });
    return map;
  }, []);

  return (
    <>
      {/* ==================== 1. HERO (#why-swarmhub) ==================== */}
      <section
        id="why-swarmhub"
        className="relative overflow-x-clip px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-11"
      >
        <div
          aria-hidden="true"
          className="dot-grid-masked pointer-events-none absolute inset-0 -z-10 select-none"
        />

        <div className="mx-auto max-w-5xl text-center">
          {/* Top release pill */}
          <div
            className="landing-hero-line inline-flex justify-center"
            style={{ '--hero-delay': '0ms' } as React.CSSProperties}
          >
            <a
              href="/features/#recent-releases"
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-line-strong bg-card/90 px-3.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-card-hover hover:text-ink"
            >
              <span className="font-mono-tabular shrink-0 text-[11px] font-semibold text-ink">
                {version}
              </span>
              <span className="text-muted" aria-hidden="true">
                ·
              </span>
              <span className="truncate">
                Live Fleet Todos &amp; Burst-Hold
                <span className="hidden sm:inline"> · Priority Outbox</span>
              </span>
              <ArrowRight
                className="h-3 w-3 shrink-0 text-muted"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Monumental Centered Headline */}
          <h1 className="text-hero-monumental mx-auto mt-5 max-w-4xl sm:mt-6">
            <span
              className="landing-hero-line block text-muted"
              style={{ '--hero-delay': '60ms' } as React.CSSProperties}
            >
              Meet SwarmHub.
            </span>
            <span
              className="landing-hero-line mt-1 block text-ink"
              style={{ '--hero-delay': '130ms' } as React.CSSProperties}
            >
              Run a team of AI agents on your Mac.
            </span>
          </h1>

          {/* Concise Subtitle */}
          <p
            className="landing-hero-line mx-auto mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg"
            style={{ '--hero-delay': '200ms' } as React.CSSProperties}
          >
            Coordinate persistent Claude Code, Codex, Antigravity CLI, and
            OpenCode specialists in one native macOS &amp; iPhone workspace—with
            private Browser Box, inline approvals, and 6 parallel Git worktrees.
          </p>

          {/* Dual Pill CTAs */}
          <div
            className="landing-hero-line mt-7 flex flex-wrap items-center justify-center gap-3"
            style={{ '--hero-delay': '260ms' } as React.CSSProperties}
          >
            <DownloadButton variant="primary" label="Download for Mac" />
            <a
              href="#download"
              className="btn-pill-glass inline-flex items-center justify-center gap-2 px-6 py-3 text-sm"
            >
              <Terminal className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>Homebrew / GitHub</span>
            </a>
          </div>

          {/* Clean One-Line Metadata */}
          <p
            className="landing-hero-line mt-5 font-mono text-xs text-subtle"
            style={{ '--hero-delay': '320ms' } as React.CSSProperties}
          >
            macOS 14+ · Free forever (MIT) · BYO Claude, Codex, Gemini &amp;
            OpenCode
          </p>
        </div>
      </section>

      {/* ==================== 2. REAL APP SHOWCASE (#workspace / #screens) ==================== */}
      <section
        id="workspace"
        aria-labelledby="workspace-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-18 sm:px-6 sm:pb-24"
      >
        {/* Preserve #screens deep-link anchor */}
        <div id="screens" className="scroll-mt-24" />
        <h2 id="workspace-heading" className="sr-only">
          Real SwarmHub macOS and iPhone screenshots
        </h2>

        <ScreenInspector priority version={version} />
      </section>

      {/* ==================== 3. "YOUR AGENTS WORK TOGETHER" NETWORK SECTION (#how-it-works) ==================== */}
      <section
        id="how-it-works"
        aria-labelledby="network-heading"
        className="relative overflow-x-clip border-y border-line py-18 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="dot-grid-masked pointer-events-none absolute inset-0 -z-10 select-none opacity-75"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              Multi-agent orchestration
            </p>
            <h2
              id="network-heading"
              className="text-section-heading mt-3 text-ink"
            >
              Your agents work together.
            </h2>
            <p className="mx-auto mt-4 max-w-[60ch] text-sm leading-relaxed text-muted sm:text-base">
              Ask Jarvis once. Your Main bot delegates coding slices to parallel
              Git worktrees, hands web work to Operator in Browser Box, and
              coordinates Infra on your SSH hosts—returning one clean review.
            </p>
          </div>

          {/* Architectural Network Flow Diagram */}
          <div className="mx-auto mt-12 max-w-5xl">
            {/* Top Hub Node: Jarvis ★ */}
            <div className="flex justify-center">
              <div className="w-full max-w-md rounded-[20px] border border-line-strong bg-card p-5 text-left">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pastel-lavender font-mono text-sm font-bold text-[#141414]">
                    ★
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-ink">
                        Jarvis · Main Bot
                      </h3>
                      <span className="font-mono text-[11px] text-muted">
                        Claude Code
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted">
                      Plans, delegates, and synthesizes across your fleet
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Crisp SVG Hairline Connector Paths (Desktop) */}
            <div
              className="relative mx-auto hidden h-14 max-w-4xl md:block"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 900 72"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                <path
                  d="M 450 0 L 450 28 Q 450 38 440 38 L 160 38 Q 150 38 150 48 L 150 72"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 450 0 L 450 72"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                <path
                  d="M 450 0 L 450 28 Q 450 38 460 38 L 740 38 Q 750 38 750 48 L 750 72"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                <circle cx="150" cy="56" r="3" fill="var(--sh-pastel-mint)" />
                <circle cx="450" cy="38" r="3" fill="var(--sh-pastel-sky)" />
                <circle cx="750" cy="56" r="3" fill="var(--sh-pastel-gold)" />
              </svg>
            </div>

            {/* Mobile vertical connector */}
            <div
              className="mx-auto flex h-7 w-px bg-line-strong md:hidden"
              aria-hidden="true"
            />

            {/* 3 Specialist Worker Nodes */}
            <div className="grid gap-4 md:grid-cols-3">
              {/* Node 1: Parallel Worktree Helpers */}
              <article className="rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pastel-mint text-[#141414]">
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      Parallel Helpers
                    </h3>
                    <p className="font-mono text-[11px] text-subtle">
                      Up to 6× --worktree
                    </p>
                  </div>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  Isolated Git worktrees execute simultaneously, followed by a
                  prompt-free Codex or Antigravity cross-AI{' '}
                  <code className="rounded bg-elevated px-1 py-0.5 text-xs text-ink-secondary">
                    --review
                  </code>{' '}
                  before merging.
                </p>
              </article>

              {/* Node 2: Operator in Browser Box */}
              <article className="rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pastel-sky text-[#141414]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      Operator · Web Bot
                    </h3>
                    <p className="font-mono text-[11px] text-subtle">
                      Browser Box · TigerVNC
                    </p>
                  </div>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  Your designated Browser bot runs isolated container Chrome or
                  a scoped Mac Chrome tab group with live narration, blind
                  logins, and 1-click Take over.
                </p>
              </article>

              {/* Node 3: Infra on SSH Servers */}
              <article className="rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pastel-gold text-[#141414]">
                    <Server className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      Infra · SSH Servers
                    </h3>
                    <p className="font-mono text-[11px] text-subtle">
                      Always-on Rust herdr
                    </p>
                  </div>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  Always-on Linux or Mac hosts run zero-token CI, webhook, IMAP,
                  and web diff triggers plus budgeted{' '}
                  <code className="rounded bg-elevated px-1 py-0.5 text-xs text-ink-secondary">
                    /goal
                  </code>{' '}
                  loops overnight.
                </p>
              </article>
            </div>

            {/* Bottom Human-in-the-Loop Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-line bg-card/85 px-5 py-3.5 text-xs text-muted">
              <div className="flex items-center gap-2.5 text-ink-secondary">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-sage"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-semibold text-ink">
                    Human-in-the-loop by design:
                  </strong>{' '}
                  Human messages preempt bot chatter, safe defaults never grant
                  consent, and secrets stay masked in prompts &amp; reviews.
                </span>
              </div>
              <a
                href="/setup/#how-it-works"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-accent hover:underline"
              >
                Full architecture
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. "WHAT SWARMHUB DOES" REAL SCREENSHOT BENTO GRID (#capabilities / #together) ==================== */}
      <section
        id="capabilities"
        aria-labelledby="features-bento-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-18 sm:px-6 sm:py-24"
      >
        <div id="together" className="scroll-mt-24" />

        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
            Inside the real app
          </p>
          <h2
            id="features-bento-heading"
            className="text-section-heading mt-3 text-ink"
          >
            What SwarmHub does.
          </h2>
          <p className="mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
            Every surface below is a real capture from the native macOS and
            iPhone apps—click any screen to inspect it full size.
          </p>
        </div>

        {/* 6-Card Real Screenshot Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BENTO_REAL_CARDS.map((card) => {
            const primary = screenIndexMap.get(card.screenId);
            const secondary = card.secondaryScreenId
              ? screenIndexMap.get(card.secondaryScreenId)
              : undefined;
            if (!primary) return null;

            const isIphonePair = Boolean(
              primary.item.platform === 'iphone' && secondary,
            );
            const isNarrowPanel = primary.item.framing === 'panel';
            const isWideStrip = primary.item.framing === 'wide';

            return (
              <article
                key={card.id}
                className="flex flex-col justify-between overflow-hidden rounded-[20px] border border-line bg-card transition-colors hover:border-line-strong"
              >
                <div className="p-6 pb-4">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {card.description}
                  </p>
                </div>

                {/* Real Dark/Light Screenshot Stage */}
                <div className="px-4 pb-4">
                  <button
                    type="button"
                    onClick={() => setBentoLightboxIndex(primary.index)}
                    aria-label={`Inspect real screenshot: ${card.title}`}
                    className="group relative flex h-[230px] w-full items-center justify-center overflow-hidden rounded-2xl border border-line bg-frame-inset p-3 text-left transition-colors hover:border-line-strong"
                  >
                    {isIphonePair && secondary ? (
                      <div className="flex items-end justify-center gap-3">
                        <div className="rounded-[20px] border-[3px] border-[#2c2c2e] bg-[#0b0b0c] p-0.5 shadow-lg transition-transform duration-200 group-hover:-translate-y-0.5">
                          <div className="overflow-hidden rounded-[16px]">
                            <img
                              src={getScreenSrc(primary.item, theme)}
                              alt={primary.item.alt}
                              width={primary.item.width}
                              height={primary.item.height}
                              loading="lazy"
                              decoding="async"
                              className="block h-[196px] w-auto object-contain"
                            />
                          </div>
                        </div>
                        <div className="rounded-[20px] border-[3px] border-[#2c2c2e] bg-[#0b0b0c] p-0.5 shadow-lg transition-transform duration-200 group-hover:translate-y-0.5">
                          <div className="overflow-hidden rounded-[16px]">
                            <img
                              src={getScreenSrc(secondary.item, theme)}
                              alt={secondary.item.alt}
                              width={secondary.item.width}
                              height={secondary.item.height}
                              loading="lazy"
                              decoding="async"
                              className="block h-[196px] w-auto object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    ) : isNarrowPanel ? (
                      <img
                        src={getScreenSrc(primary.item, theme)}
                        alt={primary.item.alt}
                        width={primary.item.width}
                        height={primary.item.height}
                        loading="lazy"
                        decoding="async"
                        className="block max-h-[204px] w-auto rounded-xl border border-line-strong object-contain shadow-md transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : isWideStrip ? (
                      <img
                        src={getScreenSrc(primary.item, theme)}
                        alt={primary.item.alt}
                        width={primary.item.width}
                        height={primary.item.height}
                        loading="lazy"
                        decoding="async"
                        className="block max-h-[196px] w-full rounded-xl border border-line-strong object-contain shadow-md transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <img
                        src={getScreenSrc(primary.item, theme)}
                        alt={primary.item.alt}
                        width={primary.item.width}
                        height={primary.item.height}
                        loading="lazy"
                        decoding="async"
                        className="block max-h-[204px] w-auto max-w-full rounded-xl border border-line-strong object-contain shadow-md transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    )}

                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Zoom
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* BYO AI Runtimes Strip */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {AI_RUNTIMES.map((rt) => (
            <div
              key={rt.id}
              className="flex items-start gap-3 rounded-[20px] border border-line bg-card px-4 py-4 transition-colors hover:border-line-strong"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                <RuntimeIcon id={rt.id} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-semibold text-ink">{rt.name}</h3>
                  {rt.badge && (
                    <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                      {rt.badge}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-muted">{rt.tagline}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href="/features/"
            className="btn-pill-glass inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            <span>Explore full capability matrix</span>
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ==================== 5. SIGNATURE STICKY-STACKING MATTE PASTEL SHOWCASE CARDS ==================== */}
      <section
        aria-labelledby="pastel-stack-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
            Why teams switch to SwarmHub
          </p>
          <h2
            id="pastel-stack-heading"
            className="text-section-heading mt-3 text-ink"
          >
            Your hardware. Your models. Zero lock-in.
          </h2>
        </div>

        <div className="space-y-6 pb-6">
          {pastelStackCards.map((card) => (
            <article
              key={card.id}
              className={`pastel-card-surface rounded-[28px] p-7 sm:p-10 md:sticky ${card.stickyTop}`}
              style={{
                backgroundColor: card.bgVar,
                boxShadow: 'var(--sh-shadow-lg)',
              }}
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-tabular inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141414] text-xs font-semibold text-white">
                      {card.index}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#141414]/84">
                      {card.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[#141414] sm:text-4xl">
                    {card.title}
                  </h3>

                  <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#141414]/85">
                    {card.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[#141414]/16 bg-[#141414]/8 px-3 py-1 text-xs font-medium text-[#141414]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <a
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#262626]"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* High-contrast tactile spec panel */}
                <div className="lg:col-span-5">
                  <div className="rounded-[22px] border border-[#141414]/15 bg-[#141414]/8 p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-[#141414]/14 pb-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141414]/84">
                        At a glance
                      </span>
                      <Zap
                        className="h-4 w-4 text-[#141414]"
                        aria-hidden="true"
                      />
                    </div>
                    <dl className="mt-4 space-y-4">
                      {card.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="flex flex-col gap-0.5 border-b border-[#141414]/10 pb-3 last:border-none last:pb-0"
                        >
                          <dt className="text-xs font-medium text-[#141414]/84">
                            {metric.label}
                          </dt>
                          <dd className="font-mono text-sm font-semibold text-[#141414]">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ==================== 6. COLOR-BLOCK DOWNLOAD / INSTALL CARDS (#download) ==================== */}
      <DownloadBand secondaryHref="/setup/" secondaryLabel="Full setup guide" />

      {/* ==================== 7. CLEAN FAQ ACCORDION & OPEN SOURCE (#open-source) ==================== */}
      <section
        id="open-source"
        aria-labelledby="open-source-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              Questions &amp; transparency
            </p>
            <h2
              id="open-source-heading"
              className="text-section-heading mt-3 text-ink"
            >
              Frequently asked.
            </h2>
            <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted sm:text-base">
              SwarmHub is $0 forever under the MIT license. Everything stays on
              your Mac or your own SSH server.
            </p>

            {/* Grok Bot migration callout */}
            <div className="mt-7 rounded-[20px] border border-line bg-card p-5">
              <h3 className="text-sm font-semibold text-ink">
                Moving from Grok Bot?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Use <strong className="text-ink">Bring my Grok bot</strong>{' '}
                during setup to import instructions and local chat history with
                automatic secret filtering.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a
                  href="/vs/grok-bot/"
                  className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
                >
                  SwarmHub vs Grok Bot
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="/setup/#agents"
                  className="font-medium text-muted transition-colors hover:text-ink"
                >
                  Import steps
                </a>
              </div>
            </div>

            {/* Cookieless analytics note */}
            <div className="mt-4 rounded-[20px] border border-line bg-frame-inset/70 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                Cookieless privacy
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                The Mac app collects zero telemetry by default (optional daily
                anonymous count in Settings → General). This website sets zero
                cookies, logs zero IPs, and respects Do Not Track. Your browser
                queries GitHub’s public API (
                <code className="text-ink-secondary">api.github.com</code> and{' '}
                <code className="text-ink-secondary">img.shields.io</code>) to
                resolve the latest installer and star count.
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_QUESTIONS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group rounded-[20px] border border-line bg-card px-6 py-4 transition-colors open:border-line-strong"
              >
                <summary className="flex list-none items-center justify-between gap-4 text-sm font-semibold text-ink sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3.5 max-w-[66ch] text-sm leading-relaxed text-muted">
                  {item.answer}{' '}
                  {item.link && (
                    <a
                      href={item.link.href}
                      className="font-medium text-accent hover:underline"
                    >
                      {item.link.label}
                    </a>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ScreenLightbox
        screens={ALL_SCREENS}
        activeIndex={bentoLightboxIndex}
        onClose={() => setBentoLightboxIndex(null)}
        onSelect={setBentoLightboxIndex}
      />
    </>
  );
}
