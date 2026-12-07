import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Laptop,
  Maximize2,
  Moon,
  Smartphone,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../../lib/theme';
import { PillNav, type PillNavItem } from '../reactbits';

export interface ScreenInspectorProps {
  className?: string;
}

type PlatformId = 'mac' | 'iphone';

interface ScreenItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
}

const MAC_SCREENS: ScreenItem[] = [
  {
    id: 'chat-main-bot',
    title: 'Main Bot Chat',
    caption:
      'Direct thread with Jarvis (★) coordinating specialist bots, switching AI runtimes mid-thread, and keeping context clean.',
    tag: 'Chat',
  },
  {
    id: 'chat-steps',
    title: 'Live Tool Steps',
    caption:
      'Inspect every command, MCP call, and file edit in real time with collapsible step cards and authoritative delivery status.',
    tag: 'Steps',
  },
  {
    id: 'helper-view',
    title: 'Helper Inspector',
    caption:
      'Read-only inspector for parallel --worktree and cross-AI --review helpers showing task, steps, model badge, and exit code.',
    tag: 'Helpers',
  },
  {
    id: 'helpers-sidebar',
    title: 'Parallel Helpers Sidebar',
    caption:
      'Track up to 6 concurrent worktree helpers alongside your pinned bots without cluttering the main conversation.',
    tag: 'Sidebar',
  },
  {
    id: 'projects',
    title: 'Projects & Remote SSH Folders',
    caption:
      'Grant per-bot folder access on your Mac or across remote SSH project servers with automatic port forwarding.',
    tag: 'Projects',
  },
  {
    id: 'setup-main-bot',
    title: 'Setup: Choose Your Main Bot',
    caption:
      'Pick Claude Code, Codex, Antigravity CLI (beta), or OpenCode as your Main Bot and start a 30-second sample handoff.',
    tag: 'Setup',
  },
  {
    id: 'setup-where',
    title: 'Setup: Local Mac or SSH Server',
    caption:
      'Run swarmhub-herdr locally on 127.0.0.1:8787 or on an always-on macOS/Linux SSH server while your Mac sleeps.',
    tag: 'Hosting',
  },
  {
    id: 'skills',
    title: 'Active Bot Skills',
    caption:
      'Enable scoped skills, MCP tools, plugins, and hooks per bot so each specialist only sees what it needs.',
    tag: 'Skills',
  },
  {
    id: 'skills-library',
    title: 'Skillshare Library',
    caption:
      'Sync skills, agents, and MCP servers server-wide via skillshare with built-in pre-install security audits.',
    tag: 'Library',
  },
];

const IPHONE_SCREENS: ScreenItem[] = [
  {
    id: 'chats',
    title: 'Fleet Chats',
    caption:
      'Mirrors your Mac sidebar pins, sections, animated BotAvatarsKit avatars, and live working states over Tailscale.',
    tag: 'iOS',
  },
  {
    id: 'conversation',
    title: 'Live Conversation',
    caption:
      'Follow live bot checklists, reply threads, and 5-second Burst-Hold coalescing right from your iPhone.',
    tag: 'iOS',
  },
  {
    id: 'approvals',
    title: 'Needs Attention Approvals',
    caption:
      'Approve drafts, answer single-choice cards with Recommended picks, and unblock helpers while away from your desk.',
    tag: 'iOS',
  },
  {
    id: 'settings',
    title: 'One-Click Companion Settings',
    caption:
      'Pair over Tailscale in one click, inspect server health, and manage notifications and appearance.',
    tag: 'iOS',
  },
];

