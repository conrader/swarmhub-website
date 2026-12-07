import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ChevronDown,
  Command,
  Globe,
  Inbox,
  ListChecks,
  MessageSquare,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../../lib/theme';
import { PillNav, type PillNavItem } from '../reactbits';
import { BrowserBoxView } from './BrowserBoxView';
import { CommandPalette } from './CommandPalette';
import { HelpersView } from './HelpersView';
import { InboxView } from './InboxView';
import { TeamCommsView } from './TeamCommsView';
import { TodosBrainView } from './TodosBrainView';
import {
  RUNTIME_OPTIONS,
  WORKSPACE_SCENARIOS,
  type RuntimeModelId,
  type WorkspaceTabId,
} from './types';
import { UsagePopover } from './UsagePopover';

export type { WorkspaceTabId } from './types';

export interface WorkspaceShowcaseProps {
  className?: string;
  initialTab?: WorkspaceTabId;
}

export function WorkspaceShowcase({
  className = '',
  initialTab = 'browser-box',
}: WorkspaceShowcaseProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const [activeTab, setActiveTab] = useState<WorkspaceTabId>(initialTab);
  const [activeModel, setActiveModel] =
    useState<RuntimeModelId>('claude-sonnet');
  const [modelMenuOpen, setModelMenuOpen] = useState(false);
  const [usageOpen, setUsageOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inboxUnread, setInboxUnread] = useState(3);

  const modelMenuRef = useRef<HTMLDivElement>(null);

  const activeRuntime = useMemo(
    () =>
      RUNTIME_OPTIONS.find((r) => r.id === activeModel) ?? RUNTIME_OPTIONS[0],
    [activeModel],
  );

  const activeScenario = useMemo(
    () =>
      WORKSPACE_SCENARIOS.find((s) => s.id === activeTab) ??
      WORKSPACE_SCENARIOS[0],
    [activeTab],
  );

  // Global ⌘K / Ctrl+K shortcut for Quick Switcher
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setUsageOpen(false);
        setModelMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close runtime dropdown on outside click or Escape
  useEffect(() => {
    if (!modelMenuOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (
        modelMenuRef.current &&
        !modelMenuRef.current.contains(event.target as Node)
      ) {
        setModelMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModelMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [modelMenuOpen]);

  const navItems = useMemo<PillNavItem[]>(
    () => [
      {
        id: 'browser-box',
        label: 'Browser Box',
        icon: <Globe className="h-3.5 w-3.5" aria-hidden="true" />,
      },
      {
        id: 'inbox',
        label: 'Inbox',
        icon: <Inbox className="h-3.5 w-3.5" aria-hidden="true" />,
        badge: inboxUnread > 0 ? inboxUnread : undefined,
      },
      {
        id: 'helpers',
        label: 'Helpers',
        icon: <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />,
        badge: '4/6',
      },
      {
        id: 'todos-brain',
        label: 'Todos & Brain',
        icon: <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />,
      },
      {
        id: 'team-comms',
        label: 'Team & Burst-Hold',
        icon: <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />,
      },
    ],
    [inboxUnread],
  );

  const handleSelectTab = useCallback((id: string) => {
    setActiveTab(id as WorkspaceTabId);
  }, []);

  return (
    <div
      className={`overflow-hidden rounded-[20px] border border-line bg-card ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-lg)' }}
    >
      {/* Persistent macOS Window Titlebar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-3.5 py-2.5 sm:px-4">
        {/* Left: macOS traffic lights + Window title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57] ring-1 ring-black/15" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e] ring-1 ring-black/15" />
            <span className="h-3 w-3 rounded-full bg-[#28c840] ring-1 ring-black/15" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-ink">SwarmHub</span>
            <span className="hidden rounded-full border border-line bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted sm:inline-block">
              v0.8.162
            </span>
          </div>
        </div>

        {/* Right: Persistent controls — ⌘K, Runtime switcher, Usage popover, Dark/Light */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* ⌘K Quick Switcher trigger */}
          <button
            type="button"
            onClick={() => {
              setUsageOpen(false);
              setModelMenuOpen(false);
              setPaletteOpen(true);
            }}
            aria-label="Open Quick Switcher (Command+K)"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2 py-1 text-xs text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Quick Switcher</span>
            <kbd className="rounded bg-elevated px-1 py-0.5 font-mono text-[10px] text-ink">
              ⌘K
            </kbd>
          </button>

          {/* AI Runtime / Model Switcher */}
          <div className="relative" ref={modelMenuRef}>
            <button
              type="button"
              onClick={() => {
                setUsageOpen(false);
                setModelMenuOpen((v) => !v);
              }}
              aria-haspopup="listbox"
              aria-expanded={modelMenuOpen}
              aria-label={`AI runtime: ${activeRuntime.name}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-line-strong"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  activeModel === 'claude-sonnet'
                    ? 'bg-amber'
                    : activeModel === 'codex-sol'
                      ? 'bg-sage'
                      : activeModel === 'antigravity-beta'
                        ? 'bg-accent'
                        : 'bg-coral'
                }`}
                aria-hidden="true"
              />
              <span className="max-w-[110px] truncate sm:max-w-none">
                {activeRuntime.name}
              </span>
              <ChevronDown className="h-3 w-3 text-muted" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {modelMenuOpen && (
                <motion.div
                  role="listbox"
                  aria-label="Select AI runtime"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 6, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 4, scale: 0.98 }
                  }
                  transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                  className="absolute right-0 top-full z-40 mt-2 w-56 rounded-xl border border-line-strong bg-card p-1.5"
                  style={{ boxShadow: 'var(--sh-shadow-lg)' }}
                >
                  <div className="px-2 py-1 text-[10px] font-medium text-subtle">
                    Switch runtime mid-thread
                  </div>
                  {RUNTIME_OPTIONS.map((option) => {
                    const selected = option.id === activeModel;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setActiveModel(option.id);
                          setModelMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-accent-soft text-ink'
                            : 'text-ink-secondary hover:bg-elevated'
                        }`}
                      >
                        <div>
                          <div className="font-medium text-ink">
                            {option.name}
                          </div>
                          <div className="text-[10px] text-muted">
                            {option.provider} · {option.contextWindow}
                          </div>
                        </div>
                        {selected && (
                          <span className="rounded-full bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold text-accent-ink">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* AI Usage Limits + Server Load Popover Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setModelMenuOpen(false);
                setUsageOpen((v) => !v);
              }}
              aria-expanded={usageOpen}
              aria-haspopup="dialog"
              aria-label="AI Usage Limits and Server Load"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-mono-tabular text-xs font-medium transition-colors ${
                usageOpen
                  ? 'border-accent-border bg-accent-soft text-accent'
                  : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
              }`}
            >
              <Activity className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span className="hidden md:inline">Limits · 14% CPU</span>
              <span className="md:hidden">14%</span>
            </button>

            <UsagePopover
              open={usageOpen}
              onClose={() => setUsageOpen(false)}
              activeHelpers={4}
            />
          </div>

          {/* Synchronized Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            className="inline-flex items-center justify-center rounded-lg border border-line bg-card p-1.5 text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scenario Switcher Bar */}
      <div className="flex flex-col gap-2.5 border-b border-line bg-surface/60 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="max-w-full overflow-x-auto pb-0.5 sm:pb-0">
          <PillNav
            items={navItems}
            activeId={activeTab}
            onSelect={handleSelectTab}
            layoutId="workspace-scenario-pill"
            ariaLabel="SwarmHub interactive workspace scenarios"
            size="sm"
          />
        </div>
        <div className="hidden text-right text-[11px] text-muted xl:block">
          {activeScenario.description}
        </div>
      </div>

      {/* Active Scenario Stage */}
      <div
        role="tabpanel"
        aria-label={activeScenario.label}
        className="min-h-[400px] bg-canvas/50 p-3.5 sm:p-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.16,
              ease: 'easeOut',
            }}
          >
            {activeTab === 'browser-box' && (
              <BrowserBoxView activeRuntime={activeRuntime} />
            )}
            {activeTab === 'inbox' && (
              <InboxView onUnreadCountChange={setInboxUnread} />
            )}
            {activeTab === 'helpers' && <HelpersView />}
            {activeTab === 'todos-brain' && <TodosBrainView />}
            {activeTab === 'team-comms' && (
              <TeamCommsView activeRuntime={activeRuntime} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ⌘K Quick Switcher Modal */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        activeModel={activeModel}
        onSelectModel={setActiveModel}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenUsage={() => setUsageOpen(true)}
      />
    </div>
  );
}
