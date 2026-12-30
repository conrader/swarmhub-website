import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import type { NavRouteId } from '@/components/layout';
import { AppRoot } from '@/entries/AppRoot';
import { FeaturesPage } from '@/pages/FeaturesPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { SetupPage } from '@/pages/SetupPage';
import { TermsPage } from '@/pages/TermsPage';
import { VsGrokBotPage } from '@/pages/VsGrokBotPage';
import { structuredData } from '@/seo/structuredData';

interface PrerenderPage {
  /** The built HTML file, relative to `dist`. */
  file: string;
  route: NavRouteId;
  page: ReactNode;
  /** The page must carry at least this much readable text. */
  minText?: number;
  /** An element the page must contain, such as `table`. */
  mustContain?: string;
}

const PAGES: PrerenderPage[] = [
  { file: 'index.html', route: 'home', page: <HomePage />, minText: 3000 },
  { file: 'features/index.html', route: 'features', page: <FeaturesPage />, minText: 3000 },
  { file: 'setup/index.html', route: 'setup', page: <SetupPage />, minText: 3000 },
  {
    file: 'vs/grok-bot/index.html',
    route: 'vs-grok-bot',
    page: <VsGrokBotPage />,
    minText: 3000,
    mustContain: 'table',
  },
  { file: 'privacy/index.html', route: 'privacy', page: <PrivacyPage />, minText: 3000 },
  { file: 'terms/index.html', route: 'terms', page: <TermsPage />, minText: 3000 },
  { file: '404.html', route: 'not-found', page: <NotFoundPage /> },
];

/** Every page as HTML, for `scripts/prerender.mjs` to write into `dist`. */
export function renderPages() {
  return PAGES.map(({ file, route, page, minText = 0, mustContain }) => ({
    file,
    minText,
    mustContain,
    structuredData: structuredData(route),
    // React puts image preloads first. They would fetch the dark images for light-theme visitors too.
    html: renderToString(<AppRoot route={route}>{page}</AppRoot>).replace(/^(?:<link [^>]*>)+/, ''),
  }));
}
