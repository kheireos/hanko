// Builds site/: the finished game and nothing else, ready to put on a static host such as GitHub Pages.
// Run: npm run site
// The source, the script, the prompts and the reviews stay here. Nothing is uploaded by this script.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = join(root, 'site');
execFileSync(process.execPath, [join(root, 'scripts/licences.mjs')], { cwd: root, stdio: 'inherit' });
execFileSync(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'build', '--outDir', site, '--emptyOutDir'], { cwd: root, stdio: 'inherit' });

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
for (const f of walk(site)) if (f.endsWith('.md')) rmSync(f); // the prompts beside each asset
// Every browser that can run the game reads woff2: leave out the older copy of each font.
for (const f of walk(site)) {
  if (f.endsWith('.woff')) rmSync(f);
  if (f.endsWith('.css')) writeFileSync(f, readFileSync(f, 'utf8').replace(/,\s*url\([^)]+\.woff\)\s*format\([^)]+\)/g, ''));
}
// The manifest the game reads doesn't need the prompts either.
const manifest = join(site, 'assets/manifest.json');
const m = JSON.parse(readFileSync(manifest, 'utf8'));
writeFileSync(manifest, JSON.stringify({ styles: {}, assets: m.assets.map(({ prompt, source, ...a }) => a) }));

writeFileSync(join(site, '.nojekyll'), ''); // GitHub Pages: serve the files as they are
writeFileSync(
  join(site, 'README.md'),
  `# HANKO!

A foreign lawyer in Tokyo. A comic courtroom mystery for phones held upright, where the testimony is in Japanese and you slowly learn to read it yourself. Eight cases, free to play in the browser.

This is the built game. Credits are in the game's menu. [licences.txt](licences.txt) holds the licence of the game and those of its voices, fonts and libraries: read it before you copy, change or sell anything here.
`,
);

const files = walk(site);
const bad = files.filter((f) => /\.(html|js|css|json|txt|md|svg)$/.test(f) && /[A-Z]:[\\/]Users|@gmail|\/home\//i.test(readFileSync(f, 'utf8')));
if (bad.length) throw new Error('Local paths or addresses in: ' + bad.map((f) => relative(site, f)).join(', '));
console.log(`site/: ${files.length} files, ${(files.reduce((n, f) => n + statSync(f).size, 0) / 1e6).toFixed(1)} MB`);
