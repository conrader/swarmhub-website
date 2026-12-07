import { useEffect, useRef, useState } from 'react';
import {
  AtSign,
  Bell,
  ChevronDown,
  ChevronRight,
  Info,
  Send,
  Timer,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RuntimeOption } from './types';

export interface TeamCommsViewProps {
  activeRuntime: RuntimeOption;
}

interface InterBotCard {
  id: string;
  from: string;
  to: string;
  mode: 'wakes' | 'fyi';
  summary: string;
  detail: string;
  timestamp: string;
}

interface SentTurn {
  id: string;
  parts: string[];
  timestamp: string;
}

const INTER_BOT_CARDS: InterBotCard[] = [
  {
    id: 'c1',
    from: 'Scout 🌐',
    to: 'Jarvis ★',
    mode: 'wakes',
    summary: 'Staged stripe-q4-2026.csv in /files — ready for finance summary',
    detail:
      'Handoff payload includes SHA-256 checksum, 142 settled rows, and zero raw credentials. Wakes Jarvis immediately to draft the Q4 summary.',
    timestamp: '14:52',
  },
  {
    id: 'c2',
    from: 'Sentinel ⚡',
    to: 'All bots',
    mode: 'fyi',
    summary: 'Rotated context quietly at 90k idle tokens (zero chatter)',
    detail:
      'For bot info only — delivered on each bot’s next natural turn without burning wake tokens or interrupting active work.',
    timestamp: '14:54',
  },
  {
    id: 'c3',
    from: 'Codex Sol',
    to: 'Jarvis ★',
    mode: 'wakes',
    summary: 'Cross-AI --review PASS on feat/ws-burst-hold (0 secrets leaked)',
    detail:
      'Wakes Jarvis so the PR can be merged to main and tagged for v0.8.162.',
    timestamp: '14:56',
  },
];

const MENTION_BOTS = [
  { handle: '@Jarvis', role: 'Main Bot ★', runtime: 'Claude Sonnet' },
  { handle: '@Scout', role: 'Browser Bot 🌐', runtime: 'Private Chrome' },
  { handle: '@Sentinel', role: 'Ops & Brain ⚡', runtime: 'Antigravity Beta' },
  { handle: '@Codex', role: 'Cross-AI Reviewer', runtime: 'Codex Sol' },
];

const QUICK_PRESETS = [
  '@Scout attach stripe-q4-2026.csv',
  'Also verify CI green before tagging',
  'Post release summary to Fleet Notes',
];

const BURST_HOLD_MS = 5000;

