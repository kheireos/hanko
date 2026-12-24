// Translation fade: turns a script line with vocabulary tokens like
// "[reji]から [okane]を" into HTML drawn according to what the player knows.
// A word you have never met carries a small gloss, unless Haru is translating the
// line anyway. In a solo read (Haru is away) nothing is glossed: only words on your
// own notes are highlighted, and the rest is plain kana.
import { WORDS } from './vocab';
import type { Knowledge, Level } from './knowledge';

export type Segment = { type: 'text'; value: string } | { type: 'tok'; id: string; surface?: string };

const TOKEN = /\[([a-z0-9_]+)(?::([^\]]+))?\]/g;
const HAS_KANJI = /[一-鿿]/;
const HAS_JP = /[぀-ヿ一-鿿]/;
// Particles and the copula never get a note of their own (Haru's どす note covers です);
// they don't stop a line from counting as known. Nor does someone's name: it isn't a reading test.
const GLUE = new Set(['は', 'が', 'を', 'の', 'に', 'へ', 'で', 'と', 'も', 'よ', 'ね', 'か', 'わ', 'です', 'でした']);
const NAME = /^(?!おねえ|おにい|おかあ|おとう|おばあ|おじい)[぀-ヿ]+(さん|ちゃん|はん|さま)$/;

/**
 * Japanese in the line's untagged text other than particles: words the player was never
 * taught (サーモンマヨ, でした). The script writes beginner-style, with spaces between phrases.
 */
export function untaughtWords(text: string): string[] {
  return parseLine(text)
    .flatMap((s) => (s.type === 'text' ? s.value.split(/[\s、。，．！？!?…・「」『』（）()〜→.,:;"]+/) : []))
    .filter((w) => HAS_JP.test(w) && !GLUE.has(w) && !NAME.test(w));
}

export function parseLine(text: string): Segment[] {
  const out: Segment[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index! > last) out.push({ type: 'text', value: text.slice(last, m.index) });
    out.push({ type: 'tok', id: m[1], surface: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
  return out;
}

export function tokenIds(text: string): string[] {
  return parseLine(text).flatMap((s) => (s.type === 'tok' ? [s.id] : []));
}

/** The line as plain Japanese, tokens replaced by their surface or kana. */
export function plainText(text: string): string {
  return parseLine(text)
    .map((s) => (s.type === 'text' ? s.value : s.surface ?? WORDS[s.id]?.kana ?? s.id))
    .join('');
}

export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export interface RenderOptions {
  expose?: boolean; // count this as an exposure for unseen words
  gloss?: boolean; // draw a small English gloss under unseen words (default true)
  solo?: boolean; // reading alone: no glosses; only words on your notes stand out
  read?: boolean; // a curated #read line: a word counts once it has had one right answer
  card?: boolean; // an evidence card: no gloss on a word Haru is going to teach, only on the ones she won't
}

export interface Rendered {
  html: string;
  /** Every token in the line is known and nothing else in it is untaught: Haru's translation is not needed. */
  allKnown: boolean;
  hasTokens: boolean;
}

function surfaceHtml(id: string, surface: string | undefined): string {
  const w = WORDS[id];
  const kana = w ? w.kana : id;
  const shown = surface ?? kana;
  // Kanji are for recognition only, so they always carry furigana.
  if (HAS_KANJI.test(shown)) return `<ruby>${escapeHtml(shown)}<rt>${escapeHtml(kana)}</rt></ruby>`;
  return escapeHtml(shown);
}

// A word is drawn as a box, and a browser will break a line on either side of a box. Japanese never
// starts a line with a closing bracket or a full stop, never ends one with an opening bracket, and
// reads badly with a particle cut off, so those stay with the word.
const LEAD = /[「『（(]+[ぁ-ん]{0,2}$|(?<=^|[\s、。])[ぁ-ん]{1,2}$/;
const CLOSE = '[、。，．！？!?…」』）).,;:]';
const SHORT = '[ぁ-ん]{1,3}(?![ぁ-んァ-ヶー一-鿿])';
const TAIL = new RegExp(`^(?:${SHORT})?${CLOSE}*(?:${SHORT})?${CLOSE}*`);
const TAIL_MARKS = new RegExp(`^${CLOSE}+`);
const LONGEST = 10; // letters kept in one piece: any longer and a narrow phone couldn't fit it

export function renderLine(text: string, k: Knowledge, opts: RenderOptions = {}): Rendered {
  const segs = parseLine(text);
  const glossOn = opts.gloss !== false && !opts.solo;
  let allKnown = true;
  let hasTokens = false;
  const token = (s: Extract<Segment, { type: 'tok' }>) => {
    hasTokens = true;
    const w = WORDS[s.id];
    if (!w) {
      allKnown = false;
      return `<span class="tok missing" title="Unknown vocabulary id">[${escapeHtml(s.id)}]</span>`;
    }
    const level: Level = k.level(s.id);
    if (opts.read ? (k.get(s.id)?.box ?? 0) < 1 : level !== 'known') allKnown = false;
    if (opts.expose && !opts.solo && !k.get(s.id)?.introduced) k.expose(s.id);
    const jp = surfaceHtml(s.id, s.surface);
    const gloss = glossOn && level === 'unseen' && !(opts.card && w.taught) ? `<span class="gloss">${escapeHtml(w.meaning)}</span>` : '';
    const noted = k.get(s.id)?.introduced ? ' noted' : '';
    return `<span class="tok ${level}${noted}" data-id="${s.id}" role="button" tabindex="0"><span class="jp">${jp}</span>${gloss}</span>`;
  };
  const shown = (s: Segment) => (s.type === 'text' ? s.value : s.surface ?? WORDS[s.id]?.kana ?? s.id);
  let html = '';
  let rest = ''; // text not placed yet
  for (let i = 0; i < segs.length; i++) {
    const s = segs[i];
    if (s.type === 'text') {
      rest += s.value;
      continue;
    }
    const lead = rest.match(LEAD)?.[0] ?? '';
    html += escapeHtml(rest.slice(0, rest.length - lead.length));
    rest = '';
    let piece = escapeHtml(lead) + token(s);
    let length = lead.length + shown(s).length;
    let next: Segment | undefined = segs[i + 1];
    for (; next?.type === 'tok'; next = segs[i + 1]) {
      piece += token(next);
      length += shown(next).length;
      i++;
    }
    if (next) {
      let tail = next.value.match(TAIL)?.[0] ?? '';
      if (length + tail.length > LONGEST) tail = next.value.match(TAIL_MARKS)?.[0] ?? '';
      piece += escapeHtml(tail);
      rest = next.value.slice(tail.length);
      i++;
    }
    html += `<span class="nb">${piece}</span>`;
  }
  html += escapeHtml(rest);
  // ‹…› is a translator's aside: what the English on the page means, small beside it (Case 8).
  html = html.replace(/‹([^›]*)›/g, '<small class="beside">$1</small>');
  return { html, allKnown: hasTokens ? allKnown && untaughtWords(text).length === 0 : true, hasTokens };
}
