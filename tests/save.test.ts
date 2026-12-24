import { describe, expect, it } from 'vitest';
import { migrate, SAVE_VERSION } from '../src/save';

const old = (extra: object) => ({
  version: 1,
  ink: '{}',
  midScene: true,
  presentation: { bg: 'court', actor: 'amagi', poses: {}, music: 'cross' },
  knowledge: { items: { okane: { box: 3, caseN: 1 }, hashi_bridge: { box: 2, caseN: 6 }, yuki: { box: 1, caseN: 7 } }, clockOffset: 0 },
  settings: { textSpeed: 50, textSize: 1.4 },
  log: [],
  ...extra,
});

describe('a save from before the season was rewritten', () => {
  it.each([
    ['in the middle of Case 3', { caseN: 3 }, 'c3_start', 3],
    ['between Cases 2 and 3', { caseN: 2, midScene: false, resumeKnot: 'c3_start' }, 'c3_start', 3],
    ['in the old Case 6', { caseN: 6 }, 'c7_start', 6],
    ['in the old Case 7', { caseN: 7 }, 'c7_start', 6],
    ['with every old case closed', { caseN: 7, midScene: false, resumeKnot: null, finished: true }, 'c8_start', 8],
    ['in the middle of Case 1', { caseN: 1 }, 'start', 1],
  ])('%s starts that case again', (_, extra, knot, n) => {
    const s = migrate(old(extra))!;
    expect(s.version).toBe(SAVE_VERSION);
    expect(s.ink).toBeNull();
    expect(s.finished).toBe(false);
    expect(s.resumeKnot).toBe(knot);
    expect(s.caseN).toBe(n);
  });

  it('keeps the words and settings, and moves the last two cases\' words with them', () => {
    const s = migrate(old({ caseN: 7 }))!;
    expect(s.knowledge.items.okane.box).toBe(3);
    expect(s.knowledge.items.hashi_bridge.caseN).toBe(7);
    expect(s.knowledge.items.yuki.caseN).toBe(6);
    expect(s.settings.textSize).toBe(1.4);
  });

  it('leaves a save that never started alone', () => {
    expect(migrate(old({ ink: null, caseN: undefined }))!.resumeKnot).toBeNull();
  });
});
