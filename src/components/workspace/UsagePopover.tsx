import { useEffect, useRef } from 'react';
import { Activity, Cpu, HardDrive, Server, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface UsagePopoverProps {
  open: boolean;
  onClose: () => void;
  activeHelpers?: number;
}

interface QuotaRow {
  provider: string;
  plan: string;
  percent: number;
  detail: string;
  barClass: string;
}

const QUOTA_ROWS: QuotaRow[] = [
  {
    provider: 'Claude Code',
    plan: 'Max 5x · 5h window',
    percent: 34,
    detail: 'Resets in 2h 18m',
    barClass: 'bg-accent',
  },
  {
    provider: 'Antigravity CLI',
    plan: 'Beta · Daily quota',
    percent: 18,
    detail: '82% remaining',
    barClass: 'bg-sage',
  },
  {
    provider: 'Codex Sol',
    plan: 'Plus · Rolling window',
    percent: 52,
    detail: 'Resets in 4h 05m',
    barClass: 'bg-amber',
  },
];

export function UsagePopover({
  open,
  onClose,
  activeHelpers = 3,
}: UsagePopoverProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label="AI Usage Limits and Workspace Server Load"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: 'easeOut' }}
          className="absolute right-0 top-full z-40 mt-2 w-[310px] max-w-[calc(100vw-2rem)] rounded-2xl border border-line-strong bg-card p-4 text-left"
          style={{ boxShadow: 'var(--sh-shadow-lg)' }}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="text-xs font-semibold text-ink">
                AI Usage Limits &amp; Server Load
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close usage limits popover"
              className="rounded-lg p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3">
            {QUOTA_ROWS.map((row) => (
              <div key={row.provider} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-ink">{row.provider}</span>
                  <span className="font-mono-tabular text-[11px] text-muted">
                    {row.percent}% · {row.detail}
                  </span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-elevated"
                  role="progressbar"
                  aria-valuenow={row.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${row.provider} usage`}
                >
                  <div
                    className={`h-full rounded-full ${row.barClass}`}
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <div className="text-[11px] text-subtle">{row.plan}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <div className="mb-2 flex items-center justify-between text-[11px]">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Server className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                swarmhub-herdr · v0.2.69
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-2 py-0.5 font-mono text-[10px] font-medium text-sage">
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                SSH OK
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-line bg-surface px-2.5 py-2">
                <div className="flex items-center gap-1 text-[10px] text-subtle">
                  <Cpu className="h-3 w-3" aria-hidden="true" />
                  CPU
                </div>
                <div className="mt-0.5 font-mono-tabular text-xs font-semibold text-ink">
                  14.2%
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface px-2.5 py-2">
                <div className="flex items-center gap-1 text-[10px] text-subtle">
                  <HardDrive className="h-3 w-3" aria-hidden="true" />
                  RAM
                </div>
                <div className="mt-0.5 font-mono-tabular text-xs font-semibold text-ink">
                  2.4 GB
                </div>
              </div>
              <div className="rounded-xl border border-line bg-surface px-2.5 py-2">
                <div className="text-[10px] text-subtle">Helpers</div>
                <div className="mt-0.5 font-mono-tabular text-xs font-semibold text-ink">
                  {activeHelpers} / 6
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
