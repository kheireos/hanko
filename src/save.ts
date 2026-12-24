// One versioned save object in localStorage. Bump SAVE_VERSION and add a
// migration whenever the shape changes, so old saves keep working.
import type { KnowledgeData } from './learn/knowledge';
import type { Line } from './story/line';

export const SAVE_VERSION = 2;
const KEY = 'hanko.save';

export interface Settings {
  textSpeed: number; // characters per second; 0 = instant
  textSize: number; // 1 = normal
  translationsAlways: boolean; // show Haru's translation even when every word is known
  musicVolume: number;
  sfxVolume: number;
  /** The recorded Japanese lines and word clips; 0 brings back the typing blips. */
  voiceVolume: number;
  reducedMotion: boolean;
  /** Pages turn by themselves once there has been time to read them. */
  autoTurn?: boolean;
  /** The Notes tab shows every card turned over. */
  notesAllMeanings?: boolean;
  /** The language chosen in Settings; without one, the device's. */
  language?: string;
}

export interface Presentation {
  bg: string | null;
  actor: string | null; // character id on stage
  poses: Record<string, string>; // current pose per character
  grade?: string; // what's written on the note Haru holds up
  music: string | null;
}

export interface Attempt {
  t: number;
  item: string;
  mode: string;
  correct: boolean;
}

export interface SaveData {
  version: number;
  ink: string | null; // Ink state JSON at the last step
  midScene: boolean;
  /** Which story `ink` was made with (the mark of seal/script.ts). Another one: find the line again. */
  story?: number;
  presentation: Presentation;
  knowledge: KnowledgeData;
  settings: Settings;
  log: Attempt[];
  caseN?: number;
  /** Knot to run when the story has ended and the player continues (the next case). */
  resumeKnot?: string | null;
  /** Every written case is closed: the title offers the season again, with your words. */
  finished?: boolean;
  /** The last card of the season is still on screen: a reload brings it back. */
  onEnd?: boolean;
  /** Lines read without Haru's translation (an old count; readOwnIds replaced it). */
  readOwn?: number;
  /** Ids of the lines read without Haru's translation, each counted once. */
  readOwnIds?: string[];
  /** The case file's Log: the last lines shown. */
  talk?: { who: string; text: string; en?: string; faded: boolean; mine?: boolean; by?: string; id?: string }[];
  /** The line on screen: a save made at a question shows it again when it's loaded. */
  line?: Line;
  /** The last question with answers to choose from: a wrong answer brings it back above the rest. */
  question?: { at?: string[]; line: Line };
  /** Wrong answers already paid for, and the testimony tabs pressed and stamped, in the cross-examination under way. */
  tries?: { wrong: string[]; asked: number[]; struck: number[] };
  /** Words already answered in the review on screen: a reload carries on from there. */
  reviewed?: string[];
  /** The cross-examination in progress. */
  cross?: string;
  /** Ids of every line shown, in this game or an earlier one: these can be skipped. */
  readIds?: string[];
  /** Investigation choices already taken, as "caseN|text". */
  seen?: string[];
}

export const defaultSettings = (): Settings => ({
  textSpeed: 50,
  textSize: 1,
  translationsAlways: false,
  musicVolume: 0.5,
  sfxVolume: 0.7,
  voiceVolume: 0.8,
  reducedMotion: typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
});

export const newSave = (): SaveData => ({
  version: SAVE_VERSION,
  ink: null,
  midScene: false,
  presentation: { bg: null, actor: null, poses: {}, music: null },
  knowledge: { items: {}, clockOffset: 0 },
  settings: defaultSettings(),
  log: [],
});

type Migration = (old: any) => any;
export const MIGRATIONS: Record<number, Migration> = {
  // The season was rewritten: the snow case (c7) now comes before the bridge case (c6), and
  // Case 8 was added. A place in the old text no longer exists, so the player starts their
  // case again from its first scene. Their words, settings and answers are kept.
  1: (old) => {
    const n = old.finished ? 8 : resumeCase(old.resumeKnot && !old.midScene ? old.resumeKnot : `c${old.caseN ?? 1}_start`);
    const items: Record<string, any> = {};
    for (const [id, r] of Object.entries<any>(old.knowledge?.items ?? {})) items[id] = r?.caseN === 6 || r?.caseN === 7 ? { ...r, caseN: 13 - r.caseN } : r;
    return {
      ...old,
      version: 2,
      ink: null,
      midScene: false,
      finished: false,
      line: undefined,
      cross: undefined,
      seen: [],
      presentation: { bg: null, actor: null, poses: {}, music: null },
      knowledge: { ...old.knowledge, items },
      caseN: n,
      resumeKnot: old.ink ? KNOTS[n - 1] : null,
    };
  },
};
/** The first knot of each case, in the order version 2 plays them. */
const KNOTS = ['start', 'c2_start', 'c3_start', 'c4_start', 'c5_start', 'c7_start', 'c6_start', 'c8_start'];
/** Old cases 6 and 7 both go to the new sixth case: neither player has seen it in its new place. */
const resumeCase = (knot: string) => Math.min(6, Number(knot.match(/^c(\d)_/)?.[1] ?? 1));

export function migrate(raw: any): SaveData | null {
  if (!raw || typeof raw.version !== 'number') return null;
  let data = raw;
  while (data.version < SAVE_VERSION) {
    const m = MIGRATIONS[data.version];
    if (!m) return null;
    data = m(data);
  }
  if (data.version > SAVE_VERSION) return null;
  const base = newSave();
  return { ...base, ...data, settings: { ...base.settings, ...data.settings }, presentation: { ...base.presentation, ...data.presentation } };
}

export function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? migrate(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function writeSave(data: SaveData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full or blocked: keep playing */
  }
}

export function clearSave() {
  localStorage.removeItem(KEY);
}
