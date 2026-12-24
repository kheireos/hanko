// What a save seal needs to know about the story as it's written today: its lines, its texts and
// its countable places, each in a fixed order, so a seal can say "text number 812" instead of
// carrying the words. All of it is only good for the very story it was made with, which `mark` tells.
import { Story } from 'inkjs';
import { parseLine, type Line } from '../story/line';

export interface Script {
  json: unknown;
  /** A number that changes when lines are added, moved or cut, but not when a typo is put right. */
  mark: number;
  lines: string[];
  /** Lines with a translation: the only ones that can be read without it. */
  japanese: Set<string>;
  texts: string[];
  /** Paths of everything the story keeps count of visiting. */
  counted: string[];
  /** The pieces Ink puts in its output for a line, and what follows them. */
  output(id: string): string[] | null;
  line(id: string): Line | null;
}

let last: Script | null = null;

export function readScript(json: unknown): Script {
  if (last && last.json === json) return last;
  const lines: string[] = [];
  const japanese = new Set<string>();
  const texts = new Set<string>();
  const outputs = new Map<string, string[]>();
  let mark = 2166136261;
  const note = (s: string) => {
    for (let i = 0; i < s.length; i++) mark = Math.imul(mark ^ s.charCodeAt(i), 16777619) >>> 0;
  };
  const walk = (node: unknown) => {
    if (Array.isArray(node)) {
      let run: string[] = [];
      let id = '';
      for (const x of node) {
        if (typeof x === 'string') {
          const said = x.startsWith('^');
          if (said) texts.add(x.slice(1));
          note(said && !/^\^(id:|@)/.test(x) ? '^' : x);
          run.push(x);
          const m = /^\^id:(\S+)/.exec(x);
          if (m) lines.push((id = m[1]));
          if (id && x.startsWith('^en:')) japanese.add(id);
          if (x === '\n') {
            if (id) outputs.set(id, run);
            run = [];
            id = '';
          }
        } else {
          run = [];
          id = '';
          walk(x);
        }
      }
      note(']');
    } else if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        note(k);
        walk(v);
      }
    } else note(String(node));
  };
  walk((json as { root: unknown }).root);

  const counted: string[] = [];
  const visit = (c: any) => {
    if (c.visitsShouldBeCounted && c.path.toString()) counted.push(c.path.toString());
    for (const x of [...c.content, ...(c.namedOnlyContent?.values() ?? [])]) if (x?.content && x.namedContent) visit(x);
  };
  visit((new Story(json as any) as any).mainContentContainer);

  const line = (id: string): Line | null => {
    const out = outputs.get(id);
    if (!out) return null;
    let body = '';
    const tags: string[] = [];
    let tag: string | null = null;
    for (const x of out) {
      if (x === '#') tag = '';
      else if (x === '/#') {
        tags.push((tag ?? '').trim());
        tag = null;
      } else if (x.startsWith('^')) {
        if (tag === null) body += x.slice(1);
        else tag += x.slice(1);
      }
    }
    return parseLine(body, tags);
  };
  const script: Script = { json, mark: mark & 0xffffff, lines, japanese, texts: [...texts], counted, output: (id) => outputs.get(id) ?? null, line };
  last = script;
  return script;
}
