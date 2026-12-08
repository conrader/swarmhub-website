import { Scale } from 'lucide-react';
import {
  LegalDocumentPage,
  type LegalSection,
} from './shared/LegalDocumentPage';

const LAST_UPDATED = 'December 8, 2026';

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'license',
    eyebrow: '01 · Open-Source License',
    title: 'MIT License & no warranty',
    paragraphs: [
      <>
        SwarmHub (including the macOS and iOS apps and workspace server source code) is
        open-source software licensed under the{' '}
        <a
          href="https://github.com/conrader/swarmhub/blob/main/LICENSE"
          className="text-ink underline decoration-line-strong hover:opacity-80"
        >
          MIT License
        </a>
        .
      </>,
      'Consistent with the MIT License, the software and website are provided "as is", without warranty of any kind, express or implied, including but not limited to the warranties of merchantability, fitness for a particular purpose, and non-infringement. In no event shall the authors or copyright holders be liable for any claim, damages, or other liability arising from the software or its use.',
    ],
  },
  {
    id: 'responsibility',
    eyebrow: '02 · User Responsibility',
    title: 'Your accounts, servers, and autonomous agents',
    paragraphs: [
      'SwarmHub orchestrates AI coding agents locally on your Mac and on servers you control. Because you run the software on your own infrastructure with your own credentials, you remain solely responsible for:',
    ],
    bullets: [
      'Your AI provider accounts, API keys, subscriptions, rate limits, and any usage charges or billing incurred.',
      'The security, backups, and access controls of your local machines, SSH servers, and Tailscale network.',
      'Reviewing, approving, and supervising commands, file edits, git operations, and external actions taken by autonomous agents you run.',
    ],
  },
  {
    id: 'third-party',
    eyebrow: '03 · Third-Party Services',
    title: 'External providers and distribution',
    paragraphs: [
      'SwarmHub integrates with or relies on third-party tools and platforms that are governed by their own terms of service and privacy policies, including:',
    ],
    bullets: [
      'AI model providers and CLI runtimes you connect (such as OpenAI/Codex, Anthropic/Claude, Google/Antigravity, or OpenCode).',
      'GitHub (source hosting, issue tracking, GitHub Pages, and GitHub Releases).',
      'Apple TestFlight (for iOS beta distribution) and Sparkle (for optional macOS release manifest checks).',
    ],
  },
  {
    id: 'website',
    eyebrow: '04 · swarmhub.org',
    title: 'Website use',
    paragraphs: [
      'The swarmhub.org website is provided for documentation, release information, and software distribution. We may update or discontinue website content at any time without notice.',
    ],
  },
  {
    id: 'publisher',
    eyebrow: '05 · Publisher & Contact',
    title: 'DMT sp. z o.o.',
    paragraphs: [
      <>
        SwarmHub is published by{' '}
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
        Questions regarding these terms may be sent to{' '}
        <a
          href="mailto:hello@swarmhub.org"
          className="text-ink underline decoration-line-strong hover:opacity-80"
        >
          hello@swarmhub.org
        </a>{' '}
        or raised via{' '}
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
];

export function TermsPage() {
  return (
    <LegalDocumentPage
      badge="Terms of Service"
      icon={Scale}
      title="MIT open source, your hardware."
      lead="Plain-language terms for SwarmHub open-source software and the swarmhub.org website."
      lastUpdated={LAST_UPDATED}
      crossLinkLabel="Privacy Policy"
      crossLinkHref="/privacy/"
      ariaLabel="Terms of service details"
      sections={TERMS_SECTIONS}
    />
  );
}
