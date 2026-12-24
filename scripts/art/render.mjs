// Draws the rendered backgrounds and records them in the manifest.
//   node scripts/art/render.mjs                draw everything in places.json
//   node scripts/art/render.mjs bg.lobby bg.court*   draw these
//   node scripts/art/render.mjs --draft …      quick half-size look in .art-draft/, nothing else changes
//   node scripts/art/render.mjs --list         only write the prompts to the manifest
// Needs ffmpeg on the PATH.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { manifestText } from '../manifest.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(path.dirname(here));
const assets = path.join(root, 'public', 'assets');
const manifest = path.join(assets, 'manifest.json');
const { style, places } = JSON.parse(readFileSync(path.join(here, 'places.json'), 'utf8'));
const args = process.argv.slice(2);
const draft = args.includes('--draft');
const list = args.includes('--list');
const ids = args.filter((a) => !a.startsWith('--'));
const wanted = (p) => !ids.length || ids.some((i) => p.id === i || (i.endsWith('*') && p.id.startsWith(i.slice(0, -1))));
const todo = places.filter(wanted);
if (!todo.length) {
  console.error('nothing in places.json matches', ids.join(' '));
  process.exit(1);
}
const work = path.join(root, '.art-draft');
mkdirSync(work, { recursive: true });

if (!list) {
  for (const p of todo) {
    const fg = p.id.startsWith('fg.');
    const png = path.join(work, p.id + '.png');
    const t = Date.now();
    const env = { ...process.env, H: '1760', LAYER: fg ? 'fg' : 'bg', VIEW: '', ...p.env };
    const [scale, spp] = draft ? ['0.5', '10'] : fg ? ['2', '20'] : ['1.5', String(p.spp ?? 16)];
    const r = spawnSync(process.execPath, [path.join(here, 'trace.mjs'), path.join(here, 'places', p.scene), png, scale, spp], { env, encoding: 'utf8', maxBuffer: 1 << 26 });
    if (r.status || !existsSync(png)) {
      console.error(p.id, r.stdout, r.stderr);
      process.exitCode = 1;
      continue;
    }
    if (!draft) {
      const out = path.join(assets, p.id.replace('.', '/') + '.webp');
      mkdirSync(path.dirname(out), { recursive: true });
      spawnSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-c:v', 'libwebp', '-quality', fg ? '88' : '84', '-compression_level', '6', out], { stdio: 'inherit' });
      rmSync(png);
    }
    console.log(p.id, ((Date.now() - t) / 1000).toFixed(0) + ' s');
  }
}
if (draft) process.exit();

const m = JSON.parse(readFileSync(manifest, 'utf8'));
if (m.styles.render !== style) {
  m.styles.render = style;
  writeFileSync(manifest, manifestText(m));
}
const entries = todo.map((p) => ({
  status: 'final',
  source: `Rendered by scripts/art/places/${p.scene}, our own code`,
  id: p.id,
  kind: p.id.split('.')[0],
  style: 'render',
  file: p.id.replace('.', '/') + '.webp',
  width: 1080,
  height: 1760,
  color: p.color,
  label: p.label,
  ...(p.focus ? { focus: p.focus } : {}),
  prompt: p.prompt,
}));
const tmp = path.join(work, 'entries.json');
writeFileSync(tmp, JSON.stringify(entries));
const r = spawnSync(process.execPath, [path.join(root, 'scripts', 'add-assets.mjs'), tmp], { encoding: 'utf8' });
process.stdout.write(r.stdout + r.stderr);
