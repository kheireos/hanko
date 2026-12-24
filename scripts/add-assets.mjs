// Adds or replaces entries in public/assets/manifest.json, keeping its one-asset-per-line
// layout. Usage: node scripts/add-assets.mjs path/to/new-assets.json
// The input is a JSON array of asset objects; status and source default to placeholder/null.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { manifestText } from './manifest.mjs';

const path = fileURLToPath(new URL('../public/assets/manifest.json', import.meta.url));
const m = JSON.parse(readFileSync(path, 'utf8'));
const add = JSON.parse(readFileSync(process.argv[2], 'utf8'));
let added = 0;
let replaced = 0;
for (const a of add) {
  const entry = { status: 'placeholder', source: null, ...a };
  const i = m.assets.findIndex((x) => x.id === entry.id);
  if (i >= 0) {
    m.assets[i] = entry;
    replaced++;
  } else {
    // keep kinds together: insert after the last asset of the same kind
    const last = m.assets.map((x) => x.kind).lastIndexOf(entry.kind);
    m.assets.splice(last >= 0 ? last + 1 : m.assets.length, 0, entry);
    added++;
  }
}
writeFileSync(path, manifestText(m));
console.log(`manifest: ${added} added, ${replaced} replaced, ${m.assets.length} total`);
