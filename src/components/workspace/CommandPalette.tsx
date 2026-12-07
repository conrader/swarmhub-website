import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  CornerDownLeft,
  Cpu,
  Globe,
  Inbox,
  ListChecks,
  MessageSquare,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  RUNTIME_OPTIONS,
  WORKSPACE_SCENARIOS,
  type RuntimeModelId,
  type WorkspaceTabId,
} from './types';

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  activeTab: WorkspaceTabId;
  onSelectTab: (tab: WorkspaceTabId) => void;
  activeModel: RuntimeModelId;
  onSelectModel: (model: RuntimeModelId) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenUsage: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Scenarios' | 'Bots' | 'Runtimes' | 'Actions';
  label: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  onRun: () => void;
}

export function CommandPalette({
  open,
  onClose,
  activeTab,
  onSelectTab,
  activeModel,
  onSelectModel,
  theme,
  onToggleTheme,
  onOpenUsage,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const items = useMemo<PaletteItem[]>(() => {
    const scenarioIcons: Record<WorkspaceTabId, React.ReactNode> = {
      'browser-box': <Globe className="h-4 w-4 text-accent" aria-hidden="true" />,
      inbox: <Inbox className="h-4 w-4 text-amber" aria-hidden="true" />,
      helpers: <Sparkles className="h-4 w-4 text-sage" aria-hidden="true" />,
      'todos-brain': <ListChecks className="h-4 w-4 text-accent" aria-hidden="true" />,
      'team-comms': <MessageSquare className="h-4 w-4 text-coral" aria-hidden="true" />,
    };

    const scenarioItems: PaletteItem[] = WORKSPACE_SCENARIOS.map((s) => ({
      id: `scenario-${s.id}`,
      group: 'Scenarios',
      label: s.label,
      subtitle: s.description,
      badge: s.id === activeTab ? 'Active' : undefined,
      icon: scenarioIcons[s.id],
      onRun: () => {
        onSelectTab(s.id);
        onClose();
      },
    }));

    const botItems: PaletteItem[] = [
      {
        id: 'bot-scout',
        group: 'Bots',
        label: 'Scout 🌐 (Browser Bot)',
        subtitle: 'Jump to Browser Box live desktop & /files volume',
        badge: 'Browser',
        icon: <Globe className="h-4 w-4 text-accent" aria-hidden="true" />,
        onRun: () => {
          onSelectTab('browser-box');
          onClose();
        },
      },
      {
        id: 'bot-jarvis',
        group: 'Bots',
        label: 'Jarvis ★ (Main Bot)',
        subtitle: 'Inspect parallel worktree helpers & cross-AI review',
        badge: 'Main',
        icon: <Sparkles className="h-4 w-4 text-amber" aria-hidden="true" />,
        onRun: () => {
          onSelectTab('helpers');
          onClose();
        },
      },
      {
        id: 'bot-sentinel',
        group: 'Bots',
        label: 'Sentinel ⚡ (Ops & Brain)',
        subtitle: 'Open Fleet Todos & FTS5 BM25 Project Notes',
        badge: 'Ops',
        icon: <ListChecks className="h-4 w-4 text-sage" aria-hidden="true" />,
        onRun: () => {
          onSelectTab('todos-brain');
          onClose();
        },
      },
    ];

    const runtimeItems: PaletteItem[] = RUNTIME_OPTIONS.map((r) => ({
      id: `runtime-${r.id}`,
      group: 'Runtimes',
      label: `Switch runtime → ${r.name}`,
      subtitle: `${r.provider} · ${r.contextWindow} (mid-thread switch)`,
      badge: r.id === activeModel ? 'Current' : undefined,
      icon: <Cpu className="h-4 w-4 text-muted" aria-hidden="true" />,
      onRun: () => {
        onSelectModel(r.id);
        onClose();
      },
    }));

    const actionItems: PaletteItem[] = [
      {
        id: 'action-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme',
        subtitle: 'Synchronizes the workspace, page, and Screen Inspector',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
          ),
        onRun: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-usage',
        group: 'Actions',
        label: 'Open AI Usage Limits & Server Load',
        subtitle: 'Inspect Claude, Antigravity, Codex quotas & herdr load',
        icon: <Activity className="h-4 w-4 text-sage" aria-hidden="true" />,
        onRun: () => {
          onClose();
          onOpenUsage();
        },
      },
    ];

    return [...scenarioItems, ...botItems, ...runtimeItems, ...actionItems];
  }, [
    activeModel,
    activeTab,
    onClose,
    onOpenUsage,
    onSelectModel,
    onSelectTab,
    onToggleTheme,
    theme,
  ]);

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(trimmed) ||
        item.subtitle.toLowerCase().includes(trimmed) ||
        item.group.toLowerCase().includes(trimmed),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
        );
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length,
        );
      } else if (event.key === 'Enter' && filtered[selectedIndex]) {
        event.preventDefault();
        filtered[selectedIndex].onRun();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick Switcher"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.98 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-card"
            style={{ boxShadow: 'var(--sh-shadow-lg)' }}
          >
            <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to scenario, bot, runtime, or action..."
                aria-label="Search workspace commands"
                className="w-full bg-transparent text-sm text-ink placeholder:text-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Quick Switcher"
                className="rounded-lg p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-xs text-muted">
                  No matching scenarios, bots, or actions for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Quick switcher results" className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.onRun}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-accent-soft text-ink'
                              : 'text-ink-secondary hover:bg-elevated'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="shrink-0">{item.icon}</span>
                            <div className="min-w-0">
                              <div className="truncate text-xs font-semibold text-ink">
                                {item.label}
                              </div>
                              <div className="truncate text-[11px] text-muted">
                                {item.subtitle}
                              </div>
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            {item.badge && (
                              <span className="rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">
                                {item.badge}
                              </span>
                            )}
                            <span className="rounded bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-subtle">
                              {item.group}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2 text-[11px] text-subtle">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-line bg-card px-1 py-0.5 font-mono text-[10px] text-muted">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="inline-flex items-center rounded border border-line bg-card px-1 py-0.5 font-mono text-[10px] text-muted">
                    <CornerDownLeft className="h-2.5 w-2.5" aria-hidden="true" />
                  </kbd>
                  Select
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-line bg-card px-1 py-0.5 font-mono text-[10px] text-muted">
                  Esc
                </kbd>
                Close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
