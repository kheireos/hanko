// Parses one line of Ink output: "SPEAKER: text" plus tags like
// "id:c1.store.004", "en:Haru's translation", "stmt" (a testimony statement)
// and "via" (the line was spoken in Japanese and is given here in Haru's English;
// "via:kirishima" names another interpreter on the badge), or "face:soft" (the photo on the slip, for this line).
// In a translation, ^carets^ mark words it needed that the Japanese does not contain; they
// are drawn in Haru's pen colour, and can be pointed at. ^He:who^ also gives the name the
// script knows it by, so the answer is the same in every language. (Not braces: Ink
// evaluates {…} inside tags.)

export interface Line {
  speaker: string | null; // null = narration
  text: string;
  id?: string;
  en?: string; // Haru's translation of a Japanese line
  stmt: boolean; // a statement in a cross-examination
  via: boolean; // interpreted speech, shown in English
  viaWho?: string; // who interpreted it, when it wasn't Haru
  solo: boolean; // Haru isn't there: no translation, the player reads alone
  face?: string; // which photo of Ollie or Haru is clipped to the slip, instead of the usual one
  sound: boolean; // a lone sound word, set large, like a panel in a manga
  read: boolean; // a "you read that yourself" line: fades once each word has had one right answer
  src?: { text: string; en?: string }; // the English as written, when the line is shown in another language
}

const SPEAKER = /^([A-Z][A-Z_]*):\s*/;

export function parseTags(tags: string[]): Record<string, string | true> {
  const out: Record<string, string | true> = {};
  for (const t of tags) {
    const s = t.trim();
    const i = s.indexOf(':');
    if (i < 0) out[s] = true;
    else out[s.slice(0, i).trim()] = s.slice(i + 1).trim();
  }
  return out;
}

export function parseLine(text: string, tags: string[]): Line {
  const t = parseTags(tags);
  let speaker: string | null = null;
  let body = text.trim();
  const m = body.match(SPEAKER);
  if (m) {
    speaker = m[1];
    body = body.slice(m[0].length);
  }
  return {
    speaker,
    text: body,
    id: typeof t.id === 'string' ? t.id : undefined,
    en: typeof t.en === 'string' ? t.en : undefined,
    stmt: t.stmt === true,
    via: t.via !== undefined,
    viaWho: typeof t.via === 'string' ? t.via : undefined,
    solo: t.solo === true,
    face: typeof t.face === 'string' ? t.face : undefined,
    sound: t.sound === true,
    read: t.read === true,
  };
}

/** The ^supplied^ words of a translation, by the names the script knows them by: "who" for ^He:who^, "you" for ^You^. */
export const suppliedKeys = (en: string): string[] => translationParts(en).filter((p) => p.supplied).map((p) => p.key!);

/** A translation as plain text. */
export const plainTranslation = (en: string): string => translationParts(en).map((p) => p.text).join('');

/** Splits a translation into plain text and ^supplied^ words. */
export function translationParts(en: string): { text: string; supplied: boolean; key?: string }[] {
  const out: { text: string; supplied: boolean; key?: string }[] = [];
  let last = 0;
  for (const m of en.matchAll(/\^([^^:]+)(?::([a-z]+))?\^/g)) {
    if (m.index! > last) out.push({ text: en.slice(last, m.index), supplied: false });
    out.push({ text: m[1], supplied: true, key: m[2] ?? m[1].toLowerCase() });
    last = m.index! + m[0].length;
  }
  if (last < en.length) out.push({ text: en.slice(last), supplied: false });
  return out;
}

/** "@show sakai shock" -> { name: 'show', args: ['sakai', 'shock'], rest: '' } */
export function parseCommand(text: string, positional: number): { name: string; args: string[]; rest: string } {
  const parts = text.replace(/^@/, '').trim().split(/\s+/);
  const name = parts.shift() ?? '';
  const args = parts.slice(0, positional);
  const rest = parts.slice(positional).join(' ');
  return { name, args, rest };
}
