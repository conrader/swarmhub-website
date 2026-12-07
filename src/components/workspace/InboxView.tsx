import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface InboxViewProps {
  onUnreadCountChange?: (count: number) => void;
}

interface InboxSnapshot {
  choiceSelection: string | null;
  emailStatus: 'pending' | 'approved' | 'dismissed';
  emailShortened: boolean;
  ciDismissed: boolean;
}

const CHOICE_OPTIONS = [
  {
    id: 'stage-only',
    label: 'Stage release to Homebrew tap & wait for sign-off',
    detail: 'Safe default · builds DMG + updates cask PR without publishing',
    recommended: true,
  },
  {
    id: 'publish-now',
    label: 'Notarize & publish v0.8.162 to GitHub Releases immediately',
    detail: 'Triggers Sparkle appcast update for all Mac users',
    recommended: false,
  },
  {
    id: 'hold',
    label: 'Hold release until tomorrow morning',
    detail: 'Pauses mission and keeps branch clean',
    recommended: false,
  },
];

export function InboxView({ onUnreadCountChange }: InboxViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [choiceSelection, setChoiceSelection] = useState<string | null>(null);
  const [deadlineSeconds, setDeadlineSeconds] = useState(104);
  const [emailStatus, setEmailStatus] = useState<'pending' | 'approved' | 'dismissed'>('pending');
  const [emailShortened, setEmailShortened] = useState(false);
  const [ciDismissed, setCiDismissed] = useState(false);
  const [undoState, setUndoState] = useState<{
    message: string;
    snapshot: InboxSnapshot;
  } | null>(null);

  const unreadCount =
    (choiceSelection === null ? 1 : 0) +
    (emailStatus === 'pending' ? 1 : 0) +
    (ciDismissed ? 0 : 1);

  useEffect(() => {
    onUnreadCountChange?.(unreadCount);
  }, [onUnreadCountChange, unreadCount]);

  // Live safe-default countdown
  useEffect(() => {
    if (choiceSelection !== null) return;
    const timer = window.setInterval(() => {
      setDeadlineSeconds((prev) => (prev <= 1 ? 104 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [choiceSelection]);

  const formattedDeadline = `${String(Math.floor(deadlineSeconds / 60)).padStart(2, '0')}:${String(deadlineSeconds % 60).padStart(2, '0')}`;

  const captureSnapshot = (): InboxSnapshot => ({
    choiceSelection,
    emailStatus,
    emailShortened,
    ciDismissed,
  });

  const handleDismissEmail = () => {
    setUndoState({
      message: 'Dismissed email review card',
      snapshot: captureSnapshot(),
    });
    setEmailStatus('dismissed');
  };

  const handleDismissCi = () => {
    setUndoState({
      message: 'Dismissed failed CI alert',
      snapshot: captureSnapshot(),
    });
    setCiDismissed(true);
  };

  const handleClearAll = () => {
    setUndoState({
      message: 'Cleared all Needs Attention items',
      snapshot: captureSnapshot(),
    });
    if (choiceSelection === null) setChoiceSelection('stage-only');
    if (emailStatus === 'pending') setEmailStatus('dismissed');
    setCiDismissed(true);
  };

  const handleUndo = () => {
    if (!undoState) return;
    setChoiceSelection(undoState.snapshot.choiceSelection);
    setEmailStatus(undoState.snapshot.emailStatus);
    setEmailShortened(undoState.snapshot.emailShortened);
    setCiDismissed(undoState.snapshot.ciDismissed);
    setUndoState(null);
  };

  const handleReset = () => {
    setChoiceSelection(null);
    setDeadlineSeconds(104);
    setEmailStatus('pending');
    setEmailShortened(false);
    setCiDismissed(false);
    setUndoState(null);
  };

  return (
    <div className="space-y-3.5">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-ink">Needs Attention</span>
          <span
            aria-live="polite"
            className={`rounded-full px-2 py-0.5 font-mono-tabular text-[11px] font-semibold ${
              unreadCount > 0
                ? 'bg-amber-soft text-amber'
                : 'bg-sage-soft text-sage'
            }`}
          >
            {unreadCount} unread
          </span>
          <span className="hidden text-[11px] text-subtle sm:inline">
            Answer inline without switching chats
          </span>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 ? (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-card px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              Clear All
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset queue
            </button>
          )}
        </div>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        {/* Card 1: Inline Single-Choice Card with Recommended + Safe Deadline */}
        <div className="rounded-xl border border-line bg-surface p-3.5 lg:col-span-7">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-soft text-xs font-bold text-amber">
                ★
              </span>
              <div>
                <div className="text-xs font-semibold text-ink">
                  Jarvis · Release v0.8.162 decision
                </div>
                <div className="text-[11px] text-subtle">
                  Single-choice · Autonomy: Asks when it matters
                </div>
              </div>
            </div>

            {choiceSelection === null ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber/30 bg-amber-soft px-2 py-0.5 font-mono-tabular text-[10px] font-semibold text-amber">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Safe default in {formattedDeadline}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                Resolved inline
              </span>
            )}
          </div>

          <div className="space-y-2">
            {CHOICE_OPTIONS.map((option) => {
              const selected = choiceSelection === option.id;
              const disabled = choiceSelection !== null && !selected;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setChoiceSelection(option.id)}
                  className={`flex w-full items-start justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                    selected
                      ? 'border-sage bg-sage-soft/60 text-ink'
                      : disabled
                        ? 'border-line bg-card/50 text-muted opacity-60 hover:opacity-90'
                        : 'border-line bg-card text-ink hover:border-accent-border'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-ink">
                      <span>{option.label}</span>
                      {option.recommended && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                          Recommended
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted">
                      {option.detail}
                    </div>
                  </div>
                  <span
                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? 'border-sage bg-sage text-canvas'
                        : 'border-line-strong bg-surface'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 text-[10px] text-subtle">
            Safe-default deadlines never grant consent or run destructive commands.
          </div>
        </div>

        {/* Right column: Email Review Card + Dismissible CI Alert */}
        <div className="flex flex-col gap-3.5 lg:col-span-5">
          {/* Card 2: Email Review Card */}
          <div className="rounded-xl border border-line bg-surface p-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                Email review · Release update
              </div>
              {emailStatus === 'approved' && (
                <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-sage">
                  Approved
                </span>
              )}
              {emailStatus === 'dismissed' && (
                <span className="rounded-full bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted">
                  Dismissed
                </span>
              )}
            </div>

            {emailStatus === 'dismissed' ? (
              <div className="rounded-lg border border-dashed border-line bg-card/50 px-3 py-3 text-xs text-muted">
                Draft dismissed. Use Undo below to restore.
              </div>
            ) : (
              <>
                <div className="rounded-lg border border-line bg-card p-2.5 text-xs">
                  <div className="font-mono text-[10px] text-subtle">
                    To: beta-testers@swarmhub.org
                  </div>
                  <p className="mt-1.5 leading-relaxed text-ink-secondary">
                    {emailShortened
                      ? 'SwarmHub v0.8.162 is live: faster Browser Box cursor narration, global Fleet Todos, and prompt-free cross-AI code reviews. Update via Sparkle or Homebrew.'
                      : 'Hi everyone — SwarmHub v0.8.162 is ready to test today. Highlights include visual Browser Box cursor narration with instant Take over, live chat checklists synced to Fleet Todos, and prompt-free cross-AI --review helpers. Update in-app via Sparkle or run brew upgrade --cask swarmhub.'}
                  </p>
                </div>

                {emailStatus === 'pending' && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setEmailStatus('approved')}
                      className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmailShortened((v) => !v)}
                      className="rounded-lg border border-line-strong bg-card px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent-border"
                    >
                      {emailShortened ? 'Restore draft' : 'Make shorter'}
                    </button>
                    <button
                      type="button"
                      onClick={handleDismissEmail}
                      className="ml-auto rounded-lg px-2 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-elevated hover:text-ink"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Card 3: Dismissible CI failure card */}
          {!ciDismissed && (
            <div className="rounded-xl border border-coral/30 bg-surface p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-coral"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-semibold text-ink">
                      CI check failed · docs-link-check
                    </div>
                    <p className="mt-0.5 text-[11px] text-muted">
                      Zero-token GitHub trigger flagged 1 broken anchor on{' '}
                      <code className="font-mono">feat/readme-v162</code>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDismissCi}
                  aria-label="Dismiss CI alert"
                  className="rounded-lg p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dismiss / Clear All + Undo toast */}
      <AnimatePresence>
        {undoState && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-line-strong bg-card px-3.5 py-2.5 text-xs"
            style={{ boxShadow: 'var(--sh-shadow-md)' }}
          >
            <span className="font-medium text-ink">{undoState.message}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
              >
                <Undo2 className="h-3 w-3" aria-hidden="true" />
                Undo
              </button>
              <button
                type="button"
                onClick={() => setUndoState(null)}
                aria-label="Close toast"
                className="rounded-md p-1 text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
