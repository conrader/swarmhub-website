import { type ReactNode } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Globe,
  KeyRound,
  Monitor,
  MousePointerClick,
  Radio,
  Sparkles,
  Upload,
} from 'lucide-react';
import { AuroraBackdrop, SpotlightCard } from '@/components/reactbits';
import { ScreenInspector } from '@/components/screens';
import {
  ApprovalCard,
  BotStatusMark,
  CAST,
  HelperTree,
  JARVIS_HELPERS,
  JARVIS_SCRIPTS,
  SIGNUP_STEPS,
  StepChecklist,
  useDemoClock,
} from '@/components/workspace';
import {
  BROWSER_BOX_PILLARS,
  CAPABILITIES_BENTO,
  EVERYDAY_CONTROLS,
  LIVE_PREVIEWS,
  type LivePreviewId,
} from '@/data/features';
import { RELEASE_TIMELINE, type ReleaseEntry } from '@/data/releases';
import { useReleases } from '@/lib/releases';
import { DownloadBand } from './shared/PagePrimitives';

const BROWSER_BOX_ICONS = [
  Globe,
  Monitor,
  Radio,
  MousePointerClick,
  KeyRound,
  Upload,
];

const BROWSER_BOX_PASTELS = [
  'var(--sh-pastel-mint)',
  'var(--sh-pastel-sky)',
  'var(--sh-pastel-lavender)',
  'var(--sh-pastel-gold)',
  'var(--sh-pastel-coral)',
  'var(--sh-pastel-mint)',
];

/** Releases shown at once; the rest fold away below them. */
const RECENT_RELEASES = 6;
const FIRST_VERSION = RELEASE_TIMELINE[RELEASE_TIMELINE.length - 1].version;

