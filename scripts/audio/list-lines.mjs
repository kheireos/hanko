// Every spoken Japanese line of the story, as the player sees it, printed as JSON for lines.py.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const words = {};
for (const m of readFileSync(root + 'src/learn/vocab.ts', 'utf8').matchAll(/\bw\('(\w+)', '([^']+)'/g)) words[m[1]] = m[2];

const JP = /[\u3040-\u30ff\u4e00-\u9fff]/g;
const lines = [];
for (const file of readdirSync(root + 'src/story').filter((f) => f.endsWith('.ink')).sort()) {
  for (const raw of readFileSync(root + 'src/story/' + file, 'utf8').split(/\r?\n/)) {
    const id = raw.match(/#id:(\S+)/)?.[1];
    if (!id) continue;
    // "- 3: KUZE: text #tags" -> "KUZE: text"
    let text = raw.split(/\s#(?=\w)/)[0].trim().replace(/^(?:[-*+]\s*)+(?:(?:\d+|else)\s*:\s*)?/, '');
    const who = text.match(/^([A-Z][A-Z_]*):\s*/);
    if (who) text = text.slice(who[0].length);
    text = text.replace(/\[(\w+)(?::([^\]]+))?\]/g, (_, w, shown) => shown ?? words[w] ?? '');
    const kana = (text.match(JP) ?? []).length;
    if (!kana || /#sound\b/.test(raw)) continue;
    // English lines that quote a word are listed too; lines.py picks the few that are said aloud.
    lines.push({ id, who: who?.[1] ?? null, text, japanese: !/[A-Za-z]{2,}/.test(text) });
  }
}
process.stdout.write(JSON.stringify(lines));
