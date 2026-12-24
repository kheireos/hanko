import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { compileInk, readStory } from './scripts/ink-compile.mjs';
import { audit, collect, languages, partPath, PARTS, testPack } from './scripts/lang-lib.mjs';
import { notes } from './scripts/notes.mjs';

const root = fileURLToPath(new URL('.', import.meta.url)).replace(/[\\/]$/, '');

// Compiles .ink story files at build time, so the game ships compiled JSON
// and a broken script fails the build with Ink's own error messages.
// INCLUDEd files are inlined and watched, so editing a case reloads the story.
function ink(): Plugin {
  return {
    name: 'ink',
    transform(_code, id) {
      if (!id.endsWith('.ink')) return null;
      const { source, files } = readStory(id.split('?')[0]);
      for (const f of files) this.addWatchFile(f.path);
      const { json, errors, warnings } = compileInk(source);
      for (const w of warnings) this.warn(w);
      if (errors.length) this.error(`Ink errors in ${id}:\n${errors.join('\n')}`);
      // JSON.parse of a string is quicker for phones to load than a big object literal.
      return { code: `export default JSON.parse(${JSON.stringify(JSON.stringify(json))});`, map: null };
    },
  };
}

// Turns lang/<code>/ into packs, each fetched only by the players who use it. While developing,
// unfinished languages can be tried, and so can "Test": accented, longer English that shows up
// any text nobody could translate and any box too small for it. A build has only finished ones
// (about.json says "ready": true), unless HANKO_DRAFTS=1.
function lang(): Plugin {
  let drafts = false;
  const list = () => languages(root).filter((l) => l.ready || drafts);
  return {
    name: 'lang',
    configResolved(c) {
      drafts = c.command === 'serve' || process.env.HANKO_DRAFTS === '1';
    },
    // A language started, finished or removed while the game is running.
    configureServer(server) {
      const about = (p: string) => /[\\/]lang[\\/][^\\/]+[\\/]about\.json$/.test(p) && void server.restart();
      for (const e of ['add', 'change', 'unlink'] as const) server.watcher.on(e, about);
    },
    resolveId: (id) => (id.startsWith('virtual:lang') ? `\0${id}` : null),
    load(id) {
      if (id === '\0virtual:languages') {
        const all = [...list().map(({ code, name }) => ({ code, name })), ...(drafts ? [{ code: 'test', name: 'Test (Áççéñts)' }] : [])];
        return `export const LANGUAGES = ${JSON.stringify([{ code: 'en', name: 'English' }, ...all])};
export const load = { ${all.map((l) => `${JSON.stringify(l.code)}: () => import(${JSON.stringify(`virtual:lang/${l.code}`)})`).join(', ')} };`;
      }
      if (!id.startsWith('\0virtual:lang/')) return null;
      const code = id.slice('\0virtual:lang/'.length);
      const all = collect(root);
      let pack: Record<string, string>;
      if (code === 'test') pack = testPack(all.parts);
      else {
        for (const p of PARTS) this.addWatchFile(partPath(root, code, p));
        const r = audit(root, code, all);
        pack = r.pack;
        const bad = r.wrong.length + r.missing.length + r.stale.length;
        if (bad && !drafts) this.error(`lang/${code} says it is ready, but ${bad} texts are not. Run: npm run lang -- check ${code}`);
      }
      return { code: `export default JSON.parse(${JSON.stringify(JSON.stringify(pack))});`, map: null };
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [ink(), lang(), notes(root)],
  server: { port: 5174 },
  // Most of the main chunk is the compiled script of all eight cases (about 150 kB gzipped).
  build: { chunkSizeWarningLimit: 800 },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
} as any);
