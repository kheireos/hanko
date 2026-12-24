// Plays the season the way a careful player would, for the tests that need a game in progress.
import { expect } from 'vitest';
import { fileURLToPath } from 'node:url';
import { Story } from 'inkjs';
import { readStory } from '../scripts/ink-compile.mjs';
import { WORDS } from '../src/learn/vocab';
import { tokenIds, untaughtWords } from '../src/learn/render';

export const { source, files } = readStory(fileURLToPath(new URL('../src/story/story.ink', import.meta.url)));
export const CROSS = new Set(['@prev', '@next', '@press', '@present', '@point', '@hint', '@name']);

export type Pick = (texts: string[], ctx: { lastId: string; v: (n: string) => any; set: (n: string, x: any) => void }) => number;

/** Runs the story the way the game does, recording lines, tags and commands. */
export function player(json: Record<string, unknown>) {
  const story = new Story(json);
  const seen: { text: string; tags: string[] }[] = [];
  const taught = new Set<string>();
  const answered = new Set<string>(); // words with at least one right answer (night quiz, winning point, seeded review)
  const reads: string[] = [];
  let lastId = '';
  const v = (n: string) => story.variablesState.$(n);
  const set = (n: string, x: any) => story.variablesState.$(n, x);
  const run = (knot: string, pick: Pick, limit = 5000) => {
    story.ChoosePathString(knot);
    let guard = 0;
    while (guard++ < limit) {
      out.watch?.(story, seen);
      if (story.canContinue) {
        const text = story.Continue()!.trim();
        const tags = story.currentTags ?? [];
        if (!text) continue;
        seen.push({ text, tags });
        const id = tags.find((t) => t.startsWith('id:'));
        if (id) lastId = id.slice(3);
        const m = text.match(/^@teach (\w+)/);
        if (m) taught.add(m[1]);
        const mark = text.match(/^@mark (\w+) 1$/);
        if (mark) answered.add(mark[1]);
        const review = text.match(/^@review \d+((?: \w+)*)$/);
        if (review) for (const w of review[1].split(' ').filter(Boolean)) if (taught.has(w)) answered.add(w);
        // A "you read that yourself" line fades for a careful player: every word answered, nothing untaught.
        if (tags.includes('read')) {
          reads.push(lastId);
          for (const w of tokenIds(text)) expect(answered.has(w), `${w} answered before ${lastId}`).toBe(true);
          expect(untaughtWords(text), `untaught words in ${lastId}`).toEqual([]);
        }
        // The game keeps the case file in two Ink variables; do the same here.
        const got = text.match(/^@(evidence|profile) (\w+)/);
        if (got) {
          const name = got[1] === 'evidence' ? 'evidence' : 'profiles';
          const list = String(v(name) || '').split(',').filter(Boolean);
          if (!list.includes(got[2])) set(name, [...list, got[2]].join(','));
        }
        // Teach before test: statements and solo reads only use taught words the player already has.
        if (tags.includes('solo') || tags.includes('stmt')) for (const w of tokenIds(text)) if (WORDS[w]?.taught) expect(taught.has(w), `${w} taught before ${lastId}`).toBe(true);
      } else if (story.currentChoices.length) {
        const texts = story.currentChoices.map((c) => c.text);
        const i = pick(texts, { lastId, v, set });
        expect(i, `no pick for [${texts.join(' | ')}] after ${lastId}`).toBeGreaterThanOrEqual(0);
        story.ChooseChoiceIndex(i);
      } else break;
    }
    expect(guard, `knot ${knot} ran away`).toBeLessThan(limit);
  };
  /** `watch` is called before every step. */
  const out: { story: Story; seen: typeof seen; taught: typeof taught; reads: typeof reads; run: typeof run; v: typeof v; set: typeof set; watch?: (s: Story, lines: typeof seen) => void } = { story, seen, taught, reads, run, v, set };
  return out;
}

