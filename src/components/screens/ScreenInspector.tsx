import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Moon,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTheme, type Theme } from '@/lib/theme';

export type ScreenPlatform = 'mac' | 'iphone';
export type ScreenFraming = 'window' | 'panel' | 'wide' | 'iphone';

export interface ScreenItem {
  id: string;
  platform: ScreenPlatform;
  tabLabel: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  framing: ScreenFraming;
  /** Whether this Mac screen appears in the primary curated tab bar */
  featured?: boolean;
}

export const MAC_SCREENS: ScreenItem[] = [
  {
    id: 'chat-main-bot',
    platform: 'mac',
    tabLabel: 'Main Bot Chat',
    title: 'Main Bot Chat',
    caption:
      'Jarvis (★) fields specialist requests from Boppy—creating Legal with Keep / Remove controls and proposing Payments for your approval before anything moves money.',
    alt: 'SwarmHub macOS Main Bot Chat showing Jarvis creating a Legal bot and proposing a Payments bot with inline Remove, Keep, Not now, and Create approval buttons.',
    width: 1720,
    height: 1800,
    framing: 'window',
    featured: true,
  },
  {
    id: 'helpers-sidebar',
    platform: 'mac',
    tabLabel: 'Parallel Helpers',
    title: 'Parallel Helpers Sidebar',
    caption:
      'Track live worktree helpers nested directly under Jarvis (★)—tests working on Server model B, rename answered on Server model A, and design waiting—above Research and Infra.',
    alt: 'SwarmHub macOS sidebar showing Jarvis with three active helpers (tests, rename, design) plus Research and Infra specialist bots.',
    width: 560,
    height: 790,
    framing: 'panel',
    featured: true,
  },
  {
    id: 'helper-view',
    platform: 'mac',
    tabLabel: 'Helper Inspector',
    title: 'Helper Inspector',
    caption:
      'Read-only inspector for the rename helper showing its Task, three completed Steps (file read, edit, swift build), Latest reply, and live Terminal output (Worked for 41s).',
    alt: 'SwarmHub macOS Helper Inspector for the rename helper showing Task, Steps, Latest reply, and Terminal output.',
    width: 1520,
    height: 1440,
    framing: 'window',
    featured: true,
  },
  {
    id: 'chat-steps',
    platform: 'mac',
    tabLabel: 'Live Steps',
    title: 'Live Tool Steps in Chat',
    caption:
      'Watch Boppy execute commands directly inside the thread with live step count and elapsed timer (step 2 · 1 m 12 s · swift test --filter CSVReaderTests).',
    alt: 'SwarmHub macOS chat thread with Boppy running a live command step (swift test --filter CSVReaderTests) with elapsed duration.',
    width: 1720,
    height: 600,
    framing: 'wide',
    featured: true,
  },
  {
    id: 'projects',
    platform: 'mac',
    tabLabel: 'SSH Projects',
    title: 'Projects & Remote SSH Servers',
    caption:
      'Manage per-bot project folders across remote SSH hosts—showing web-1 Connected (/srv/shop, /srv/docs) and actionable SSH key recovery when lab cannot log in.',
    alt: 'SwarmHub macOS Projects panel showing Studio server with connected SSH host web-1 and SSH key diagnostic card for host lab.',
    width: 1140,
    height: 1155,
    framing: 'window',
    featured: true,
  },
  {
    id: 'skills-library',
    platform: 'mac',
    tabLabel: 'Skills Library',
    title: 'Skillshare Library',
    caption:
      'Browse and sync Skills, Agents, MCP servers, Plugins, and Hooks across your server with Needs sync, Update available, In sync, and Off status groups.',
    alt: 'SwarmHub macOS Skillshare Library showing 16 items grouped by Needs sync, Update available, In sync, and Off across Skills, Agents, MCP servers, Plugins, and Hooks.',
    width: 1280,
    height: 1678,
    framing: 'window',
    featured: true,
  },
  {
    id: 'skills',
    platform: 'mac',
    tabLabel: 'Skills Overview',
    title: 'Server Skills Sync',
    caption:
      'One-click sync pushes pending Skillshare changes across Claude and Codex with category counts for Skills, Agents, MCP servers, Plugins, and Hooks.',
    alt: 'SwarmHub macOS Skills overview showing 3 pending changes waiting to sync to claude and codex across 9 Skills, 2 Agents, 2 MCP servers, 1 Plugin, and 2 Hooks.',
    width: 1140,
    height: 740,
    framing: 'wide',
    featured: false,
  },
  {
    id: 'setup-where',
    platform: 'mac',
    tabLabel: 'Setup: Hosting',
    title: 'Setup: Where Bots Run',
    caption:
      'Choose whether to run your bots locally on This Mac or connect an always-on Linux or macOS SSH server during guided onboarding.',
    alt: 'SwarmHub macOS setup window asking where bots should run: This Mac, A server, or Advanced.',
    width: 1240,
    height: 1280,
    framing: 'window',
    featured: false,
  },
  {
    id: 'setup-main-bot',
    platform: 'mac',
    tabLabel: 'Setup: Main Bot',
    title: 'Setup: Configure Your Main Bot',
    caption:
      'Name your Main bot, pick its avatar, and choose the AI runtime and model before creating your first specialist workflow.',
    alt: 'SwarmHub macOS setup window configuring Jarvis as the main bot with AI runtime and model options.',
    width: 1240,
    height: 1280,
    framing: 'window',
    featured: false,
  },
];

