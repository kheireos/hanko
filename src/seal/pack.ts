// A save, small enough to be stamped on a wallpaper, and back. First comes what any version of the
// game understands: the case, the chapter, the words, the settings. Then what only holds for the
// story as it is today: which lines were read, and the exact line the player is on.
import { Story } from 'inkjs';
import { INTERVALS_MS, type ItemRecord } from '../learn/knowledge';
import { newSave, type SaveData, type Settings } from '../save';
import { flag, num, pick, picks, Reader, small, text, Writer, type Io } from './coder';
import IDS from './ids.json';
import type { Script } from './script';

/** Raise it when the order of things below changes, and keep reading the old one. */
const FORMAT = 1;
const EPOCH = Date.UTC(2026, 0, 1);
const TEN_MINUTES = 600_000;

export class NewerCopy extends Error {}

export interface Copy {
  save: SaveData;
  /** When the picture was made. */
  made: number;
  /** False when the story has changed since, and the player starts the chapter again. */
  exact: boolean;
}

type Ink = { variablesState: Record<string, any>; flows: Record<string, any>; visitCounts: Record<string, number>; turnIdx: number; [k: string]: any };

/** What a place in the story looks like in Ink's own notes. The packer has read this much of them before it starts. */
const SAMPLE = (() => {
  const at = (k: string, i: number) => `${k}.${i}`;
  const choices = (k: string, names: string[]) => {
    const threads = names.map((_, i) => `"${40 + i}":{"callstack":[{"cPath":"${k}","idx":${24 + i * 6},"exp":false,"type":0}],"threadIndex":${40 + i},"previousContentObject":"${at(k, 23 + i * 6)}"}`);
    const list = names.map((c, i) => `{"text":"${c}","index":0,"originalChoicePath":"${at(k, 24 + i * 6)}","originalThreadIndex":${40 + i},"targetPath":"${k}.c-${i}","isInvisibleDefault":false}`);
    return `"choiceThreads":{${threads.join(',')}},"currentChoices":[${list.join(',')}]`;
  };
  const head = (k: string, i: number) => `{"DEFAULT_FLOW":{"callstack":{"threads":[{"callstack":[{"cPath":"${k}","idx":${i},"exp":false,"type":0}],"threadIndex":39,"previousContentObject":"${at(k, i - 1)}"}],"threadCounter":45},`;
  const open = `{"DEFAULT_FLOW":{"callstack":{"threads":[{"callstack":[{"exp":false,"type":0}],"threadIndex":45,"previousContentObject":"${at('c2_x2.st.0', 54)}"}],"threadCounter":45},`;
  return [
    `${open}${choices('c2_x2.st.0', ['@prev', '@next', '@press', '@present', '@point', '@hint'])}}}`,
    `${open}${choices('c3_inn.hub.0', ['Look: The ', 'Look: The ', 'Talk: ', 'Move: The '])}}}`,
    `${head('c4_store.0', 12)}"currentChoices":[]}}`,
    `${head('c5_x1.st.0.c-2', 30)}"currentChoices":[]}}`,
  ].join('');
})();

/** One of the story's own texts, or any other. */
const phrase = (io: Io, ctx: string, s: Script, v?: string | null): string | null => {
  if (!flag(io, `${ctx}?`, v != null)) return null;
  const at = v == null ? -1 : s.texts.indexOf(v);
  if (flag(io, 'phrase:own', at < 0)) return text(io, v ?? '');
  return s.texts[num(io, ctx, 14, Math.max(0, at))] ?? '';
};

const steps = (io: Io, ctx: string, v: number, unit: number, bits = 5) => Math.round(num(io, ctx, bits, Math.round(v / unit)) * unit * 100) / 100;

function settings(io: Io, v: Settings): Settings {
  const s = { ...v };
  s.textSpeed = steps(io, 'speed', v.textSpeed, 5);
  s.textSize = steps(io, 'size', v.textSize, 0.05);
  for (const k of ['musicVolume', 'sfxVolume', 'voiceVolume'] as const) s[k] = steps(io, k, v[k], 0.05);
  for (const k of ['translationsAlways', 'reducedMotion', 'autoTurn', 'notesAllMeanings'] as const) s[k] = flag(io, k, v[k]);
  if (flag(io, 'language?', !!v.language)) s.language = text(io, v.language ?? '');
  else delete s.language;
  return s;
}

const caps = (n: number, max: number) => Math.min(max, Math.max(0, Math.round(n)));

