// Other languages: everything the player reads can be collected, and a translation can't break a puzzle.
import { beforeAll, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compileInk, readStory } from '../scripts/ink-compile.mjs';
import { accent, audit, checkEntry, collect, languages } from '../scripts/lang-lib.mjs';
import { parseLine, plainTranslation, suppliedKeys } from '../src/story/line';
import { renderLine } from '../src/learn/render';
import { Knowledge } from '../src/learn/knowledge';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const all = collect(root);
const entries = new Map(Object.values(all.parts).flat().map((e) => [e.key, e]));
const { source } = readStory(`${root}/src/story/story.ink`);
const notes = JSON.parse(readFileSync(`${root}/lang/notes.json`, 'utf8')) as Record<string, string>;
const hasWords = (s: string) => /[A-Za-z]{2}/.test(s.replace(/\[[a-z0-9_]+(?::[^\]]+)?\]/g, ''));

/** Walks the compiled story as the game will: lines with their tags, stage directions, and quoted strings. */
function compiled() {
  const lines: { text: string; tags: string[] }[] = [];
  const strings: string[] = [];
  const visit = (node: any) => {
    if (Array.isArray(node)) {
      let text = '';
      let tags: string[] = [];
      let mode: 'text' | 'tag' | 'str' = 'text';
      let buf = '';
      const flush = () => {
        if (text.trim()) lines.push({ text: text.trim(), tags });
        text = '';
        tags = [];
      };
      for (const x of node) {
        if (x === 'str') ((mode = 'str'), (buf = ''));
        else if (x === '/str') ((mode = 'text'), strings.push(buf));
        else if (x === '#') ((mode = 'tag'), (buf = ''));
        else if (x === '/#') ((mode = 'text'), tags.push(buf.trim()));
        else if (x === '\n') flush();
        else if (typeof x === 'string' && x.startsWith('^')) {
          if (mode === 'text') text += x.slice(1);
          else buf += x.slice(1);
        } else if (x && typeof x === 'object') visit(x);
      }
      flush();
    } else if (node && typeof node === 'object') Object.values(node).forEach(visit);
  };
  visit((compileInk(source).json as any).root);
  return { lines, strings };
}

