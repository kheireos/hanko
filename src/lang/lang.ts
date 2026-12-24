// The player's language. English is written in the scripts, the data files and the code, and is
// the key to everything else: a language pack (lang/<code>/, see scripts/lang-lib.mjs) holds what
// each text becomes. Anything a pack lacks stays in English. The Japanese never changes, nor do
// its recordings, and the puzzles answer to the English word whatever the player sees.
import { LANGUAGES, load } from 'virtual:languages';
import { WORDS } from '../learn/vocab';
import { CASES, EVIDENCE, PROFILES } from '../cases';
import { SPEAKERS } from '../speakers';
import { escapeHtml } from '../learn/render';
import type { Line } from '../story/line';

export { LANGUAGES };

let code = 'en';
let pack: Record<string, string> = {};

/** The language on screen: "en", "es"… */
export const language = () => code;

/** For lang attributes. The test language is accented English. */
export const htmlLang = () => (code === 'test' ? 'en' : code);

/** The best match for what the device asks for, or English. */
export function preferred(wanted: readonly string[]): string {
  for (const w of wanted) {
    const exact = LANGUAGES.find((l) => l.code.toLowerCase() === w.toLowerCase());
    const near = LANGUAGES.find((l) => l.code.split('-')[0] === w.toLowerCase().split('-')[0]);
    const hit = exact ?? near;
    if (hit) return hit.code;
  }
  return 'en';
}

/** Loads a language and puts it into the data tables. Once, before anything is drawn: changing it reloads the page. */
export async function setLanguage(want: string): Promise<void> {
  if (want !== 'en' && load[want]) {
    try {
      pack = (await load[want]()).default;
      code = want;
    } catch (err) {
      console.warn('Language not loaded', want, err); // offline: English is always there
    }
  }
  document.documentElement.lang = htmlLang();
  if (code === 'en') return;
  const put = <T extends object>(row: T, field: keyof T & string, key: string) => {
    if (pack[key]) (row as Record<string, unknown>)[field] = pack[key];
  };
  for (const w of Object.values(WORDS)) {
    put(w, 'meaning', `word.${w.id}.meaning`);
    put(w, 'note', `word.${w.id}.note`);
  }
  for (const [id, s] of Object.entries(SPEAKERS)) put(s, 'name', `name.${id}`);
  for (const c of Object.values(CASES)) {
    put(c, 'title', `case.${c.id}.title`);
    put(c, 'then', `case.${c.id}.then`);
  }
  for (const [kind, all] of [['ev', EVIDENCE], ['who', PROFILES]] as const)
    for (const x of Object.values(all)) {
      put(x, 'name', `${kind}.${x.id}.name`);
      put(x, 'desc', `${kind}.${x.id}.desc`);
      const own = (x as { inCase?: Record<number, string> }).inCase;
      for (const n of Object.keys(own ?? {})) if (pack[`${kind}.${x.id}.desc.${n}`]) own![Number(n)] = pack[`${kind}.${x.id}.desc.${n}`];
    }
  // The words written straight into index.html.
  document.querySelectorAll('[aria-label]').forEach((el) => el.setAttribute('aria-label', ui(el.getAttribute('aria-label')!)));
  document.querySelectorAll('[data-t]').forEach((el) => (el.innerHTML = ui(el.innerHTML.trim())));
}

const ui = (source: string) => pack[`ui:${source}`] ?? source;

/**
 * A text of the screens, in the player's language: t('Case {n}', { n: 3 }). The English is written
 * in place, as a plain string, so scripts/lang.mjs can find it.
 */
export function t(source: string, vars: Record<string, string | number> = {}): string {
  return ui(source).replace(/\{(\w+)\}/g, (all, name) => (name in vars ? String(vars[name]) : all));
}

/** The same, safe to put into HTML or an attribute. */
export const tx = (source: string, vars: Record<string, string | number> = {}) => escapeHtml(t(source, vars));

/** Texts the story hands over whole. The English stays the key, for the script and for saves. */
export const storyText = (kind: 'goal' | 'card' | 'cross', source: string): string => pack[`${kind}:${source}`] ?? source;

/** A choice as its button shows it, without "Look:", "Talk:" or "Move:". */
export const choiceText = (source: string): string => pack[`choice:${source}`] ?? source.replace(/^(Look|Talk|Move):\s*/, '');

/** A line of the story in the player's language. The line as written is kept in `src`. */
export function localize(line: Line): Line {
  if (code === 'en' || line.src || !line.id) return line;
  return { ...line, text: pack[line.id] ?? line.text, en: line.en && (pack[`${line.id}/en`] ?? line.en), src: { text: line.text, en: line.en } };
}
