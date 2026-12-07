import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  GitBranch,
  Loader2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { AnimatedList, type AnimatedListItem } from '../reactbits';

interface HelperRun {
  id: string;
  name: string;
  kind: 'worktree' | 'review';
  status: 'done' | 'running' | 'pass';
  model: string;
  providerBadge: string;
  branch: string;
  worktreePath: string;
  duration: string;
  exitCode: number | null;
  task: string;
  steps: { id: string; text: string; state: 'done' | 'running' }[];
  terminal: string[];
}

const HELPER_RUNS: HelperRun[] = [
  {
    id: 'review-codex',
    name: 'cross-ai-review',
    kind: 'review',
    status: 'pass',
    model: 'Codex Sol',
    providerBadge: 'text-sage bg-sage-soft',
    branch: 'feat/ws-burst-hold',
    worktreePath: 'read-only · fail-closed scope',
    duration: '18.4s',
    exitCode: 0,
    task: 'Independent cross-provider review of Claude Sonnet branch feat/ws-burst-hold before merge to main (prompt-free, secrets masked).',
    steps: [
      { id: 'r1', text: 'Masked 4 env tokens & SSH key paths before diff load', state: 'done' },
      { id: 'r2', text: 'Audited 6 changed files across Mac & iOS burst-hold timers', state: 'done' },
      { id: 'r3', text: 'Verified zero terminal permission prompts (fail-closed)', state: 'done' },
      { id: 'r4', text: 'Verdict: PASS · 0 secrets leaked · ready for merge', state: 'done' },
    ],
    terminal: [
      '$ swarmhub-herdr helper --review --provider codex --branch feat/ws-burst-hold',
      '[review] cross-AI policy: author=claude-sonnet -> reviewer=codex-sol',
      '[review] secret-masker: 0 leaks across 412 added lines',
      '[review] verdict: PASS (0 blockers, 0 warnings)',
      'exit code 0 · completed in 18.4s',
    ],
  },
  {
    id: 'wt-burst-hold',
    name: 'wt-burst-hold',
    kind: 'worktree',
    status: 'done',
    model: 'Claude Sonnet',
    providerBadge: 'text-amber bg-amber-soft',
    branch: 'feat/ws-burst-hold',
    worktreePath: '.worktrees/wt-burst-hold',
    duration: '1m 12s',
    exitCode: 0,
    task: 'Implement 5-second typing-aware Burst-Hold coalescing window with Send now and Cancel controls.',
    steps: [
      { id: 'b1', text: 'Created isolated git worktree .worktrees/wt-burst-hold', state: 'done' },
      { id: 'b2', text: 'Added CoalesceTimer actor + typing-extension reset', state: 'done' },
      { id: 'b3', text: 'Ran swift test --filter BurstHoldTests (14 passed)', state: 'done' },
    ],
    terminal: [
      '$ git worktree add .worktrees/wt-burst-hold -b feat/ws-burst-hold',
      '$ swift test --filter BurstHoldTests',
      'Test Suite BurstHoldTests passed (14 tests, 0 failures in 0.41s)',
      'exit code 0 · committed 9a4f2c1',
    ],
  },
  {
    id: 'wt-fleet-todos',
    name: 'wt-fleet-todos',
    kind: 'worktree',
    status: 'done',
    model: 'Antigravity Beta',
    providerBadge: 'text-accent bg-accent-soft',
    branch: 'feat/fleet-todos-api',
    worktreePath: '.worktrees/wt-fleet-todos',
    duration: '54.2s',
    exitCode: 0,
    task: 'Add GET /api/fleet/todos endpoint aggregating live bot checklists across the workspace server.',
    steps: [
      { id: 'f1', text: 'Created isolated git worktree .worktrees/wt-fleet-todos', state: 'done' },
      { id: 'f2', text: 'Implemented SQLite WAL snapshot query for fleet todos', state: 'done' },
      { id: 'f3', text: 'cargo test fleet_todos (9 passed, 0 warnings)', state: 'done' },
    ],
    terminal: [
      '$ git worktree add .worktrees/wt-fleet-todos -b feat/fleet-todos-api',
      '$ cargo test --package herdr-server fleet_todos',
      'test result: ok. 9 passed; 0 failed; 0 ignored; finished in 0.28s',
      'exit code 0 · committed 3e8d10b',
    ],
  },
  {
    id: 'wt-bm25-index',
    name: 'wt-bm25-index',
    kind: 'worktree',
    status: 'running',
    model: 'Claude Sonnet',
    providerBadge: 'text-amber bg-amber-soft',
    branch: 'feat/notes-fts5-snippet',
    worktreePath: '.worktrees/wt-bm25-index',
    duration: '0m 29s',
    exitCode: null,
    task: 'Benchmark FTS5 BM25 snippet() highlighting on 10k Project Notes revisions.',
    steps: [
      { id: 'm1', text: 'Created isolated git worktree .worktrees/wt-bm25-index', state: 'done' },
      { id: 'm2', text: 'Seeded 10,000 synthetic project notes in WAL mode', state: 'done' },
      { id: 'm3', text: 'Running p99 query latency benchmark (< 4ms target)...', state: 'running' },
    ],
    terminal: [
      '$ git worktree add .worktrees/wt-bm25-index -b feat/notes-fts5-snippet',
      '$ cargo bench --bench notes_fts5',
      'notes_bm25_10k   p50: 1.1ms   p95: 2.4ms   p99: running...',
    ],
  },
];

