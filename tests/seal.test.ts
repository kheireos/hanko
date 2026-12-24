import { beforeAll, describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { Story } from 'inkjs';
import { compileInk } from '../scripts/ink-compile.mjs';
// @ts-expect-error a plain script, without types
import { grow } from '../scripts/seal-ids.mjs';
import { CASES } from '../src/cases';
import { INTERVALS_MS } from '../src/learn/knowledge';
import { WORDS } from '../src/learn/vocab';
import { newSave, type SaveData } from '../src/save';
import { parseCommand, parseLine } from '../src/story/line';
import { carve, decipher, EDGE, FRAME, roomOn, SIZES } from '../src/seal/cells';
import { findSeal, type Picture } from '../src/seal/find';
import { pack, unpack, NewerCopy } from '../src/seal/pack';
import { protect, repair } from '../src/seal/repair';
import { readScript, type Script } from '../src/seal/script';
import { player, ROUTE8, SEASON, solver, source } from './play';

/** Every fortieth step, from the first. All of them take a minute: SEAL_STRIDE=1. */
const STRIDE = Number(process.env.SEAL_STRIDE ?? 40);
const FROM = Number(process.env.SEAL_FROM ?? 0);
const NOW = Date.UTC(2026, 11, 22, 21, 40);
let script: Script;
const saves: SaveData[] = [];

/** The save the game would have on disk before each step of a whole season. */
beforeAll(() => {
  const json = compileInk(source).json as Record<string, unknown>;
  script = readScript(json);
  const p = player(json);
  const save = newSave();
  save.settings = { ...save.settings, textSpeed: 60, textSize: 1.15, musicVolume: 0.35, translationsAlways: true, autoTurn: true };
  const read = new Set<string>();
  const own = new Set<string>();
  let n = 0;
  p.watch = (story, seen) => {
    const got = seen[seen.length - 1];
    if (got) {
      const line = parseLine(got.text, got.tags);
      if (got.text.startsWith('@')) {
        const { name, args, rest } = parseCommand(got.text, /^@(cross|card)/.test(got.text) ? 0 : 3);
        const s = save.presentation;
        if (name === 'bg') s.bg = args[0] === 'none' ? null : args[0];
        if (name === 'music') s.music = args[0] === 'none' ? null : args[0];
        if (name === 'show' || name === 'pose') s.poses[args[0]] = args[1] ?? s.poses[args[0]] ?? 'normal';
        if (name === 'show') s.actor = args[0];
        if (name === 'hide') s.actor = null;
        if (args[0] === 'haru' && args[2]) s.grade = args[2];
        if (name === 'cross') save.cross = rest;
        if (name === 'endcross') save.cross = undefined;
        if (name === 'teach') save.knowledge.items[args[0]] = { introduced: true, box: n % 5, due: NOW + ((n * 7919) % 90) * 60_000, correct: n % 9, wrong: n % 3, exposures: 5, lastSeen: NOW, caseN: save.caseN };
      } else {
        save.line = line;
        if (line.id) read.add(line.id);
        if (line.id && line.en && n % 5 === 0) own.add(line.id);
      }
    }
    save.caseN = Number(story.variablesState.$('case_n'));
    if (!story.canContinue && story.currentChoices.some((c: { text: string }) => c.text.startsWith('Look:')) && n % 3 === 0) save.seen = [...new Set([...(save.seen ?? []), `${save.caseN}|${story.currentChoices[0].text}`])];
    save.ink = story.state.ToJson();
    save.midScene = true;
    save.readIds = [...read];
    save.readOwnIds = [...own];
    n++;
    saves.push(structuredClone(save));
  };
  for (const k of SEASON) p.run(k, k === 'c8_start' ? solver([], undefined, ROUTE8) : solver());
}, 30_000);

/** Ink's notes without what the game never reads. */
const place = (ink: string) => ({ ...JSON.parse(ink), turnIndices: 0, previousRandom: 0, storySeed: 0 });

describe('a save on a seal', () => {
  it('comes back as it was, from every step of the season', () => {
    const sizes: number[] = [];
    let lines = 0;
    for (const s of saves.filter((_, i) => i % STRIDE === FROM)) {
      const bytes = pack(s, script, NOW);
      sizes.push(bytes.length);
      const { save, made, exact } = unpack(bytes, script);
      expect(made).toBe(NOW);
      expect(exact).toBe(true);
      expect(place(save.ink!)).toEqual(place(s.ink!));
      expect(save.midScene).toBe(true);
      expect(save.caseN).toBe(s.caseN);
      expect(save.settings).toEqual({ ...s.settings, reducedMotion: false, notesAllMeanings: false });
      expect(save.presentation).toEqual(s.presentation);
      expect(save.cross).toBe(s.cross);
      expect(save.readIds!.slice().sort()).toEqual(s.readIds!.slice().sort());
      expect(save.readOwnIds!.slice().sort()).toEqual(s.readOwnIds!.slice().sort());
      expect(save.seen).toEqual((s.seen ?? []).filter((x) => x.startsWith(`${s.caseN}|`)));
      for (const [id, r] of Object.entries(s.knowledge.items)) {
        const got = save.knowledge.items[id];
        expect(got).toMatchObject({ introduced: true, box: r.box, correct: r.correct, wrong: r.wrong, caseN: r.caseN });
        const due = Math.min(Math.max(NOW, r.due), NOW + INTERVALS_MS[r.box]);
        expect(got.due - due).toBeGreaterThanOrEqual(0);
        expect(got.due - due).toBeLessThan(600_000);
      }
      if (s.line?.id) {
        expect(save.line?.text).toBe(s.line.text);
        expect(save.line).toEqual(s.line);
        lines++;
      }
    }
    sizes.sort((a, b) => a - b);
    console.log(`seal: ${sizes.length} saves, ${lines} lines; bytes: median ${sizes[sizes.length >> 1]}, 95% ${sizes[Math.floor(sizes.length * 0.95)]}, most ${sizes[sizes.length - 1]}`);
  }, 300_000);

  it('plays on from there exactly as the original would', () => {
    for (const i of [40, 700, 1500, 2400, saves.length - 30].map((x) => Math.min(x, saves.length - 1))) {
      const [a, b] = [saves[i].ink!, unpack(pack(saves[i], script, NOW), script).save.ink!].map((ink) => {
        const story = new Story(script.json as any);
        story.state.LoadJson(ink);
        const out: string[] = [];
        for (let n = 0; n < 200; n++) {
          if (story.canContinue) out.push(`${story.Continue()} ${story.currentTags?.join('#')}`);
          else if (story.currentChoices.length) story.ChooseChoiceIndex(n % story.currentChoices.length);
          else break;
        }
        return out;
      });
      expect(b).toEqual(a);
      expect(a.length).toBeGreaterThan(5);
    }
  });

  it('keeps count of places seen many times, and a save made in the middle of a penalty', () => {
    const s = saves.find((x) => x.cross && x.caseN === 2)!;
    const ink = JSON.parse(s.ink!);
    Object.keys(ink.visitCounts).forEach((k, i) => (ink.visitCounts[k] = [1, 2, 3, 7, 40, 300][i % 6]));
    expect(JSON.parse(unpack(pack({ ...s, ink: JSON.stringify(ink) }, script, NOW), script).save.ink!).visitCounts).toEqual(ink.visitCounts);

    const story = new Story(script.json as any);
    story.onError = () => {};
    const at = saves.find((x) => {
      if (!x.cross) return false;
      story.state.LoadJson(x.ink!);
      return !story.canContinue && story.currentChoices.some((c) => c.text === '@present');
    })!;
    story.state.LoadJson(at.ink!);
    story.variablesState.$('presented', 'nothing_like_it');
    story.ChooseChoiceIndex(story.currentChoices.findIndex((c) => c.text === '@present'));
    let deep = 0;
    let steps = 0;
    while (story.canContinue && steps++ < 12) {
      story.Continue();
      const json = story.state.ToJson();
      if (JSON.parse(json).flows.DEFAULT_FLOW.callstack.threads[0].callstack.length > 1) deep++;
      expect(place(unpack(pack({ ...at, ink: json }, script, NOW), script).save.ink!)).toEqual(place(json));
    }
    expect(story.variablesState.$('cred')).toBe(4);
    expect(deep).toBeGreaterThan(0);
  });

  it('starts the next case when it was made on an end card', () => {
    const last = { ...saves[saves.length - 1], caseN: 2, resumeKnot: 'c3_start' };
    const { save, exact } = unpack(pack(last, script, NOW, { closed: true }), script);
    expect(exact).toBe(true);
    expect(save).toMatchObject({ midScene: false, resumeKnot: 'c3_start', caseN: 2, finished: false });
    const story = new Story(script.json as any);
    story.state.LoadJson(save.ink!);
    expect(story.variablesState.$('c1_tag_read')).toBe(true);
    const over = unpack(pack({ ...last, resumeKnot: null, finished: true }, script, NOW, { closed: true }), script).save;
    expect(over).toMatchObject({ finished: true, resumeKnot: null });
  });

  it('starts the chapter again when the story has changed, with the words and the evidence kept', () => {
    const s = saves.find((x) => x.cross && x.caseN === 3)!;
    const { save, exact } = unpack(pack(s, script, NOW), { ...script, mark: script.mark ^ 1 });
    expect(exact).toBe(false);
    expect(save.midScene).toBe(false);
    expect(save.resumeKnot).toMatch(/^c3_x/);
    expect(JSON.parse(save.ink!).variablesState.evidence).toBe(JSON.parse(s.ink!).variablesState.evidence);
    expect(Object.keys(save.knowledge.items)).toEqual(Object.keys(s.knowledge.items).sort((a, b) => Object.keys(WORDS).indexOf(a) - Object.keys(WORDS).indexOf(b)));
    expect(save.presentation.bg).toBe(s.presentation.bg);
  });

  it('knows the story by its shape, so a corrected typo changes nothing', () => {
    const typo = JSON.parse(JSON.stringify(script.json).replace('Sumida police', 'Sumida Police'));
    expect(JSON.stringify(typo)).not.toBe(JSON.stringify(script.json));
    expect(readScript(typo).mark).toBe(script.mark);
    readScript(script.json);
  });

  it('refuses a copy from a newer game', () => {
    const bytes = pack(saves[900], script, NOW);
    bytes[0] ^= 0x80; // the format number comes first
    expect(() => unpack(bytes, script)).toThrow(NewerCopy);
  });

  it('has every name on its lists: run "npm run seal-ids" after adding one', () => {
    const ids = JSON.parse(readFileSync(new URL('../src/seal/ids.json', import.meta.url), 'utf8'));
    expect(grow(ids)).toEqual(ids);
    for (const c of Object.values(CASES)) expect(ids.knots).toContain(c.start);
    expect(source).not.toMatch(/TURNS_SINCE|RANDOM\(/); // the seal leaves out what these would need
  });
});

// ------------------------------------------------------------ the seal as a picture
const random = (seed: number) => () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const some = (size: number, seed = 5) => {
  const r = random(seed);
  return Uint8Array.from({ length: size }, () => Math.floor(r() * 256));
};
type Rgb = [number, number, number];
const PAPER: Rgb = [250, 243, 228];
const INK: Rgb = [200, 50, 31];

/** A picture with a seal in it: `at` says which point of the picture is which point of the seal, from 0 to 1. */
function picture(bytes: Uint8Array, width: number, height: number, at: (x: number, y: number) => [number, number], { light = (_x: number, _y: number): number => 1, noise = 0, blot = null as null | [number, number, number, number] } = {}): Picture {
  const f = carve(bytes)!;
  const side = f.n + 2 * EDGE;
  const r = random(9);
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const sum = [0, 0, 0];
      for (const [ox, oy] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) {
        const [u, v] = at(x + ox, y + oy);
        const cx = Math.floor(u * side);
        const cy = Math.floor(v * side);
        let c: Rgb = y < height * 0.3 ? [120, 140, 170] : PAPER;
        if (u >= 0 && v >= 0 && u < 1 && v < 1) {
          const rim = Math.min(cx, cy, side - 1 - cx, side - 1 - cy);
          const inside = cx >= EDGE && cy >= EDGE && cx < side - EDGE && cy < side - EDGE;
          c = rim < FRAME || (inside && f.cells[(cy - EDGE) * f.n + cx - EDGE]) ? INK : PAPER;
          if (blot && u > blot[0] && v > blot[1] && u < blot[2] && v < blot[3]) c = [30, 30, 34];
        }
        for (let k = 0; k < 3; k++) sum[k] += c[k] / 4;
      }
      for (let k = 0; k < 3; k++) data[(y * width + x) * 4 + k] = sum[k] * light(x / width, y / height) + (r() - 0.5) * noise;
      data[(y * width + x) * 4 + 3] = 255;
    }
  return { width, height, data };
}
/** Flat and upright, `share` of the picture's width. */
const upright = (width: number, height: number, share = 0.66, turn = 0) => (x: number, y: number): [number, number] => {
  const s = width * share;
  const [dx, dy] = [x - width / 2, y - height * 0.7];
  return [(dx * Math.cos(turn) + dy * Math.sin(turn)) / s + 0.5, (-dx * Math.sin(turn) + dy * Math.cos(turn)) / s + 0.5];
};
const read = (p: Picture) => {
  const f = findSeal(p);
  return typeof f === 'string' ? f : [...f.bytes];
};

describe('the seal', () => {
  it('repairs what is scratched, up to its limit, and never guesses', () => {
    const data = some(160);
    const good = protect(data, 60);
    const r = random(3);
    for (const hurt of [0, 1, 7, 30]) {
      const bad = good.slice();
      const places = new Set<number>();
      while (places.size < hurt) places.add(Math.floor(r() * bad.length));
      for (const p of places) bad[p] ^= 1 + Math.floor(r() * 255);
      expect([...repair(bad, 60)!]).toEqual([...data]);
    }
    for (let i = 0; i < 40; i++) expect(repair(some(220, 100 + i), 60)).toBeNull();
  });

  it.each(SIZES)('carries as much as it says, %i cells to a side', (n) => {
    const data = some(roomOn(n));
    const f = carve(data)!;
    expect(f.n).toBe(n);
    expect([...decipher(n, f.cells)!]).toEqual([...data]);
    const ink = f.cells.reduce((s, c) => s + c, 0) / (n * n - f.name ** 2);
    expect(ink).toBeGreaterThan(0.45);
    expect(ink).toBeLessThan(0.55);
  });

  it('has room for every step of the season, with some to spare', () => {
    expect(roomOn(SIZES[SIZES.length - 1])).toBeGreaterThan(1150);
    expect(carve(some(roomOn(SIZES[SIZES.length - 1]) + 1))).toBeNull();
  });

  const bytes = some(420);
  it.each<[string, () => Picture]>([
    ['the wallpaper itself', () => picture(bytes, 1290, 2796, upright(1290, 2796))],
    ['shrunk by a chat app', () => picture(bytes, 738, 1600, upright(738, 1600), { noise: 40 })],
    ['shrunk a lot', () => picture(bytes, 480, 1040, upright(480, 1040), { noise: 30 })],
    ['a screenshot, with black bars', () => picture(bytes, 900, 1300, upright(900, 1300, 0.41))],
    ['a little askew', () => picture(bytes, 1100, 1500, upright(1100, 1500, 0.6, 0.06), { noise: 20 })],
    ['on its side', () => picture(bytes, 1000, 1400, upright(1000, 1400, 0.6, Math.PI / 2))],
    ['photographed at an angle, in uneven light', () => picture(bytes, 1200, 1500, (x, y) => {
      const z = 1 + 0.00012 * (y - 900) - 0.00009 * (x - 600);
      return upright(1200, 1500, 0.62)(600 + (x - 600) * z, 1050 + (y - 1050) * z);
    }, { light: (x, y) => 1 - 0.35 * x * y, noise: 24 })],
    ['with a corner covered', () => picture(bytes, 1000, 1600, upright(1000, 1600), { blot: [0.6, 0.8, 1, 1] })],
  ])('is read from %s', (_, make) => {
    expect(read(make())).toEqual([...bytes]);
  });

  it('says when there is none, and when it is there but cannot be read', () => {
    const plain = { width: 600, height: 900, data: new Uint8ClampedArray(600 * 900 * 4).fill(210) };
    expect(read(plain)).toBe('none');
    expect(read(picture(bytes, 900, 1400, upright(900, 1400), { blot: [0.1, 0.2, 0.9, 0.55] }))).toBe('damaged');
    // A red square that is only a red square.
    const f = picture(bytes, 600, 900, upright(600, 900));
    for (let y = 450; y < 750; y++) for (let x = 150; x < 450; x++) (f.data as Uint8ClampedArray).set([200, 50, 31], (y * 600 + x) * 4);
    expect(typeof read(f)).toBe('string');
  });
});
