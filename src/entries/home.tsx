import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/styles/tokens.css';
import { PageShell, DownloadButton } from '@/components/layout';
import { AuroraBackdrop, BlurText, ShinyText } from '@/components/reactbits';
import { useReleases } from '@/lib/releases';

function HomePlaceholder() {
  const { version, detail } = useReleases();

  return (
    <AuroraBackdrop className="border-b border-line">
      <section
        id="why-swarmhub"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/90 px-3 py-1 text-xs font-medium">
          <ShinyText>{version} · $0 Free forever · MIT Open Source</ShinyText>
        </div>
        <BlurText
          as="h1"
          text="An open-source Grok Bot alternative for Mac."
          className="text-display max-w-3xl text-4xl text-ink sm:text-5xl"
        />
        <p className="mt-5 max-w-2xl text-base text-muted sm:text-lg">
          Run Claude Code, Codex, Antigravity CLI (beta), or OpenCode as persistent bots on your Mac or an SSH server.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <DownloadButton variant="primary" />
          <a
            href="/setup/"
            className="inline-flex items-center rounded-xl border border-line-strong bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card-hover"
          >
            Setup guide
          </a>
        </div>
        <p
          data-release-detail=""
          className="mt-4 font-mono text-xs text-subtle"
        >
          {detail}
        </p>
      </section>
    </AuroraBackdrop>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell activeRoute="home">
      <HomePlaceholder />
    </PageShell>
  </StrictMode>,
);