describe('collecting the English', () => {
  const { lines, strings } = compiled();

  it('finds nothing it cannot read', () => expect(all.problems).toEqual([]));

  it('has every line of the story, as the game will show it', () => {
    let n = 0;
    for (const { text, tags } of lines) {
      if (text.startsWith('@')) continue;
      const line = parseLine(text, tags);
      if (!line.id) continue;
      n++;
      if (hasWords(line.text) || notes[line.id]) expect(entries.get(line.id)?.en, line.id).toBe(line.text);
      else expect(entries.has(line.id), `${line.id} has nothing to translate`).toBe(false);
      if (line.en) expect(entries.get(`${line.id}/en`)?.en, `${line.id}/en`).toBe(line.en.replace(/(\^[^^:]+):[a-z]+\^/g, '$1^'));
    }
    expect(n).toBeGreaterThan(2200);
  });

  it('has every title card and testimony', () => {
    const stage = lines.map((l) => l.text).filter((x) => /^@(card|cross)\s/.test(x));
    expect(stage.length).toBeGreaterThan(70);
    for (const x of stage) expect(entries.has(x.replace(/^@(\w+)\s+/, '$1:')), x).toBe(true);
  });

  it('has every choice and objective', () => {
    // A string in the script that isn't one word is something the player reads.
    const read = strings.filter((s) => hasWords(s) && !/^@?[\w,.]*$/.test(s));
    expect(read.length).toBeGreaterThan(80);
    for (const s of read) expect(entries.has(`choice:${s}`) || entries.has(`goal:${s}`), s).toBe(true);
  });

  it('never hides two texts behind one id', () => {
    const inline = source.split('\n').filter((l) => /#\s*id:/.test(l) && /\{/.test(l.split('#')[0]));
    expect(inline).toEqual([]);
  });

  it('leaves no English on the screens outside t()', () => {
    // Text between tags, or in an aria-label, inside the code's HTML.
    const names = /^(HANKO!|HAN|KO|VOICEVOX|No)$/;
    for (const f of ['panels', 'court', 'casefile', 'learning', 'dialogue']) {
      const code = readFileSync(`${root}/src/ui/${f}.ts`, 'utf8').replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
      const bare = code.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
      const found = [...bare.matchAll(/<\w+[^<>]*>\s*([A-Z][a-z]+[^<>${}]*)</g), ...bare.matchAll(/aria-label="([A-Za-z][^"$]*)"/g)].map((m) => m[1].trim()).filter((s) => !names.test(s) && !/Dev: |[;=(]/.test(s));
      expect(found, f).toEqual([]);
    }
  });
});

describe('what a translation must keep', () => {
  it('accepts a good one', () => {
    expect(checkEntry('c1.x2.s3/en', '^He^ was taking money out of the register.', '^Él^ estaba sacando dinero de la caja.')).toEqual([]);
    expect(checkEntry('c1.x2.030', '(Read my translation of this one.)', '(Lee mi traducción.)')).toEqual([]);
  });
  it('refuses one that breaks the game', () => {
    expect(checkEntry('c1.x2.s3/en', '^He^ was taking money.', 'Estaba sacando dinero.')).toHaveLength(1);
    expect(checkEntry('x', 'Not [gomennasai]!', '¡Eso no!')).toHaveLength(1);
    expect(checkEntry('x', 'A voice: 「ほんまだ！」', 'Una voz: 「ほんま！」')).toHaveLength(1);
    expect(checkEntry('ui:{n} of {max}', '{n} of {max}', '{n}')).toHaveLength(1);
    expect(checkEntry('x', '(A whisper.)', 'Un susurro.')).toHaveLength(1);
    expect(checkEntry('card:14 June / Kumo Mart', '14 June / Kumo Mart', '14 de junio, Kumo Mart')).toHaveLength(1);
  });
  it('refuses a label too long for its box, and English fits its own limits', () => {
    expect(checkEntry('ui:Skip', 'Skip', 'Saltar', { most: 7 })).toEqual([]);
    expect(checkEntry('ui:Skip', 'Skip', 'Überspringen', { most: 7 })).toHaveLength(1);
    expect(checkEntry('cross:What I saw (Mrs. Sakai)', 'What I saw (Mrs. Sakai)', 'Lo que vi (la señora Sakai)', { most: 10 })).toEqual([]);
    const limited = [...entries.values()].filter((e) => /at most \d+ letters/i.test(e.note ?? ''));
    expect(limited.length).toBeGreaterThan(50);
    for (const e of limited) expect(checkEntry(e.key, e.en, e.en, { most: Number(e.note!.match(/at most (\d+) letters/i)![1]) }), e.key).toEqual([]);
  });
  it('the test language passes its own checks', () => {
    for (const [key, e] of entries) if (!/^(card|cross):/.test(key)) expect(checkEntry(key, e.en, accent(e.en)), key).toEqual([]);
  });
  it('every language marked ready is complete', () => {
    for (const l of languages(root).filter((x) => x.ready)) {
      const r = audit(root, l.code, all);
      expect({ missing: r.missing, stale: r.stale, wrong: r.wrong }, l.code).toEqual({ missing: [], stale: [], wrong: [] });
    }
  });
});

describe('the words Haru supplies', () => {
  it('answer to their name in the script', () => {
    expect(suppliedKeys('^He:who^ was taking money.')).toEqual(['who']);
    expect(suppliedKeys("^You^ aren't ready yet.")).toEqual(['you']);
    expect(plainTranslation('^He:who^ was taking money.')).toBe('He was taking money.');
  });
  it('are never asked for by an English word', () => {
    const roles = new Set([...source.matchAll(/\^[^^:]+:([a-z]+)\^/g)].map((m) => m[1]));
    expect([...roles].sort()).toEqual(['what', 'who']);
    const asked = new Set([...source.matchAll(/pointed == "([a-z_]+)"/g)].map((m) => m[1]));
    for (const w of ['he', 'she', 'someone', 'thing', 'things', 'you', 'we', 'them']) expect(asked.has(w), w).toBe(false);
  });
});

describe('a language on screen', () => {
  let lang: typeof import('../src/lang/lang');
  beforeAll(async () => {
    (globalThis as any).document = { documentElement: {}, querySelectorAll: () => [] };
    lang = await import('../src/lang/lang');
    await lang.setLanguage('test');
  });
  it('changes the words and keeps the answers', () => {
    const line = parseLine('SAKAI: [reji]から [okane]を とって いました。', ['stmt', 'id:c1.x2.s3', 'en:^He:who^ was taking money out of the register.']);
    const shown = lang.localize(line);
    expect(shown.text).toBe(line.text);
    expect(shown.en).toContain('^Hê^');
    expect(suppliedKeys(shown.src!.en!)).toEqual(['who']);
    expect(lang.localize(shown)).toBe(shown); // once is enough
  });
  it('keeps the script\'s own name for a choice', () => {
    expect(lang.choiceText('Look: The register')).toMatch(/^Thê rêgïstêr/);
    expect(lang.choiceText('まいりました')).toBe('まいりました');
    expect(lang.t('Case {n}: {title}', { n: 3, title: 'X' })).toMatch(/^Çásê 3: X/);
  });
  it('falls back to the device\'s language, then to English', () => {
    expect(lang.preferred(['xx-YY', 'en-GB'])).toBe('en');
    expect(lang.preferred([])).toBe('en');
  });
  it('shows a translator\'s aside small', () => {
    const k = new Knowledge({ items: {}, clockOffset: 0 });
    expect(renderLine('"I\'m sorry..." ‹Lo siento›', k).html).toContain('<small class="beside">Lo siento</small>');
  });
});
