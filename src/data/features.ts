export const HOMEBREW_COMMAND = 'brew install --cask conrader/swarmhub/swarmhub';
export const BROWSER_BOX_ENABLE_COMMAND = 'swarmhub-herdr service browser enable';
export const BUILD_FROM_SOURCE_COMMAND = `git clone https://github.com/conrader/swarmhub.git
cd swarmhub
./scripts/run.sh`;

export type RuntimeId = 'claude' | 'codex' | 'antigravity' | 'opencode';

export interface RuntimeInfo {
  id: RuntimeId;
  name: string;
  badge?: string;
  tagline: string;
  description: string;
  setupNote: string;
}

export const AI_RUNTIMES: RuntimeInfo[] = [
  {
    id: 'claude',
    name: 'Claude Code',
    tagline: 'Your Claude login or API key',
    description:
      'Choose models per bot or helper, enforce scoped command rules, and pair Claude with Codex or Antigravity for independent cross-provider reviews.',
    setupNote:
      'Uses your Claude sign-in on the bot’s host. Switch models mid-thread via the session picker without losing history.',
  },
  {
    id: 'codex',
    name: 'Codex',
    tagline: 'Sol & Terra on your Codex login',
    description:
      'Pick Recommended or any model offered by the runtime, steer running turns mid-flight, and inspect live tool steps and CLI auth health.',
    setupNote:
      'Uses your Codex sign-in on the bot’s machine. Supports mid-turn steering and session model switching.',
  },
  {
    id: 'antigravity',
    name: 'Antigravity CLI',
    badge: 'Beta',
    tagline: 'Gemini models via Antigravity CLI',
    description:
      'Run Gemini models with Antigravity CLI (replaces Gemini CLI). Existing Gemini CLI bots migrate automatically and keep their full chat history.',
    setupNote:
      'Install Antigravity CLI on the bot’s host and sign in through SwarmHub. Track usage alongside Claude and Codex in the usage popover.',
  },
  {
    id: 'opencode',
    name: 'OpenCode',
    tagline: 'OpenRouter, DeepSeek, Qwen & more',
    description:
      'Bring any supported API provider or open-weights model via OpenCode, apply model changes directly, or share multi-bot Team Packs cleanly.',
    setupNote:
      'Configure OpenRouter or another supported provider on the machine running the bot. Keep the default or select any offered model.',
  },
];

export interface BrowserBoxPillar {
  id: string;
  title: string;
  badge: string;
  description: string;
}

export const BROWSER_BOX_PILLARS: BrowserBoxPillar[] = [
  {
    id: 'private-chrome',
    title: 'Private containerized Chrome',
    badge: 'OrbStack · Docker',
    description:
      'Run isolated Chrome on your Mac or Linux server (OrbStack, Docker Desktop, or rootless Docker with auto path detection). Designate one Browser bot marked with a globe badge; other bots hand browsing work to it.',
  },
  {
    id: 'chrome-on-mac',
    title: 'Chrome on this Mac',
    badge: 'Tab-group scoped',
    description:
      'Pair your own Mac Chrome (125+) via extension and a one-time code. The bot stays strictly inside its own SwarmHub · <bot> tab group with instant Pause and Cancel controls.',
  },
  {
    id: 'live-vnc',
    title: 'Low-latency TigerVNC & Pop-out',
    badge: 'Self-healing SSH',
    description:
      'Watch live in Details → Desktop or pop out a floating window without reloading the session. Dropped SSH tunnels auto-recover with a clean Retry state, and native Chrome popups are handled automatically.',
  },
  {
    id: 'cursor-narration',
    title: 'Visual cursor & live narration',
    badge: 'browser_narrate',
    description:
      'Follow a smooth gliding bot cursor with click ripples and an atomic narration pill explaining every click, form fill, and navigation step in real time.',
  },
  {
    id: 'blind-logins',
    title: 'Blind saved-password autofill',
    badge: 'Zero secret exposure',
    description:
      'Import selected logins from a Chrome export. Chrome fills 2-step and multi-account passwords via browser_fill_saved_login strictly origin-locked and password-field-locked—never revealing plain-text secrets to the bot.',
  },
  {
    id: 'files-takeover',
    title: '/files staging & instant Take over',
    badge: '1-click control',
    description:
      'Stage uploads in a per-bot /files volume or pass workspace files directly to browser_file_upload. Click Take over anytime (e.g. for Cloudflare or 2FA)—the bot pauses until you return control.',
  },
];

export type LivePreviewId = 'helpers' | 'steps' | 'approvals';

export interface LivePreview {
  id: LivePreviewId;
  title: string;
  description: string;
}

