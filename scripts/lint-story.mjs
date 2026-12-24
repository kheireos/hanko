// Compiles the story and reports Ink errors plus duplicate/missing line ids,
// unknown vocabulary, unknown commands and unknown evidence.
// Run: npm run lint:story   (the same checks run in `npm test`)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compileInk, lintStoryFiles, readStory, COMMANDS } from './ink-compile.mjs';

const { source, files } = readStory(fileURLToPath(new URL('../src/story/story.ink', import.meta.url)));
const vocabSrc = readFileSync(new URL('../src/learn/vocab.ts', import.meta.url), 'utf8');
const vocab = [...vocabSrc.matchAll(/^\s{2}(\w+): w\('/gm)].map((m) => m[1]);
const casesSrc = readFileSync(new URL('../src/cases.ts', import.meta.url), 'utf8');
const evBlock = casesSrc.slice(casesSrc.indexOf('export const EVIDENCE'), casesSrc.indexOf('export const PROFILES'));
const evidenceIds = [...evBlock.matchAll(/^\s{2}(\w+): \{ id:/gm)].map((m) => m[1]);
const profileIds = [...casesSrc.slice(casesSrc.indexOf('export const PROFILES')).matchAll(/^\s{2}(\w+): \{ id:/gm)].map((m) => m[1]);

const { errors, warnings } = compileInk(source);
const { problems, ids } = lintStoryFiles(files, { vocab, commands: COMMANDS });
// Evidence named in @evidence and in `presented == "x"` checks must exist.
for (const f of files) {
  const name = f.path.split(/[\\/]/).pop();
  f.source.split(/\r?\n/).forEach((l, i) => {
    const ev = l.trim().match(/^@evidence\s+(\w+)/)?.[1];
    if (ev && !evidenceIds.includes(ev)) problems.push(`${name}: line ${i + 1}: unknown evidence ${ev}`);
    for (const m of l.matchAll(/presented == "(\w+)"/g)) if (!evidenceIds.includes(m[1]) && !profileIds.includes(m[1])) problems.push(`${name}: line ${i + 1}: unknown evidence or person "${m[1]}"`);
  });
}
for (const w of warnings) console.warn('warning:', w);
for (const e of [...errors, ...problems]) console.error('error:', e);
console.log(`${files.length} files, ${ids.length} lines with ids, ${errors.length + problems.length} problems.`);
process.exit(errors.length + problems.length ? 1 : 0);
