// Everything the player reads, collected in one place for translators, and turned back into
// a small pack the game can load. Shared by scripts/lang.mjs, the Vite plugin and the tests.
//
// The English stays where it is written: in the Ink scripts, the data files and t('…') in the
// code. A language is a folder, lang/<code>/, with one JSON file per part of the game. Each entry
// keeps the English it was translated from, so a line that changes later shows up as stale.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { WORDS } from '../src/learn/vocab.ts';
import { CASES, EVIDENCE, PROFILES } from '../src/cases.ts';
import { SPEAKERS } from '../src/speakers.ts';

/** The parts of the game, in the order a translator should meet them. */
export const PARTS = ['ui', 'words', 'casefile', 'shared', 'case1', 'case2', 'case3', 'case4', 'case5', 'case6', 'case7', 'case8'];

const JAPANESE = /[぀-ヿ一-鿿]/;
const TOKEN = /\[([a-z0-9_]+)(?::([^\]]+))?\]/g;
/** Words to translate: at least two Latin letters together, once the Japanese words are taken out. */
const hasWords = (s) => /[A-Za-z]{2}/.test(s.replace(TOKEN, ''));
const kana = (s) => s.replace(TOKEN, (_, id, surface) => surface ?? WORDS[id]?.kana ?? id);

/** @typedef {{ key: string, en: string, ja?: string, who?: string, note?: string }} Entry */

// ------------------------------------------------------------ the English, collected
/**
 * One Ink file: its lines, choices, objectives, title cards and testimony titles, in order.
 * `noted`: lines with a note of their own are always listed, even when they are all sounds.
 */
export function inkEntries(source, noted = {}) {
  /** @type {Entry[]} */
  const out = [];
  for (const raw of source.split(/\r?\n/)) {
    const l = raw.trim();
    if (!l || l.startsWith('//')) continue;
    const goal = l.match(/^(?:-[^:]*:\s*)?~\s*objective\s*=\s*"((?:\\.|[^"\\])*)"/)?.[1];
    if (goal !== undefined) {
      if (goal) out.push({ key: `goal:${goal.replace(/\\"/g, '"')}`, en: goal.replace(/\\"/g, '"'), note: 'What to do next, shown above the choices.' });
      continue;
    }
    const stage = l.match(/^@(card|cross)\s+(.+)$/);
    if (stage) {
      out.push({ key: `${stage[1]}:${stage[2]}`, en: stage[2], note: stage[1] === 'card' ? 'When / where. Keep the " / " between them.' : 'Title of a testimony: at most 34 letters. Keep the brackets around the witness.' });
      continue;
    }
    if (/^[*+]/.test(l)) {
      const text = l.replace(/\\\[/g, '\u0001').replace(/\\\]/g, '\u0002').match(/\[([^\]]*)\]/)?.[1]?.replace(/\u0001/g, '[').replace(/\u0002/g, ']').replace(/\\"/g, '"').trim();
      if (!text || text.startsWith('@') || !hasWords(text)) continue;
      const act = text.match(/^(Look|Talk|Move):\s*/);
      out.push({ key: `choice:${text}`, en: act ? text.slice(act[0].length) : text, note: act ? { Look: 'Button: something to look at.', Talk: 'Button: someone to talk to, or what to ask.', Move: 'Button: a place to go.' }[act[1]] : 'An answer the player can choose.' });
      continue;
    }
    if (!/#\s*id:/.test(l)) continue;
    const [head, ...tags] = l.split('#').map((s) => s.trim());
    const tag = (name) => tags.find((x) => x.startsWith(`${name}:`))?.slice(name.length + 1).trim();
    const id = tag('id');
    const en = tag('en')?.replace(/(\^[^^:]+):[a-z]+\^/g, '$1^'); // ^He:who^: the name is for the script
    const body = head.replace(/^-\s*(?:(?:\d+|else):\s*)?/, '').replace(/\\([[\]])/g, '$1');
    const m = body.match(/^([A-Z][A-Z_]*):\s*/);
    const text = m ? body.slice(m[0].length) : body;
    const who = m ? SPEAKERS[m[1]]?.name ?? m[1] : undefined;
    const solo = tags.includes('solo');
    if (hasWords(text) || noted[id]) out.push({ key: id, en: text, who, ...(JAPANESE.test(kana(text)) ? { ja: kana(text) } : {}) });
    if (en) out.push({ key: `${id}/en`, en, who, ja: kana(text), note: solo ? 'Ollie is alone: what he sees, hears and guesses. Never a translation of the Japanese; the player has to read it.' : "Haru's translation of the Japanese." });
  }
  return out;
}

/** t('…') and tx('…') in the code: the player-facing words of the screens. */
export function codeEntries(source, name = '') {
  const out = [];
  const problems = [];
  for (const m of source.matchAll(/(?<![\w.$])(tx?)\(/g)) {
    const rest = source.slice(m.index + m[0].length);
    const lit = rest.match(/^\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\$])*`)/)?.[1];
    if (!lit) {
      problems.push(`${name}: ${m[0]}${rest.slice(0, 40).split('\n')[0]}… is not a plain string, so it can't be collected`);
      continue;
    }
    const en = new Function(`return ${lit}`)(); // our own source, not input
    out.push({ key: `ui:${en}`, en });
  }
  return { entries: out, problems };
}

/** The words written straight into index.html: every aria-label, and every element marked data-t. */
export function htmlEntries(html) {
  const out = [];
  for (const m of html.matchAll(/aria-label="([^"]+)"/g)) out.push({ key: `ui:${m[1]}`, en: m[1] });
  for (const m of html.matchAll(/<(\w+)[^>]*\sdata-t(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g)) out.push({ key: `ui:${m[2].trim()}`, en: m[2].trim() });
  return out;
}

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));

