import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { sceneOf, sceneVoices, voiceFile } from '../src/voices';

const root = fileURLToPath(new URL('../', import.meta.url));
const story: { id: string; who: string | null; text: string; japanese: boolean }[] = JSON.parse(execFileSync(process.execPath, [root + 'scripts/audio/list-lines.mjs'], { encoding: 'utf8' }));
const made: Record<string, { file: string; text: string; voice: string }> = JSON.parse(readFileSync(root + 'scripts/audio/lines.json', 'utf8'));
const folder = root + 'public/assets/voice/lines/';

describe('spoken lines', () => {
  it('every Japanese line has a recording, except the ones meant to be silent', () => {
    const silent = story.filter((l) => l.japanese && !voiceFile(l.id)).map((l) => l.id);
    // Ollie's Japanese isn't a native speaker's; the other is the page that gives its own answer away aloud.
    expect(silent.filter((id) => story.find((l) => l.id === id)!.who !== 'OLLIE')).toEqual(['c8.pg.s1']);
  });

  it('every recording still says what is on screen', () => {
    const text = new Map(story.map((l) => [l.id, l.text]));
    const stale = Object.entries(made).filter(([id, v]) => text.get(id) !== v.text).map(([id]) => id);
    expect(stale, 'run scripts/audio/lines.py').toEqual([]);
  });

  it('every file is there, and none is left over', () => {
    const files = new Set(Object.keys(made).map((id) => voiceFile(id)!));
    for (const f of files) expect(existsSync(folder + f + '.mp3'), f).toBe(true);
    expect(readdirSync(folder).length).toBe(files.size);
  });

  it('credits every voice', () => {
    const credits = readFileSync(root + 'src/ui/panels.ts', 'utf8');
    for (const voice of new Set(Object.values(made).map((v) => v.voice))) expect(credits).toContain('VOICEVOX:' + voice);
  });

  it('knows which recordings a scene needs', () => {
    expect(sceneOf('c1.x3.s2')).toBe('c1.x3');
    expect(sceneVoices('c1.x3')).toContain('c1.x3.s2');
    expect(voiceFile('c1.store.001')).toBeNull();
    expect(voiceFile(undefined)).toBeNull();
  });
});
