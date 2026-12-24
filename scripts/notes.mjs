// Files the notes written while playing with `npm run dev` (src/note.ts):
//   feedback/notes.md          every note, with its line and screen, to read
//   feedback/places/<id>.json  the same note with the whole game as it stood: put `save` in the browser's
//                              localStorage as "hanko.save" and load the page to stand in that spot
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

const HEAD = `# Notes from playing

Written in the game, newest last. \`places/<id>.json\` holds the whole game as it stood at each note.
`;
const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

/** Adds a note to the folder and gives its number. The same note sent twice is filed once. */
export function fileNote(dir, note, version = '') {
  if (!/^\d{8}-\d{6}-[a-z0-9]{4}$/.test(note?.id) || typeof note.text !== 'string' || !note.text.trim()) throw new Error('Not a note');
  const places = join(dir, 'places');
  mkdirSync(places, { recursive: true });
  const file = join(places, `${note.id}.json`);
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8')).n;
  const n = readdirSync(places).filter((f) => f.endsWith('.json')).length + 1;
  const l = note.line;
  const back = note.earlier > 0 ? `, ${note.earlier} before the one on screen` : '';
  const facts = [
    l && `- Line \`${oneLine(l.id) || '?'}\`${back}: ${l.who ? `${oneLine(l.who)}: ` : ''}${oneLine(l.text)}${l.en ? ` (${oneLine(l.en)})` : ''}`,
    ...(note.errors ?? []).map((e) => `- Error: ${oneLine(e).slice(0, 300)}`),
    `- ${oneLine(note.made)}, game ${version || '?'}, screen ${oneLine(note.view)}, \`places/${note.id}.json\``,
  ].filter(Boolean);
  const md = join(dir, 'notes.md');
  if (!existsSync(md)) writeFileSync(md, HEAD);
  appendFileSync(md, `\n## ${n}. ${(note.where ?? []).map(oneLine).join(' · ')}\n\n${note.text.trim().split(/\r?\n/).map((x) => `> ${x}`.trimEnd()).join('\n')}\n\n${facts.join('\n')}\n`);
  writeFileSync(file, JSON.stringify({ n, version, ...note }, null, 1));
  return n;
}

const MAX = 4_000_000; // a note with a whole save is around 100 kB

/** Vite plugin: takes the notes in while developing. */
export function notes(root) {
  const dir = process.env.HANKO_NOTES || join(root, 'feedback');
  const version = () => {
    try {
      return execFileSync('git', ['describe', '--always', '--dirty'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
      return '';
    }
  };
  return {
    name: 'notes',
    apply: 'serve',
    // Nothing in these folders is part of the game: a file changing there must not load the page again mid-play.
    config: () => ({ server: { watch: { ignored: ['feedback', '.work_game_review'].map((d) => `${root.replace(/\\/g, '/')}/${d}/**`) } } }),
    configureServer(server) {
      server.middlewares.use('/__notes', (req, res) => {
        const answer = (code, body) => {
          res.writeHead(code, { 'content-type': 'application/json' });
          res.end(JSON.stringify(body));
        };
        // Only the game's own page may write here: a page from elsewhere can't send this type unasked.
        const origin = req.headers.origin;
        if (req.method !== 'POST' || !String(req.headers['content-type']).startsWith('application/json') || (origin && new URL(origin).host !== req.headers.host)) return answer(403, {});
        let size = 0;
        const parts = [];
        req.on('data', (d) => {
          size += d.length;
          if (size <= MAX) parts.push(d);
        });
        req.on('end', () => {
          if (size > MAX) return answer(413, {});
          try {
            const note = JSON.parse(Buffer.concat(parts).toString('utf8'));
            const n = fileNote(dir, note, version());
            server.config.logger.info(`Note ${n}: ${oneLine(note.text).slice(0, 80)}`);
            answer(200, { n });
          } catch (e) {
            server.config.logger.error(`A note was not filed: ${e.message}`);
            answer(400, {});
          }
        });
      });
    },
  };
}