function ReleaseList({ entries }: { entries: ReleaseEntry[] }) {
  return (
    <ol className="relative space-y-5 border-l border-line-strong pl-5 sm:pl-7">
      {entries.map((entry) => (
        <li key={entry.version} className="relative">
          <span
            aria-hidden="true"
            className={`absolute -left-[26px] top-6 h-3 w-3 rounded-full border-2 border-canvas sm:-left-[34px] ${
              entry.badge ? 'bg-pastel-mint' : 'bg-line-strong'
            }`}
          />
          <article
            className="rounded-[20px] border border-line bg-card p-6"
            style={{ boxShadow: 'var(--sh-shadow-sm)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-mono text-lg font-semibold text-ink">
                    SwarmHub {entry.version}
                  </h3>
                  {entry.badge && (
                    <span className="rounded-full bg-pastel-mint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
                      {entry.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1 font-mono text-xs text-muted">
                  {entry.meta}
                </p>
              </div>
              <a
                href={entry.releaseUrl}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-card-hover"
              >
                Release notes
                <ExternalLink
                  className="h-3 w-3 text-muted"
                  aria-hidden="true"
                />
              </a>
            </div>

            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
              {entry.summary}
            </p>

            <ul className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
              {entry.highlights.map((item) => (
                <li key={item.label} className="text-sm text-muted">
                  <strong className="font-semibold text-ink">
                    {item.label}.
                  </strong>{' '}
                  {item.detail}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}

function HelperPreview() {
  const reducedMotion = useReducedMotion();
  const seconds = useDemoClock(Boolean(reducedMotion));
  const { look, name } = CAST.jarvis;
  return (
    <div
      className="rounded-[14px] border border-line-strong bg-frame-inset py-2"
      data-paused={reducedMotion ? '' : undefined}
    >
      <div className="ws-bot">
        <BotStatusMark look={look} activity="working" size={30} />
        <span className="ws-bot-text">
          <span className="ws-bot-name">{name}</span>
          <span className="ws-bot-line">Its helpers are working</span>
        </span>
      </div>
      <HelperTree
        look={look}
        parentName={name}
        helpers={JARVIS_HELPERS}
        scripts={JARVIS_SCRIPTS}
        seconds={seconds}
      />
    </div>
  );
}

const PREVIEWS: Record<LivePreviewId, () => ReactNode> = {
  helpers: () => <HelperPreview />,
  steps: () => (
    <StepChecklist title="Finish the signup page" steps={SIGNUP_STEPS} />
  ),
  approvals: () => (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <ApprovalCard kind="email" />
      <ApprovalCard kind="vault" />
    </div>
  ),
};

export function FeaturesPage() {
  const { version, releaseNotesUrl } = useReleases();

  return (
    <>
      {/* ==================== PAGE HEADER ==================== */}
      <AuroraBackdrop className="border-b border-line">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-18">
          <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 text-xs font-medium text-ink-secondary">
            <Sparkles className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            <span className="font-mono-tabular">SwarmHub {version}</span>
          </div>
          <h1 className="text-display mt-6 max-w-4xl text-4xl text-ink sm:text-5xl lg:text-6xl">
            Built for daily AI agent teamwork.
          </h1>
          <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted sm:text-lg">
            Watch a bot browse in Browser Box, track live checklists and Fleet
            Todos, approve choices inline in Needs Attention, and run up to 6
            parallel Git worktree helpers with cross-AI review.
          </p>

          <nav
            aria-label="Features sections"
            className="mt-8 flex flex-wrap gap-2"
          >
            {[
              { href: '#live-previews', label: 'Live previews' },
              { href: '#browser-box', label: 'Browser Box' },
              { href: '#recent-releases', label: 'Recent releases' },
              { href: '#team-title', label: 'Team & screens' },
              { href: '#workflow-capabilities', label: 'Workflow matrix' },
              { href: '#control-title', label: 'Everyday controls' },
              { href: '#download', label: 'Download' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-line-strong bg-card px-4 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:bg-card-hover hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </section>
      </AuroraBackdrop>

      {/* ==================== LIVE PREVIEWS (#live-previews) ==================== */}
      <section
        id="live-previews"
        aria-labelledby="live-previews-title"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-16 sm:px-6 sm:pt-24"
      >
        <h2 id="live-previews-title" className="text-section-heading text-ink">
          Try the workspace
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          These are working samples of the app’s own rows and cards, with
          made-up data. Press anything.
        </p>
        <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-2">
          {LIVE_PREVIEWS.map((preview) => (
            <article
              key={preview.id}
              className={preview.id === 'approvals' ? 'lg:col-span-2' : ''}
            >
              <h3 className="text-lg font-semibold text-ink">
                {preview.title}
              </h3>
              <p className="mt-2 mb-5 max-w-[64ch] text-sm leading-relaxed text-muted">
                {preview.description}
              </p>
              {PREVIEWS[preview.id]()}
            </article>
          ))}
        </div>
      </section>

      {/* ==================== BROWSER BOX (#browser-box) ==================== */}
      <section
        id="browser-box"
        aria-labelledby="browser-box-title"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              Private Chrome &amp; Chrome on this Mac
            </p>
            <h2
              id="browser-box-title"
              className="text-section-heading mt-2.5 text-ink"
            >
              Browser Box
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Designate one Browser bot per server (marked with a globe badge)
              to run isolated Chrome on your Mac or Linux server—or pair your
              own Mac Chrome in a scoped tab group. Watch over low-latency
              TigerVNC, pop out a floating window, or click Take over anytime.
            </p>
          </div>
          <a
            href="/setup/#browser-box"
            className="btn-pill-glass inline-flex shrink-0 items-center gap-2 self-start px-5 py-2.5 text-sm sm:self-auto"
          >
            Set up Browser Box
            <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BROWSER_BOX_PILLARS.map((pillar, index) => {
            const Icon = BROWSER_BOX_ICONS[index % BROWSER_BOX_ICONS.length];
            const pastelBg =
              BROWSER_BOX_PASTELS[index % BROWSER_BOX_PASTELS.length];
            return (
              <SpotlightCard key={pillar.id} as="article" className="p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#141414]"
                    style={{ backgroundColor: pastelBg }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="font-mono text-[11px] text-subtle">
                      {pillar.badge}
                    </p>
                  </div>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* ==================== RECENT RELEASES (#recent-releases) ==================== */}
      <section
        id="recent-releases"
        aria-labelledby="recent-releases-title"
        className="border-y border-line bg-frame-inset/50"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tabular text-xs font-medium uppercase tracking-widest text-muted">
                Release timeline · {FIRST_VERSION} → {version}
              </p>
              <h2
                id="recent-releases-title"
                className="text-section-heading mt-2.5 text-ink"
              >
                Recent releases
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
                Fast, signed macOS updates via Sparkle plus self-updating Herdr
                workspace servers with Retry and rollback.
              </p>
            </div>
            <a
              href={releaseNotesUrl}
              data-release-notes=""
              className="btn-pill-glass inline-flex shrink-0 items-center gap-2 self-start px-5 py-2.5 text-sm sm:self-auto"
            >
              All GitHub releases
              <ExternalLink
                className="h-3.5 w-3.5 text-muted"
                aria-hidden="true"
              />
            </a>
          </div>

          <ReleaseList entries={RELEASE_TIMELINE.slice(0, RECENT_RELEASES)} />
          <details className="group mt-6">
            <summary className="btn-pill-glass inline-flex list-none items-center gap-2 px-5 py-2.5 text-sm [&::-webkit-details-marker]:hidden">
              Earlier releases
              <ChevronDown
                className="h-4 w-4 text-muted transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-6">
              <ReleaseList entries={RELEASE_TIMELINE.slice(RECENT_RELEASES)} />
            </div>
          </details>
        </div>
      </section>

      {/* ==================== TEAM & SCREENS (#team-title) ==================== */}
      <section
        id="team-title"
        aria-labelledby="team-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
            Native SwiftUI · macOS 14+ &amp; iOS 18+
          </p>
          <h2
            id="team-heading"
            className="text-section-heading mt-2.5 text-ink"
          >
            Main bot, helpers, projects &amp; shared skills
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            Specialists ask your Main bot (★) when a new role is needed, spawn
            short-lived worktree helpers with live terminal output, connect
            local or remote SSH folders, and sync audited Skillshare packages
            across runtimes.
          </p>
        </div>

        <ScreenInspector version={version} />
      </section>

      {/* ==================== WORKFLOW CAPABILITIES (#workflow-capabilities) ==================== */}
      <section
        id="workflow-capabilities"
        aria-labelledby="workflow-heading"
        className="border-y border-line bg-frame-inset/50"
      >
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              Workflow &amp; swarm control
            </p>
            <h2
              id="workflow-heading"
              className="text-section-heading mt-2.5 text-ink"
            >
              Manage your bot team without terminal clutter
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted sm:text-base">
              Every flagship {version} capability—from parallel worktree helpers
              and prompt-free cross-AI reviews to live Fleet Todos, Second Brain
              BM25 search, and Burst-Hold messaging.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES_BENTO.map((cap) => (
              <SpotlightCard
                key={cap.id}
                as="article"
                className={`p-6 ${cap.span === 'wide' ? 'lg:col-span-2' : ''}`}
              >
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                  {cap.eyebrow}
                </p>
                <h3 className="mt-2.5 text-lg font-semibold text-ink">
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
        </div>
      </section>

      {/* ==================== EVERYDAY CONTROLS (#control-title) ==================== */}
      <section
        id="control-title"
        aria-labelledby="controls-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              Day-to-day ergonomics
            </p>
            <h2
              id="controls-heading"
              className="text-section-heading mt-2.5 text-ink"
            >
              Everyday controls
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Keep handoffs, inline approvals, Burst-Hold replies, live
              checklists, and long-running objectives readable inside one native
              Mac and iPhone workflow.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href="/setup/"
                className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline"
              >
                Open the setup guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/vs/grok-bot/"
                className="inline-flex items-center gap-1.5 font-medium text-ink-secondary hover:text-ink hover:underline"
              >
                Compare SwarmHub vs Grok Bot
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {EVERYDAY_CONTROLS.map((item, idx) => (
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
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DOWNLOAD BAND (#download) ==================== */}
      <DownloadBand secondaryHref="/setup/" secondaryLabel="Setup guide" />
    </>
  );
}
