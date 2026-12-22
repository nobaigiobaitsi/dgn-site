// Produce one file for an offline client presentation from the standard Vite build.
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const read = (file) => readFileSync(join(dist, file), 'utf8');
const types = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};
function dataUri(file) {
  const mime = types[extname(file).toLowerCase()];
  assert(mime, 'Unsupported asset type ' + file);
  const bytes = readFileSync(join(dist, file));
  return 'data:' + mime + ';base64,' + bytes.toString('base64');
}

const assets = { 'dgn.svg': dataUri('dgn.svg') };
for (const name of readdirSync(join(dist, 'images'), { recursive: true, withFileTypes: true })) {
  if (!name.isFile() || !types[extname(name.name).toLowerCase()]) continue;
  const file = join(name.parentPath, name.name)
    .slice(dist.length + 1)
    .replaceAll('\\', '/');
  assets[file] = dataUri(file);
}

let html = read('index.html');
const jsTag = html.match(/<script [^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/);
const cssTag = html.match(/<link [^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/);
assert(jsTag && cssTag, 'Expected one JS entry and a Vite stylesheet.');
const script = read(jsTag[1]).replace(/<\/script/gi, '<\\/script');
const css = read(cssTag[1]).replace(/(\.\.\/|\/)fonts\/([\w-]+\.woff2)/g, (_, prefix, name) =>
  dataUri('fonts/' + name),
);
assert(!html.includes('rel="modulepreload"'), 'Multiple JS chunks need a single-file bundle.');
const inline = JSON.stringify(assets).replaceAll('<', '\\u003c');

const licenses = [
  read('fonts/OFL.txt'),
  ...['react', 'react-dom', 'scheduler'].map((name) =>
    readFileSync(join(root, 'node_modules', name, 'LICENSE'), 'utf8'),
  ),
]
  .join('\n\n')
  .replaceAll('-->', '-- >');

html = html
  .replace(/ *<link rel="preload"[^>]+>\s*/g, '\n')
  .replace('./favicon.svg', dataUri('favicon.svg'))
  .replace(jsTag[0], '')
  .replace(cssTag[0], () => '<style>' + css + '</style>')
  .replace('</body>', () =>
    [
      '<script id="dgn-assets" type="application/json">' + inline + '</script>',
      '<script type="module">' + script + '</script>',
      '<!--\n' + licenses + '\n-->',
      '</body>',
    ].join('\n'),
  );
assert(!/(?:src|href)="\.\/(?:assets|images|fonts)\//.test(html));
mkdirSync(join(root, 'standalone'), { recursive: true });
writeFileSync(join(root, 'standalone', 'DGN-Constructions.html'), html);
console.log(
  'Created standalone/DGN-Constructions.html with ' + Object.keys(assets).length + ' embedded images.',
);
