// npm run build: client bundle into dist/js, then every page in src/pages rendered to dist/<page>.html.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

await build({ logLevel: 'warn' });
await build({ logLevel: 'warn', build: { ssr: 'src/document.jsx', outDir: '.ssr', emptyOutDir: true, manifest: false } });

const manifest = JSON.parse(fs.readFileSync('dist/.vite/manifest.json', 'utf8'));
const entry = manifest['src/main.jsx'];
// The page's own chunk and the shared chunks it imports, preloaded so they download alongside the entry script.
const chunks = (key, seen = new Set()) => {
  if (seen.has(key)) return seen;
  seen.add(key);
  (manifest[key].imports || []).forEach((dep) => chunks(dep, seen));
  return seen;
};
const entryChunks = chunks('src/main.jsx');
const entryTags = (name) =>
  [
    ...(entry.css || []).map((file) => `<link rel="stylesheet" href="/${file}">`),
    ...[...chunks(`src/pages/${name}.jsx`)]
      .filter((key) => !entryChunks.has(key))
      .map((key) => `<link rel="modulepreload" href="/${manifest[key].file}">`),
    `<script type="module" src="/${entry.file}"></script>`,
  ].join('\n');

const { renderPage, pageNames } = await import(pathToFileURL('.ssr/document.js').href);
for (const name of pageNames) fs.writeFileSync(`dist/${name}.html`, renderPage(name, entryTags(name)));

fs.rmSync('.ssr', { recursive: true });
fs.rmSync('dist/.vite', { recursive: true });
console.log(`Built ${pageNames.length} pages into dist/`);
