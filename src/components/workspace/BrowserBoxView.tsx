import { type MouseEvent, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  Globe,
  Hand,
  Laptop,
  Lock,
  Minimize2,
  Pause,
  Shield,
  Sparkles,
  Upload,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RuntimeOption } from './types';

export interface BrowserBoxViewProps {
  activeRuntime: RuntimeOption;
}

interface BotStep {
  id: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  narration: string;
  url: string;
  targetLabel: string;
}

const BOT_STEPS: BotStep[] = [
  {
    id: 'login',
    x: 56,
    y: 54,
    narration: 'Filling saved login for stripe.com (password masked)',
    url: 'https://dashboard.stripe.com/login',
    targetLabel: 'Sign in · blind autofill',
  },
  {
    id: 'filter',
    x: 68,
    y: 36,
    narration: 'Selecting Q4 2026 settled invoices filter',
    url: 'https://dashboard.stripe.com/invoices?range=q4-2026',
    targetLabel: 'Export CSV',
  },
  {
    id: 'save',
    x: 36,
    y: 72,
    narration: 'Saving stripe-q4-2026.csv to isolated /files volume',
    url: 'https://dashboard.stripe.com/invoices?range=q4-2026',
    targetLabel: 'Download complete',
  },
];

interface ClickRipple {
  id: number;
  x: number;
  y: number;
  source: 'bot' | 'user';
}

