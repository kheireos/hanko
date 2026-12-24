// Translators' tool. See lang/README.md.
//   npm run lang                       how far along each language is
//   npm run lang -- new es "Español"   start a language: every text, with an empty "to"
//   npm run lang -- update [es]        after the English changed: add new texts, keep what is done
//   npm run lang -- check [es]         list what is missing, out of date or would break the game
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { audit, collect, languages, partPath, PARTS, readPart } from './lang-lib.mjs';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const [cmd = 'status', code, name] = process.argv.slice(2);
const all = collect(root);
for (const p of all.problems) console.error('error:', p);

/** Writes a language's files in the order of the script, keeping every translation there is. */
function write(lang) {
  let gone = 0;
  let old = 0;
  for (const p of PARTS) {
    const have = readPart(root, lang, p);
    const out = {};
    for (const e of all.parts[p]) {
      const x = have[e.key];
      const { key, ...text } = e;
      // Out of date: the English it was made from stays beside it until someone looks again.
      const was = x?.to ? (x.was ?? (x.en !== e.en ? x.en : undefined)) : undefined;
      if (was) old++;
      out[key] = { ...text, ...(was ? { was } : {}), to: x?.to ?? '' };
    }
    gone += Object.keys(have).filter((k) => have[k].to && !out[k]).length;
    writeFileSync(partPath(root, lang, p), JSON.stringify(out, null, 1) + '\n');
  }
  return { gone, old };
}

function report(lang, full) {
  const r = audit(root, lang.code, all);
  const done = r.total - r.missing.length;
  console.log(`${lang.code} (${lang.name}): ${done} of ${r.total} texts, ${Math.floor((done / r.total) * 100)}%. ${r.stale.length} out of date, ${r.wrong.length} that would break. ${lang.ready ? 'In the game.' : 'Not in the game yet.'}`);
  if (!lang.ready && full && done === r.total && !r.stale.length && !r.wrong.length) console.log(`  Finished. Play it once, then set "ready": true in lang/${lang.code}/about.json.`);
  if (full) {
    for (const w of r.wrong) console.log('  breaks:', w);
    for (const s of r.stale) console.log('  out of date:', s);
    for (const m of r.missing.slice(0, 40)) console.log('  missing:', m);
    if (r.missing.length > 40) console.log(`  … and ${r.missing.length - 40} more`);
  }
  return r.wrong.length + (lang.ready ? r.missing.length + r.stale.length : 0);
}

let bad = all.problems.length;
if (cmd === 'new') {
  if (!/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/.test(code ?? '') || !name) {
    console.error('Usage: npm run lang -- new <code> "<its own name>", for example: npm run lang -- new es "Español"');
    process.exit(1);
  }
  if (code === 'en' || code.split('-')[0] === 'ja') {
    console.error(code === 'en' ? 'English is already in the game: it is written in the script and the code.' : 'The Japanese is the game itself: it is never translated.');
    process.exit(1);
  }
  const dir = join(root, 'lang', code);
  if (existsSync(join(dir, 'about.json'))) {
    console.error(`lang/${code} already exists. To add new texts to it: npm run lang -- update ${code}`);
    process.exit(1);
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'about.json'), JSON.stringify({ name, ready: false }, null, 1) + '\n');
  writeFileSync(
    join(dir, 'notes.md'),
    `# ${name}: choices made\n\nRead ../README.md first. Write down here what you decided, so the next person decides the same.\n\n- How characters address each other (formal or familiar), pair by pair:\n- Names and titles (Detective, Prosecutor, Your Honour, Mrs.):\n- Haru's voice: quick, dry, warm, nineteen:\n- Case 1, the pink word, and why your sentence can do without it:\n- Case 2, the one plain verb for "came":\n- Case 3, the plain word for "things", and how you keep gender open:\n- The snow, the plain words for "a sound":\n- Case 8, what stands beside the English:\n- Proverbs and sound words you replaced:\n`,
  );
  write(code);
  console.log(`lang/${code}: ${Object.values(all.parts).flat().length} texts to translate. Read lang/README.md first.`);
} else if (cmd === 'update' || cmd === 'check' || cmd === 'status') {
  const list = languages(root).filter((l) => !code || l.code === code);
  if (code && !list.length) {
    console.error(`There is no lang/${code}.`);
    process.exit(1);
  }
  for (const l of list) {
    if (cmd === 'update') {
      const { gone, old } = write(l.code);
      if (old || gone) console.log(`${l.code}: ${old} to look at again (delete "was" when you have), ${gone} no longer in the game and removed.`);
    }
    bad += report(l, cmd !== 'status');
  }
  if (!list.length) console.log(`English only, so far: ${Object.values(all.parts).flat().length} texts, ${Object.values(all.parts).flat().reduce((n, e) => n + e.en.split(/\s+/).length, 0)} words.`);
} else {
  console.error(`Unknown command "${cmd}".`);
  bad++;
}
process.exit(bad ? 1 : 0);
