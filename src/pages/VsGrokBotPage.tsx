import { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Maximize2, Scale } from 'lucide-react';
import { DownloadButton } from '@/components/layout';
import { AuroraBackdrop, SpotlightCard } from '@/components/reactbits';
import { ALL_SCREENS, ScreenLightbox } from '@/components/screens';
import { GROK_BOT_COMPARISON, GROK_BOT_QUESTIONS } from '@/data/features';
import { useReleases } from '@/lib/releases';
import { useTheme } from '@/lib/theme';
import {
  DownloadBand,
  GitHubStarLink,
  HomebrewChip,
} from './shared/PagePrimitives';

export function VsGrokBotPage() {
  const { theme } = useTheme();
  const { detail, version } = useReleases();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const setupWhereIndex = useMemo(
    () => ALL_SCREENS.findIndex((screen) => screen.id === 'setup-where'),
    [],
  );

  return (
    <>
      {/* ==================== COMPARISON HERO ==================== */}
      <AuroraBackdrop className="border-b border-line">
        <section className="mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 font-mono text-xs font-medium text-ink-secondary">
                <Scale className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                Side-by-side comparison
              </div>
              <h1 className="text-display mt-6 text-4xl text-ink sm:text-5xl lg:text-6xl">
                SwarmHub vs Grok Bot
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                SwarmHub is an open-source, $0 Mac app that runs your own AI
                CLIs directly in your project folders on your Mac or SSH server.
                Grok Bot gives your bots a managed cloud computer tied to an
                eligible subscription.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <DownloadButton variant="primary" />
                <GitHubStarLink />
              </div>

              <div className="mt-5 flex flex-col items-start gap-2.5">
                <HomebrewChip />
                <p
                  data-release-detail=""
                  className="font-mono text-xs text-muted"
                >
                  <strong className="font-semibold text-ink">
                    $0 · Free forever
                  </strong>{' '}
                  · MIT open source · {detail}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(setupWhereIndex >= 0 ? setupWhereIndex : 0)}
              aria-label="Inspect full-size screenshot: Setup where bots run"
              className="group relative overflow-hidden rounded-[22px] border border-line-strong bg-frame p-2.5 text-left lg:col-span-5"
            >
              <img
                src={`/assets/screens/${theme}/setup-where.webp`}
                width={1240}
                height={1280}
                decoding="async"
                alt="SwarmHub setup offers This Mac or A server as the place to run your bots."
                className="block h-auto w-full rounded-[16px]"
              />
              <span className="pointer-events-none absolute right-5 bottom-5 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                Zoom
              </span>
            </button>
          </div>
        </section>
      </AuroraBackdrop>

      {/* ==================== COMPARISON TABLE ==================== */}
      <section
        aria-labelledby="comparison-table-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
      >
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
            At a glance
          </p>
          <h2
            id="comparison-table-heading"
            className="text-section-heading mt-2.5 text-ink"
          >
            How SwarmHub and Grok Bot compare
          </h2>
          <p className="mt-3 max-w-[62ch] text-sm text-muted sm:text-base">
            Updated for SwarmHub {version}—covering pricing, runtimes, hosting,
            Browser Box, parallel worktree helpers, approvals, and migration.
          </p>
        </div>

        <div
          className="overflow-x-auto rounded-[20px] border border-line-strong bg-card"
          style={{ boxShadow: 'var(--sh-shadow-sm)' }}
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">
              SwarmHub and Grok Bot side-by-side comparison
            </caption>
            <thead>
              <tr className="border-b border-line-strong bg-elevated/60">
                <th
                  scope="col"
                  className="w-[22%] px-6 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  What to compare
                </th>
                <th
                  scope="col"
                  className="w-[39%] border-l border-line px-6 py-4 text-sm font-semibold text-ink"
                >
                  SwarmHub
                  <span className="ml-2 rounded-full bg-pastel-mint px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#141414]">
                    $0 · MIT
                  </span>
                </th>
                <th
                  scope="col"
                  className="w-[39%] border-l border-line px-6 py-4 text-sm font-semibold text-ink"
                >
                  Grok Bot
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {GROK_BOT_COMPARISON.map((row) => (
                <tr key={row.category} className="align-top">
                  <th
                    scope="row"
                    className="px-6 py-4 font-semibold text-ink"
                  >
                    {row.category}
                  </th>
                  <td className="border-l border-line bg-elevated/25 px-6 py-4 leading-relaxed text-ink-secondary">
                    {row.swarmhub}
                  </td>
                  <td className="border-l border-line px-6 py-4 leading-relaxed text-muted">
                    {row.grokBot}{' '}
                    {row.grokLink && (
                      <a
                        href={row.grokLink.href}
                        className="inline-flex items-center gap-1 font-medium text-accent underline decoration-accent/40 hover:decoration-accent"
                      >
                        {row.grokLink.label}
                        <ExternalLink
                          className="h-3 w-3"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Migration & fair trade-off cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <section
            className="pastel-card-surface rounded-[20px] p-7"
            style={{ backgroundColor: 'var(--sh-pastel-lavender)' }}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#141414]/84">
              1-click migration
            </p>
            <h3 className="mt-2 text-xl font-semibold text-[#141414]">
              Bringing a bot to SwarmHub?
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/85">
              Choose <strong className="text-[#141414]">Bring my Grok bot</strong>{' '}
              during setup. SwarmHub imports your bot’s existing instructions
              and preserves available local chat history as a readable archive
              on your Mac, with automatic secret filtering and summarization
              before handover.
            </p>
            <a
              href="/setup/#agents"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
            >
              Open the setup guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>

          <SpotlightCard as="section" className="p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              Honest trade-off
            </p>
            <h3 className="mt-2 text-xl font-semibold text-ink">
              When Grok Bot fits better
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              If you want a fully managed cloud computer out of the box and
              prefer not to install local agent CLIs or manage your own SSH
              server, Grok Bot handles that infrastructure for you and keeps
              background turns running after you close your laptop or phone.
            </p>
            <a
              href="https://docs.x.ai/grok-bot/faq"
              className="btn-pill-glass mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 text-sm"
            >
              Read the Grok Bot FAQ
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </SpotlightCard>
        </div>
      </section>

      {/* ==================== QUESTIONS (#faq) ==================== */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-24 border-t border-line bg-frame-inset/50"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h2 id="faq-heading" className="text-section-heading text-ink">
            Common questions
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {GROK_BOT_QUESTIONS.map((item) => (
              <article
                key={item.question}
                className="rounded-[20px] border border-line bg-card p-6"
              >
                <h3 className="text-base font-semibold text-ink">
                  {item.question}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.answer}
                </p>
                {item.link && (
                  <a
                    href={item.link.href}
                    className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
                  >
                    {item.link.label}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== DOWNLOAD BAND (#download) ==================== */}
      <DownloadBand secondaryHref="/setup/" secondaryLabel="Setup guide" />

      <ScreenLightbox
        screens={ALL_SCREENS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </>
  );
}