export function HelpersView() {
  const [selectedId, setSelectedId] = useState<string>(HELPER_RUNS[0].id);

  const selected = useMemo(
    () => HELPER_RUNS.find((h) => h.id === selectedId) ?? HELPER_RUNS[0],
    [selectedId],
  );

  const stepItems: AnimatedListItem[] = useMemo(
    () =>
      selected.steps.map((step) => ({
        id: `${selected.id}-${step.id}`,
        content: (
          <div className="flex items-start gap-2 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs">
            {step.state === 'done' ? (
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage"
                aria-hidden="true"
              />
            ) : (
              <Loader2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin text-accent"
                aria-hidden="true"
              />
            )}
            <span className="text-ink-secondary">{step.text}</span>
          </div>
        ),
      })),
    [selected],
  );

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left Sidebar: Jarvis + Parallel Worktree Helpers + Cross-AI Review */}
      <div className="flex flex-col rounded-xl border border-line bg-surface p-3 lg:col-span-5">
        <div className="mb-2.5 flex items-center justify-between border-b border-line pb-2.5">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-soft text-xs font-bold text-amber">
              ★
            </span>
            <div>
              <div className="text-xs font-semibold text-ink">
                Jarvis · Helper Swarm
              </div>
              <div className="text-[11px] text-subtle">
                3 worktrees + 1 review · up to 6 concurrent
              </div>
            </div>
          </div>
          <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono-tabular text-[10px] font-semibold text-sage">
            4 / 6 slots
          </span>
        </div>

        <div
          role="listbox"
          aria-label="Active and completed helpers"
          className="space-y-1.5"
        >
          {HELPER_RUNS.map((helper) => {
            const isSelected = helper.id === selected.id;
            return (
              <button
                key={helper.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedId(helper.id)}
                className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'border-accent-border bg-accent-soft/60'
                    : 'border-line bg-card hover:border-line-strong'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-xs font-semibold text-ink">
                      {helper.name}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                        helper.kind === 'review'
                          ? 'bg-sage-soft text-sage'
                          : 'bg-elevated text-muted'
                      }`}
                    >
                      {helper.kind === 'review' ? '--review' : '--worktree'}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-muted">
                    <GitBranch className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate font-mono text-[10px]">
                      {helper.branch}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  {helper.status === 'pass' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      PASS
                    </span>
                  )}
                  {helper.status === 'done' && (
                    <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                      exit 0
                    </span>
                  )}
                  {helper.status === 'running' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      <Loader2 className="h-2.5 w-2.5 animate-spin" aria-hidden="true" />
                      Live
                    </span>
                  )}
                  <span className="font-mono-tabular text-[10px] text-subtle">
                    {helper.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-lg border border-line bg-card/70 px-2.5 py-2 text-[11px] text-muted">
          <strong className="text-ink">Cross-AI safety:</strong>{' '}
          <code className="font-mono text-[10px]">--review</code> automatically picks
          a different provider than the author and runs prompt-free.
        </div>
      </div>

      {/* Right: Read-only Helper Inspector */}
      <div className="flex flex-col rounded-xl border border-line bg-surface p-3.5 lg:col-span-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-ink">
              Helper Inspector · {selected.name}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${selected.providerBadge}`}
            >
              {selected.model}
            </span>
            {selected.kind === 'review' && (
              <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                PASS · 0 secrets leaked
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-[10px] text-muted">
            <span>Read-only</span>
            <span className="text-subtle">·</span>
            <span className={selected.exitCode === 0 ? 'text-sage font-semibold' : 'text-accent'}>
              {selected.exitCode === 0 ? 'exit code 0' : 'running'}
            </span>
          </div>
        </div>

        <div className="mb-3 rounded-xl border border-line bg-card px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-subtle">
            <span>TASK</span>
            <span>{selected.worktreePath}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-ink">
            {selected.task}
          </p>
        </div>

        <div className="mb-3">
          <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-subtle">
            Steps
          </div>
          <AnimatedList items={stepItems} className="flex flex-col gap-1.5" />
        </div>

        <div className="mt-auto">
          <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-subtle">
            <Terminal className="h-3 w-3" aria-hidden="true" />
            Terminal Output
          </div>
          <pre className="overflow-x-auto rounded-xl border border-line bg-canvas p-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
            {selected.terminal.join('\n')}
          </pre>
        </div>
      </div>
    </div>
  );
}