export const IPHONE_SCREENS: ScreenItem[] = [
  {
    id: 'chats',
    platform: 'iphone',
    tabLabel: 'Chats',
    title: 'iPhone Companion · Chats',
    caption:
      'Browse your agent roster (Atlas, Mira, Patch, Scout), search threads, and see pending approval badges right in the native iOS app.',
    alt: 'SwarmHub iPhone companion Chats screen listing Atlas, Mira, Patch, and Scout with an Approvals badge in the bottom tab bar.',
    width: 1206,
    height: 2622,
    framing: 'iphone',
  },
  {
    id: 'conversation',
    platform: 'iphone',
    tabLabel: 'Conversation',
    title: 'iPhone Companion · Conversation',
    caption:
      'Read agent replies cleanly and follow up directly from your phone in a focused native SwiftUI thread.',
    alt: 'SwarmHub iPhone companion conversation thread with Atlas displaying messages and composer.',
    width: 1206,
    height: 2622,
    framing: 'iphone',
  },
  {
    id: 'approvals',
    platform: 'iphone',
    tabLabel: 'Approvals',
    title: 'iPhone Companion · Approvals',
    caption:
      'Review pending approval cards from your bots—like Mira asking before sending the launch announcement to team@example.com.',
    alt: 'SwarmHub iPhone companion Approvals screen showing a pending request from Mira to send the launch announcement.',
    width: 1206,
    height: 2622,
    framing: 'iphone',
  },
  {
    id: 'settings',
    platform: 'iphone',
    tabLabel: 'Settings',
    title: 'iPhone Companion · Settings',
    caption:
      'Manage connected agent profiles, display name, and Dark/Light appearance directly from iOS Settings.',
    alt: 'SwarmHub iPhone companion Settings screen showing connected profiles and appearance preferences.',
    width: 1206,
    height: 2622,
    framing: 'iphone',
  },
];

export const ALL_SCREENS: ScreenItem[] = [...MAC_SCREENS, ...IPHONE_SCREENS];

export function getScreenSrc(item: ScreenItem, theme: Theme): string {
  if (item.platform === 'mac') {
    return `/assets/screens/${theme}/${item.id}.webp`;
  }
  return `/assets/mobile/${item.id}-${theme}.png`;
}

export interface ScreenLightboxProps {
  screens: ScreenItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function ScreenLightbox({
  screens,
  activeIndex,
  onClose,
  onSelect,
}: ScreenLightboxProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && screens[activeIndex] !== undefined;
  const activeScreen = isOpen ? screens[activeIndex] : null;
  const hasMultiple = screens.length > 1;

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current?.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogRef.current?.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      } else if (hasMultiple && event.key === 'ArrowRight') {
        event.preventDefault();
        onSelect((activeIndex + 1) % screens.length);
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelect((activeIndex - 1 + screens.length) % screens.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, hasMultiple, isOpen, onClose, onSelect, screens.length]);

