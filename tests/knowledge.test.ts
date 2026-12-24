import { describe, expect, it } from 'vitest';
import { Knowledge, KNOWN_BOX } from '../src/learn/knowledge';
import { renderLine, untaughtWords } from '../src/learn/render';

const MIN = 60_000;

describe('knowledge', () => {
  it('needs two right answers, spaced, before a word is known', () => {
    const k = new Knowledge();
    k.introduce('okane');
    k.answer('okane', true);
    expect(k.level('okane')).toBe('learning');
    // Too soon: a right answer before the word is due doesn't promote it.
    k.answer('okane', true);
    expect(k.get('okane')!.box).toBe(1);
    k.warp(MIN);
    k.answer('okane', true);
    expect(k.get('okane')!.box).toBe(KNOWN_BOX);
    expect(k.level('okane')).toBe('known');
  });

  it("picks review words that are due and not yet known, the nearest to known first", () => {
    const k = new Knowledge();
    for (const id of ['reji', 'okane', 'kasa', 'ie']) k.introduce(id);
    k.answer('kasa', true); // box 1, due in a minute
    k.answer('ie', true);
    k.warp(MIN);
    k.answer('ie', true); // known: never reviewed
    k.warp(MIN);
    const picked = k.reviewItems(3, () => true);
    expect(picked[0]).toBe('kasa');
    expect(picked).not.toContain('ie');
    expect(picked).toHaveLength(3);
    // The filter decides what counts (Haru skips names and this case's own words).
    expect(k.reviewItems(3, (id) => id !== 'reji')).not.toContain('reji');
  });

  it('a wrong answer drops a word back, and nothing is reviewed before it is due', () => {
    const k = new Knowledge();
    k.introduce('kinko');
    k.answer('kinko', true);
    k.warp(MIN);
    k.answer('kinko', true);
    expect(k.level('kinko')).toBe('known');
    k.warp(10 * MIN);
    k.answer('kinko', false); // a known word, missed: back to box 1, due again in a minute
    expect(k.level('kinko')).toBe('learning');
    expect(k.reviewItems(3, () => true)).toEqual([]);
    k.warp(MIN);
    expect(k.reviewItems(3, () => true)).toEqual(['kinko']);
  });
});

describe('translation fade', () => {
  const knowing = (...ids: string[]) => {
    const k = new Knowledge();
    for (const id of ids) {
      k.introduce(id);
      k.answer(id, true);
      k.warp(MIN);
      k.answer(id, true);
    }
    return k;
  };

  it('hides Haru\'s translation only when every word in the line is known', () => {
    const k = knowing('onigiri', 'arimasen', 'reji', 'kinko');
    expect(renderLine('「[onigiri]が [arimasen]！」', k).allKnown).toBe(true);
    // English and numbers in a line are already readable.
    expect(renderLine('[reji] → [kinko]. Register to safe. 2:50.', k).allKnown).toBe(true);
    // Untagged Japanese the player was never taught keeps the translation up.
    expect(renderLine('「サーモンマヨの [onigiri]は [arimasen]でした。」', k).allKnown).toBe(false);
    expect(renderLine('「あの [onigiri]……ぼくの いちばん すきな やつで……」', k).allKnown).toBe(false);
    expect(renderLine('「[onigiri]が [arimasen]！」', knowing('onigiri')).allKnown).toBe(false);
  });

  it('keeps a word in one piece with its brackets, full stops and particles', () => {
    const pieces = (line: string) => renderLine(line, new Knowledge(), { gloss: false }).html.split(/<span class="nb">/).slice(1)
      .map((h) => {
        // up to the end of this piece: the word's own spans, then whatever is held with it
        let depth = 1;
        let i = 0;
        for (const m of h.matchAll(/<(\/?)span[^>]*>/g)) {
          depth += m[1] ? -1 : 1;
          i = m.index!;
          if (!depth) break;
        }
        return h.slice(0, i).replace(/<[^>]+>/g, '');
      });
    expect(pieces('ひこくにんは 「[gomennasai]」と いいました。')).toEqual(['「ごめんなさい」と']);
    expect(pieces('[reji]から [okane]を')).toEqual(['レジから', 'おかねを']);
    expect(pieces('「……[honma][ya]。ほんまだ なんて」')).toEqual(['ほんまや。']);
    expect(pieces('HARU: [kasa]. Umbrella.')).toEqual(['かさ.']);
    expect(pieces('「お[hashi_chop]の ひきだし」')).toEqual(['「おはしの']);
  });

  it('counts particles as glue, not as untaught words', () => {
    expect(untaughtWords('「かみは 2[mai]で いいですか。」')).toEqual(['かみは', 'いいですか']);
    expect(untaughtWords('「[onigiri]が [arimasen]！」')).toEqual([]);
  });
});