/** Everything there is to translate, by part. */
export function collect(root) {
  /** @type {Record<string, Entry[]>} */
  const parts = Object.fromEntries(PARTS.map((p) => [p, []]));
  const problems = [];
  const files = [];
  const read = (p) => {
    files.push(p);
    return readFileSync(p, 'utf8');
  };

  parts.ui.push(...htmlEntries(read(join(root, 'index.html'))));
  for (const p of walk(join(root, 'src')).filter((f) => f.endsWith('.ts') && !/[\\/](dev|lang[\\/]lang)\.ts$/.test(f) && !f.endsWith('.d.ts'))) {
    const r = codeEntries(read(p), p.slice(root.length + 1));
    parts.ui.push(...r.entries);
    problems.push(...r.problems);
  }

  for (const w of Object.values(WORDS)) {
    parts.words.push({ key: `word.${w.id}.meaning`, en: w.meaning, ja: w.kanji ? `${w.kanji} (${w.kana})` : w.kana, note: `Said "${w.romaji}". Drawn small under the word: keep it short.` });
    if (w.note) parts.words.push({ key: `word.${w.id}.note`, en: w.note, ja: w.kana, who: 'Haru', note: "On Haru's sticky note." });
  }
  for (const [id, s] of Object.entries(SPEAKERS)) parts.casefile.push({ key: `name.${id}`, en: s.name, ja: s.kana, note: 'Name on the paper when they speak: at most 22 letters.' });
  for (const c of Object.values(CASES)) {
    parts.casefile.push({ key: `case.${c.id}.title`, en: c.title, ja: c.jp, note: `Title of case ${c.n} in the season.` });
    parts.casefile.push({ key: `case.${c.id}.then`, en: c.then, note: 'The last words of the case.' });
  }
  for (const [kind, all] of [['ev', EVIDENCE], ['who', PROFILES]])
    for (const x of Object.values(all)) {
      parts.casefile.push({ key: `${kind}.${x.id}.name`, en: x.name, ...(x.jp ? { ja: kana(x.jp) } : {}) });
      parts.casefile.push({ key: `${kind}.${x.id}.desc`, en: x.desc, ...(x.jp ? { ja: kana(x.jp) } : {}) });
      for (const [n, en] of Object.entries(x.inCase ?? {})) parts.casefile.push({ key: `${kind}.${x.id}.desc.${n}`, en, note: `What the card says in case ${n} of the season.` });
    }

  // Notes for the translator, by key.
  const notesPath = join(root, 'lang', 'notes.json');
  const notes = existsSync(notesPath) ? JSON.parse(read(notesPath)) : {};

  const story = join(root, 'src', 'story');
  for (const f of readdirSync(story).filter((x) => x.endsWith('.ink')).sort()) {
    const n = f.match(/^case(\d)/)?.[1];
    parts[n ? `case${n}` : 'shared'].push(...inkEntries(read(join(story, f)), notes));
  }

  // Each text once: the same button in two cases is one entry.
  const seen = new Set();
  for (const p of PARTS)
    parts[p] = parts[p].filter((e) => {
      if (seen.has(e.key)) return false;
      seen.add(e.key);
      const own = notes[e.key];
      if (own) e.note = e.note ? `${own} ${e.note}` : own;
      return true;
    });
  for (const k of Object.keys(notes)) if (!seen.has(k)) problems.push(`lang/notes.json: "${k}" matches nothing`);
  return { parts, problems, files };
}

// ------------------------------------------------------------ a language, checked
const tokens = (s) => [...s.matchAll(TOKEN)].map((m) => m[0]).sort().join(' ');
const pinks = (s) => (s.match(/\^[^^]+\^/g) ?? []).length;
const names = (s) => [...new Set(s.match(/\{\w+\}/g) ?? [])].sort().join(' ');
const tags = (s) => (s.match(/<\/?[a-z]+/g) ?? []).sort().join(' ');
const quotes = (s) => (s.match(/「[^」]*」/g) ?? []).join(' ');

/** Letters, for the boxes that can't grow. Chinese, Japanese and Korean ones take the room of two. */
const letters = (s) => [...s].reduce((n, c) => n + (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]/.test(c) ? 2 : 1), 0);

