import { beforeAll, describe, expect, it } from 'vitest';
import { Story } from 'inkjs';
import { compileInk } from '../scripts/ink-compile.mjs';
import { readScript } from '../src/seal/script';
import { lineStart } from '../src/story/place';
import { StoryRunner } from '../src/story/runner';
import { player, SEASON, solver, source } from './play';

const quiet = (json: unknown) => {
  const s = new StoryRunner(json);
  s.story.onError = () => {}; // Ink's "position approximated" for a place that has moved
  return s;
};

describe('a save from before the story was edited', () => {
  let json: Record<string, unknown>;
  /** The same story with a line added after every fifth one. */
  let edited: Record<string, unknown>;

  beforeAll(() => {
    json = compileInk(source).json as Record<string, unknown>;
    let n = 0;
    const more = source.replace(/^.*#id:.*$/gm, (l: string) => (++n % 5 ? l : `${l}\nSomething new. #id:new.${n}`));
    edited = compileInk(more).json as Record<string, unknown>;
  });

  it('knows where every line begins', () => {
    const script = readScript(json);
    const story = new Story(json as any);
    const wrong: string[] = [];
    for (const id of script.lines) {
      const at = lineStart(story, id);
      if (!at) {
        wrong.push(`${id}: not found`);
        continue;
      }
      story.ChoosePathString(at);
      const text = (story.Continue() ?? '').trim();
      const tags = story.currentTags ?? [];
      if (!tags.includes(`id:${id}`) || text.startsWith('id:')) wrong.push(`${id} at ${at}: ${text}`);
    }
    expect(wrong).toEqual([]);
  });

  it('goes back to the line that was on screen, and on from there', () => {
    const p = player(json);
    const saves: { ids: string[]; ink: string; inside: boolean }[] = [];
    const ids: string[] = [];
    let step = 0;
    p.watch = (story, seen) => {
      const id = seen
        .at(-1)
        ?.tags.find((t) => t.startsWith('id:'))
        ?.slice(3);
      if (id && ids.at(-1) !== id) ids.push(id);
      const inside = (story.state.callStack as any).elements.length > 1;
      if (id && (step++ % 9 === 0 || inside)) saves.push({ ids: ids.slice(-30).reverse(), ink: story.state.ToJson(), inside });
    };
    for (const knot of SEASON) p.run(knot, solver());
    expect(saves.length).toBeGreaterThan(150);

    const r = quiet(edited);
    const wrong: string[] = [];
    let earlier = 0;
    for (const s of saves) {
      const [id] = s.ids;
      r.loadState(s.ink);
      const back = r.goToLine(s.ids);
      if (back !== id) earlier++;
      if (!back || (back !== id && !s.inside)) wrong.push(`${id}: put back at ${back}`);
      r.story.Continue();
      if (!r.story.currentTags?.includes(`id:${back}`)) wrong.push(`${id}: ${r.story.currentText}`);
      // and on, as far as the next question
      for (let i = 0; i < 40 && r.story.canContinue; i++) {
        const next = r.story.Continue() ?? '';
        if (/^\s*(id|en):/.test(next)) wrong.push(`${id}, ${i + 1} lines after: ${next}`);
      }
    }
    expect(wrong).toEqual([]);
    expect(earlier).toBeGreaterThan(0); // some were inside a scene that has to return
  });

  it('says so when the line is gone', () => {
    const r = quiet(json);
    r.story.ChoosePathString('c2_start');
    r.story.Continue();
    expect(r.goToLine(['c2.no.such'])).toBeNull();
    expect(r.goToLine([])).toBeNull();
    expect(r.goToLine(['c2.no.such', 'c2.epi.011'])).toBe('c2.epi.011');
  });
});