/** The working previews on the features page; `LivePreviews` draws each one. */
export const LIVE_PREVIEWS: LivePreview[] = [
  {
    id: 'helpers',
    title: 'Helpers and scripts, under their bot',
    description:
      'A dotted ring turns round every helper at work. Each row shows its state, model and running time, and one button opens its terminal. Scripts left running on a server are listed too.',
  },
  {
    id: 'steps',
    title: 'A plan that ticks itself off',
    description:
      'A bot posts its plan in the chat and marks each step as it goes, so you can see what is done, what it is doing now and what is left.',
  },
  {
    id: 'approvals',
    title: 'You approve what leaves the workspace',
    description:
      'Check an email before it goes out, or allow a saved login once. Browser Box fills the login, and the bot never sees the password.',
  },
];

export interface CapabilityBentoItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  span?: 'wide' | 'normal';
}

export const CAPABILITIES_BENTO: CapabilityBentoItem[] = [
  {
    id: 'worktree-helpers',
    eyebrow: 'Parallel execution',
    title: '6 parallel worktree helpers & cross-AI review',
    description:
      'Dispatch up to 6 concurrent helpers in isolated Git worktrees (--worktree) with a 2-hour timeout for hard tasks. Before merging to main, a helper from a different AI provider runs a prompt-free --review with secrets masked first.',
    highlights: [
      'Up to 6 concurrent --worktree helpers',
      'Cross-provider pass / concerns / fail review',
      'Read-only helper inspector with live terminal output',
    ],
    span: 'wide',
  },
  {
    id: 'live-todos',
    eyebrow: 'Live progress',
    title: 'Live bot checklists & global Fleet Todos',
    description:
      'Watch each bot check off structured steps live in chat, or open Fleet Todos to track every active item across your entire team on both Mac and iPhone.',
    highlights: [
      'Live chat checklist cards',
      'Global Fleet Todos across all bots',
      'Synced on macOS & iOS companion',
    ],
  },
  {
    id: 'needs-attention',
    eyebrow: 'Human in the loop',
    title: 'Needs Attention inline approvals & autonomy',
    description:
      'Answer single-choice cards (with the bot’s Recommended pick), multi-select prompts, email reviews, and drafts directly in Needs Attention. Nothing is ever answered for you: a card waits until you decide.',
    highlights: [
      'Dismiss, Hide until changed, Clear All + Undo',
      'Asks first · Asks when it matters · Does not ask',
      'Automatic command reviewer in Auto mode',
    ],
  },
  {
    id: 'second-brain',
    eyebrow: 'Persistent memory',
    title: 'Project Notes Second Brain with BM25 search',
    description:
      'Bots propose structured project-scoped notes for your Workspace Library with operator review, immutable revisions, and native SQLite FTS5 BM25 + snippet() search.',
    highlights: [
      'Operator-reviewed project knowledge',
      'Immutable revision history',
      'Read-only WAL snapshots + BM25 snippets',
    ],
  },
  {
    id: 'chat-ux',
    eyebrow: 'Responsive chat & comms',
    title: 'Burst-Hold, Quick-Ack & Wakes vs FYI cards',
    description:
      'A 5-second typing-aware Burst-Hold coalesces rapid follow-ups into one turn (with Send now / Cancel). Human messages preempt bot chatter, while collapsible cards separate Wakes bot from quiet For bot info updates.',
    highlights: [
      '5s Burst-Hold + Quick-Ack + Tab suggestions',
      'reply_to threading, @ mentions & multi-message select',
      'Fleet Notes, 0–600s quiet batching & 100k context rotation',
    ],
    span: 'wide',
  },
  {
    id: 'triggers-missions',
    eyebrow: 'Always-on server',
    title: 'Zero-token triggers, /goal loops & Missions',
    description:
      'Watch GitHub checks, service health, HMAC webhooks (GitHub, Sentry, Linear, PagerDuty, MS Teams), IMAP email, and web/JSON/RSS diffs without burning tokens while healthy. Get ntfy or Slack alerts when SwarmHub is closed.',
    highlights: [
      'Server-kept /goal fan-out (up to 4 parallel sub-tasks)',
      'Recurring Missions with daily spend budgets',
      'Zero-token polling + external ntfy / Slack alerts',
    ],
  },
  {
    id: 'native-polish',
    eyebrow: 'macOS & iOS native',
    title: 'Menu bar modes, usage limits & iPhone over Tailscale',
    description:
      'Keep SwarmHub in your macOS menu bar with a Needs Attention badge, branded bot-avatar notifications, a unified AI Usage Limits + Server Load popover, and one-click iPhone pairing over Tailscale.',
    highlights: [
      'Menu bar icon + 3 Dock visibility modes',
      'Sparkle app updates + self-updating Herdr server',
      'Remote SSH project servers & audited Skillshare sync',
    ],
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Run on your Mac or an SSH server',
    description:
      'Install the signed macOS 14+ app via DMG or Homebrew. Run bots locally on 127.0.0.1:8787 or connect your own always-on Linux/macOS server over SSH with dynamic local port forwarding.',
  },
  {
    step: '02',
    title: 'Connect your own AI runtimes',
    description:
      'Use your existing Claude Code, Codex, Antigravity CLI (beta), or OpenCode logins and API keys. No cloud proxy, no SwarmHub subscription, and zero markup on tokens.',
  },
  {
    step: '03',
    title: 'Assign folders, skills & Browser Box',
    description:
      'Grant each specialist bot specific local or SSH project folders, sync shared Skillshare skills and MCP tools, and designate one Browser bot with private Chrome or Chrome on this Mac.',
  },
  {
    step: '04',
    title: 'Steer, approve inline & ship in parallel',
    description:
      'Watch live checklists and tool steps, answer inline Needs Attention cards, let up to 6 worktree helpers execute in parallel, and get a prompt-free cross-AI review before merging.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}

export const HOME_QUESTIONS: FaqItem[] = [
  {
    question:
      'How is this different from running Claude Code or Codex in Terminal?',
    answer:
      'SwarmHub runs those exact CLIs under the hood, but gives each agent a persistent chat, its own instructions and project folders, Browser Box, live checklists and Fleet Todos, unified Needs Attention approvals, Project Notes Second Brain, scheduled Missions, and up to 6 parallel worktree helpers—on your Mac or continuously on your own SSH server.',
  },
  {
    question: 'What does SwarmHub cost?',
    answer:
      'SwarmHub is $0, free forever, and open source under the MIT license. There is no SwarmHub subscription or token markup; model usage follows your existing Claude, Codex, Antigravity, or API provider account.',
    link: {
      label: 'Read the MIT license',
      href: 'https://github.com/conrader/swarmhub/blob/main/LICENSE',
    },
  },
  {
    question: 'Does SwarmHub collect telemetry?',
    answer:
      'The Mac app collects zero telemetry by default; you can optionally opt in to one daily anonymous count (app version, macOS version, CPU architecture, and provider buckets—never prompts, bot names, paths, IP addresses, or identifiers) in Settings → General. This website sets zero cookies and sends anonymous pageview and download counts only on swarmhub.org when Do Not Track is off.',
  },
  {
    question: 'Where do my files, chats, and passwords live?',
    answer:
      'On your Mac or on your own SSH server. SwarmHub runs no hosted proxy; your agent CLI talks directly to your model provider. Credentials stay in Keychain or your host, and Browser Box saved logins fill password fields blindly without exposing plain-text values to the bot.',
    link: { label: 'Compare setup options', href: '/setup/#connect' },
  },
  {
    question: 'Can I switch models without losing a conversation?',
    answer:
      'Yes. Open a bot’s model switcher or Details to pick any model offered by its server. Context stays intact unless you explicitly choose Summarize & start fresh, and smart context rotation quietly handles oversized sessions.',
  },
  {
    question: 'Can I share a team setup or migrate an existing Grok bot?',
    answer:
      'Yes. Export and share multi-bot Team Packs (roles, skills, and handoff rules without secrets), or choose Bring my Grok bot during setup to import its instructions and local chat archive with automatic secret filtering and summarization.',
    link: { label: 'Compare SwarmHub vs Grok Bot', href: '/vs/grok-bot/' },
  },
  {
    question: 'What platforms are supported?',
    answer:
      'The native SwiftUI desktop app runs on macOS 14+ (Apple silicon & Intel, signed and Apple-notarized). The Herdr workspace service runs on macOS and x86_64 Linux, paired with an iOS 18+ iPhone companion over Tailscale (built from source with Xcode for now; not on the App Store or TestFlight yet) and ntfy/Slack alerts when SwarmHub is closed.',
  },
];

export const EVERYDAY_CONTROLS: FaqItem[] = [
  {
    question: 'Hand off work with Wakes vs FYI cards',
    answer:
      'Mention a teammate with @ in direct or group chats, or let one bot hand work to another. Collapsible cards clearly separate urgent wakes (Wakes bot) from quiet background context (For bot info) that rides along on the recipient’s next turn.',
  },
  {
    question: 'Coalesce rapid messages with 5s Burst-Hold',
    answer:
      'Send multiple quick thoughts without burning extra turns: a 5-second typing-aware Burst-Hold window coalesces follow-ups into one turn on Mac and iPhone, with instant Send now and Cancel buttons. Human messages preempt background bot chatter immediately.',
  },
  {
    question: 'Track live checklists & global Fleet Todos',
    answer:
      'Bots publish live, structured checklist steps directly inside chat. Open Fleet Todos on Mac or iPhone to see every active task across all bots in one unified view.',
  },
  {
    question: 'Search your Project Notes Second Brain',
    answer:
      'Bots propose structured project-scoped notes with operator review and immutable revisions. Search across all approved notes with native SQLite FTS5 BM25 ranking and highlighted snippets.',
  },
  {
    question: 'Answer choices, emails and Vault requests in one place',
    answer:
      'Resolve single-choice cards (with the bot’s Recommended option highlighted), multi-select prompts, email reviews, and drafts directly in Needs Attention. SwarmHub never answers a card for you.',
  },
  {
    question: 'Open a chat at the first unread reply',
    answer:
      'SwarmHub opens bot and group chats at the earliest unread reply with hardened scroll pinning and authoritative delivery status. If everything is read, it restores your scroll position or opens at the bottom.',
  },
  {
    question: 'Run from the macOS menu bar & receive branded alerts',
    answer:
      'Choose Both, Dock only while window is open, or Menu bar only. A Needs Attention badge stays visible in the menu bar, and branded macOS notifications show bot avatars gated to critical events by default.',
  },
  {
    question: 'Continue from your iPhone over Tailscale',
    answer:
      'Build the iOS 18+ companion from source with Xcode for now (it isn’t on the App Store or TestFlight yet), then pair it in one click over Tailscale. It mirrors your Mac sidebar’s pins, sections, animated BotAvatarsKit avatars, working states, helpers, Fleet Todos, and inline approvals. Without Xcode, you can still get one-way alerts in the free ntfy app.',
  },
  {
    question: 'Share a Fleet Note or batch chat triggers',
    answer:
      'Add a short Fleet Note in Settings so every bot sees shared facts on its next turn without an extra wake. Quiet period batching (0–600s) holds trigger wakes while a sender is still typing.',
  },
  {
    question: 'Keep objectives running with /goal & Missions',
    answer:
      'Run server-kept /goal loops with spend caps, up to 4 parallel multi-bot sub-tasks, a shared Goal Scratchpad, and cross-provider review—or schedule recurring Missions with daily budgets that run while your Mac sleeps.',
  },
  {
    question: 'Watch CI, webhooks, IMAP email & web diffs at zero tokens',
    answer:
      'Poll GitHub checks, service health, signed webhooks (GitHub, Sentry, Linear, PagerDuty, MS Teams), IMAP email, and web/JSON/RSS-Atom diffs on the workspace server without spending model tokens while healthy.',
  },
  {
    question: 'Bring an existing Grok bot',
    answer:
      'Choose Bring my Grok bot during setup to import instructions and review available local chat history as a readable archive on your Mac, with automatic secret filtering and summarization before handover.',
  },
];

export interface ComparisonRow {
  category: string;
  swarmhub: string;
  grokBot: string;
  grokLink?: { label: string; href: string };
}

export const GROK_BOT_COMPARISON: ComparisonRow[] = [
  {
    category: 'Pricing & license',
    swarmhub:
      '$0 · Free forever under the MIT license. Bring your own AI provider login or API key with zero SwarmHub subscription or token markup.',
    grokBot:
      'Included with eligible X, SuperGrok, and Grok Business plans, plus some legacy Cursor plans. Weekly usage allowance depends on your plan.',
    grokLink: {
      label: 'See eligible plans',
      href: 'https://docs.x.ai/grok-bot/get-started',
    },
  },
  {
    category: 'AI runtimes',
    swarmhub:
      'Pick Claude Code, Codex, Antigravity CLI (beta), or OpenCode (OpenRouter, DeepSeek, Qwen, etc.) per bot—and switch models mid-thread without losing context.',
    grokBot:
      'Grok Bot manages the runtime and selects a model automatically for each task.',
    grokLink: {
      label: 'Grok Bot model FAQ',
      href: 'https://docs.x.ai/grok-bot/faq',
    },
  },
  {
    category: 'Local & SSH hosting',
    swarmhub:
      'Run directly on your Mac in your real project folders, or connect your own always-on Linux or macOS server over SSH with dynamic port forwarding and Keychain tokens.',
    grokBot:
      'Bots share a persistent, managed cloud VM that keeps running after you close your laptop or phone.',
  },
  {
    category: 'Browser Box & Mac Chrome',
    swarmhub:
      'Private containerized Chrome (OrbStack / Docker) OR your own Mac Chrome scoped to a SwarmHub · <bot> tab group—with TigerVNC live view, pop-out window, visual cursor + browser_narrate, blind saved-password autofill, /files staging, and 1-click Take over.',
    grokBot:
      'Runs browser tasks inside its managed cloud environment rather than directly inside your local Mac Chrome or self-hosted container.',
  },
  {
    category: 'Parallel helpers & cross-AI review',
    swarmhub:
      'Dispatch up to 6 concurrent helpers in isolated Git worktrees (--worktree) plus a prompt-free cross-provider --review helper (e.g., Codex reviewing Claude) before merging to main.',
    grokBot:
      'Executes tasks within Grok Bot’s single-provider managed runtime without cross-provider worktree reviews.',
  },
  {
    category: 'Needs Attention & autonomy',
    swarmhub:
      'Unified Needs Attention inbox with inline single/multi-choice cards, Recommended picks, cards that are never answered for you, Dismiss/Clear All + Undo, and 3 per-bot autonomy levels with an automatic command reviewer.',
    grokBot:
      'Auto-review rules let you require approval for sensitive actions such as sending an email on the cloud computer.',
    grokLink: {
      label: 'Grok Bot approval settings',
      href: 'https://docs.x.ai/grok-bot/approvals-security-and-privacy',
    },
  },
  {
    category: 'Live checklists & Second Brain',
    swarmhub:
      'Live structured bot checklists in chat, global Fleet Todos across Mac and iPhone, Fleet Notes, and Project Notes Second Brain with SQLite FTS5 BM25 search.',
    grokBot:
      'Stores workspace files and conversation memory on its managed cloud computer.',
  },
  {
    category: 'Migration',
    swarmhub:
      'One-click “Bring my Grok bot” during setup imports your bot’s instructions and preserves available local chat history as a readable archive on your Mac with automatic secret filtering and summarization.',
    grokBot:
      'Native to the xAI / Grok Bot ecosystem; no local open-source export server.',
  },
];

/** Shown on the comparison page and published there as FAQPage data. */
export const GROK_BOT_QUESTIONS: FaqItem[] = [
  {
    question: 'What does SwarmHub cost compared with Grok Bot?',
    answer:
      'SwarmHub costs $0. You pay only your own AI provider, through a login or API key you already have. Grok Bot is included with eligible X, SuperGrok and Grok Business plans, plus some legacy Cursor plans, and its weekly usage allowance depends on the plan.',
    link: {
      label: 'See eligible Grok Bot plans',
      href: 'https://docs.x.ai/grok-bot/get-started',
    },
  },
  {
    question: 'Is SwarmHub open source?',
    answer:
      'Yes. The Mac app, the iPhone companion and the workspace server are published on GitHub under the MIT license, so you can read, build and change them. Grok Bot is a managed service from xAI.',
    link: {
      label: 'Browse the source',
      href: 'https://github.com/conrader/swarmhub',
    },
  },
  {
    question: 'Which AI models can I use?',
    answer:
      'In SwarmHub you choose Claude Code, Codex, Antigravity CLI (beta) or OpenCode for each bot, and you can switch models in the middle of a conversation. Grok Bot manages the runtime and selects a model for each task.',
    link: { label: 'Set up models', href: '/setup/#models' },
  },
  {
    question: 'Where do my files and chats live?',
    answer:
      'With SwarmHub they stay on your Mac or on your own SSH server. Your agent CLI still sends what it works on to the model provider you chose. Grok Bot keeps workspace files and conversation memory on its managed cloud computer.',
    link: { label: 'Read the privacy policy', href: '/privacy/' },
  },
  {
    question: 'Can I move my Grok bot to SwarmHub?',
    answer:
      'Yes. Choose Bring my Grok bot during setup. SwarmHub imports the bot’s instructions and keeps the chat history available on your Mac as a readable archive. Secrets are filtered out and the history is summarized before the new bot receives it.',
    link: { label: 'Open the setup guide', href: '/setup/#agents' },
  },
  {
    question: 'When is Grok Bot the better choice?',
    answer:
      'Choose Grok Bot if you want a managed cloud computer and do not want to install agent CLIs or look after a server. SwarmHub needs a Mac with macOS 14 or later, and bots that run on that Mac stop while it sleeps unless you connect an always-on server.',
    link: {
      label: 'Read the Grok Bot FAQ',
      href: 'https://docs.x.ai/grok-bot/faq',
    },
  },
];