/** What a translation must keep from the English, or the game breaks. Returns what is wrong. */
export function checkEntry(key, en, to, { pinkFree = false, most = 0 } = {}) {
  const bad = [];
  const long = letters(key.startsWith('cross:') ? to.replace(/ \([^)]*\)$/, '') : to);
  if (most && long > most) bad.push(`is ${long} letters long, and there is room for ${most}`);
  if (tokens(en) !== tokens(to)) bad.push(`must keep the words ${tokens(en) || '(none)'}`);
  if (pinkFree ? pinks(to) > pinks(en) : pinks(en) !== pinks(to)) bad.push(`needs ${pinks(en)} ^pink^ word${pinks(en) === 1 ? '' : 's'}`);
  if (key.startsWith('ui:') && names(en) !== names(to)) bad.push(`must keep ${names(en)}`);
  if (tags(en) !== tags(to)) bad.push('must keep the same tags');
  if (quotes(en) !== quotes(to)) bad.push('must keep the Japanese in 「」 as it is: it is spoken');
  if (/^\(.*\)$/.test(en) !== /^\(.*\)$/.test(to)) bad.push(/^\(/.test(en) ? 'is whispered: keep the brackets around it' : 'has brackets the English has not');
  if (/#/.test(to)) bad.push('cannot contain #');
  if (key.startsWith('card:') && en.includes(' / ') !== to.includes(' / ')) bad.push('must keep " / " between when and where');
  if (key.startsWith('cross:') && /\([^)]*\)/.test(en) !== /\([^)]*\)/.test(to)) bad.push('must keep the brackets around the witness');
  return bad;
}

/** The languages in lang/: each a folder with an about.json. */
export function languages(root) {
  const dir = join(root, 'lang');
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && existsSync(join(dir, e.name, 'about.json')))
    .map((e) => ({ code: e.name, ...JSON.parse(readFileSync(join(dir, e.name, 'about.json'), 'utf8')) }));
}

export const partPath = (root, code, part) => join(root, 'lang', code, `${part}.json`);
export const readPart = (root, code, part) => (existsSync(partPath(root, code, part)) ? JSON.parse(readFileSync(partPath(root, code, part), 'utf8')) : {});

/** Compares a language with the English of today. */
export function audit(root, code, { parts } = collect(root)) {
  /** @type {Record<string, string>} */
  const pack = {};
  const missing = [];
  const stale = [];
  const wrong = [];
  let total = 0;
  for (const p of PARTS) {
    const have = readPart(root, code, p);
    for (const e of parts[p]) {
      total++;
      const x = have[e.key];
      if (!x?.to) {
        missing.push(`${p}: ${e.key}`);
        continue;
      }
      if (x.en !== e.en || x.was) stale.push(`${p}: ${e.key}`);
      // Two things a note can say are rules: "Needs a pink word" and "at most 9 letters".
      const rules = { pinkFree: !/needs a pink word/i.test(e.note ?? ''), most: Number(e.note?.match(/at most (\d+) letters/i)?.[1] ?? 0) };
      for (const b of checkEntry(e.key, e.en, x.to, rules)) wrong.push(`${p}: ${e.key} ${b}`);
      pack[e.key] = x.to;
    }
  }
  return { pack, missing, stale, wrong, total };
}

// ------------------------------------------------------------ the test language
// English with an accent on every vowel and a third longer, made on the spot. Any plain English
// left on a screen is a line nobody can translate; anything that spills is a box that is too small.
const ACCENTS = { a: 'á', e: 'ê', i: 'ï', o: 'ö', u: 'ü', n: 'ñ', c: 'ç', A: 'Â', E: 'É', I: 'Î', O: 'Ø', U: 'Û', N: 'Ñ', C: 'Ç' };
const KEEP = /(\[[a-z0-9_]+(?::[^\]]+)?\]|<[^>]+>|\{\w+\}|「[^」]*」|&\w+;)/;
export function accent(en) {
  const words = en.split(KEEP).map((s, i) => (i % 2 ? s : s.replace(/[aeiouncAEIOUNC]/g, (c) => ACCENTS[c]))).join('');
  const letters = en.replace(new RegExp(KEEP, 'g'), '').length;
  let more = '';
  while (more.length < letters * 0.33 - 2) more += ' ' + ['möré', 'wörds', 'thañ', 'béföré'][(more.length >> 2) % 4];
  if (!more) return words;
  // Inside the closing bracket, tag or full stop, so whispers stay whispers.
  const end = words.match(/(?:[.!?…)"'”]|<\/\w+>)+$/)?.[0] ?? '';
  return words.slice(0, words.length - end.length) + more + end;
}
export function testPack(parts) {
  const pack = {};
  for (const e of Object.values(parts).flat()) {
    // A card is "when / where" and a testimony is "what (who)": lengthen the first half only.
    const cut = e.key.startsWith('card:') ? en(e).indexOf(' / ') : e.key.startsWith('cross:') ? en(e).indexOf(' (') : -1;
    pack[e.key] = cut < 0 ? accent(e.en) : accent(e.en.slice(0, cut)) + accentOnly(e.en.slice(cut));
  }
  return pack;
}
const en = (e) => e.en;
const accentOnly = (s) => s.replace(/[aeiouncAEIOUNC]/g, (c) => ACCENTS[c]);
