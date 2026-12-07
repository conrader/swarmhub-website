import {
  ArrowRight,
  ChevronDown,
  Globe,
  KeyRound,
  Lock,
  Monitor,
  MousePointerClick,
  Radio,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import {
  AuroraBackdrop,
  BlurText,
  CountUp,
  ShinyText,
  SpotlightCard,
} from '@/components/reactbits';
import { ScreenInspector } from '@/components/screens';
import { WorkspaceShowcase } from '@/components/workspace';
import {
  AI_RUNTIMES,
  BROWSER_BOX_PILLARS,
  CAPABILITIES_BENTO,
  HOME_QUESTIONS,
  HOW_IT_WORKS_STEPS,
} from '@/data/features';
import { useReleases } from '@/lib/releases';
import {
  DownloadBand,
  GitHubStarLink,
  HomebrewChip,
  RuntimeIcon,
  ThemeDiagram,
} from './shared/PagePrimitives';

const BROWSER_BOX_ICONS = [
  Globe,
  Monitor,
  Radio,
  MousePointerClick,
  KeyRound,
  Upload,
];

export function HomePage() {
  const { version, detail, starCount } = useReleases();

  return (
    <>
      {/* ==================== HERO (#why-swarmhub) ==================== */}
      <AuroraBackdrop className="border-b border-line">
        <section
          id="why-swarmhub"
          className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/features/#recent-releases"
              className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/90 px-3.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent-border hover:bg-card"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <ShinyText>
                {version} · What’s new
              </ShinyText>
              <ArrowRight className="h-3 w-3 text-muted" aria-hidden="true" />
            </a>
            <span className="inline-flex items-center rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
              $0 · Free forever · MIT
            </span>
          </div>

          <BlurText
            as="h1"
            text="An open-source Grok Bot alternative for Mac."
            className="text-display mt-6 max-w-4xl text-4xl text-ink sm:text-5xl lg:text-[3.5rem]"
          />

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Run Claude Code, Codex, Antigravity CLI (beta), or OpenCode as
            persistent bots on your Mac or SSH server. Watch or take over
            Browser Box live, approve choices inline, and ship with up to 6
            parallel worktree helpers.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <DownloadButton variant="primary" />
            <GitHubStarLink withMagnet />
            <a
              href="/setup/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card-hover"
            >
              Setup guide
              <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-5 flex flex-col items-start gap-2.5">
            <HomebrewChip />
            <p
              data-release-detail=""
              className="font-mono text-xs text-muted"
            >
              {detail} · Provider charges are separate.
            </p>
          </div>

          {/* Proof strip */}
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-line bg-surface/90 p-4">
              <dt className="text-xs font-medium text-muted">
                Parallel worktree helpers
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                <CountUp to={6} />
                <span className="ml-1.5 font-mono text-xs font-normal text-muted">
                  --worktree
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-surface/90 p-4">
              <dt className="text-xs font-medium text-muted">
                AI runtimes supported
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                <CountUp to={4} />
                <span className="ml-1.5 text-xs font-normal text-muted">
                  bring your own
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-surface/90 p-4">
              <dt className="text-xs font-medium text-muted">
                SwarmHub app price
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                <CountUp to={0} prefix="$" />
                <span className="ml-1.5 text-xs font-normal text-muted">
                  forever
                </span>
              </dd>
            </div>
            <div className="rounded-2xl border border-line bg-surface/90 p-4">
              <dt className="text-xs font-medium text-muted">
                {starCount ? 'GitHub stars · MIT' : 'Open source · MIT'}
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">
                {starCount ? (
                  <span className="font-mono-tabular">{starCount}</span>
                ) : (
                  <CountUp to={100} suffix="%" />
                )}
                <span className="ml-1.5 text-xs font-normal text-muted">
                  open source
                </span>
              </dd>
            </div>
          </dl>
        </section>
      </AuroraBackdrop>

      {/* ==================== INTERACTIVE WORKSPACE (#workspace) ==================== */}
      <section
        id="workspace"
        aria-labelledby="workspace-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Interactive preview
            </p>
            <h2
              id="workspace-heading"
              className="text-heading mt-2 text-2xl text-ink sm:text-3xl"
            >
              Experience the v0.8.161+ workspace live
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Switch between Browser Box, Needs Attention inline approvals,
              parallel worktree helpers with cross-AI review, live Fleet Todos,
              Second Brain search, and 5-second Burst-Hold messaging.
            </p>
          </div>
          <a
            href="/features/"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-line-strong bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-card-hover sm:self-auto"
          >
            All features
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>

        <WorkspaceShowcase />
      </section>

      {/* ==================== BROWSER BOX SPOTLIGHT (#together) ==================== */}
      <section
        id="together"
        aria-labelledby="browser-spotlight-heading"
        className="border-y border-line bg-surface/50"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Browser Box &amp; Chrome on this Mac
              </span>
              <h2
                id="browser-spotlight-heading"
                className="text-heading mt-3 text-2xl text-ink sm:text-3xl"
              >
                Watch your bot browse live—and take over in one click.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Give one designated Browser bot (marked with a globe badge) a
                private containerized Chrome on your Mac or Linux server, or
                pair your own Mac Chrome in an isolated{' '}
                <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                  SwarmHub · &lt;bot&gt;
                </code>{' '}
                tab group.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/features/#browser-box"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-card-hover"
              >
                Explore Browser Box
              </a>
              <a
                href="/setup/#browser-box"
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                Enable in 1 command
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BROWSER_BOX_PILLARS.map((pillar, index) => {
              const Icon = BROWSER_BOX_ICONS[index % BROWSER_BOX_ICONS.length];
              return (
                <SpotlightCard key={pillar.id} as="article" className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-surface text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-ink-secondary">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS & ARCHITECTURE (#how-it-works) ==================== */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="text-heading mt-2 text-2xl text-ink sm:text-3xl"
          >
            Local speed, always-on SSH servers, zero cloud middleman.
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
            SwarmHub connects the native macOS SwiftUI app directly to Herdr
            Core on your Mac or your own SSH host. Your agent CLI talks directly
            to your chosen model provider.
          </p>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <li
              key={item.step}
              className="rounded-2xl border border-line bg-card p-5"
              style={{ boxShadow: 'var(--sh-shadow-sm)' }}
            >
              <span className="inline-flex rounded-lg border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                {item.step}
              </span>
              <h3 className="mt-3.5 text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <ThemeDiagram
            name="overview"
            alt="SwarmHub architecture diagram showing the macOS app and iPhone companion connecting locally or over SSH/Tailscale to the Herdr workspace server, Browser Box, and AI agent CLIs."
            caption="SwarmHub Mac app & iPhone companion → Local HTTP or SSH / Tailscale → Herdr workspace server → Claude Code, Codex, Antigravity CLI, or OpenCode."
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2.5 text-ink">
              <ShieldCheck
                className="h-5 w-5 text-sage"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold">
                Local &amp; SSH security model
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Runs locally on{' '}
              <code className="rounded bg-elevated px-1.5 py-0.5 text-xs text-ink">
                127.0.0.1:8787
              </code>{' '}
              or over SSH with automatic dynamic port forwarding and
              Keychain-stored tokens. Per-bot folder scoping, secret masking in
              history and reviews, and blind password autofill keep credentials
              out of prompts.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <div className="flex items-center gap-2.5 text-ink">
              <Lock className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="text-base font-semibold">
                Zero-token triggers &amp; external alerts
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Poll GitHub checks, service health, HMAC webhooks (GitHub, Sentry,
              Linear, PagerDuty, MS Teams), IMAP email, and web/JSON/RSS-Atom
              diffs on the server without spending tokens while healthy—with
              ntfy and Slack alerts when SwarmHub is closed.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== NATIVE MAC & IPHONE SCREENS (#screens) ==================== */}
      <section
        id="screens"
        aria-labelledby="screens-heading"
        className="border-y border-line bg-surface/50"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Native SwiftUI · macOS 14+ &amp; iOS 18+
            </p>
            <h2
              id="screens-heading"
              className="text-heading mt-2 text-2xl text-ink sm:text-3xl"
            >
              Captured from the Mac &amp; iPhone apps
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Unretouched Dark and Light screens synchronized with your current
              theme. Click any screen to inspect it at full resolution.
            </p>
          </div>

          <ScreenInspector />
        </div>
      </section>

      {/* ==================== CAPABILITIES BENTO (#capabilities) ==================== */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              v0.8.161+ capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="text-heading mt-2 text-2xl text-ink sm:text-3xl"
            >
              Bring your own runtimes. Coordinate a full bot team.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Every runtime you already pay for, unified inside one native Mac
              and iPhone workspace built for daily engineering work.
            </p>
          </div>
          <a
            href="/features/"
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-line-strong bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-card-hover sm:self-auto"
          >
            Full feature matrix
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>

        {/* 4 AI Runtimes */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AI_RUNTIMES.map((rt) => (
            <SpotlightCard key={rt.id} as="article" className="p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-ink">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface text-accent">
                    <RuntimeIcon id={rt.id} className="h-4 w-4" />
                  </span>
                  <h3 className="text-base font-semibold">{rt.name}</h3>
                </div>
                {rt.badge && (
                  <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
                    {rt.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 font-mono text-xs text-ink-secondary">
                {rt.tagline}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {rt.description}
              </p>
            </SpotlightCard>
          ))}
        </div>

        {/* Curated Capabilities Bento */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES_BENTO.map((cap) => (
            <SpotlightCard
              key={cap.id}
              as="article"
              className={`p-6 ${cap.span === 'wide' ? 'lg:col-span-2' : ''}`}
            >
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {cap.eyebrow}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {cap.description}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-ink-secondary">
                {cap.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* ==================== OPEN SOURCE, PRIVACY & FAQ (#open-source) ==================== */}
      <section
        id="open-source"
        aria-labelledby="open-source-heading"
        className="border-t border-line bg-surface/50"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Open source &amp; privacy
              </p>
              <h2
                id="open-source-heading"
                className="text-heading mt-2 text-2xl text-ink sm:text-3xl"
              >
                MIT licensed. Zero lock-in.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                SwarmHub is $0 forever under the MIT license. You pay only your
                chosen AI providers and any server you run yourself.
              </p>

              {/* Grok Bot migration callout */}
              <div className="mt-6 rounded-2xl border border-line-strong bg-card p-5">
                <h3 className="text-base font-semibold text-ink">
                  Moving from Grok Bot?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  Use <strong>Bring my Grok bot</strong> during setup to import
                  your bot’s instructions and local chat archive with automatic
                  secret filtering and summarization.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href="/vs/grok-bot/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    SwarmHub vs Grok Bot
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/setup/#agents"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink hover:underline"
                  >
                    Import instructions
                  </a>
                </div>
              </div>

              {/* Cookieless analytics transparency */}
              <div className="mt-4 rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-sm font-semibold text-ink">
                  Transparent, cookieless analytics
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  The Mac app sends zero telemetry by default (opt-in anonymous
                  daily count in Settings → General). SwarmHub’s own website
                  analytics sets zero cookies, logs zero IPs, and sends
                  anonymous pageview and download counts only on{' '}
                  <code className="text-ink-secondary">swarmhub.org</code> when
                  Do Not Track is off. To resolve the latest Mac installer and
                  star count, your browser queries GitHub’s public API (
                  <code className="text-ink-secondary">api.github.com</code> and{' '}
                  <code className="text-ink-secondary">img.shields.io</code>).
                </p>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {HOME_QUESTIONS.map((item, idx) => (
                <details
                  key={item.question}
                  open={idx === 0}
                  className="group rounded-2xl border border-line bg-card px-5 py-4 transition-colors open:border-line-strong"
                >
                  <summary className="flex list-none items-center justify-between gap-4 text-sm font-semibold text-ink sm:text-base [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.answer}{' '}
                    {item.link && (
                      <a
                        href={item.link.href}
                        className="font-medium text-accent underline decoration-accent/40 hover:decoration-accent"
                      >
                        {item.link.label}
                      </a>
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FINAL DOWNLOAD BAND (#download) ==================== */}
      <DownloadBand secondaryHref="/setup/" secondaryLabel="Setup guide" />
    </>
  );
}
