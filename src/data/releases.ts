export interface ReleaseHighlight {
  label: string;
  detail: string;
}

export interface ReleaseEntry {
  version: string;
  meta: string;
  badge?: string;
  summary: string;
  releaseUrl: string;
  highlights: ReleaseHighlight[];
}

export const LATEST_SHIPPED_VERSION = 'v0.8.162';

export const RELEASE_TIMELINE: ReleaseEntry[] = [
  {
    version: 'v0.8.162',
    meta: 'Workspace server 0.2.70 · Live Todos, Burst-Hold & Priority Outbox',
    badge: 'Latest',
    summary:
      'Live bot checklists and global Fleet Todos on Mac & iOS, 5s typing-aware Burst-Hold coalescing, priority-lane inter-bot outbox with instant Stop-hook wakes, native Chrome popup tools in Browser Box, and FTS5 BM25 Second Brain search.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.162',
    highlights: [
      {
        label: 'Live checklists & global Fleet Todos (Mac + iOS)',
        detail:
          'Bots report structured live checklist steps directly in chat, rolled up into a global Fleet Todos view backed by GET /api/fleet/todos.',
      },
      {
        label: '5s Burst-Hold coalescing & reply_to threading',
        detail:
          'Typing-aware 5-second grace window merges rapid follow-up messages into one turn (with Send now / Cancel) alongside harness-level reply threading.',
      },
      {
        label: 'Priority-lane outbox & instant Stop-hook wakes',
        detail:
          'Separates reply/ask/handoff priority lanes with 25s uncertain-send quarantine, preserved busy grace, and instant desk wakeups over replies.sock.',
      },
      {
        label: 'Browser Box popups, FTS5 BM25 & native polish',
        detail:
          'Openbox WM + MCP tools for Chrome native popups, auto-activated foreground tabs, native SQLite FTS5 BM25 Project Notes search, branded macOS notifications, and high-FPS iOS.',
      },
    ],
  },
  {
    version: 'v0.8.161',
    meta: 'Workspace server 0.2.69 · Self-healing Browser Box & Wakes/FYI cards',
    summary:
      'Self-healing Browser Box SSH reconnects, OrbStack/Docker fallback detection, prompt-free cross-AI review helpers, 6 concurrent helpers, and collapsible Wakes vs FYI cards.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.161',
    highlights: [
      {
        label: 'Self-healing Browser Box reconnects',
        detail:
          'Auto-recovers dropped SSH tunnels and keep-alive sockets with a clear disconnected state and Retry button.',
      },
      {
        label: 'Prompt-free cross-AI review helpers',
        detail:
          'Antigravity and Claude --review helpers run cleanly with zero terminal permission prompts while staying fail-closed.',
      },
      {
        label: 'Collapsible Wakes vs FYI cards',
        detail:
          'Inter-bot messages clearly distinguish waking handoffs (Wakes bot) from quiet background updates (For bot info).',
      },
    ],
  },
  {
    version: 'v0.8.160',
    meta: 'macOS menu bar, /files staging & one-click iPhone',
    summary:
      'Menu bar icon and Dock visibility modes, per-bot Browser Box /files volume, one-click iPhone Tailscale setup, and quiet context rotation.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.160',
    highlights: [
      {
        label: 'Per-bot /files volume & workspace uploads',
        detail:
          'Upload, list, download, or delete files in an isolated /files volume or pass workspace files directly to browser_file_upload.',
      },
      {
        label: 'macOS menu bar icon & Dock modes',
        detail:
          'Monitor status and Needs Attention count from the menu bar; choose Both, Dock only while window is open, or Menu bar only.',
      },
      {
        label: 'One-click iPhone setup over Tailscale',
        detail:
          'Pair the iPhone companion with your workspace server in one step—mirroring pins, sections, animated avatars, helpers, and approvals.',
      },
      {
        label: 'Smart context rotation & prompt-free --review',
        detail:
          'Quietly rotates sessions at 100k busy / 90k idle tokens without cluttering chat, and hardens fail-closed cross-AI reviews with zero terminal prompts.',
      },
    ],
  },
  {
    version: 'v0.8.159',
    meta: 'Visual bot cursor, narration & inline choices',
    summary:
      'Watch Browser Box work with a smooth gliding cursor and live step narration, plus inline single/multi-choice cards in Needs Attention.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.159',
    highlights: [
      {
        label: 'Visual bot cursor & browser_narrate',
        detail:
          'Smooth gliding cursor with click ripples and an atomic bottom-left narration pill explaining each action as it happens.',
      },
      {
        label: 'Inline Needs Attention approvals',
        detail:
          'Answer single-choice cards, multi-select questions, email review cards, and drafts directly inside Needs Attention without switching chats.',
      },
    ],
  },
  {
    version: 'v0.8.158',
    meta: 'Project Notes Second Brain & unified usage popover',
    summary:
      'Structured project-scoped Second Brain notes with SQLite FTS5 BM25 search and a unified AI Usage Limits + Server Load popover.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.158',
    highlights: [
      {
        label: 'Project Notes (Second Brain)',
        detail:
          'Bots propose structured project notes with operator review, immutable revisions, and fast SQLite FTS5 BM25 + snippet() full-text search.',
      },
      {
        label: 'AI Usage Limits + Server Load',
        detail:
          'One popover shows Claude, Antigravity, and Codex usage and limits alongside live workspace server load.',
      },
    ],
  },
  {
    version: 'v0.8.156',
    meta: 'Chrome on this Mac & quiet period batching',
    summary:
      'Pair your local Mac Chrome in an isolated bot tab group and batch incoming chat triggers with configurable quiet periods.',
    releaseUrl: 'https://github.com/conrader/swarmhub/releases/tag/v0.8.156',
    highlights: [
      {
        label: 'Chrome on this Mac',
        detail:
          'Pair local Chrome (125+) via extension and one-time code; bots stay strictly scoped to their own SwarmHub · <bot> tab group with instant Pause/Cancel.',
      },
      {
        label: 'Quiet period batching & Dismiss/Undo',
        detail:
          'Hold chat trigger wakes for 0–600s while a sender is typing, and Dismiss, Hide until changed, or Clear All with Undo in Needs Attention.',
      },
    ],
  },
  {
    version: 'v0.8.155',
    meta: 'Build 189 · Workspace server 0.2.63',
    summary:
      'Up to 6 parallel Git worktree helpers, independent cross-provider code reviews before merging to main, and Recommended picks on choice cards.',
    releaseUrl:
      'https://github.com/conrader/swarmhub/blob/v0.8.155/docs/releases/v0.8.155.md',
    highlights: [
      {
        label: 'Parallel Git worktree helpers',
        detail:
          'Up to 6 concurrent helpers by default, each isolated in its own Git worktree (--worktree) with a 2-hour timeout for hard tasks.',
      },
      {
        label: 'Independent cross-AI review (--review)',
        detail:
          'Before merging to main, bots dispatch a helper from a different AI provider that returns pass, concerns, or fail with secrets masked first.',
      },
      {
        label: 'Routine decisions & safe deadlines',
        detail:
          'Bots mark Recommended picks on single-choice cards and fire explicit safe defaults once at deadline if unanswered (defaults never grant consent).',
      },
    ],
  },
];
