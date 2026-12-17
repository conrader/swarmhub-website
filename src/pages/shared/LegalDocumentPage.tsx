import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { AuroraBackdrop } from '@/components/reactbits';

export interface LegalSubsection {
  heading: string;
  paragraphs?: ReactNode[];
  bullets?: ReactNode[];
}

export interface LegalSection {
  id: string;
  eyebrow: string;
  title: string;
  callout?: ReactNode;
  paragraphs: ReactNode[];
  bullets?: ReactNode[];
  subsections?: LegalSubsection[];
}

export interface LegalDocumentPageProps {
  badge: string;
  icon: LucideIcon;
  title: string;
  lead: string;
  lastUpdated: string;
  crossLinkLabel: string;
  crossLinkHref: string;
  ariaLabel: string;
  sections: LegalSection[];
}

/**
 * Shared layout for legal documentation pages (/privacy, /terms),
 * matching the site's AuroraBackdrop hero and card-based section system.
 */
export function LegalDocumentPage({
  badge,
  icon: Icon,
  title,
  lead,
  lastUpdated,
  crossLinkLabel,
  crossLinkHref,
  ariaLabel,
  sections,
}: LegalDocumentPageProps) {
  return (
    <>
      <AuroraBackdrop className="border-b border-line">
        <section className="mx-auto max-w-4xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card px-4 py-1.5 font-mono text-xs font-medium text-ink-secondary">
            <Icon className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            {badge}
          </div>
          <h1 className="text-display mt-6 text-4xl text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {lead}
          </p>
          <p className="mt-4 font-mono text-xs text-subtle">
            Last updated: {lastUpdated} · Publisher: DMT sp. z o.o. ·{' '}
            <a
              href={crossLinkHref}
              className="text-muted underline decoration-line hover:text-ink"
            >
              {crossLinkLabel}
            </a>
          </p>
        </section>
      </AuroraBackdrop>

      <section
        aria-label={ariaLabel}
        className="mx-auto max-w-4xl space-y-6 px-4 py-12 sm:px-6 sm:py-16"
      >
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="rounded-[20px] border border-line-strong bg-card p-6 sm:p-8"
            style={{ boxShadow: 'var(--sh-shadow-sm)' }}
          >
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              {section.eyebrow}
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {section.title}
            </h2>
            {section.callout && (
              <div className="mt-4 rounded-xl border border-line-strong bg-elevated p-4 text-sm leading-relaxed text-ink sm:text-base">
                {section.callout}
              </div>
            )}
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted sm:text-base">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                {section.bullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
            {section.subsections && (
              <div className="mt-6 space-y-5">
                {section.subsections.map((sub, idx) => (
                  <div key={idx}>
                    <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs && (
                      <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                        {sub.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}
                    {sub.bullets && (
                      <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                        {sub.bullets.map((item, bIdx) => (
                          <li key={bIdx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
    </>
  );
}
