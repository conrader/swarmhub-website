import { Fragment, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Database,
  ListChecks,
  Search,
  Sparkles,
} from 'lucide-react';
import { AnimatedList, type AnimatedListItem } from '../reactbits';

interface FleetTodo {
  id: string;
  bot: 'Jarvis ★' | 'Scout 🌐' | 'Sentinel ⚡';
  text: string;
  done: boolean;
  inLiveChat?: boolean;
}

interface ProjectNote {
  id: string;
  title: string;
  rev: string;
  author: string;
  updated: string;
  tags: string[];
  body: string;
}

const INITIAL_TODOS: FleetTodo[] = [
  {
    id: 't1',
    bot: 'Sentinel ⚡',
    text: 'Verify FTS5 BM25 index WAL snapshot integrity',
    done: true,
    inLiveChat: true,
  },
  {
    id: 't2',
    bot: 'Sentinel ⚡',
    text: 'Confirm zero-token GitHub webhook signature rotation',
    done: true,
    inLiveChat: true,
  },
  {
    id: 't3',
    bot: 'Sentinel ⚡',
    text: 'Sync Fleet Todos cache to iPhone companion over Tailscale',
    done: false,
    inLiveChat: true,
  },
  {
    id: 't4',
    bot: 'Scout 🌐',
    text: 'Export Q4 Stripe invoices CSV to /files volume',
    done: true,
  },
  {
    id: 't5',
    bot: 'Jarvis ★',
    text: 'Merge feat/ws-burst-hold after Codex cross-AI review',
    done: false,
  },
];

const PROJECT_NOTES: ProjectNote[] = [
  {
    id: 'n1',
    title: 'Blind Saved Logins & Stripe Export Policy',
    rev: 'rev 4',
    author: 'Scout 🌐',
    updated: '12m ago',
    tags: ['browser-box', 'stripe', 'security'],
    body: 'Chrome injects saved passwords strictly origin-locked to dashboard.stripe.com and password-field-locked so plain-text secrets never enter bot context. Exported CSVs land in the per-bot /files volume.',
  },
  {
    id: 'n2',
    title: 'Parallel Worktree & Cross-AI Review Rules',
    rev: 'rev 7',
    author: 'Jarvis ★',
    updated: '41m ago',
    tags: ['worktree', 'review', 'git'],
    body: 'Up to 6 concurrent helpers run in isolated --worktree branches. Before merging to main, dispatch a prompt-free --review helper on a different AI provider (Codex reviewing Claude or vice versa).',
  },
  {
    id: 'n3',
    title: 'One-Click iPhone Companion over Tailscale',
    rev: 'rev 3',
    author: 'Sentinel ⚡',
    updated: '2h ago',
    tags: ['tailscale', 'ios', 'fleet-todos'],
    body: 'The iOS companion connects to swarmhub-herdr over Tailscale and mirrors Mac sidebar pins, Fleet Todos (GET /api/fleet/todos), working states, and inline Needs Attention approvals.',
  },
  {
    id: 'n4',
    title: 'Project Notes FTS5 BM25 Storage Architecture',
    rev: 'rev 5',
    author: 'Sentinel ⚡',
    updated: '3h ago',
    tags: ['bm25', 'sqlite', 'second-brain'],
    body: 'Second Brain notes use immutable revisions backed by SQLite FTS5 BM25 ranking and snippet() highlighting on read-only WAL snapshots, keeping p99 search latency under 4ms.',
  },
];

const QUICK_QUERIES = ['stripe', 'worktree', 'tailscale', 'bm25'];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function renderHighlighted(text: string, tokens: string[]) {
  if (tokens.length === 0) return text;
  const pattern = new RegExp(`(${tokens.map(escapeRegex).join('|')})`, 'gi');
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const isMatch = tokens.some((t) => part.toLowerCase() === t.toLowerCase());
    return isMatch ? (
      <mark
        key={i}
        className="rounded bg-accent-soft px-0.5 font-medium text-accent"
      >
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    );
  });
}

