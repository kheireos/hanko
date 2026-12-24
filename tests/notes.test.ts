// The notes a tester writes in the game end up in feedback/, once each, and nowhere else.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileNote } from '../scripts/notes.mjs';

const note = (id: string, more = {}) => ({
  id,
  made: '2026-12-22 18:00:00',
  text: 'Too fast.\nI missed the word.',
  where: ['Case 2: The Humble Verb', 'Case file'],
  line: { id: 'c2.inn.004', who: 'Mrs. Fujimura', text: 'まいりました。', en: 'I came.' },
  earlier: 0,
  view: '390×844 at 3',
  save: { version: 2, caseN: 2 },
  ...more,
});

describe('a note from the game', () => {
  let dir = '';
  beforeEach(() => void (dir = mkdtempSync(join(tmpdir(), 'hanko-notes-'))));
  afterEach(() => rmSync(dir, { recursive: true }));
  const md = () => readFileSync(join(dir, 'notes.md'), 'utf8');

  it('can be read with its line and screen, and keeps the whole game beside it', () => {
    expect(fileNote(dir, note('20261222-180000-ab12'), 'c6aa159')).toBe(1);
    expect(md()).toContain('## 1. Case 2: The Humble Verb · Case file\n\n> Too fast.\n> I missed the word.\n\n- Line `c2.inn.004`: Mrs. Fujimura: まいりました。 (I came.)');
    expect(JSON.parse(readFileSync(join(dir, 'places', '20261222-180000-ab12.json'), 'utf8'))).toMatchObject({ n: 1, version: 'c6aa159', save: { caseN: 2 } });
  });

  it('is filed once, however often it is sent', () => {
    fileNote(dir, note('20261222-180000-ab12'));
    expect(fileNote(dir, note('20261222-180100-cd34', { text: 'Another', line: undefined, earlier: 0 }))).toBe(2);
    expect(fileNote(dir, note('20261222-180000-ab12'))).toBe(1);
    expect(md().match(/^## /gm)).toHaveLength(2);
  });

  it('says when it is about an earlier line, and what had gone wrong', () => {
    fileNote(dir, note('20261222-180000-ab12', { earlier: 2, errors: ['TypeError: x\n  at y'] }));
    expect(md()).toContain('`c2.inn.004`, 2 before the one on screen:');
    expect(md()).toContain('- Error: TypeError: x at y');
  });

  it('never leaves its folder, and is never empty', () => {
    for (const bad of [note('../../../evil'), note('20261222-180000-ab12/../x'), note('20261222-180000-ab12', { text: '  ' }), null, {}]) expect(() => fileNote(dir, bad as any)).toThrow();
    expect(existsSync(join(dir, 'places'))).toBe(false);
    expect(readdirSync(dir)).toEqual([]);
  });
});