  return (
    <AnimatePresence>
      {isOpen && activeScreen && activeIndex !== null && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeScreen.title} full-size screenshot`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.98 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[22px] border border-line-strong bg-card"
            style={{ boxShadow: 'var(--sh-shadow-lg)' }}
          >
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h4 className="truncate text-sm font-semibold text-ink">
                    {activeScreen.title}
                  </h4>
                  {hasMultiple && (
                    <span className="font-mono-tabular shrink-0 text-xs text-muted">
                      {activeIndex + 1} / {screens.length}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {activeScreen.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    theme === 'dark'
                      ? 'Preview light screenshot'
                      : 'Preview dark screenshot'
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {theme === 'dark' ? 'Light' : 'Dark'}
                  </span>
                </button>

                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onSelect(
                          (activeIndex - 1 + screens.length) % screens.length,
                        )
                      }
                      aria-label="Previous screenshot"
                      className="rounded-full border border-line bg-card p-1.5 text-ink transition-colors hover:border-line-strong"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSelect((activeIndex + 1) % screens.length)
                      }
                      aria-label="Next screenshot"
                      className="rounded-full border border-line bg-card p-1.5 text-ink transition-colors hover:border-line-strong"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close screenshot viewer"
                  className="ml-1 rounded-full border border-line-strong bg-elevated p-1.5 text-ink transition-colors hover:bg-card-hover"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Lightbox Stage */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-frame-inset p-4 sm:p-8">
              {activeScreen.framing === 'iphone' ? (
                <div className="rounded-[40px] border-[5px] border-[#2c2c2e] bg-[#0b0b0c] p-1.5 shadow-2xl">
                  <div className="overflow-hidden rounded-[32px]">
                    <img
                      src={getScreenSrc(activeScreen, theme)}
                      alt={activeScreen.alt}
                      width={activeScreen.width}
                      height={activeScreen.height}
                      className="block max-h-[72vh] w-auto object-contain"
                    />
                  </div>
                </div>
              ) : (
                <img
                  src={getScreenSrc(activeScreen, theme)}
                  alt={activeScreen.alt}
                  width={activeScreen.width}
                  height={activeScreen.height}
                  className="block max-h-[74vh] w-auto max-w-full rounded-xl border border-line-strong object-contain"
                  style={{ boxShadow: 'var(--sh-shadow-lg)' }}
                />
              )}
            </div>

            {/* Lightbox Footer */}
            <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2 text-[11px] text-subtle sm:px-5">
              <span>
                {hasMultiple
                  ? 'Use ← / → keys to browse all screens'
                  : 'Real SwarmHub capture'}
              </span>
              <span>Press Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface ScreenInspectorProps {
  className?: string;
  /** Eagerly load the initial screenshot for above-the-fold hero LCP */
  priority?: boolean;
  /** Optional version string displayed subtly in the macOS window chrome */
  version?: string;
}

type CuratedTabId =
  | 'chat-main-bot'
  | 'helpers-sidebar'
  | 'helper-view'
  | 'chat-steps'
  | 'projects'
  | 'skills-library'
  | 'iphone';

const CURATED_TABS: { id: CuratedTabId; label: string }[] = [
  { id: 'chat-main-bot', label: 'Main Bot Chat' },
  { id: 'helpers-sidebar', label: 'Parallel Helpers' },
  { id: 'helper-view', label: 'Helper Inspector' },
  { id: 'chat-steps', label: 'Live Steps' },
  { id: 'projects', label: 'SSH Projects' },
  { id: 'skills-library', label: 'Skills Library' },
  { id: 'iphone', label: 'iPhone Companion' },
];

export function ScreenInspector({
  className = '',
  priority = false,
  version,
}: ScreenInspectorProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeScreen = ALL_SCREENS[activeIndex] ?? ALL_SCREENS[0];
  const activeSrc = getScreenSrc(activeScreen, theme);

  const activeCuratedTab: CuratedTabId | null = useMemo(() => {
    if (activeScreen.platform === 'iphone') return 'iphone';
    const match = CURATED_TABS.find((t) => t.id === activeScreen.id);
    return match ? match.id : null;
  }, [activeScreen]);

  const selectCuratedTab = useCallback((tabId: CuratedTabId) => {
    if (tabId === 'iphone') {
      const firstIphoneIdx = ALL_SCREENS.findIndex(
        (s) => s.platform === 'iphone',
      );
      if (firstIphoneIdx >= 0) setActiveIndex(firstIphoneIdx);
      return;
    }
    const idx = ALL_SCREENS.findIndex((s) => s.id === tabId);
    if (idx >= 0) setActiveIndex(idx);
  }, []);

  const stepIndex = useCallback((delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + ALL_SCREENS.length) % ALL_SCREENS.length,
    );
  }, []);

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (lightboxIndex !== null) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepIndex(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepIndex(-1);
    }
  };

  const secondaryMacScreens = useMemo(
    () =>
      MAC_SCREENS.map((item, index) => ({ item, index })).filter(
        ({ item }) => !item.featured,
      ),
    [],
  );

  const iphoneScreensWithIndex = useMemo(
    () =>
      IPHONE_SCREENS.map((item) => ({
        item,
        index: ALL_SCREENS.findIndex(
          (s) => s.platform === 'iphone' && s.id === item.id,
        ),
      })),
    [],
  );

  return (
    <div
      className={`overflow-hidden rounded-[22px] border border-line-strong bg-frame ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-lg)' }}
      onKeyDown={handleStageKeyDown}
    >
      {/* Top macOS Window Titlebar */}
      <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-3">
          {/* Subtle macOS window traffic dots */}
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-elevated" />
            <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-elevated" />
            <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-elevated" />
          </div>

          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-xs font-semibold tracking-tight text-ink sm:text-sm">
              SwarmHub{version ? ` ${version}` : ''}
            </span>
            <span
              className="hidden text-line-strong sm:inline"
              aria-hidden="true"
            >
              /
            </span>
            <span className="hidden truncate text-xs text-muted sm:inline">
              {activeScreen.title}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span className="font-mono-tabular hidden text-[11px] text-subtle sm:inline">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(ALL_SCREENS.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch screenshots and site to light theme'
                : 'Switch screenshots and site to dark theme'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-card-hover"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setLightboxIndex(activeIndex)}
            aria-label={`Inspect ${activeScreen.title} full size`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-card-hover"
          >
            <Maximize2 className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
            <span className="hidden sm:inline">Zoom</span>
          </button>
        </div>
      </div>

      {/* Primary Curated Gallery Tab Bar */}
      <div className="border-b border-line bg-surface/60 px-3 py-2.5 sm:px-5">
        <div
          role="tablist"
          aria-label="SwarmHub real app screenshots"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CURATED_TABS.map((tab) => {
            const isSelected = activeCuratedTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCuratedTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-ink text-canvas'
                    : 'border border-transparent text-muted hover:bg-card-hover hover:text-ink'
                }`}
              >
                {tab.id === 'iphone' && (
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Museum-Grade Screenshot Stage */}
      <div className="relative bg-frame-inset px-4 py-6 sm:px-10 sm:py-8">
        <div className="relative mx-auto flex min-h-[340px] items-center justify-center sm:min-h-[470px] lg:min-h-[530px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeScreen.platform}-${activeScreen.id}-${theme}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 4 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -4 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              className="flex w-full items-center justify-center"
            >
              {activeScreen.framing === 'iphone' ? (
                <div className="flex flex-col items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(activeIndex)}
                    aria-label={`Open full-size preview of ${activeScreen.title}`}
                    className="group relative block rounded-[40px] border-[5px] border-[#2c2c2e] bg-[#0b0b0c] p-1.5 shadow-2xl transition-transform duration-200 hover:scale-[1.01]"
                  >
                    <div className="overflow-hidden rounded-[32px]">
                      <img
                        src={activeSrc}
                        alt={activeScreen.alt}
                        width={activeScreen.width}
                        height={activeScreen.height}
                        loading="eager"
                        decoding="async"
                        className="block max-h-[410px] w-auto object-contain sm:max-h-[460px]"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Zoom
                    </span>
                  </button>

                  {/* Inline 4-screen iPhone switcher */}
                  <div
                    role="group"
                    aria-label="iPhone companion screens"
                    className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-line bg-card/90 p-1"
                  >
                    {iphoneScreensWithIndex.map(({ item, index }) => {
                      const isCurrent = index === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-pressed={isCurrent}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                            isCurrent
                              ? 'bg-ink text-canvas'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          {item.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : activeScreen.framing === 'panel' ? (
                /* Balanced centered framing for narrow vertical sidebar panel (560×790) */
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  aria-label={`Open full-size preview of ${activeScreen.title}`}
                  className="group relative inline-block overflow-hidden rounded-[18px] border border-line-strong bg-card text-left transition-transform duration-200 hover:scale-[1.008]"
                  style={{ boxShadow: 'var(--sh-shadow-lg)' }}
                >
                  <img
                    src={activeSrc}
                    alt={activeScreen.alt}
                    width={activeScreen.width}
                    height={activeScreen.height}
                    loading="eager"
                    decoding="async"
                    className="block max-h-[380px] w-auto max-w-[290px] object-contain sm:max-h-[470px] sm:max-w-[335px]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/92 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Zoom
                  </span>
                </button>
              ) : activeScreen.framing === 'wide' ? (
                /* Clean landscape card framing for wide captures (chat-steps 1720×600, skills 1140×740) */
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  aria-label={`Open full-size preview of ${activeScreen.title}`}
                  className="group relative inline-block max-w-4xl overflow-hidden rounded-2xl border border-line-strong bg-card text-left transition-transform duration-200 hover:scale-[1.005]"
                  style={{ boxShadow: 'var(--sh-shadow-lg)' }}
                >
                  <img
                    src={activeSrc}
                    alt={activeScreen.alt}
                    width={activeScreen.width}
                    height={activeScreen.height}
                    loading="eager"
                    decoding="async"
                    className="block max-h-[380px] w-auto max-w-full object-contain sm:max-h-[470px]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/92 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Zoom
                  </span>
                </button>
              ) : (
                /* Standard macOS window capture — hugs natural aspect ratio with zero stretch or clip */
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  aria-label={`Open full-size preview of ${activeScreen.title}`}
                  className="group relative inline-block overflow-hidden rounded-2xl border border-line-strong bg-card text-left transition-transform duration-200 hover:scale-[1.005]"
                  style={{ boxShadow: 'var(--sh-shadow-lg)' }}
                >
                  <img
                    src={activeSrc}
                    alt={activeScreen.alt}
                    width={activeScreen.width}
                    height={activeScreen.height}
                    loading="eager"
                    fetchPriority={
                      priority && activeIndex === 0 ? 'high' : undefined
                    }
                    decoding={priority && activeIndex === 0 ? 'sync' : 'async'}
                    className="block max-h-[380px] w-auto max-w-full object-contain sm:max-h-[480px] lg:max-h-[520px]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/92 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    Click to zoom
                  </span>
                </button>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Navigation Arrows */}
          <button
            type="button"
            onClick={() => stepIndex(-1)}
            aria-label="Previous screenshot"
            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-card/90 p-2 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-card-hover sm:left-1"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => stepIndex(1)}
            aria-label="Next screenshot"
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-card/90 p-2 text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-card-hover sm:right-1"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Caption & Additional Mac Captures Bar */}
      <div className="flex flex-col gap-3 border-t border-line bg-surface/80 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <p className="max-w-[66ch] text-xs leading-relaxed text-muted sm:text-[13px]">
          <strong className="font-semibold text-ink">
            {activeScreen.title}:
          </strong>{' '}
          {activeScreen.caption}
        </p>

        {/* Quick access to the 3 additional Mac captures (Skills Overview + Setup screens) */}
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          {secondaryMacScreens.map(({ item, index }) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isCurrent}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isCurrent
                    ? 'border-line-strong bg-ink text-canvas'
                    : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <ScreenLightbox
        screens={ALL_SCREENS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={setLightboxIndex}
      />
    </div>
  );
}
