import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Clock,
  GitBranch,
  Globe,
  Laptop,
  ListChecks,
  Loader2,
  MessageSquare,
  MousePointerClick,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import { PillNav, type PillNavItem } from '@/components/reactbits';
import { ScreenInspector } from '@/components/screens';
import { WorkspaceShowcase } from '@/components/workspace';
import { AI_RUNTIMES, HOME_QUESTIONS } from '@/data/features';
import { useReleases } from '@/lib/releases';
import {
  DownloadBand,
  RuntimeIcon,
} from './shared/PagePrimitives';

type PreviewMode = 'workspace' | 'screenshots';

const PREVIEW_TABS: PillNavItem[] = [
  {
    id: 'workspace',
    label: 'Interactive workspace',
    icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />,
  },
  {
    id: 'screenshots',
    label: 'Real Mac & iPhone screens',
    icon: <Laptop className="h-3.5 w-3.5" aria-hidden="true" />,
    badge: 13,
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

const PASTEL_STACK_CARDS: PastelStackCard[] = [
  {
    id: 'free-forever',
    index: '01',
    eyebrow: 'Open source · MIT license',
    title: '$0 · Free forever (MIT)',
    description:
      'Keep your existing Claude Code, Codex, Antigravity CLI, and OpenCode subscriptions or API keys. SwarmHub runs locally with zero hosted proxy, zero subscription fee, and zero token markup.',
    bgVar: 'var(--sh-pastel-lavender)',
    stickyTop: 'md:top-24',
    chips: ['Claude Code', 'Codex', 'Antigravity CLI', 'OpenCode', 'Team Packs'],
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
      'Give your designated Browser bot an isolated container Chrome—or pair your own Mac Chrome in a scoped tab group. Watch live over TigerVNC, follow the gliding narration cursor, autofill saved passwords blindly, and click Take over anytime.',
    bgVar: 'var(--sh-pastel-mint)',
    stickyTop: 'md:top-28',
    chips: ['TigerVNC live watch', '1-click Take over', 'Blind logins', '/files volume', 'Pop-out window'],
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
    chips: ['macOS 14+ Universal', 'Linux musl herdr', 'iOS 18+ Tailscale', 'Menu bar modes', 'ntfy & Slack alerts'],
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
    eyebrow: 'SwarmHub v0.8.162 · Server 0.2.70',
    title: 'Built for Speed & Control',
    description:
      'Coalesce rapid thoughts with 5-second Burst-Hold, route bot chatter through a priority-lane outbox with instant Stop-hook wakes, dispatch 6 isolated Git worktrees, and run prompt-free cross-AI code reviews before merging.',
    bgVar: 'var(--sh-pastel-gold)',
    stickyTop: 'md:top-36',
    chips: ['5s Burst-Hold', 'Priority outbox', '6× --worktree', 'Cross-AI --review', 'Instant rollback'],
    metrics: [
      { label: 'Concurrent helpers', value: 'Up to 6 Git worktrees' },
      { label: 'Outbox safety', value: '25s uncertain-send guard' },
      { label: 'Server updates', value: 'Self-updating + rollback' },
    ],
    ctaLabel: 'See v0.8.162 changelog',
    ctaHref: '/features/#recent-releases',
  },
];

export function HomePage() {
  const { version } = useReleases();
  const [previewMode, setPreviewMode] = useState<PreviewMode>('workspace');

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#screens') {
        setPreviewMode('screenshots');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <>
      {/* ==================== 1. HERO (#why-swarmhub) ==================== */}
      <section
        id="why-swarmhub"
        className="relative overflow-x-clip px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20"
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
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card/90 px-4 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-line-strong hover:bg-card-hover hover:text-ink"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-sage"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px]">{version}</span>
              <span className="text-muted">·</span>
              <span>Live Fleet Todos, Burst-Hold &amp; Priority Outbox</span>
              <ArrowRight className="h-3 w-3 text-muted" aria-hidden="true" />
            </a>
          </div>

          {/* Monumental Centered Headline */}
          <h1 className="text-hero-monumental mx-auto mt-8 max-w-4xl">
            <span
              className="landing-hero-line block text-muted"
              style={{ '--hero-delay': '60ms' } as React.CSSProperties}
            >
              Meet SwarmHub.
            </span>
            <span
              className="landing-hero-line mt-1 block text-ink"
              style={{ '--hero-delay': '140ms' } as React.CSSProperties}
            >
              Run a team of AI agents on your Mac.
            </span>
          </h1>

          {/* Concise Subtitle */}
          <p
            className="landing-hero-line mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ '--hero-delay': '220ms' } as React.CSSProperties}
          >
            Coordinate persistent Claude Code, Codex, Antigravity CLI, and
            OpenCode specialists in one native macOS &amp; iPhone workspace—with
            private Browser Box, inline approvals, and 6 parallel Git worktrees.
          </p>

          {/* Dual Pill CTAs */}
          <div
            className="landing-hero-line mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ '--hero-delay': '290ms' } as React.CSSProperties}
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
            className="landing-hero-line mt-6 font-mono text-xs text-subtle"
            style={{ '--hero-delay': '350ms' } as React.CSSProperties}
          >
            macOS 14+ · Free forever (MIT) · BYO Claude, Codex, Gemini &amp;
            OpenCode
          </p>
        </div>
      </section>

      {/* ==================== 2. FULL-BLEED APP SHOWCASE FRAME (#workspace / #screens) ==================== */}
      <section
        id="workspace"
        aria-labelledby="workspace-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-28"
      >
        {/* Preserve #screens deep-link anchor */}
        <div id="screens" className="scroll-mt-24" />

        <div
          className="overflow-hidden rounded-[22px] border border-line-strong bg-frame p-2.5 sm:p-4"
          style={{ boxShadow: 'var(--sh-shadow-lg)' }}
        >
          {/* Frame Chrome Bar: Toggle between Interactive Workspace & Real Screenshots */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1.5 pt-1">
            <div className="flex items-center gap-2.5">
              <h2
                id="workspace-heading"
                className="text-xs font-semibold tracking-tight text-ink-secondary sm:text-sm"
              >
                SwarmHub {version} Workspace
              </h2>
              <span className="hidden rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted sm:inline-flex">
                server 0.2.70
              </span>
            </div>

            <PillNav
              items={PREVIEW_TABS}
              activeId={previewMode}
              onSelect={(id) => setPreviewMode(id as PreviewMode)}
              layoutId="hero-preview-mode"
              ariaLabel="Choose interactive workspace or real screenshots"
              size="sm"
            />
          </div>

          {previewMode === 'workspace' ? (
            <WorkspaceShowcase />
          ) : (
            <ScreenInspector />
          )}
        </div>
      </section>

      {/* ==================== 3. "YOUR AGENTS WORK TOGETHER" NETWORK SECTION (#how-it-works) ==================== */}
      <section
        id="how-it-works"
        aria-labelledby="network-heading"
        className="relative overflow-x-clip border-y border-line py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="dot-grid-masked pointer-events-none absolute inset-0 -z-10 select-none opacity-80"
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
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Ask Jarvis once. Your Main bot delegates coding slices to parallel
              Git worktrees, hands web work to Operator in Browser Box, and
              coordinates Infra on your SSH hosts—returning one clean review.
            </p>
          </div>

          {/* Architectural Network Flow Diagram */}
          <div className="mx-auto mt-14 max-w-5xl">
            {/* Top Hub Node: Jarvis ★ */}
            <div className="flex justify-center">
              <div className="relative w-full max-w-md rounded-[20px] border border-line-strong bg-card p-5 text-left">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pastel-lavender font-mono text-sm font-bold text-[#141414]">
                      ★
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-ink">
                          Jarvis · Main Bot
                        </h3>
                        <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-ink-secondary">
                          Claude Code
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted">
                        Plans, delegates &amp; synthesizes across your fleet
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-2.5 py-1 font-mono text-[10px] font-semibold text-sage">
                    <span
                      className="sh-network-pulse h-1.5 w-1.5 rounded-full bg-sage"
                      aria-hidden="true"
                    />
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Crisp SVG Hairline Connector Paths (Desktop) */}
            <div
              className="relative mx-auto hidden h-16 max-w-4xl md:block"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 900 80"
                fill="none"
                preserveAspectRatio="none"
                className="h-full w-full"
              >
                {/* Left branch */}
                <path
                  d="M 450 0 L 450 32 Q 450 42 440 42 L 160 42 Q 150 42 150 52 L 150 80"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                {/* Center branch */}
                <path
                  d="M 450 0 L 450 80"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                {/* Right branch */}
                <path
                  d="M 450 0 L 450 32 Q 450 42 460 42 L 740 42 Q 750 42 750 52 L 750 80"
                  stroke="var(--sh-line-strong)"
                  strokeWidth="1.25"
                />
                {/* Animated pulse dots on junctions */}
                <circle
                  cx="150"
                  cy="64"
                  r="3.5"
                  fill="var(--sh-pastel-mint)"
                  className="sh-network-pulse"
                />
                <circle
                  cx="450"
                  cy="44"
                  r="3.5"
                  fill="var(--sh-pastel-sky)"
                  className="sh-network-pulse"
                  style={{ animationDelay: '0.6s' }}
                />
                <circle
                  cx="750"
                  cy="64"
                  r="3.5"
                  fill="var(--sh-pastel-gold)"
                  className="sh-network-pulse"
                  style={{ animationDelay: '1.2s' }}
                />
              </svg>
            </div>

            {/* Mobile vertical connector */}
            <div
              className="mx-auto flex h-8 w-px bg-line-strong md:hidden"
              aria-hidden="true"
            />

            {/* 3 Specialist Worker Nodes */}
            <div className="grid gap-4 md:grid-cols-3">
              {/* Node 1: Parallel Worktree Helpers */}
              <article className="rounded-[20px] border border-line bg-card p-5 transition-colors hover:border-line-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pastel-mint text-[#141414]">
                    <GitBranch className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                    6× --worktree
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  Parallel Helpers
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Isolated Git worktrees execute simultaneously, followed by a
                  prompt-free Codex or Antigravity cross-AI{' '}
                  <code className="rounded bg-elevated px-1 py-0.5 text-xs text-ink-secondary">
                    --review
                  </code>
                  .
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    feat/auth
                  </span>
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    fix/vnc
                  </span>
                  <span className="rounded-full bg-sage-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage">
                    review: pass
                  </span>
                </div>
              </article>

              {/* Node 2: Operator in Browser Box */}
              <article className="rounded-[20px] border border-line bg-card p-5 transition-colors hover:border-line-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pastel-sky text-[#141414]">
                    <Globe className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                    Browser Box
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  Operator · Web Bot
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Designated globe-badge bot runs isolated container Chrome or
                  Mac Chrome tab groups with live TigerVNC watch and blind
                  autofill.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    browser_narrate
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    1-click Take over
                  </span>
                </div>
              </article>

              {/* Node 3: Infra on SSH Servers */}
              <article className="rounded-[20px] border border-line bg-card p-5 transition-colors hover:border-line-strong">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-pastel-gold text-[#141414]">
                    <Server className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-line bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink-secondary">
                    SSH · herdr
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  Infra · SSH Servers
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Always-on Linux or Mac hosts run zero-token CI, webhook, IMAP,
                  and web diff triggers plus budgeted{' '}
                  <code className="rounded bg-elevated px-1 py-0.5 text-xs text-ink-secondary">
                    /goal
                  </code>{' '}
                  loops overnight.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    0-token poll
                  </span>
                  <span className="rounded-full bg-amber-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber">
                    ntfy / Slack
                  </span>
                </div>
              </article>
            </div>

            {/* Bottom Human-in-the-Loop Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-line bg-card/80 px-5 py-3.5 text-xs text-muted">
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

      {/* ==================== 4. "WHAT SWARMHUB DOES" BENTO GRID (#capabilities / #together) ==================== */}
      <section
        id="capabilities"
        aria-labelledby="features-bento-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28"
      >
        <div id="together" className="scroll-mt-24" />

        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
            SwarmHub {version} capabilities
          </p>
          <h2
            id="features-bento-heading"
            className="text-section-heading mt-3 text-ink"
          >
            What SwarmHub does.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Every primitive you need to steer a real fleet of coding, browsing,
            and ops bots—crafted in native SwiftUI with zero terminal clutter.
          </p>
        </div>

        {/* 6-Card Tactile Bento Grid with Inline UI Mini-Previews */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Fleet Todos & Live Checklists */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <ListChecks className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  Mac + iOS
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Fleet Todos &amp; Live Checklists
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Watch bots check off live structured steps right in chat, rolled
                up into a unified Fleet Todos view across your entire team.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 space-y-2 rounded-2xl border border-line bg-frame-inset/80 p-3.5 text-xs">
              <div className="flex items-center justify-between font-mono text-[10px] text-subtle">
                <span>FLEET TODOS · 3 ACTIVE</span>
                <span className="text-sage">2/3 done</span>
              </div>
              <div className="flex items-center gap-2 text-muted line-through">
                <CheckCircle2
                  className="h-3.5 w-3.5 shrink-0 text-sage"
                  aria-hidden="true"
                />
                <span className="truncate">Index Project Notes in SQLite FTS5</span>
              </div>
              <div className="flex items-center gap-2 text-ink">
                <Loader2
                  className="h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="truncate">Run Codex --review on PR #412</span>
              </div>
              <div className="flex items-center gap-2 text-muted">
                <Circle
                  className="h-3.5 w-3.5 shrink-0 text-subtle"
                  aria-hidden="true"
                />
                <span className="truncate">Verify staging deploy in Browser Box</span>
              </div>
            </div>
          </article>

          {/* Card 2: Private Browser Box */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  TigerVNC
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Private Browser Box
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Isolated container Chrome or Mac Chrome tab group with visual
                cursor ripples, blind password autofill, and instant Take over.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-frame-inset/80">
              <div className="flex items-center justify-between border-b border-line px-3 py-2 text-[10px]">
                <div className="flex items-center gap-1.5 font-mono text-muted">
                  <span className="h-2 w-2 rounded-full bg-sage" />
                  <span>SwarmHub · Operator</span>
                </div>
                <span className="rounded-full bg-pastel-mint px-2 py-0.5 font-semibold text-[#141414]">
                  Take over
                </span>
              </div>
              <div className="relative flex flex-col gap-2 p-3.5">
                <div className="h-2 w-2/3 rounded-full bg-elevated" />
                <div className="h-2 w-1/2 rounded-full bg-elevated" />
                <div className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong bg-card px-2.5 py-1 text-[11px] text-ink">
                  <MousePointerClick
                    className="h-3 w-3 text-accent"
                    aria-hidden="true"
                  />
                  <span>Filling saved login (blind)…</span>
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: Burst-Hold & Priority Outbox */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  5s coalesce
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Burst-Hold &amp; Priority Outbox
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Typing-aware 5s Burst-Hold merges rapid follow-ups into one
                turn, while priority lanes separate urgent Wakes from quiet FYI
                cards.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-line bg-frame-inset/80 p-3.5 text-xs">
              <div className="rounded-[22px] border border-line bg-card px-3.5 py-2 text-ink-secondary">
                Also check the mobile header spacing before merging
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-mono text-amber">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Holding 3.8s
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-line bg-elevated px-2 py-0.5 text-[10px] text-muted">
                    Cancel
                  </span>
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-semibold text-canvas">
                    Send now
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Parallel Git Worktrees */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  6 concurrent
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                Parallel Git Worktrees
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Run up to 6 isolated{' '}
                <code className="rounded bg-elevated px-1 py-0.5 text-xs text-ink-secondary">
                  --worktree
                </code>{' '}
                helpers simultaneously and verify diffs with an independent
                cross-provider AI review.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 space-y-1.5 rounded-2xl border border-line bg-frame-inset/80 p-3.5 font-mono text-[11px]">
              <div className="flex items-center justify-between rounded-xl bg-card px-2.5 py-1.5">
                <span className="truncate text-ink">wt/fts5-search</span>
                <span className="rounded-full bg-sage-soft px-2 py-0.5 text-[10px] text-sage">
                  pass
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-card px-2.5 py-1.5">
                <span className="truncate text-ink">wt/vnc-reconnect</span>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] text-accent">
                  running
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-card px-2.5 py-1.5">
                <span className="truncate text-muted">codex --review</span>
                <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] text-amber">
                  cross-AI
                </span>
              </div>
            </div>
          </article>

          {/* Card 5: FTS5 Second Brain Notes */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <Search className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  SQLite FTS5
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                FTS5 Second Brain Notes
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Operator-reviewed project notes with immutable revision history
                and instant BM25 ranked snippet search across every repo.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 space-y-2 rounded-2xl border border-line bg-frame-inset/80 p-3.5 text-xs">
              <div className="flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-[11px] text-ink">
                <Search className="h-3 w-3 text-muted" aria-hidden="true" />
                <span>ssh tunnel backoff</span>
                <span className="ml-auto text-[10px] text-subtle">1.4ms</span>
              </div>
              <div className="rounded-xl bg-card px-3 py-2 text-[11px] leading-relaxed text-muted">
                <div className="flex items-center justify-between font-mono text-[10px] text-ink-secondary">
                  <span>herdr-networking.md</span>
                  <span>rev #14</span>
                </div>
                <p className="mt-1">
                  …auto-recovers dropped <mark className="rounded bg-pastel-gold px-1 text-[#141414]">SSH tunnels</mark> with keep-alive…
                </p>
              </div>
            </div>
          </article>

          {/* Card 6: iPhone Companion */}
          <article className="flex flex-col justify-between rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-line-strong">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-ink">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-elevated px-2.5 py-0.5 font-mono text-[10px] text-muted">
                  Tailscale
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                iPhone Companion
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Pair in one click over Tailscale. Approve Needs Attention cards,
                watch Fleet Todos, and steer running turns away from your desk.
              </p>
            </div>

            {/* Mini UI Preview */}
            <div className="mt-5 space-y-2.5 rounded-2xl border border-line bg-frame-inset/80 p-3.5 text-xs">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-ink">Needs Attention</span>
                <span className="rounded-full bg-pastel-sky px-2 py-0.5 font-mono text-[10px] font-semibold text-[#141414]">
                  Recommended
                </span>
              </div>
              <p className="text-[11px] text-muted">
                Merge <code className="text-ink-secondary">feat/browser-popups</code>{' '}
                after Codex review pass?
              </p>
              <div className="flex items-center gap-2">
                <span className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-canvas">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Approve
                </span>
                <span className="inline-flex flex-1 items-center justify-center rounded-full border border-line bg-card px-2.5 py-1 text-[11px] text-muted">
                  Hold
                </span>
              </div>
            </div>
          </article>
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
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mx-auto mb-14 max-w-2xl text-center">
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

        <div className="space-y-6 pb-8">
          {PASTEL_STACK_CARDS.map((card) => (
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
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#141414] font-mono text-xs font-semibold text-white">
                      {card.index}
                    </span>
                    <span className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-3 py-1 font-mono text-xs font-medium text-[#141414]">
                      {card.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl font-semibold tracking-tight text-[#141414] sm:text-4xl">
                    {card.title}
                  </h3>

                  <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#141414]/85">
                    {card.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {card.chips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-[#141414]/15 bg-[#141414]/8 px-3 py-1 text-xs font-medium text-[#141414]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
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
                  <div className="rounded-[22px] border border-[#141414]/14 bg-[#141414]/8 p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-[#141414]/14 pb-3">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#141414]/82">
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
                          <dt className="text-xs font-medium text-[#141414]/82">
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
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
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
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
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
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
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
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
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
    </>
  );
}
