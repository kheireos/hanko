// Converts every finished PNG or JPEG image in the manifest to WebP, points the
// manifest at the new file and deletes the original. Generated art arrives as
// 1-4 MB PNGs; the game loads each one as its scene starts, so on a phone the
// size is the wait. WebP keeps the alpha channel and is about 25x smaller.
// Needs ffmpeg on PATH (or FFMPEG=path). Run: npm run webp
import { readFileSync, writeFileSync, existsSync, statSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { manifestText } from './manifest.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets');
const manifestPath = join(root, 'manifest.json');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const ffmpeg = process.env.FFMPEG || 'ffmpeg';

// Quality per kind: backgrounds sit behind everything and hide artefacts best;
// faces are tiny and seen on every line, so they get the most.
const QUALITY = { bg: 80, portrait: 85, evidence: 85, face: 90 };

let done = 0, before = 0, after = 0;
for (const a of manifest.assets) {
  if (!a.file || !/\.(png|jpe?g)$/i.test(a.file) || !(a.kind in QUALITY)) continue;
  const src = join(root, a.file);
  if (!existsSync(src)) { console.warn(`skip ${a.id}: ${a.file} is missing`); continue; }
  const rel = a.file.replace(/\.(png|jpe?g)$/i, '.webp');
  const dst = join(root, rel);
  const alpha = a.kind === 'portrait' ? ['-pix_fmt', 'yuva420p'] : [];
  execFileSync(ffmpeg, ['-v', 'error', '-y', '-i', src, '-c:v', 'libwebp', '-quality', String(QUALITY[a.kind]), '-compression_level', '6', ...alpha, dst]);
  before += statSync(src).size;
  after += statSync(dst).size;
  unlinkSync(src);
  a.file = rel;
  done++;
}
writeFileSync(manifestPath, manifestText(manifest));
const mb = (n) => (n / 1048576).toFixed(1) + ' MB';
console.log(`Converted ${done} images to WebP: ${mb(before)} -> ${mb(after)}`);
