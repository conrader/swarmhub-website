// Writes the rendered pages into the HTML files that `vite build` made.
// Runs last in `npm run build`, and fails the build when a page comes out incomplete.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.NODE_ENV ??= 'production';

const EMPTY_ROOT = '<div id="root"></div>';
const DATA_SLOT = '<!--structured-data-->';

function replaceOnce(source, slot, value, file) {
  if (source.split(slot).length !== 2) throw new Error(`${file}: expected ${slot} exactly once`);
  return source.replace(slot, () => value);
}

/** The text a reader without JavaScript gets. */
export function visibleText(html) {
  return html
    .replace(/^[\s\S]*<body[^>]*>/, '')
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function fillPage(template, page) {
  const { file } = page;
  let html = replaceOnce(template, EMPTY_ROOT, `<div id="root">${page.html}</div>`, file);
  if (page.structuredData) {
    const json = JSON.stringify(page.structuredData).replace(/</g, '\\u003c');
    html = replaceOnce(html, DATA_SLOT, `<script type="application/ld+json">${json}</script>`, file);
  } else if (html.includes(DATA_SLOT)) {
    throw new Error(`${file}: no structured data for its slot`);
  }

  const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (headings !== 1) throw new Error(`${file}: expected one <h1>, found ${headings}`);
  const length = visibleText(html).length;
  if (length < page.minText) throw new Error(`${file}: only ${length} characters of text`);
  if (page.mustContain && !html.includes(`<${page.mustContain}`)) {
    throw new Error(`${file}: no <${page.mustContain}>`);
  }
  return { html, length };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const { renderPages } = await import(new URL('../dist-ssr/prerender.js', import.meta.url).href);
  for (const page of renderPages()) {
    const path = resolve(root, 'dist', page.file);
    const { html, length } = fillPage(await readFile(path, 'utf8'), page);
    await writeFile(path, html);
    console.log(`prerendered ${page.file} (${length} characters of text)`);
  }
}
