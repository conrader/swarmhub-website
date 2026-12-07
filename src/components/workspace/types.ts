export type WorkspaceTabId =
  | 'browser-box'
  | 'inbox'
  | 'helpers'
  | 'todos-brain'
  | 'team-comms';

export type RuntimeModelId =
  | 'claude-sonnet'
  | 'codex-sol'
  | 'antigravity-beta'
  | 'opencode-deepseek';

export interface RuntimeOption {
  id: RuntimeModelId;
  name: string;
  provider: string;
  shortLabel: string;
  badgeColor: string;
  contextWindow: string;
}

export const RUNTIME_OPTIONS: RuntimeOption[] = [
  {
    id: 'claude-sonnet',
    name: 'Claude Sonnet',
    provider: 'Claude Code',
    shortLabel: 'Claude',
    badgeColor: 'text-amber bg-amber-soft',
    contextWindow: '200k ctx',
  },
  {
    id: 'codex-sol',
    name: 'Codex Sol',
    provider: 'Codex CLI',
    shortLabel: 'Codex',
    badgeColor: 'text-sage bg-sage-soft',
    contextWindow: '192k ctx',
  },
  {
    id: 'antigravity-beta',
    name: 'Antigravity Beta',
    provider: 'Antigravity CLI',
    shortLabel: 'Antigravity',
    badgeColor: 'text-accent bg-accent-soft',
    contextWindow: '1M ctx',
  },
  {
    id: 'opencode-deepseek',
    name: 'OpenCode DeepSeek',
    provider: 'OpenCode',
    shortLabel: 'OpenCode',
    badgeColor: 'text-coral bg-coral-soft',
    contextWindow: '128k ctx',
  },
];

export interface WorkspaceScenarioMeta {
  id: WorkspaceTabId;
  label: string;
  shortLabel: string;
  description: string;
  botName: string;
  botBadge: string;
}

export const WORKSPACE_SCENARIOS: WorkspaceScenarioMeta[] = [
  {
    id: 'browser-box',
    label: 'Browser Box',
    shortLabel: 'Browser',
    description: 'Live TigerVNC Chrome with cursor, narration, blind logins & Take over',
    botName: 'Scout',
    botBadge: '🌐',
  },
  {
    id: 'inbox',
    label: 'Needs Attention',
    shortLabel: 'Inbox',
    description: 'Inline single-choice cards, safe deadlines, email reviews & Undo',
    botName: 'Jarvis',
    botBadge: '★',
  },
  {
    id: 'helpers',
    label: 'Parallel Helpers',
    shortLabel: 'Helpers',
    description: 'Up to 6 concurrent --worktree helpers + prompt-free cross-AI --review',
    botName: 'Jarvis',
    botBadge: '★',
  },
  {
    id: 'todos-brain',
    label: 'Todos & Brain',
    shortLabel: 'Todos',
    description: 'Live chat checklists, global Fleet Todos & FTS5 BM25 Project Notes',
    botName: 'Sentinel',
    botBadge: '⚡',
  },
  {
    id: 'team-comms',
    label: 'Team & Burst-Hold',
    shortLabel: 'Team',
    description: 'Wakes vs. FYI cards, direct @ mentions & 5s typing-aware Burst-Hold',
    botName: 'Jarvis',
    botBadge: '★',
  },
];