/** One word on the player's notes. Times are told from when the picture was made. */
function word(io: Io, made: number, r?: ItemRecord): ItemRecord | undefined {
  if (!flag(io, 'word', !!r && (r.introduced || r.exposures > 0))) return undefined;
  const introduced = flag(io, 'taught', r?.introduced);
  const out: ItemRecord = { introduced, box: 0, due: made, correct: 0, wrong: 0, exposures: 0, lastSeen: made };
  out.exposures = num(io, 'exposures', 2, caps(r?.exposures ?? 0, 3));
  if (!introduced) return { ...out, due: 0 };
  out.box = num(io, 'box', 3, caps(r?.box ?? 0, INTERVALS_MS.length - 1));
  // Rounded up, and never further off than the box allows.
  const wait = caps(Math.ceil(((r?.due ?? 0) - made) / TEN_MINUTES), Math.ceil(INTERVALS_MS[out.box] / TEN_MINUTES));
  if (flag(io, `waits${out.box}`, wait > 0)) out.due = made + num(io, 'due', 12, wait) * TEN_MINUTES;
  out.correct = num(io, 'right', 4, caps(r?.correct ?? 0, 15));
  out.wrong = num(io, 'wrong', 3, caps(r?.wrong ?? 0, 7));
  if (flag(io, 'case?', r?.caseN !== undefined)) out.caseN = num(io, 'case', 4, caps(r?.caseN ?? 0, 15));
  return out;
}

const LISTS = { evidence: IDS.evidence, profiles: IDS.people } as Record<string, string[]>;
/** Variables whose texts are the story's own: only written when the story is sure to be the same. */
const WORDY = ['objective', 'presented', 'pointed'];

/** Ink's variables, in Ink's own notation. It leaves out the ones nobody has changed. */
function variables(io: Io, v: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {};
  for (const name of IDS.vars) {
    if (WORDY.includes(name)) continue;
    const x = v[name];
    if (!flag(io, 'set', x !== undefined)) continue;
    if (LISTS[name]) out[name] = `^${picks(io, name, LISTS[name], String(x ?? '^').slice(1).split(',').filter(Boolean)).join(',')}`;
    else if (name === 'checkpoint') out[name] = { '^->': pick(io, 'knot', IDS.knots, x?.['^->']) };
    else if (flag(io, 'yesno', typeof x === 'boolean')) out[name] = flag(io, 'yes', x);
    else {
      const below = flag(io, 'below', x < 0);
      const n = small(io, 'number', Math.abs(x ?? 0));
      out[name] = below ? -n : n;
    }
  }
  return out;
}

/** The whole save, written or read. */
function exchange(io: Io, script: Script, from: SaveData | null, madeAt: number, { exact: wantExact = true, closed = false }: PackOptions = {}): Copy {
  const v = from ?? newSave();
  const save = newSave();
  const format = num(io, 'format', 4, FORMAT);
  const known = Object.values(IDS).reduce((n, l) => n + l.length, 0);
  if (format > FORMAT || num(io, 'known', 12, known) > known) throw new NewerCopy();
  const made = EPOCH + num(io, 'made', 24, caps((madeAt - EPOCH) / 60_000, 2 ** 24 - 1)) * 60_000;
  const was: Ink | null = v.ink ? JSON.parse(v.ink) : null;

  // Where: between two cases, or in a chapter of one.
  save.caseN = num(io, 'caseN', 4, v.caseN ?? 1);
  save.finished = flag(io, 'finished', v.finished);
  const vars = variables(io, was?.variablesState ?? {});
  const mid = flag(io, 'mid', !!v.midScene && !v.finished && !closed);
  save.resumeKnot = mid ? vars.checkpoint?.['^->'] ?? 'start' : pick(io, 'knot', IDS.knots, v.resumeKnot);

  const p = v.presentation;
  if (mid) {
    const poses = picks(io, 'pose', IDS.poses, Object.entries(p.poses).map(([a, b]) => `${a}.${b}`).filter((x) => IDS.poses.includes(x)));
    save.presentation = {
      bg: pick(io, 'bg', IDS.places, p.bg),
      music: pick(io, 'music', IDS.music, p.music),
      actor: null,
      poses: Object.fromEntries(poses.map((x) => x.split('.') as [string, string])),
    };
    // Whoever is on stage has a pose, or the plain one.
    save.presentation.actor = pick(io, 'pose', IDS.poses, p.actor ? `${p.actor}.normal` : null)?.split('.')[0] ?? null;
    if (flag(io, 'grade?', !!p.grade)) save.presentation.grade = text(io, p.grade ?? '');
  }

  save.settings = settings(io, v.settings);
  for (const id of IDS.words) {
    const r = v.knowledge.items[id];
    const got = word(io, made, r && { ...r, due: r.due - v.knowledge.clockOffset });
    if (got) save.knowledge.items[id] = got;
  }

  // From here on, only for the same story.
  const mark = num(io, 'mark', 24, script.mark);
  let exact = false;
  let full: Ink | null = null;
  if (mark === script.mark) {
    const read = new Set(v.readIds);
    const own = new Set(v.readOwnIds);
    save.readIds = [];
    save.readOwnIds = [];
    let a = 0;
    let b = 0;
    let o = 0;
    for (const id of script.lines) {
      const r = io.bit(`read${a}${b}`, read.has(id));
      b = a;
      a = r;
      if (!r) continue;
      save.readIds.push(id);
      if (script.japanese.has(id) && (o = io.bit(`own${o}`, own.has(id)))) save.readOwnIds.push(id);
    }
    if (flag(io, 'exact', mid && wantExact)) {
      full = place(io, script, was!);
      Object.assign(vars, full.variablesState);
      full.variablesState = vars;
      const line = pick14(io, 'line', script.lines, v.line?.id);
      if (line) save.line = script.line(line) ?? undefined;
      save.cross = phrase(io, 'cross', script, v.cross)?.trim() || undefined;
      const here = `${save.caseN}|`;
      const seen = (v.seen ?? []).filter((x) => x.startsWith(here));
      const n = small(io, 'seen#', seen.length);
      save.seen = Array.from({ length: n }, (_, i) => here + phrase(io, 'seen', script, seen[i]?.slice(here.length)));
      exact = true;
    }
  } else save.readOwnIds = [];

  // Ink's notes, made whole again: a fresh story with these variables, or the very place.
  const ink: Ink = JSON.parse(new Story(script.json as any).state.ToJson());
  save.ink = JSON.stringify({ ...ink, ...full, variablesState: vars });
  save.midScene = exact;
  if (exact) save.story = script.mark;
  if (exact) save.resumeKnot = null;
  return { save, made, exact: exact || !mid };
}