export function TeamCommsView({ activeRuntime }: TeamCommsViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    c1: true,
  });
  const [draft, setDraft] = useState('');
  const [pendingParts, setPendingParts] = useState<string[]>([]);
  const [remainingMs, setRemainingMs] = useState<number>(0);
  const [sentTurns, setSentTurns] = useState<SentTurn[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggleCard = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Detect active @mention query at end of input
  const mentionMatch = draft.match(/(?:^|\s)@([a-zA-Z0-9_-]*)$/);
  const mentionQuery = mentionMatch ? mentionMatch[1].toLowerCase() : null;
  const matchingMentions =
    mentionQuery === null
      ? []
      : MENTION_BOTS.filter(
          (b) =>
            b.handle.toLowerCase().includes(mentionQuery) ||
            b.role.toLowerCase().includes(mentionQuery),
        );

  const insertMention = (handle: string) => {
    setDraft((prev) => prev.replace(/@([a-zA-Z0-9_-]*)$/, `${handle} `));
    inputRef.current?.focus();
  };

  const commitTurn = (partsToCommit: string[]) => {
    if (partsToCommit.length === 0) return;
    const now = new Date();
    const timestamp = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes(),
    ).padStart(2, '0')}`;
    setSentTurns((prev) => [
      ...prev.slice(-2),
      {
        id: `turn-${Date.now()}`,
        parts: partsToCommit,
        timestamp,
      },
    ]);
    setPendingParts([]);
    setRemainingMs(0);
  };

  const enqueueMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setPendingParts((prev) => [...prev, clean]);
    setRemainingMs(BURST_HOLD_MS);
    setDraft('');
  };

  // 5-second typing-aware Burst-Hold countdown
  useEffect(() => {
    if (pendingParts.length === 0 || remainingMs <= 0) return;
    const tick = window.setInterval(() => {
      setRemainingMs((prev) => {
        if (prev <= 100) {
          return 0;
        }
        return prev - 100;
      });
    }, 100);
    return () => window.clearInterval(tick);
  }, [pendingParts.length, remainingMs > 0]);

  // Auto-send when countdown hits 0
  useEffect(() => {
    if (pendingParts.length > 0 && remainingMs === 0) {
      commitTurn(pendingParts);
    }
  }, [pendingParts, remainingMs]);

  // Typing resets the 5s grace window while messages are held
  const handleDraftChange = (value: string) => {
    setDraft(value);
    if (pendingParts.length > 0) {
      setRemainingMs(BURST_HOLD_MS);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    enqueueMessage(draft);
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Collapsible Inter-Bot Wakes vs. For bot info Cards */}
      <div className="flex flex-col rounded-xl border border-line bg-surface p-3.5 lg:col-span-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <div>
            <div className="text-xs font-semibold text-ink">
              Inter-Bot Activity · Wakes vs. FYI
            </div>
            <div className="text-[11px] text-subtle">
              Click any card to inspect structured handoff context
            </div>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            <span className="rounded-full bg-amber-soft px-2 py-0.5 font-semibold text-amber">
              Wakes bot
            </span>
            <span className="rounded-full bg-elevated px-2 py-0.5 text-muted">
              For bot info
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {INTER_BOT_CARDS.map((card) => {
            const expanded = Boolean(expandedIds[card.id]);
            const isWake = card.mode === 'wakes';
            return (
              <div
                key={card.id}
                className="overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-line-strong"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  aria-expanded={expanded}
                  className="flex w-full items-start justify-between gap-2.5 px-3 py-2.5 text-left"
                >
                  <div className="flex min-w-0 items-start gap-2">
                    <span className="mt-0.5 text-muted" aria-hidden="true">
                      {expanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-semibold text-ink">
                          {card.from}
                        </span>
                        <span className="text-subtle">→</span>
                        <span className="font-medium text-ink-secondary">
                          {card.to}
                        </span>
                        <span className="font-mono text-[10px] text-subtle">
                          {card.timestamp}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-ink-secondary">
                        {card.summary}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      isWake
                        ? 'bg-amber-soft text-amber'
                        : 'bg-elevated text-muted'
                    }`}
                  >
                    {isWake ? (
                      <Bell className="h-2.5 w-2.5" aria-hidden="true" />
                    ) : (
                      <Info className="h-2.5 w-2.5" aria-hidden="true" />
                    )}
                    {isWake ? 'Wakes bot' : 'For bot info'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                      className="overflow-hidden border-t border-line bg-surface/60 px-3 py-2 text-[11px] leading-relaxed text-muted"
                    >
                      {card.detail}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Interactive Composer with Direct @ Mention + 5s Burst-Hold */}
      <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-3.5 lg:col-span-6">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
            <div>
              <div className="text-xs font-semibold text-ink">
                Direct Composer · 5s Burst-Hold
              </div>
              <div className="text-[11px] text-subtle">
                Send rapid follow-ups or type <code className="font-mono">@</code>{' '}
                to mention a bot
              </div>
            </div>
            <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
              {activeRuntime.shortLabel}
            </span>
          </div>

          {/* Quick-send presets */}
          <div className="mb-3">
            <div className="mb-1.5 text-[10px] font-medium text-subtle">
              Click 2+ presets rapidly to see Burst-Hold coalesce them into one turn:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => enqueueMessage(preset)}
                  className="rounded-lg border border-line bg-card px-2.5 py-1 text-[11px] font-medium text-ink-secondary transition-colors hover:border-accent-border hover:text-ink"
                >
                  + {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Delivered coalesced turns */}
          <div className="min-h-[112px] space-y-2 rounded-xl border border-line bg-canvas p-3">
            {sentTurns.length === 0 && pendingParts.length === 0 && (
              <div className="flex h-full min-h-[84px] flex-col items-center justify-center text-center text-xs text-subtle">
                <span>
                  Human messages preempt background bot chatter immediately.
                </span>
                <span className="mt-1 text-[11px]">
                  Try clicking two presets above or typing{' '}
                  <code className="font-mono text-ink">@Scout</code> below.
                </span>
              </div>
            )}

            {sentTurns.map((turn) => (
              <div
                key={turn.id}
                className="rounded-xl border border-accent-border/40 bg-accent-soft px-3 py-2 text-xs text-ink"
              >
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-accent">
                    You ·{' '}
                    {turn.parts.length > 1
                      ? `Coalesced ${turn.parts.length} messages → 1 turn`
                      : 'Delivered'}
                  </span>
                  <span className="font-mono text-subtle">{turn.timestamp}</span>
                </div>
                <ul className="space-y-0.5 text-ink">
                  {turn.parts.map((part, idx) => (
                    <li key={idx}>{part}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 5s Burst-Hold Coalesce Bar */}
        <div className="mt-3 space-y-2">
          <AnimatePresence>
            {pendingParts.length > 0 && (
              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
                }
                className="overflow-hidden rounded-xl border border-accent-border bg-card p-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-ink">
                    <Timer className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>
                      Burst-Hold ·{' '}
                      <strong className="font-mono-tabular text-accent">
                        {(remainingMs / 1000).toFixed(1)}s
                      </strong>
                    </span>
                    <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent">
                      {pendingParts.length}{' '}
                      {pendingParts.length === 1 ? 'message' : 'messages'} queued
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => commitTurn(pendingParts)}
                      className="rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-ink hover:bg-accent-hover"
                    >
                      Send now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingParts([]);
                        setRemainingMs(0);
                      }}
                      className="inline-flex items-center gap-0.5 rounded-lg border border-line bg-surface px-2 py-1 text-[11px] font-medium text-muted hover:text-ink"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                      Cancel
                    </button>
                  </div>
                </div>

                {/* Queued lines preview */}
                <div className="mt-1.5 space-y-0.5 text-[11px] text-muted">
                  {pendingParts.map((part, idx) => (
                    <div key={idx} className="truncate">
                      • {part}
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-elevated">
                  <div
                    className="h-full rounded-full bg-accent transition-[width] duration-100 ease-linear"
                    style={{ width: `${(remainingMs / BURST_HOLD_MS) * 100}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Composer form with @ mention autocomplete */}
          <div className="relative">
            <AnimatePresence>
              {matchingMentions.length > 0 && (
                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
                  }
                  role="listbox"
                  aria-label="Mention a bot"
                  className="absolute bottom-full left-0 right-0 z-20 mb-1.5 rounded-xl border border-line-strong bg-card p-1.5"
                  style={{ boxShadow: 'var(--sh-shadow-md)' }}
                >
                  {matchingMentions.map((bot) => (
                    <button
                      key={bot.handle}
                      type="button"
                      role="option"
                      onClick={() => insertMention(bot.handle)}
                      className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-accent-soft"
                    >
                      <span className="font-mono font-semibold text-accent">
                        {bot.handle}
                      </span>
                      <span className="text-[11px] text-muted">
                        {bot.role} · {bot.runtime}
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => {
                    setDraft((prev) =>
                      prev.endsWith('@') ? prev : `${prev}${prev ? ' ' : ''}@`,
                    );
                    inputRef.current?.focus();
                  }}
                  aria-label="Insert @ mention"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:bg-elevated hover:text-ink"
                >
                  <AtSign className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={draft}
                  onChange={(e) => handleDraftChange(e.target.value)}
                  placeholder="Message Jarvis or type @ to mention a bot..."
                  aria-label="Compose message with 5-second Burst-Hold"
                  className="w-full rounded-xl border border-line-strong bg-card py-2 pl-9 pr-3 text-xs text-ink placeholder:text-subtle focus:border-accent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-3 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Send
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
