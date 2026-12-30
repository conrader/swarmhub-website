// The JSON-LD of each page, written into its <head> by the prerender.
// Relative imports keep this file loadable by plain Node.
import { GROK_BOT_QUESTIONS, HOMEBREW_COMMAND } from '../data/features.ts';
import { LATEST_SHIPPED_VERSION } from '../data/releases.ts';

type Node = Record<string, unknown>;

const SITE = 'https://swarmhub.org/';
const REPOSITORY = 'https://github.com/conrader/swarmhub';
const LICENSE = `${REPOSITORY}/blob/main/LICENSE`;
const APP = { '@id': `${SITE}#app` };
const WEBSITE = { '@id': `${SITE}#website` };
const PUBLISHER = { '@id': `${SITE}#publisher` };

const website: Node = {
  '@type': 'WebSite',
  ...WEBSITE,
  url: SITE,
  name: 'SwarmHub',
  inLanguage: 'en',
  publisher: PUBLISHER,
};

const publisher: Node = {
  '@type': 'Organization',
  ...PUBLISHER,
  name: 'DMT sp. z o.o.',
  url: SITE,
  sameAs: [REPOSITORY],
};

const app: Node = {
  '@type': 'SoftwareApplication',
  ...APP,
  name: 'SwarmHub',
  url: SITE,
  description:
    'SwarmHub is an open-source AI team app for Mac. Prepare campaign briefs, compile weekly updates, and compare supplier quotes with your decisions in one conversation.',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'macOS',
  softwareRequirements: 'macOS 14 or later',
  softwareVersion: LATEST_SHIPPED_VERSION.replace(/^v/, ''),
  isAccessibleForFree: true,
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
  license: LICENSE,
  downloadUrl: `${REPOSITORY}/releases/latest`,
  screenshot: [
    `${SITE}assets/screens/dark/chat-main-bot.webp`,
    `${SITE}assets/screens/light/chat-main-bot.webp`,
  ],
  publisher: PUBLISHER,
};

const sourceCode: Node = {
  '@type': 'SoftwareSourceCode',
  name: 'SwarmHub source code',
  codeRepository: REPOSITORY,
  programmingLanguage: ['Swift', 'Rust'],
  license: LICENSE,
  targetProduct: APP,
};

function step(position: number, anchor: string, name: string, text: string): Node {
  return { '@type': 'HowToStep', position, name, text, url: `${SITE}setup/#${anchor}` };
}

/** The same steps as the sections of the setup page. */
const howTo: Node = {
  '@type': 'HowTo',
  '@id': `${SITE}setup/#howto`,
  name: 'How to set up SwarmHub on a Mac',
  description:
    'Install SwarmHub, connect an agent CLI on your Mac or an SSH server, and create your first bot.',
  inLanguage: 'en',
  supply: [
    { '@type': 'HowToSupply', name: 'An Apple silicon or Intel Mac with macOS 14 or later' },
    {
      '@type': 'HowToSupply',
      name: 'A login or API key for Claude Code, Codex, Antigravity CLI (beta) or OpenCode',
    },
  ],
  step: [
    step(
      1,
      'install',
      'Install SwarmHub on your Mac',
      `Run "${HOMEBREW_COMMAND}" in Terminal, or download the latest DMG from GitHub, move SwarmHub to Applications, and launch the app.`,
    ),
    step(
      2,
      'connect',
      'Choose where your bots run',
      'Sign in to your agent CLI and choose Set Up This Mac, or connect your own macOS or Linux server over SSH.',
    ),
    step(
      3,
      'agents',
      'Create your first bot',
      'Give your Main bot a name, avatar, AI runtime and model, then send it a task in chat.',
    ),
  ],
};

const faq: Node = {
  '@type': 'FAQPage',
  '@id': `${SITE}vs/grok-bot/#faq`,
  url: `${SITE}vs/grok-bot/#faq`,
  inLanguage: 'en',
  mainEntity: GROK_BOT_QUESTIONS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

function page(type: string, path: string, name: string, description: string, about: unknown): Node {
  const url = SITE + path;
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    ...(type === 'TechArticle' && { headline: name }),
    description,
    inLanguage: 'en',
    isPartOf: WEBSITE,
    about,
    publisher: PUBLISHER,
  };
}

const GRAPHS: Record<string, Node[]> = {
  home: [website, publisher, app, sourceCode],
  features: [
    page(
      'WebPage',
      'features/',
      'SwarmHub features',
      'What the SwarmHub desktop app does today and how bots collaborate on your Mac or SSH server.',
      APP,
    ),
    app,
    website,
    publisher,
  ],
  setup: [
    page(
      'TechArticle',
      'setup/',
      'Set up SwarmHub',
      'Install SwarmHub and run bots on your Mac or your own SSH server.',
      APP,
    ),
    howTo,
    app,
    website,
    publisher,
  ],
  'vs-grok-bot': [
    page(
      'WebPage',
      'vs/grok-bot/',
      'SwarmHub vs Grok Bot | An open-source Grok Bot alternative for Mac',
      'Compare SwarmHub and Grok Bot on price, model choice, hosting, and approvals. See how to bring your Grok bot’s instructions and local chat archive to your Mac.',
      [APP, { '@type': 'Thing', name: 'Grok Bot', url: 'https://x.ai/bot' }],
    ),
    faq,
    app,
    website,
    publisher,
  ],
};

/** The JSON-LD of a route, or null where the page's own HTML file carries it. */
export function structuredData(route: string): Node | null {
  const graph = GRAPHS[route];
  return graph ? { '@context': 'https://schema.org', '@graph': graph } : null;
}