const pick14 = (io: Io, ctx: string, list: string[], v?: string) => {
  const at = v ? list.indexOf(v) : -1;
  return flag(io, `${ctx}?`, at >= 0) ? list[num(io, ctx, 14, Math.max(0, at))] ?? null : null;
};

/** The exact place in the story: where Ink stands, what it has counted, and the words on screen. */
function place(io: Io, script: Script, was: Ink): Ink {
  const variablesState: Record<string, any> = {};
  for (const name of WORDY) {
    const got = phrase(io, name, script, was?.variablesState[name]?.slice(1));
    if (got !== null) variablesState[name] = `^${got}`;
  }
  const visitCounts: Record<string, number> = {};
  let prev = 0;
  for (const path of script.counted) {
    const n = was?.visitCounts[path] ?? 0;
    if (!(prev = io.bit(`been${prev}`, n > 0))) continue;
    visitCounts[path] = 1 + small(io, 'times', n - 1);
  }
  if (io.writing) {
    const lost = Object.keys(was.visitCounts).filter((k) => !script.counted.includes(k));
    if (lost.length) throw new RangeError(`uncounted place ${lost[0]}`);
    if (was.evalStack.length || Object.keys(was.flows).join() !== 'DEFAULT_FLOW') throw new RangeError('in the middle of a sum');
  }
  // What Ink last wrote is nearly always one whole line, which the story can say again.
  const flow = was?.flows.DEFAULT_FLOW;
  const out: string[] = flow?.outputStream ?? [];
  const id = out.map((x) => /^\^id:(\S+)/.exec(x)?.[1]).find(Boolean);
  const same = !!id && JSON.stringify(script.output(id)) === JSON.stringify(out);
  let stream: string[] = [];
  if (flag(io, 'output', out.length > 0)) {
    if (flag(io, 'output:line', same)) stream = script.output(script.lines[num(io, 'line', 14, same ? script.lines.indexOf(id!) : 0)]) ?? [];
    else stream = JSON.parse(text(io, JSON.stringify(out)));
  }
  const flows = JSON.parse(text(io, flow ? JSON.stringify({ DEFAULT_FLOW: { ...flow, outputStream: undefined } }) : ''));
  flows.DEFAULT_FLOW.outputStream = stream;
  return {
    flows,
    variablesState,
    visitCounts,
    turnIdx: num(io, 'turn', 16, caps((was?.turnIdx ?? 0) + 1, 65535)) - 1,
    turnIndices: {}, // the story never asks how long ago something was
    storySeed: num(io, 'seed', 7, was?.storySeed ?? 0),
  };
}

export interface PackOptions {
  /** With the very line, and not only the chapter. */
  exact?: boolean;
  /** The case is over, and its end card is up: the copy starts the next one. */
  closed?: boolean;
}

/** The save as bytes. */
export function pack(save: SaveData, script: Script, made: number, opts: PackOptions = {}): Uint8Array {
  const io = new Writer();
  io.prime(SAMPLE);
  exchange(io, script, save, made, opts);
  return io.finish();
}

/** The save back from its bytes. Throws NewerCopy for one from a later version of the game. */
export function unpack(bytes: Uint8Array, script: Script): Copy {
  const io = new Reader(bytes);
  io.prime(SAMPLE);
  return exchange(io, script, null, 0);
}
