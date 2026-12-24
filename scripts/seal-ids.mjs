// Keeps src/seal/ids.json, the lists a save seal counts along: "word number 12", "picture number 40".
// Wallpapers people already have depend on these numbers, so names are only ever added at the end.
//   npm run seal-ids
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readStory } from './ink-compile.mjs';
import { WORDS } from '../src/learn/vocab.ts';
import { EVIDENCE, PROFILES } from '../src/cases.ts';

const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const FILE = path('src/seal/ids.json');

/** Every name a save can hold today, list by list. */
export function names() {
  const { source } = readStory(path('src/story/story.ink'));
  const { assets } = JSON.parse(readFileSync(path('public/assets/manifest.json'), 'utf8'));
  const of = (kind) => assets.map((a) => a.id).filter((id) => id.startsWith(`${kind}.`)).map((id) => id.slice(kind.length + 1));
  const all = (re) => [...source.matchAll(re)].map((m) => m[1]);
  return {
    words: Object.keys(WORDS),
    evidence: Object.keys(EVIDENCE),
    people: Object.keys(PROFILES),
    knots: all(/^===\s*(\w+)/gm),
    vars: all(/^VAR (\w+)/gm),
    places: of('bg'),
    music: of('music'),
    poses: of('char'),
  };
}

export function grow(old, now = names()) {
  return Object.fromEntries(Object.entries(now).map(([k, list]) => [k, [...(old[k] ?? []), ...new Set(list.filter((x) => !old[k]?.includes(x)))]]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const old = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
  const next = grow(old);
  writeFileSync(FILE, `{\n${Object.entries(next).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`);
  for (const [k, v] of Object.entries(next)) console.log(`${k}: ${v.length}${v.length > (old[k]?.length ?? 0) ? ` (${v.length - (old[k]?.length ?? 0)} new)` : ''}`);
}
