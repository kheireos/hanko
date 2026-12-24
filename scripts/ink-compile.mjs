// Shared by the Vite plugin, the story lint and the tests.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Compiler, CompilerOptions } from 'inkjs/full';

/** Every stage direction the story may use. The game's runCommand handles each one. */
export const COMMANDS = ['bg', 'look', 'show', 'pose', 'hide', 'music', 'sfx', 'teach', 'evidence', 'profile', 'open', 'done', 'cross', 'endcross', 'stamp', 'penalty', 'verdict', 'card', 'day', 'mark', 'review', 'end', 'retry'];

/**
 * Reads the story entry file and inlines every `INCLUDE file.ink` line (paths are
 * relative to the including file). Keep VARs in the entry file and only knots in the
 * included ones, so textual inlining means the same thing as Ink's own INCLUDE.
 */
export function readStory(entryPath) {
  const files = [];
  const inline = (path) => {
    const source = readFileSync(path, 'utf8');
    files.push({ path, source });
    return source
      .split(/\r?\n/)
      .map((l) => {
        const m = l.match(/^\s*INCLUDE\s+(\S+)/);
        return m ? inline(join(dirname(path), m[1])) : l;
      })
      .join('\n');
  };
  const source = inline(entryPath);
  return { source, files };
}

export function compileInk(source) {
  const errors = [];
  const warnings = [];
  const onError = (message, type) => {
    // type: 0 = author note, 1 = warning, 2 = error
    if (type === 2) errors.push(message);
    else warnings.push(message);
  };
  let json = null;
  try {
    const compiler = new Compiler(source, new CompilerOptions(null, [], false, onError));
    const story = compiler.Compile();
    if (story && !errors.length) json = JSON.parse(story.ToJson());
  } catch (err) {
    if (!errors.length) errors.push(String(err?.message ?? err));
  }
  return { json, errors, warnings };
}

/** Static checks on top of Ink's own: unique line ids, known vocabulary, known commands. */
export function lintStory(source, { vocab, commands }) {
  const problems = [];
  const ids = new Map();
  const lines = source.split(/\r?\n/);
  lines.forEach((raw, i) => {
    const n = i + 1;
    const line = raw.trim();
    if (!line || line.startsWith('//') || line.startsWith('VAR') || line.startsWith('INCLUDE') || line.startsWith('~') || line.startsWith('===') || line.startsWith('=') || line.startsWith('->') || line.startsWith('{') || line.startsWith('}')) return;
    if (line.startsWith('@')) {
      const name = line.slice(1).split(/\s+/)[0];
      if (!commands.includes(name)) problems.push(`line ${n}: unknown command @${name}`);
      // Haru's note is blank in the picture: the script says what she has written on it.
      if (/^@(pose|show) haru grade$/.test(line)) problems.push(`line ${n}: Haru holds up a blank note: write the grade after the pose, "${line} B+"`);
      return;
    }
    const isChoice = /^[*+]/.test(line);
    const isCondition = /^-\s*[^:]+:\s*(->\s*[\w.]+)?$/.test(line) || /^-\s*else:$/.test(line);
    if (isCondition) return;
    const body = line.replace(/^[*+]\s*/, '').replace(/\\\[/g, '[').replace(/\\\]/g, ']');
    for (const m of body.matchAll(/\[([a-z0-9_]+)(?::[^\]]+)?\]/g)) {
      if (!vocab.includes(m[1])) problems.push(`line ${n}: unknown vocabulary id [${m[1]}]`);
    }
    if (isChoice) return;
    const id = body.match(/#\s*id:\s*([^\s#]+)/)?.[1];
    if (!id) {
      problems.push(`line ${n}: spoken or narrated line without #id: ${line.slice(0, 60)}`);
      return;
    }
    if (ids.has(id)) problems.push(`line ${n}: duplicate id ${id} (first used on line ${ids.get(id)})`);
    ids.set(id, n);
  });
  return { problems, ids: [...ids.keys()] };
}

/** Lints every file of a story (see readStory) and also catches ids reused across files. */
export function lintStoryFiles(files, options) {
  const problems = [];
  const seen = new Map();
  for (const f of files) {
    const name = f.path.split(/[\\/]/).pop();
    const r = lintStory(f.source, options);
    problems.push(...r.problems.map((p) => `${name}: ${p}`));
    for (const id of r.ids) {
      if (seen.has(id)) problems.push(`${name}: id ${id} is also used in ${seen.get(id)}`);
      else seen.set(id, name);
    }
  }
  return { problems, ids: [...seen.keys()] };
}