export function BrowserBoxView({ activeRuntime }: BrowserBoxViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [browserMode, setBrowserMode] = useState<'private' | 'mac-chrome'>('private');
  const [isTakeOver, setIsTakeOver] = useState(false);
  const [isPoppedOut, setIsPoppedOut] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);
  const [filesExpanded, setFilesExpanded] = useState(false);
  const [macPaused, setMacPaused] = useState(false);
  const rippleIdRef = useRef(1);

  const currentStep = BOT_STEPS[stepIndex];

  // Bot step loop — paused during Take over, Mac Chrome pause, or reduced motion
  useEffect(() => {
    if (isTakeOver || (browserMode === 'mac-chrome' && macPaused)) return;

    const intervalMs = prefersReducedMotion ? 5200 : 3400;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        const next = (prev + 1) % BOT_STEPS.length;
        const step = BOT_STEPS[next];
        if (!prefersReducedMotion) {
          const id = rippleIdRef.current++;
          setRipples((r) => [
            ...r.slice(-3),
            { id, x: step.x, y: step.y, source: 'bot' },
          ]);
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [browserMode, isTakeOver, macPaused, prefersReducedMotion]);

  // Auto-clean old ripples
  useEffect(() => {
    if (ripples.length === 0) return;
    const timer = window.setTimeout(() => {
      setRipples((prev) => prev.slice(1));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [ripples]);

  const handleViewportClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!isTakeOver) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const id = rippleIdRef.current++;
    setRipples((prev) => [...prev.slice(-4), { id, x, y, source: 'user' }]);
  };

  const renderBrowserCanvas = (compact = false) => (
    <div
      onClick={handleViewportClick}
      role={isTakeOver ? 'application' : 'region'}
      aria-label={
        isTakeOver
          ? 'Interactive browser viewport in Take over mode. Click anywhere to send local clicks.'
          : 'Live Browser Box desktop preview'
      }
      className={`relative overflow-hidden rounded-xl border border-line bg-canvas select-none ${
        compact ? 'h-[210px]' : 'h-[270px] sm:h-[296px]'
      } ${isTakeOver ? 'cursor-crosshair ring-2 ring-accent/50' : ''}`}
    >
      {/* Top browser chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-1.5">
          {browserMode === 'mac-chrome' ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-accent-border bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              SwarmHub · Browser
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-elevated px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted">
              <Shield className="h-2.5 w-2.5 text-sage" aria-hidden="true" />
              TigerVNC · OrbStack
            </span>
          )}
          <div className="flex min-w-0 items-center gap-1 truncate rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] text-muted">
            <Lock className="h-2.5 w-2.5 shrink-0 text-sage" aria-hidden="true" />
            <span className="truncate">{currentStep.url}</span>
          </div>
        </div>

        {browserMode === 'mac-chrome' && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMacPaused((p) => !p);
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-card px-2 py-0.5 text-[10px] font-medium text-ink hover:border-line-strong"
          >
            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
            {macPaused ? 'Resume' : 'Pause'}
          </button>
        )}
      </div>

      {/* Simulated Stripe Dashboard Page */}
      <div className="relative h-[calc(100%-34px)] p-3 sm:p-4">
        {/* Take over active indicator */}
        {isTakeOver && (
          <div className="mb-2 flex items-center justify-between rounded-lg border border-accent-border bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">
            <span className="inline-flex items-center gap-1.5">
              <Hand className="h-3 w-3" aria-hidden="true" />
              You have control — bot paused. Click anywhere in the viewport.
            </span>
          </div>
        )}

        <div className="mx-auto max-w-[340px] rounded-xl border border-line bg-card p-3 sm:p-3.5">
          <div className="flex items-center justify-between border-b border-line pb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-soft font-mono text-[11px] font-bold text-accent">
                S
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">
                  Stripe Billing · Q4 2026
                </div>
                <div className="text-[10px] text-subtle">
                  Origin-locked · blind saved login
                </div>
              </div>
            </div>
            <span className="rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-medium text-sage">
              Verified
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            <div>
              <div className="text-[10px] font-medium text-subtle">Account</div>
              <div className="mt-0.5 flex items-center justify-between rounded-lg border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink">
                <span>ops@acme-labs.io</span>
                <span className="text-[10px] text-sage">matched</span>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-medium text-subtle">
                Password (injected by Chrome, hidden from bot)
              </div>
              <div className="mt-0.5 flex items-center justify-between rounded-lg border border-accent-border/60 bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink">
                <span aria-label="Masked password">••••••••••••••••</span>
                <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[9px] font-semibold text-accent">
                  MASKED
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                <FileSpreadsheet className="h-3 w-3 text-accent" aria-hidden="true" />
                stripe-q4-2026.csv
              </span>
              <span className="rounded-lg bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-ink">
                {currentStep.targetLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Click ripples (both bot and local Take over clicks) */}
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            aria-hidden="true"
            initial={{ scale: 0.25, opacity: 0.85 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: 'easeOut' }}
            className={`pointer-events-none absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 ${
              ripple.source === 'user'
                ? 'border-sage bg-sage/20'
                : 'border-accent bg-accent/20'
            }`}
            style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }}
          />
        ))}

        {/* Gliding bot cursor */}
        {!isTakeOver && (
          <motion.div
            aria-hidden="true"
            animate={{ left: `${currentStep.x}%`, top: `${currentStep.y}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 170, damping: 24 }
            }
            className="pointer-events-none absolute z-20 -translate-x-1 -translate-y-1"
          >
            <div className="relative">
              <svg
                width="18"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                className="drop-shadow-md"
              >
                <path
                  d="M2 1.5L15.5 10.5L9.2 11.4L6.3 17.5L2 1.5Z"
                  fill="var(--sh-accent)"
                  stroke="var(--sh-surface)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="ml-3 -mt-1 inline-flex items-center gap-1 rounded-full bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold text-accent-ink shadow-sm">
                Scout 🌐
              </span>
            </div>
          </motion.div>
        )}

        {/* Bottom-left browser_narrate pill */}
        <div className="pointer-events-none absolute bottom-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2">
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink shadow-sm backdrop-blur-sm">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                isTakeOver ? 'bg-amber' : 'bg-sage'
              }`}
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[10px] sm:text-[11px]">
              {isTakeOver
                ? 'Take over active — local clicks enabled'
                : currentStep.narration}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left: Split Chat with Browser Bot */}
      <div className="flex flex-col justify-between rounded-xl border border-line bg-surface p-3.5 lg:col-span-5">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
            <div className="flex items-center gap-2">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft text-sm"
                aria-hidden="true"
              >
                🌐
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-ink">Scout</span>
                  <span className="rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    Browser bot
                  </span>
                </div>
                <div className="text-[11px] text-subtle">
                  {activeRuntime.name} · Private Chrome + /files
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-sage">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
              Live
            </span>
          </div>

          <div className="space-y-3 text-xs">
            {/* User prompt */}
            <div className="ml-6 rounded-xl border border-accent-border/40 bg-accent-soft px-3 py-2 text-ink">
              <div className="mb-0.5 text-[10px] font-medium text-accent">You</div>
              Export Q4 2026 Stripe invoices using the saved ops login and stage the
              CSV in <code className="font-mono text-[11px]">/files</code>.
            </div>

            {/* Bot reply */}
            <div className="mr-4 rounded-xl border border-line bg-card px-3 py-2.5 text-ink-secondary">
              <div className="mb-1 flex items-center justify-between text-[10px]">
                <span className="font-semibold text-ink">Scout 🌐</span>
                <span className="font-mono text-subtle">browser_fill_saved_login</span>
              </div>
              <p className="leading-relaxed">
                Signed in via blind Chrome autofill (origin-locked to{' '}
                <code className="font-mono text-[11px] text-ink">stripe.com</code>,
                password never enters context). Exporting Q4 CSV now.
              </p>

              {/* Step pills */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {BOT_STEPS.map((step, idx) => {
                  const done = idx < stepIndex;
                  const active = idx === stepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setStepIndex(idx)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        active
                          ? 'border-accent-border bg-accent-soft text-accent'
                          : done
                            ? 'border-line bg-surface text-sage'
                            : 'border-line bg-surface text-muted hover:text-ink'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      {step.id}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* /files volume attachment chip */}
        <div className="mt-3 border-t border-line pt-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setFilesExpanded((v) => !v)}
              aria-expanded={filesExpanded}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-card px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent-border"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="font-mono text-[11px]">/files/stripe-q4-2026.csv</span>
              <span className="rounded bg-sage-soft px-1.5 py-0.5 font-mono text-[10px] text-sage">
                48 KB
              </span>
            </button>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-subtle">
              <Upload className="h-3 w-3" aria-hidden="true" />
              browser_file_upload ready
            </span>
          </div>

          <AnimatePresence>
            {filesExpanded && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 rounded-lg border border-line bg-card px-2.5 py-2 font-mono text-[10px] text-muted">
                  <div>/files (isolated per-bot volume · read/write)</div>
                  <div className="mt-1 flex items-center justify-between text-ink">
                    <span>stripe-q4-2026.csv</span>
                    <span className="text-sage">142 rows · staged</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right: Details → Desktop Live Browser Panel */}
      <div className="flex flex-col rounded-xl border border-line bg-surface p-3.5 lg:col-span-7">
        {/* Desktop inspector bar */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="font-semibold text-ink">Details → Desktop</span>
            <span className="text-subtle">·</span>
            <div
              role="group"
              aria-label="Browser runtime mode"
              className="inline-flex rounded-lg border border-line bg-canvas p-0.5"
            >
              <button
                type="button"
                onClick={() => setBrowserMode('private')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  browserMode === 'private'
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Globe className="h-3 w-3" aria-hidden="true" />
                Private Chrome
              </button>
              <button
                type="button"
                onClick={() => setBrowserMode('mac-chrome')}
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  browserMode === 'mac-chrome'
                    ? 'bg-card text-ink shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Laptop className="h-3 w-3" aria-hidden="true" />
                Chrome on this Mac
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsTakeOver((v) => !v)}
              aria-pressed={isTakeOver}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                isTakeOver
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-line-strong bg-card text-ink hover:border-accent-border'
              }`}
            >
              {isTakeOver ? (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Return to watching
                </>
              ) : (
                <>
                  <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                  Take over
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsPoppedOut((v) => !v)}
              aria-pressed={isPoppedOut}
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-card px-2 py-1 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
              title="Pop out live view without reloading session"
            >
              {isPoppedOut ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Dock
                </>
              ) : (
                <>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Pop out
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main docked viewport or docked placeholder when popped out */}
        {isPoppedOut ? (
          <div className="flex h-[270px] sm:h-[296px] flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-canvas/70 p-4 text-center">
            <ExternalLink className="mb-2 h-5 w-5 text-accent" aria-hidden="true" />
            <div className="text-xs font-semibold text-ink">
              Live session popped out in floating window
            </div>
            <p className="mt-1 max-w-xs text-[11px] text-muted">
              Same TigerVNC stream stays connected without reloading tabs or dropping
              your login session.
            </p>
            <button
              type="button"
              onClick={() => setIsPoppedOut(false)}
              className="mt-3 rounded-lg border border-line-strong bg-card px-3 py-1.5 text-xs font-medium text-ink hover:border-accent-border"
            >
              Dock back into Details → Desktop
            </button>
          </div>
        ) : (
          renderBrowserCanvas(false)
        )}
      </div>

      {/* Floating Pop-out Preview Window */}
      <AnimatePresence>
        {isPoppedOut && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 8 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            className="absolute bottom-3 right-3 z-30 w-[340px] max-w-[calc(100%-1.5rem)] rounded-2xl border border-line-strong bg-card p-2.5"
            style={{ boxShadow: 'var(--sh-shadow-lg)' }}
            role="dialog"
            aria-label="Popped out Browser Box floating window"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
                <span className="ml-1.5 font-mono text-[10px] font-semibold text-ink">
                  Scout 🌐 · Floating Live View
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsPoppedOut(false)}
                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[10px] font-medium text-muted hover:text-ink"
              >
                <Minimize2 className="h-2.5 w-2.5" aria-hidden="true" />
                Dock
              </button>
            </div>
            {renderBrowserCanvas(true)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