export function TodosBrainView() {
  const [todos, setTodos] = useState<FleetTodo[]>(INITIAL_TODOS);
  const [botFilter, setBotFilter] = useState<'all' | FleetTodo['bot']>('all');
  const [query, setQuery] = useState('bm25');

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const liveChatTodos = useMemo(
    () => todos.filter((t) => t.inLiveChat),
    [todos],
  );
  const liveDoneCount = liveChatTodos.filter((t) => t.done).length;

  const filteredTodos = useMemo(
    () =>
      botFilter === 'all'
        ? todos
        : todos.filter((t) => t.bot === botFilter),
    [botFilter, todos],
  );

  const fleetTodoItems: AnimatedListItem[] = useMemo(
    () =>
      filteredTodos.map((todo) => ({
        id: todo.id,
        content: (
          <button
            type="button"
            onClick={() => toggleTodo(todo.id)}
            aria-pressed={todo.done}
            className="flex w-full items-start gap-2.5 rounded-lg border border-line bg-card px-2.5 py-2 text-left transition-colors hover:border-line-strong"
          >
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                todo.done
                  ? 'border-sage bg-sage text-canvas'
                  : 'border-line-strong bg-surface'
              }`}
              aria-hidden="true"
            >
              {todo.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
            </span>
            <div className="min-w-0 flex-1">
              <div
                className={`text-xs leading-snug ${
                  todo.done ? 'text-subtle line-through' : 'text-ink'
                }`}
              >
                {todo.text}
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-muted">
                {todo.bot}
              </div>
            </div>
          </button>
        ),
      })),
    [filteredTodos],
  );

  // Client-side BM25-like scoring & filtering
  const searchResults = useMemo(() => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length > 0);

    if (tokens.length === 0) {
      return PROJECT_NOTES.map((note) => ({ note, score: 1.0, tokens }));
    }

    return PROJECT_NOTES.map((note) => {
      const titleLower = note.title.toLowerCase();
      const bodyLower = note.body.toLowerCase();
      const tagsLower = note.tags.join(' ').toLowerCase();
      let score = 0;

      for (const token of tokens) {
        if (titleLower.includes(token)) score += 3.4;
        if (tagsLower.includes(token)) score += 2.2;
        if (bodyLower.includes(token)) score += 1.6;
      }

      return { note, score, tokens };
    })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [query]);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Live Chat Checklist + Global Fleet Todos Drawer */}
      <div className="flex flex-col gap-3.5 lg:col-span-6">
        {/* Bot Live Chat Checklist */}
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sage-soft text-xs">
                ⚡
              </span>
              <div>
                <div className="text-xs font-semibold text-ink">
                  Sentinel · Live Chat Checklist
                </div>
                <div className="text-[11px] text-subtle">
                  Updates live in Mac &amp; iPhone threads
                </div>
              </div>
            </div>
            <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono-tabular text-[10px] font-semibold text-sage">
              {liveDoneCount} / {liveChatTodos.length} done
            </span>
          </div>

          <div className="mb-2.5 h-1.5 w-full overflow-hidden rounded-full bg-elevated">
            <div
              className="h-full rounded-full bg-sage transition-all duration-200"
              style={{
                width: `${(liveDoneCount / Math.max(liveChatTodos.length, 1)) * 100}%`,
              }}
            />
          </div>

          <div className="space-y-1.5">
            {liveChatTodos.map((todo) => (
              <button
                key={todo.id}
                type="button"
                onClick={() => toggleTodo(todo.id)}
                className="flex w-full items-center gap-2 rounded-lg border border-line bg-card px-2.5 py-1.5 text-left text-xs transition-colors hover:border-line-strong"
              >
                <span
                  className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                    todo.done
                      ? 'border-sage bg-sage text-canvas'
                      : 'border-line-strong bg-surface'
                  }`}
                  aria-hidden="true"
                >
                  {todo.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
                <span
                  className={
                    todo.done ? 'text-subtle line-through' : 'text-ink-secondary'
                  }
                >
                  {todo.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Global Fleet Todos Drawer */}
        <div className="rounded-xl border border-line bg-surface p-3.5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <ListChecks className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="text-xs font-semibold text-ink">Fleet Todos</span>
              <span className="font-mono text-[10px] text-subtle">
                GET /api/fleet/todos
              </span>
            </div>

            <div className="flex flex-wrap gap-1">
              {(['all', 'Jarvis ★', 'Scout 🌐', 'Sentinel ⚡'] as const).map(
                (bot) => (
                  <button
                    key={bot}
                    type="button"
                    onClick={() => setBotFilter(bot)}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-medium transition-colors ${
                      botFilter === bot
                        ? 'bg-accent text-accent-ink'
                        : 'border border-line bg-card text-muted hover:text-ink'
                    }`}
                  >
                    {bot === 'all' ? 'All bots' : bot}
                  </button>
                ),
              )}
            </div>
          </div>

          <AnimatedList items={fleetTodoItems} className="flex flex-col gap-1.5" />
        </div>
      </div>

      {/* Right: Project Notes (Second Brain) FTS5 BM25 Search */}
      <div className="flex flex-col rounded-xl border border-line bg-surface p-3.5 lg:col-span-6">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
            <div>
              <div className="text-xs font-semibold text-ink">
                Project Notes · Second Brain
              </div>
              <div className="text-[11px] text-subtle">
                SQLite FTS5 BM25 + snippet() · immutable revisions
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
            <Database className="h-3 w-3 text-sage" aria-hidden="true" />
            WAL 1.4ms
          </span>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Project Notes (e.g. stripe, worktree, tailscale, bm25)..."
            aria-label="Search Project Notes with FTS5 BM25"
            className="w-full rounded-xl border border-line-strong bg-card py-2 pl-9 pr-3 text-xs text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
          />
        </div>

        {/* Quick query chips */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] text-subtle">Try:</span>
          {QUICK_QUERIES.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                query.trim().toLowerCase() === chip
                  ? 'border-accent-border bg-accent-soft text-accent'
                  : 'border-line bg-card text-muted hover:text-ink'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Search results */}
        <div className="mt-3 flex-1 space-y-2">
          {searchResults.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-card/50 p-6 text-center text-xs text-muted">
              No Project Notes matched &ldquo;{query}&rdquo;. Try{' '}
              <button
                type="button"
                onClick={() => setQuery('worktree')}
                className="font-mono text-accent underline"
              >
                worktree
              </button>{' '}
              or clear the search bar.
            </div>
          ) : (
            searchResults.map(({ note, score, tokens }) => (
              <article
                key={note.id}
                className="rounded-xl border border-line bg-card p-3 transition-colors hover:border-line-strong"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold text-ink">
                    {renderHighlighted(note.title, tokens)}
                  </h4>
                  <div className="flex items-center gap-1.5 font-mono text-[10px]">
                    <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent">
                      BM25 {score.toFixed(1)}
                    </span>
                    <span className="text-subtle">{note.rev}</span>
                  </div>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {renderHighlighted(note.body, tokens)}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-subtle">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
                    Proposed by {note.author} · {note.updated}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