// What a careful player does at each statement or question, keyed by the line before the choice.
export const SOLUTIONS: Record<string, [string, string] | [string]> = {
  'c1.store.029': ['@present', 'crisps_receipt'],
  'c1.x1.s3': ['@present', 'scanner'],
  'c1.x2.s3': ['@point', 'who'],
  'c1.back.001': ['@present', 'camera_back'],
  'c1.who.001': ['@present', 'umbrella'],
  'c1.x3.s5': ['@point', 'arimasen'],
  'c1.where.001': ['@present', 'journal'],
  'c1.wx.001': ['@present', 'weather'],
  'c1.x4.s4': ['@next'],
  'c1.x4.s3': ['@present', 'wrapper'],
  'c2.x1.s4': ['@point', 'mairimashita'],
  'c2.x2.s1': ['@present', 'service_slip'],
  'c2.x3.s4': ['@present', 'notebook'],
  'c2.x4.s3': ['@present', 'listing'],
  'c2.price.001': ['@present', 'insurance'],
  'c3.x1.s3': ['@point', 'mai'],
  'c3.what.001': ['@present', 'receipt'],
  'c3.x2.s3': ['@present', 'tuna'],
  'c3.x2.043': ['@name', 'kuroda'],
  'c3.x4.s4': ['@present', 'hook'],
  'c3.knife.001': ['@present', 'knife_roll'],
  'c4.x1.s3': ['@point', 'da'],
  'c4.x2.s4': ['@present', 'note'],
  'c4.x3.s4': ['@present', 'cue_sheet'],
  'c4.x4.s4': ['@present', 'memo'],
  'c4.why.001': ['@present', 'envelope'],
  'c5.x1.s2': ['@point', 'bubuzuke'],
  'c5.x2.s3': ['@point', 'tokei'],
  'c5.who.010': ['@present', 'tip'],
  'c5.sale.002': ['@present', 'contract'],
  'c5.x4.s3': ['@present', 'link'],
  'c6.x1.s2': ['@present', 'hina_note'],
  'c6.x2.s4': ['@press'],
  'c6.x2.s5': ['@point', 'hashi_chop'],
  'c6.haru.007': ['@present', 'cctv'],
  'c6.x3.s2': ['@present', 'cash'],
  'c6.sleeve.001': ['端'],
  'c7.x1.s3': ['@point', 'kacha'],
  'c7.key.001': ['@present', 'key_list'],
  'c7.x2.s3': ['@point', 'kyukkyu'],
  'c7.cold.001': ['@present', 'weather_log'],
  'c7.x3.s3': ['@present', 'drift_photo'],
  'c7.boots.001': ['@present', 'boots'],
  'c7.name.001': ['@name', 'tsuji'],
  'c8.x1.s3': ['@present', 'constable'],
  'c8.pg.s1': ['@point', 'yua'],
  'c8.x2.s4': ['@press'],
  'c8.x2.s5': ['@present', 'query'],
};
// The investigation, in order. Each entry is chosen once, the first time it is offered.
export const ROUTE = [
  'Konnichiwa?', 'I believe you.',
  'Look: The register', 'Look: The onigiri shelf', 'Talk: Detective Ban',
  'Talk: "Who else works here?"', 'Talk: "When was the manager hit?"',
  'Move: Call it a day',
  'Move: Back corridor', 'Look: The umbrella stand', 'Look: The delivery crate', 'Look: The walk-in cooler',
  'Move: Back office', 'Look: The safe', 'Keep it to ourselves for now.', 'Look: The shift schedule', 'かんだ', 'Look: Where the manager fell',
  'きんこ', "There's no money.",
];
export const ROUTE2 = [
  'Look: The old photograph', 'Look: The front desk', 'Talk: Mr. Hoshi',
  'Talk: Mrs. Fujimura', 'Talk: "Tell me about the bowl."', 'Talk: "Who was here last night?"', 'Talk: "What did you see at eleven?"',
  'Talk: The man at the door', 'Talk: "How\'s the ramen business?"', 'Talk: "What do you think happened?"',
  'Talk: Haru', 'Move: The Kiri room', 'Move: Call it a day',
  'いらっしゃいました', 'まいりました',
];
export const ROUTE3 = [
  'Look: The counter', 'Look: The fish tank', 'Look: Where the master fell', 'Look: The kitchen',
  'Talk: Detective Ban', 'Talk: "What happened to the master?"', 'Talk: "Why Joy?"',
  'Move: The flower stall', 'Move: Toyosu Market',
  '2まい', '3びき',
];
export const ROUTE4 = [
  'Look: The dressing room', 'Look: The harisen', 'Look: The stage', 'なんでやねん！',
  'Talk: Ban and her takoyaki', 'Talk: The stagehand', 'Talk: The director', 'Talk: The woman with the clipboard',
  'ほんまや', 'ぼく ちゃう！',
];
export const ROUTE5 = [
  'Look: The tea room', 'Look: The tea-house kitchen', 'Talk: Mio', 'Talk: Ban, still on loan', 'Talk: The guest from Tokyo',
  'おおきに。そろそろ しつれいします。', 'もう こんな じかん！',
];
export const ROUTE6 = [
  'Look: The soba counter', 'Look: The chopstick drawer', 'Look: The bridge', 'Talk: Hina', 'Talk: Ban at the soba shop', 'Talk: Mr. Ōta',
  '箸', '橋',
];
export const ROUTE7 = [
  'Look: The lodge office', 'Look: Outside, in the snow', 'Look: The drying room', 'Talk: Mrs. Kitano', 'Talk: The novelist', 'Talk: The snowmobile man', 'Talk: Ban, on holiday',
  'カチャ', 'キュッキュッ',
];
export const ROUTE8 = [
  'Look: The photocopy', 'Look: The sign over the sink', 'Talk: Haru', 'Talk: Ms. Okada', 'Move: Ask for the hearing',
  'あまぎ', 'たいへんでしたね。',
];
// The order the cases are played in: the files keep the numbers they were written under.
export const SEASON = ['start', 'c2_start', 'c3_start', 'c4_start', 'c5_start', 'c7_start', 'c6_start', 'c8_start'];
// Choices a player can take more than once.
export const REPEAT = new Set(["Talk: That's all for now.", 'Move: Call it a day']);

export function solver(log: string[] = [], sols: typeof SOLUTIONS = SOLUTIONS, route: string[] = [...ROUTE, ...ROUTE2, ...ROUTE3, ...ROUTE4, ...ROUTE5, ...ROUTE7, ...ROUTE6, ...ROUTE8]): Pick {
  const done = new Set<string>();
  return (texts, { lastId, set }) => {
    const sol = sols[lastId];
    if (sol && texts.includes(sol[0])) {
      if (sol[1]) set(sol[0] === '@point' ? 'pointed' : 'presented', sol[1]);
      log.push(`${lastId}: ${sol.join(' ')}`);
      return texts.indexOf(sol[0]);
    }
    if (texts.every((t) => CROSS.has(t))) return texts.indexOf('@next');
    for (const r of route) {
      const i = texts.indexOf(r);
      const key = lastId.split('.')[0] + ' ' + r; // Detective Ban is there in more than one case
      if (i >= 0 && !done.has(key)) {
        done.add(key);
        return i;
      }
    }
    for (const r of REPEAT) if (texts.includes(r)) return texts.indexOf(r);
    return -1;
  };
}