export function ScreenInspector({ className = '' }: ScreenInspectorProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  const [platform, setPlatform] = useState<PlatformId>('mac');
  const [macIndex, setMacIndex] = useState(0);
  const [iphoneIndex, setIphoneIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const screens = platform === 'mac' ? MAC_SCREENS : IPHONE_SCREENS;
  const activeIndex = platform === 'mac' ? macIndex : iphoneIndex;
  const activeScreen = screens[activeIndex] ?? screens[0];

  const setActiveIndex = useCallback(
    (next: number) => {
      const wrapped = (next + screens.length) % screens.length;
      if (platform === 'mac') {
        setMacIndex(wrapped);
      } else {
        setIphoneIndex(wrapped);
      }
    },
    [platform, screens.length],
  );

  const getAssetSrc = useCallback(
    (item: ScreenItem, targetPlatform: PlatformId) => {
      if (targetPlatform === 'mac') {
        return `/assets/screens/${theme}/${item.id}.webp`;
      }
      return `/assets/mobile/${item.id}-${theme}.png`;
    },
    [theme],
  );

  const activeSrc = getAssetSrc(activeScreen, platform);

  // Keyboard navigation in Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveIndex(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, lightboxOpen, setActiveIndex]);

  const platformItems = useMemo<PillNavItem[]>(
    () => [
      {
        id: 'mac',
        label: 'Mac app',
        icon: <Laptop className="h-3.5 w-3.5" aria-hidden="true" />,
        badge: MAC_SCREENS.length,
      },
      {
        id: 'iphone',
        label: 'iPhone companion',
        icon: <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />,
        badge: IPHONE_SCREENS.length,
      },
    ],
    [],
  );

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line-strong bg-card ${className}`}
      style={{ boxShadow: 'var(--sh-shadow-lg)' }}
    >
      {/* Inspector Bar: Platform Switcher + Inline Synchronized Dark/Light Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <PillNav
            items={platformItems}
            activeId={platform}
            onSelect={(id) => setPlatform(id as PlatformId)}
            layoutId="screen-inspector-platform"
            ariaLabel="Select platform screenshots"
            size="sm"
          />
          <span className="font-mono-tabular text-xs text-muted">
            {activeIndex + 1} / {screens.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch screenshots and site to light theme'
                : 'Switch screenshots and site to dark theme'
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                <span>Light mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Dark mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Open full-size lightbox for ${activeScreen.title}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-elevated px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent-border"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Inspect</span>
          </button>
        </div>
      </div>

      {/* Main Inspector Body */}
      <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-12 lg:p-5">
        {/* Left/Top: Active Screenshot Stage */}
        <div className="flex flex-col lg:col-span-8">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-canvas p-3 sm:min-h-[420px] sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${platform}-${activeScreen.id}-${theme}`}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.99 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                className="flex w-full items-center justify-center"
              >
                {platform === 'mac' ? (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Zoom ${activeScreen.title} screenshot`}
                    className="group relative block w-full overflow-hidden rounded-xl border border-line-strong bg-surface text-left focus-visible:outline-2"
                    style={{ boxShadow: 'var(--sh-shadow-md)' }}
                  >
                    <img
                      src={activeSrc}
                      alt={`SwarmHub Mac app — ${activeScreen.title} (${theme} theme)`}
                      loading="lazy"
                      className="block h-auto w-full object-contain"
                    />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-line-strong bg-card/90 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Click to zoom
                    </span>
                  </button>
                ) : (
                  /* Authentic iPhone Bezel Frame */
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Zoom iPhone ${activeScreen.title} screenshot`}
                    className="group relative mx-auto block w-full max-w-[270px] rounded-[38px] border-[6px] border-ink/85 bg-black p-2 shadow-2xl focus-visible:outline-2"
                  >
                    {/* Dynamic Island notch */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-3.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black"
                    />
                    <div className="overflow-hidden rounded-[28px] bg-surface">
                      <img
                        src={activeSrc}
                        alt={`SwarmHub iPhone companion — ${activeScreen.title} (${theme} theme)`}
                        loading="lazy"
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-line-strong bg-card/95 px-2.5 py-1 text-[11px] font-medium text-ink opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Maximize2 className="h-3 w-3" aria-hidden="true" />
                      Zoom
                    </span>
                  </button>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Prev / Next Floating Controls */}
            <button
              type="button"
              onClick={() => setActiveIndex(activeIndex - 1)}
              aria-label="Previous screenshot"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-card/90 p-2 text-ink shadow-sm backdrop-blur-sm transition-colors hover:border-accent-border hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(activeIndex + 1)}
              aria-label="Next screenshot"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-card/90 p-2 text-ink shadow-sm backdrop-blur-sm transition-colors hover:border-accent-border hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Caption bar */}
          <div className="mt-3 flex flex-wrap items-start justify-between gap-2 rounded-xl border border-line bg-surface px-3.5 py-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-ink">
                  {activeScreen.title}
                </h3>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  {activeScreen.tag}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {activeScreen.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Right/Bottom: Keyboard-Accessible Thumbnail / Screen List Selector */}
        <div className="flex flex-col lg:col-span-4">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-subtle">
              {platform === 'mac'
                ? 'Mac App Screens (9)'
                : 'iPhone Companion Screens (4)'}
            </span>
            <span className="font-mono text-[10px] text-subtle">
              {theme} assets
            </span>
          </div>

          <div
            role="listbox"
            aria-label={`${platform === 'mac' ? 'Mac app' : 'iPhone companion'} screenshots`}
            className="grid max-h-[470px] grid-cols-1 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-2 lg:grid-cols-1"
          >
            {screens.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const thumbSrc = getAssetSrc(item, platform);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                    isSelected
                      ? 'border-accent-border bg-accent-soft/70'
                      : 'border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div
                    className={`shrink-0 overflow-hidden rounded-lg border border-line bg-canvas ${
                      platform === 'mac' ? 'h-11 w-16' : 'h-12 w-8'
                    }`}
                  >
                    <img
                      src={thumbSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-ink">
                        {item.title}
                      </span>
                      <span className="font-mono-tabular text-[10px] text-subtle">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-muted">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScreen.title} full-size preview`}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.97 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-card"
              style={{ boxShadow: 'var(--sh-shadow-lg)' }}
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="truncate text-sm font-semibold text-ink">
                      {activeScreen.title}
                    </h4>
                    <span className="font-mono-tabular text-xs text-muted">
                      {activeIndex + 1} / {screens.length}
                    </span>
                  </div>
                  <p className="truncate text-xs text-muted">
                    {activeScreen.caption}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(activeIndex - 1)}
                    aria-label="Previous screenshot"
                    className="rounded-lg border border-line bg-card p-1.5 text-ink hover:border-line-strong"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(activeIndex + 1)}
                    aria-label="Next screenshot"
                    className="rounded-lg border border-line bg-card p-1.5 text-ink hover:border-line-strong"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close lightbox"
                    className="ml-1 rounded-lg border border-line-strong bg-elevated p-1.5 text-ink hover:border-accent-border"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Lightbox Image Stage */}
              <div className="flex flex-1 items-center justify-center overflow-auto bg-canvas p-4 sm:p-6">
                {platform === 'mac' ? (
                  <img
                    src={activeSrc}
                    alt={`SwarmHub Mac app — ${activeScreen.title} (${theme} theme)`}
                    className="max-h-[72vh] w-auto rounded-xl border border-line-strong object-contain"
                  />
                ) : (
                  <div className="rounded-[40px] border-[6px] border-ink/85 bg-black p-2 shadow-2xl">
                    <div className="overflow-hidden rounded-[30px] bg-surface">
                      <img
                        src={activeSrc}
                        alt={`SwarmHub iPhone companion — ${activeScreen.title} (${theme} theme)`}
                        className="max-h-[70vh] w-auto object-contain"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Lightbox Footer */}
              <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2 text-[11px] text-subtle">
                <span>Use ← / → arrow keys to browse screens</span>
                <span>Press Esc to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
