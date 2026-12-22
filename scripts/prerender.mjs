// Turn the Vite build into static HTML: Greek at / and English at /en/, with search and sharing metadata.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
import { build, loadEnv } from 'vite';
import { seo } from '../src/data/seo.js';
import { escapeHtml, headTags, parseSiteUrl, sitemap } from './head.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const temporary = join(root, 'node_modules', '.prerender');
const site = parseSiteUrl(loadEnv('production', root, 'SITE_URL').SITE_URL);

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/prerender.jsx', outDir: temporary, emptyOutDir: true, copyPublicDir: false },
});

// The few browser values the components read during their first render.
const page = { clientWidth: 1280, dataset: {}, lang: 'el' };
globalThis.window = globalThis;
globalThis.document = { documentElement: page, getElementById: () => null };
globalThis.location = { hash: '' };
globalThis.history = {};
globalThis.matchMedia = () => ({ matches: false });

const { render } = await import(pathToFileURL(join(temporary, 'prerender.js')));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

function replaceOnce(html, pattern, text) {
  assert(pattern.test(html), 'Expected ' + pattern + ' in dist/index.html');
  return html.replace(pattern, () => text);
}

for (const [language, { path, title, description }] of Object.entries(seo)) {
  page.lang = language;
  page.dataset.root = path && '../';
  let html = path ? template.replaceAll('="./', '="./../') : template;
  html = replaceOnce(
    html,
    /<html lang="el">/,
    `<html lang="${language}"${path && ' data-root="../"'}>`,
  );
  html = replaceOnce(html, /<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = replaceOnce(
    html,
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${escapeHtml(description)}">`,
  );
  html = replaceOnce(html, /<\/head>/, `  ${headTags(language, site)}\n</head>`);
  // Vite's server build uses "/" for a relative base; keep the paths relative like the client build.
  const body = render().replaceAll('="/', '="./');
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  mkdirSync(join(dist, path), { recursive: true });
  writeFileSync(join(dist, path, 'index.html'), html);
}
rmSync(temporary, { recursive: true });

if (site) writeFileSync(join(dist, 'sitemap.xml'), sitemap(site));
else console.warn('SITE_URL is not set: skipped the sitemap, canonical, hreflang and og:image tags.');
writeFileSync(
  join(dist, 'robots.txt'),
  'User-agent: *\nAllow: /\n' + (site ? `\nSitemap: ${site}sitemap.xml\n` : ''),
);
console.log('Prerendered / and /en/' + (site ? ' for ' + site : ''));
