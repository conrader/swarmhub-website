import { ShieldCheck } from 'lucide-react';
import {
  LegalDocumentPage,
  type LegalSection,
} from './shared/LegalDocumentPage';

const LAST_UPDATED = 'December 8, 2026';

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'publisher',
    eyebrow: '01 · Publisher',
    title: 'Who publishes SwarmHub',
    paragraphs: [
      <>
        SwarmHub (including the <strong className="font-medium text-ink">swarmhub.org</strong>{' '}
        website, the SwarmHub macOS and iOS apps, and the SwarmHub workspace server) is
        published by{' '}
        <strong className="font-medium text-ink">
          DMT SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ (DMT sp. z o.o.)
        </strong>{' '}
        (Konrad Sierzputowski).
      </>,
      <>
        Registered office: ul. Budowlanych 1A, 62-081 Baranowo, Poland
        <br />
        <span className="font-mono text-xs text-ink-secondary sm:text-sm">
          KRS: 0000836521 | NIP: 7812007881 | REGON: 385877414
        </span>
      </>,
      <>
        For privacy questions, data requests, or security reports, email{' '}
        <a
          href="mailto:hello@swarmhub.org"
          className="text-ink underline decoration-line-strong hover:opacity-80"
        >
          hello@swarmhub.org
        </a>
        . For general, non-sensitive product questions, you can also open an issue on{' '}
        <a
          href="https://github.com/conrader/swarmhub"
          className="text-ink underline decoration-line-strong hover:opacity-80"
        >
          github.com/conrader/swarmhub
        </a>
        .
      </>,
    ],
  },
  {
    id: 'local-first',
    eyebrow: '02 · Desktop, Mobile & Workspace Server',
    title: 'Local-first architecture',
    paragraphs: [
      'SwarmHub is built as local-first software. There is no SwarmHub cloud account, no hosted SwarmHub relay for your chats, and no central database storing your prompts or code.',
    ],
    bullets: [
      <>
        <strong className="font-medium text-ink">Your hardware only:</strong> SwarmHub
        runs locally on your Mac and/or your own SSH servers. Conversations, project
        files, credentials, and agent runs stay on hardware you control unless you
        explicitly configure external integrations.
      </>,
      <>
        <strong className="font-medium text-ink">Direct AI provider connections:</strong>{' '}
        Prompts and workspace context are sent only to the AI providers and CLI tools
        you configure directly (such as Codex, Claude Code, Antigravity, or OpenCode),
        under your own accounts and those providers&apos; privacy policies.
      </>,
      <>
        <strong className="font-medium text-ink">Optional workspace alerts:</strong> If
        you explicitly configure ntfy or Slack alerts, SwarmHub sends the bot name and
        a short excerpt (up to 300 characters) of the notification-triggering message
        to the endpoint you configured.
      </>,
      <>
        <strong className="font-medium text-ink">iPhone companion:</strong> The iOS app
        connects directly to your Mac or workspace server over your own Tailscale
        network—not through SwarmHub servers.
      </>,
    ],
  },
  {
    id: 'website',
    eyebrow: '03 · swarmhub.org',
    title: 'Website data & cookieless stats',
    paragraphs: [
      <>
        <strong className="font-medium text-ink">swarmhub.org</strong> is a static
        website hosted on GitHub Pages. It uses no advertising trackers, no
        fingerprinting, and no third-party analytics cookies.
      </>,
    ],
    bullets: [
      <>
        <strong className="font-medium text-ink">Theme preference:</strong> Your
        light/dark theme choice is stored only in your browser&apos;s{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          localStorage
        </code>{' '}
        under the key{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          swarmhub-theme
        </code>{' '}
        and never leaves your device.
      </>,
      <>
        <strong className="font-medium text-ink">Cookieless pageview &amp; download counts:</strong>{' '}
        When Do Not Track is not enabled, the site sends a minimal, anonymous event (
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          path
        </code>
        ,{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          event
        </code>
        , and app{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          version
        </code>
        ) to{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          stats.swarmhub.org/v1/web-events
        </code>{' '}
        with{' '}
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          credentials: &apos;omit&apos;
        </code>
        —zero cookies, zero IP logging, and zero personal data.
      </>,
      <>
        <strong className="font-medium text-ink">Release &amp; star-count requests:</strong>{' '}
        Your browser fetches public release metadata from GitHub (
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          api.github.com
        </code>
        , governed by GitHub&apos;s Privacy Statement) and repository star counts from
        Shields.io (
        <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-ink">
          img.shields.io
        </code>
        , governed by Shields.io&apos;s privacy policy) to display the latest download
        link, version, and star count.
      </>,
    ],
  },
  {
    id: 'updates',
    eyebrow: '04 · App Updates & Optional Telemetry',
    title: 'Sparkle updates & opt-in daily count',
    paragraphs: [
      'The macOS desktop app includes optional automatic update checks powered by Sparkle. When enabled, the app fetches a GitHub-hosted appcast pointing to Ed25519-signed update archives on GitHub Releases. You can disable automatic update checks at any time in SwarmHub Settings.',
      'Separately, when you initiate a workspace server update via Software Update, the workspace server (or the Mac app on its behalf if the server cannot reach the internet) downloads the release archive directly from GitHub Releases.',
      'The Mac app collects zero telemetry by default. In Settings → General, you can optionally opt in to sending one daily anonymous count to stats.swarmhub.org/v1/usage-statistics containing only: schema version, UTC date, app version, app build, macOS version, CPU architecture, bot count, provider buckets, whether a remote server is configured, and whether any bot uses goals—never prompts, bot names, file paths, IP addresses, or personal identifiers. You can turn this off at any time in Settings → General.',
    ],
  },
  {
    id: 'rights',
    eyebrow: '05 · Your Rights',
    title: 'GDPR, CCPA & contact',
    paragraphs: [
      <>
        Because SwarmHub does not collect accounts, telemetry profiles, or personal data
        on our servers, we hold no personal records about your app usage. If you contact
        us by email or believe you have a privacy request under GDPR, CCPA, or other
        applicable law (such as access, correction, or deletion of correspondence),
        write to{' '}
        <a
          href="mailto:hello@swarmhub.org"
          className="text-ink underline decoration-line-strong hover:opacity-80"
        >
          hello@swarmhub.org
        </a>{' '}
        and we will respond promptly.
      </>,
    ],
  },
];

export function PrivacyPage() {
  return (
    <LegalDocumentPage
      badge="Privacy Policy"
      icon={ShieldCheck}
      title="Local-first by design."
      lead="Your conversations, project files, credentials, and agent runs stay on your Mac and your own SSH servers, sent only to the AI providers or optional alert endpoints you configure. Here is an exact, plain-language summary of what SwarmHub and swarmhub.org do—and do not do—with data."
      lastUpdated={LAST_UPDATED}
      crossLinkLabel="Terms of Service"
      crossLinkHref="/terms/"
      ariaLabel="Privacy policy details"
      sections={PRIVACY_SECTIONS}
    />
  );
}
