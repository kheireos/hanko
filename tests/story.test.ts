import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { compileInk, lintStoryFiles, COMMANDS } from '../scripts/ink-compile.mjs';
import { WORDS } from '../src/learn/vocab';
import { tokenIds } from '../src/learn/render';
import { CASES, EVIDENCE, PROFILES } from '../src/cases';
import { SPEAKERS } from '../src/speakers';
import { source, files, player, SOLUTIONS, SEASON, solver } from './play';

const manifest = JSON.parse(readFileSync(new URL('../public/assets/manifest.json', import.meta.url), 'utf8'));
const assetIds = new Set<string>(manifest.assets.map((a: { id: string }) => a.id));

describe('story', () => {
  const { json, errors } = compileInk(source);

  it('compiles without Ink errors', () => {
    expect(errors).toEqual([]);
    expect(json).toBeTruthy();
  });

  it('has a picture for every place, and only looks at points inside one', () => {
    const dir = new URL('../public/assets/', import.meta.url);
    const { assets } = JSON.parse(readFileSync(new URL('manifest.json', dir), 'utf8')) as { assets: { id: string; file: string }[] };
    const bad: string[] = [];
    for (const f of files) {
      for (const [, id] of f.source.matchAll(/^\s*@bg (\w+)/gm)) {
        const a = assets.find((x) => x.id === `bg.${id}`);
        if (id !== 'none' && !(a && existsSync(new URL(a.file, dir)))) bad.push(`${f.path}: @bg ${id}`);
      }
      for (const [all, x, y] of f.source.matchAll(/^\s*@look (?!face$)(\S+) ?(\S*)/gm)) {
        if (![x, y].every((n) => /^\d+$/.test(n) && Number(n) <= 100)) bad.push(`${f.path}: ${all.trim()}`);
      }
      // The camera moves in on somebody: they have to come on in the line before.
      for (const [all, before] of f.source.matchAll(/^(.*)\r?\n\s*@look face$/gm)) if (!/^\s*@show /.test(before)) bad.push(`${f.path}: ${all.trim()}`);
    }
    expect(bad).toEqual([]);
  });

  it('has every face and cut-in the code asks for', () => {
    const code = readFileSync(new URL('../src/game.ts', import.meta.url), 'utf8');
    const ids = [...code.matchAll(/['`]((?:face|cut)\.[\w.]+?)(\.\$\{mood\})?['`]/g)].flatMap(([, id, mood]) => (mood ? ['sure', 'wince'].map((x) => `${id}.${x}`) : [id]));
    expect(ids).toHaveLength(5);
    expect(ids.filter((id) => !assetIds.has(id))).toEqual([]);
  });

  it('passes the lint: ids, vocabulary and commands, across every file', () => {
    const { problems } = lintStoryFiles(files, { vocab: Object.keys(WORDS), commands: COMMANDS });
    expect(problems).toEqual([]);
  });

  it('only references words, evidence, people, cases and assets that exist', () => {
    for (const m of source.matchAll(/^\s*@(\w+)(?:[ \t]+(\S+))?(?:[ \t]+(\S+))?/gm)) {
      const [, cmd, arg, arg2] = m;
      if (cmd === 'teach' || cmd === 'mark') expect(WORDS[arg]?.taught, `${cmd} ${arg} is a taught word`).toBe(true);
      if (cmd === 'evidence') expect(EVIDENCE[arg], arg).toBeTruthy();
      if (cmd === 'profile') expect(PROFILES[arg], arg).toBeTruthy();
      if (cmd === 'end') expect(CASES[arg], arg).toBeTruthy();
      if (cmd === 'bg' && arg !== 'none') expect(assetIds.has(`bg.${arg}`), `bg.${arg}`).toBe(true);
      if (cmd === 'music' && arg !== 'none') expect(assetIds.has(`music.${arg}`), `music.${arg}`).toBe(true);
      if (cmd === 'sfx') expect(assetIds.has(`sfx.${arg}`), `sfx.${arg}`).toBe(true);
      if (cmd === 'show' || cmd === 'pose') expect(assetIds.has(`char.${arg}.${arg2 ?? 'normal'}`), `char.${arg}.${arg2 ?? 'normal'}`).toBe(true);
    }
    for (const s of Object.values(SPEAKERS)) {
      if (s.actor) expect(assetIds.has(`char.${s.actor}.normal`), s.actor).toBe(true);
      if (s.face) expect(assetIds.has(s.face), s.face).toBe(true);
    }
    for (const [, who, face] of source.matchAll(/^\s*([A-Z]+):.* #face:(\w+)/gm)) expect([".", "_"].some((x) => assetIds.has(`face.${who.toLowerCase()}${x}${face}`)), `face.${who}.${face}`).toBe(true);
    for (const sp of source.matchAll(/^\s*(?:-\s*\d+:\s*)?([A-Z][A-Z_]+):/gm)) expect(SPEAKERS[sp[1]], `speaker ${sp[1]}`).toBeTruthy();
  });

  it('scores every cross-examination: its own entrance, the last one on the chase', () => {
    for (const f of files.filter((x) => /_trial|case8/.test(x.path))) {
      const lines = f.source.split(/\r?\n/).map((l) => l.trim());
      const cues = lines.flatMap((l, i) => (l.startsWith('@cross ') ? [lines.slice(Math.max(0, i - 12), i).filter((x) => x.startsWith('@music ')).pop() ?? 'nothing'] : []));
      expect(cues.length, f.path).toBeGreaterThan(2);
      for (const c of cues) expect(['@music jinmon restart', '@music saigo restart', '@music hitori'], `${f.path}: ${c}`).toContain(c);
      if (!f.path.endsWith('case8.ink')) expect(cues.pop(), f.path).toBe('@music saigo restart');
    }
    // A shock lands in silence: the music is cut dead just before it.
    for (const m of source.matchAll(/^(.*)\r?\n\s*@sfx shock/gm)) expect(m[1].trim()).toBe('@music none cut');
  });

  it('has an icon for every piece of evidence, a voice entry for every taught word, and known words on evidence', () => {
    for (const e of Object.values(EVIDENCE)) {
      expect(assetIds.has(`ev.${e.id}`), e.id).toBe(true);
      for (const w of tokenIds(e.jp ?? '')) expect(WORDS[w], `${e.id}: [${w}]`).toBeTruthy();
    }
    for (const w of Object.values(WORDS)) if (w.taught) expect(assetIds.has(`voice.word.${w.id}`), w.id).toBe(true);
  });

  it('gives every Japanese quotation and every statement a translation', () => {
    for (const f of files) {
      f.source.split(/\r?\n/).forEach((l, i) => {
        const line = l.trim();
        if (line.startsWith('//')) return;
        const quoted = /^(?:-\s*\d+:\s*)?[A-Z_]+:\s*「/.test(line);
        if ((quoted || line.includes('#stmt')) && !line.includes('#via')) expect(line, `${f.path.split(/[\\/]/).pop()}:${i + 1}`).toMatch(/#en:\S/);
      });
    }
  });

  it('never prints a choice label as a line (every choice is in [brackets])', () => {
    // Without brackets Ink prints the label after the pick, and glues the next line onto it,
    // so "Look: The register" swallowed the "@show ban eating" that followed.
    const bare = source.split(/\r?\n/).filter((l) => /^\s*[*+]\s+(\{[^}]*\}\s*)?[^\[\s{]/.test(l));
    expect(bare).toEqual([]);
  });

  it('clears the stage at the start of every case', () => {
    expect(Object.keys(CASES)).toHaveLength(8);
    // Following `next` from Case 1 visits every case once, in the season's order.
    const order: string[] = [];
    for (let c: (typeof CASES)[string] | undefined = CASES.c1; c; c = Object.values(CASES).find((x) => x.start === c!.next)) order.push(c.id);
    expect(order).toEqual(['c1', 'c2', 'c3', 'c4', 'c5', 'c7', 'c6', 'c8']);
    order.forEach((id, i) => expect(CASES[id].n, id).toBe(i + 1));
    for (const c of Object.keys(CASES)) {
      const src = readFileSync(new URL(`../src/story/case${c.slice(1)}.ink`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
      const opening = src.slice(src.indexOf(`=== ${c}_start ===`)).split('#id:')[0];
      expect(opening, c).toMatch(/^@hide$/m);
    }
  });

  it('plays Case 1 from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    p.run('start', solver(log));
    const texts = p.seen.map((s) => s.text);
    expect(texts).toContain('@verdict notguilty');
    expect(texts).toContain('@end c1');
    expect(texts).not.toContain('@verdict guilty');
    expect(p.v('cred')).toBe(5);
    // Every cross-examination and question was solved by its intended answer.
    expect(log.map((l) => l.split(':')[0])).toEqual(['c1.store.029', 'c1.x1.s3', 'c1.x2.s3', 'c1.back.001', 'c1.who.001', 'c1.x3.s5', 'c1.where.001', 'c1.wx.001', 'c1.x4.s3']);
    // The trap: nobody mentions the safe in court before Kanda claims it's empty.
    const court = texts.slice(texts.findIndex((t) => t.startsWith('@card 15 June, 10:00')));
    const firstKinko = court.findIndex((t) => /\[kinko\]|きんこ|the safe/i.test(t));
    expect(court[firstKinko]).toMatch(/^KANDA: \[kinko\]に \[okane\]は \[arimasen\]/);
    // Evidence the solution needs was all collected.
    for (const e of ['scanner', 'umbrella', 'journal', 'schedule', 'weather', 'wrapper', 'camera_front', 'ledger']) expect(String(p.v('evidence')).split(','), e).toContain(e);
    expect(p.taught.size).toBe(13);
  });

  it('takes a seal for each wrong stamp, and a lost trial goes back to the checkpoint with five seals', () => {
    const p = player(json!);
    let wrong = 0;
    const base = solver();
    p.run('start', (texts, ctx) => {
      // On Sakai's testimony, stamp the wrong thing five times before solving it.
      if (ctx.lastId === 'c1.x2.s1' && wrong < 5 && texts.includes('@present')) {
        wrong++;
        ctx.set('presented', 'badge');
        return texts.indexOf('@present');
      }
      return base(texts, ctx);
    });
    const texts = p.seen.map((s) => s.text);
    expect(texts.filter((t) => t === '@penalty').length).toBe(5);
    expect(texts).toContain('@verdict guilty');
    expect(texts.lastIndexOf('@verdict notguilty')).toBeGreaterThan(texts.indexOf('@verdict guilty'));
    // After the game over the cross-examination restarts at its first statement.
    const over = texts.indexOf('@verdict guilty');
    expect(texts.slice(over).find((t) => t.startsWith('@cross'))).toBe('@cross What I saw (Mrs. Sakai)');
  });

  it('is fair: every solution has a hint, and near misses cost nothing', () => {
    const p = player(json!);
    const base = solver();
    // The right evidence on the wrong line, or too early, or the right line but the wrong word.
    const near: Record<string, [string, string][]> = {
      // The first stamp, in the shop: a wrong pick costs nothing out here.
      'c1.store.029': [['@present', 'badge']],
      'c1.x1.s1': [['@present', 'journal']],
      'c1.x2.s3': [['@present', 'journal']],
      'c1.who.001': [['@present', 'wrapper'], ['@present', 'ledger']],
      'c1.x3.s1': [['@present', 'umbrella']],
      'c1.x3.s3': [['@present', 'umbrella']],
      'c1.x3.s5': [['@present', 'journal'], ['@point', 'kinko'], ['@point', 'okane']],
      'c1.x4.s2': [['@present', 'weather']],
      'c1.x4.s3': [['@present', 'delivery']],
    };
    let tried = 0;
    let hints = 0;
    p.run('start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        tried++;
        ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        return texts.indexOf(next[0]);
      }
      if (/^c1\.x\d\.s\d$/.test(ctx.lastId) && SOLUTIONS[ctx.lastId] && texts.includes('@hint') && hints < 20 && !p.seen.at(-1)!.tags.some((t) => t === 'id:hinted')) {
        // ask for one hint at each solution statement
        const key = `h:${ctx.lastId}`;
        if (!(p as any)[key]) {
          (p as any)[key] = true;
          hints++;
          return texts.indexOf('@hint');
        }
      }
      return base(texts, ctx);
    });
    const texts = p.seen.map((s) => s.text);
    expect(tried).toBe(12);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(hints).toBe(4);
  });

  it('plays Case 2 after Case 1, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    p.run('start', pick);
    expect(p.taught.size).toBe(13);
    p.run('c2_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c2 = texts.slice(texts.indexOf('@end c1'));
    expect(c2).toContain('@verdict notguilty');
    expect(c2).not.toContain('@verdict guilty');
    expect(c2).toContain('@end c2');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c2'))).toEqual(['c2.x1.s4', 'c2.x2.s1', 'c2.x3.s4', 'c2.x4.s3', 'c2.price.001']);
    // The case file starts again for a new case.
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'bowl_box', 'insurance', 'listing', 'notebook', 'photo', 'service_slip', 'shards']);
    expect(p.taught.size).toBe(24);
    // Teach before test: the landlady's honorific for a guest is heard before the court asks the player to compare verbs.
    expect(c2.findIndex((t) => /^OKAMI: 「9じに \[okyakusama\]が この \[heya\]に \[irasshaimashita\]/.test(t))).toBeLessThan(c2.indexOf('@cross That night at Kasumi-an (Mrs. Fujimura)'));
    expect(c2.findIndex((t) => /^OKAMI: 「\[musuko\]は とうきょうから \[mairimashita\]/.test(t))).toBeGreaterThan(0);
  });

  it('is fair in Case 2: near misses cost nothing', () => {
    const p = player(json!);
    p.run('start', solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c2.x1.s1': [['@point', 'irasshaimashita']],
      'c2.x1.s2': [['@present', 'notebook']],
      'c2.x1.s3': [['@present', 'service_slip']],
      'c2.x1.s4': [['@point', 'who']],
      'c2.x2.s1': [['@next', '']], // walk past the answer once, to reach statement 4
      'c2.x2.s2': [['@present', 'service_slip']],
      'c2.x2.s4': [['@present', 'service_slip']],
      'c2.x3.s4': [['@present', 'insurance'], ['@present', 'listing'], ['@present', 'photo']],
      'c2.x4.s3': [['@present', 'photo'], ['@present', 'shards'], ['@next', '']],
      'c2.x4.s4': [['@present', 'listing']],
      'c2.price.001': [['@present', 'service_slip']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c2_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(13);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays Case 3 after Cases 1 and 2, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    p.run('start', pick);
    p.run('c2_start', pick);
    expect(p.taught.size).toBe(24);
    p.run('c3_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c3 = texts.slice(texts.indexOf('@end c2'));
    expect(c3).toContain('@verdict notguilty');
    expect(c3).not.toContain('@verdict guilty');
    expect(c3).toContain('@end c3');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c3'))).toEqual(['c3.x1.s3', 'c3.what.001', 'c3.x2.s3', 'c3.x2.043', 'c3.x4.s4', 'c3.knife.001']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'hook', 'knife_roll', 'receipt', 'tuna']);
    expect(p.taught.size).toBe(34);
    // Teach before test: both counting words are heard with real objects before the florist testifies.
    const cross = c3.indexOf('@cross Ten past eleven (Mrs. Kinoshita)');
    expect(c3.findIndex((t) => /^OLLIE: 「バラを 2\[hon\]/.test(t))).toBeLessThan(cross);
    expect(c3.findIndex((t) => /^KINOSHITA: 「かみは 2\[mai\]/.test(t))).toBeLessThan(cross);
    // The market meaning of いっぽん is heard before the midnight testimony.
    expect(c3.findIndex((t) => /^KURODA: 「\[maguro\] \[hon:いっぽん\]/.test(t))).toBeLessThan(c3.indexOf('@cross At midnight (Mrs. Kinoshita)'));
  });

  it('is fair in Case 3: near misses cost nothing', () => {
    const p = player(json!);
    p.run('start', solver());
    p.run('c2_start', solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c3.x1.s3': [['@point', 'what'], ['@point', 'nanika'], ['@present', 'receipt'], ['@present', 'knife_roll']],
      'c3.x2.s1': [['@present', 'receipt']],
      'c3.x2.s2': [['@present', 'receipt']],
      'c3.x2.s4': [['@present', 'receipt']],
      'c3.x2.s3': [['@point', 'hon'], ['@point', 'what'], ['@present', 'hook'], ['@next', '']],
      'c3.x2.s5': [['@present', 'tuna'], ['@point', 'hon'], ['@present', 'receipt']],
      // Naming your own client, or the victim, is a slip of the tongue, not a wrong answer.
      'c3.x2.043': [['@name', 'joy'], ['@name', 'hamada']],
      'c3.x4.s2': [['@present', 'hook']],
      'c3.x4.s4': [['@point', 'hon'], ['@next', '']],
      'c3.x4.s5': [['@present', 'knife_roll'], ['@present', 'hook']],
      'c3.knife.001': [['@present', 'tuna'], ['@present', 'hook']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c3_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(21);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays Case 4 after Cases 1 to 3, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    for (const k of ['start', 'c2_start', 'c3_start']) p.run(k, pick);
    expect(p.taught.size).toBe(34);
    p.run('c4_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c4 = texts.slice(texts.indexOf('@end c3'));
    expect(c4).toContain('@verdict notguilty');
    expect(c4).not.toContain('@verdict guilty');
    expect(c4).toContain('@end c4');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c4'))).toEqual(['c4.x1.s3', 'c4.x2.s4', 'c4.x3.s4', 'c4.x4.s4', 'c4.why.001']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'cue_sheet', 'envelope', 'memo', 'note', 'trophy']);
    expect(p.taught.size).toBe(43);
    // Teach before test: both kinds of glue are taught before the stagehand testifies, and the
    // director's tell (Osaka word, Tokyo glue) is planted in the investigation.
    const cross = c4.indexOf('@cross What I heard (Mr. Nishi)');
    expect(c4.findIndex((t) => /^BAN: 「\[honma\]\[ya\]/.test(t))).toBeLessThan(cross);
    expect(c4.findIndex((t) => /^HARU: In Tokyo, "it's true" is ほんとう\[da\]/.test(t))).toBeLessThan(cross);
    expect(c4.findIndex((t) => /^KANZAKI: 「たこやき？ これ、めっちゃ うまいんだ/.test(t))).toBeLessThan(cross);
  });

  it('is fair in Case 4: near misses cost nothing', () => {
    const p = player(json!);
    for (const k of ['start', 'c2_start', 'c3_start']) p.run(k, solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c4.x1.s3': [['@point', 'honma'], ['@point', 'akan'], ['@present', 'cue_sheet'], ['@present', 'memo'], ['@next', '']],
      'c4.x1.s4': [['@present', 'memo']],
      'c4.x1.s5': [['@present', 'note']],
      'c4.x2.s3': [['@present', 'note'], ['@present', 'cue_sheet']],
      // Pointing at the lie is right; a word just can't prove it.
      'c4.x2.s4': [['@point', 'gakuya']],
      'c4.x3.s1': [['@present', 'cue_sheet']],
      // The memo proves an accent, not a room.
      'c4.x3.s2': [['@present', 'cue_sheet'], ['@present', 'memo']],
      'c4.x3.s4': [['@next', '']],
      'c4.x3.s5': [['@present', 'envelope'], ['@present', 'trophy']],
      'c4.x4.s4': [['@point', 'honma'], ['@point', 'chau'], ['@point', 'da'], ['@next', '']],
      'c4.x4.s5': [['@present', 'envelope']],
      'c4.why.001': [['@present', 'note']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c4_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(19);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays Case 5 after Cases 1 to 4, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    for (const k of ['start', 'c2_start', 'c3_start', 'c4_start']) p.run(k, pick);
    expect(p.taught.size).toBe(43);
    p.run('c5_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c5 = texts.slice(texts.indexOf('@end c4'));
    expect(c5).toContain('@verdict notguilty');
    expect(c5).not.toContain('@verdict guilty');
    expect(c5).toContain('@end c5');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c5'))).toEqual(['c5.x1.s2', 'c5.who.010', 'c5.x2.s3', 'c5.sale.002', 'c5.x4.s3']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'bowl', 'contract', 'fan', 'link', 'tip']);
    expect(p.taught.size).toBe(51);
    // Teach before test: the ぶぶづけ custom and the watch are both planted before Mio testifies.
    const cross = c5.indexOf('@cross The last guest (Miss Tokunaga)');
    expect(c5.findIndex((t) => /^HARU: Detective\. When a Kyoto host offers you ぶぶづけ/.test(t))).toBeLessThan(cross);
    expect(c5.findIndex((t) => /^BAN: So I said yes please/.test(t))).toBeLessThan(cross);
    expect(c5.findIndex((t) => /^HARU: The watch\. In Kyoto, nobody compliments your watch/.test(t))).toBeLessThan(cross);
  });

  it('is fair in Case 5: near misses cost nothing', () => {
    const p = player(json!);
    for (const k of ['start', 'c2_start', 'c3_start', 'c4_start']) p.run(k, solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c5.x1.s2': [['@point', 'dosu'], ['@point', 'okaasan'], ['@next', '']],
      'c5.x1.s3': [['@present', 'bowl']],
      // Who ate? The bowl is the right thing, not the right answer.
      'c5.who.010': [['@present', 'bowl']],
      // Sakaki has an answer for the note now; the tip is a nudge in his cross, not a win.
      'c5.x2.s1': [['@present', 'tip']],
      'c5.x2.s3': [['@point', 'okaasan'], ['@next', '']],
      // The burned contract against "Okaasan adored me": right, but too early.
      'c5.x2.s4': [['@present', 'contract']],
      'c5.x2.s5': [['@present', 'bowl'], ['@point', 'bubuzuke']],
      'c5.sale.002': [['@present', 'link']],
      'c5.x4.s1': [['@point', 'tokei'], ['@present', 'link']],
      'c5.x4.s3': [['@point', 'tokei'], ['@next', '']],
      'c5.x4.s4': [['@present', 'fan']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c5_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(14);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays the snow case sixth, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    for (const k of SEASON.slice(0, 5)) p.run(k, pick);
    expect(p.taught.size).toBe(51);
    p.run('c7_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c7 = texts.slice(texts.indexOf('@end c5'));
    expect(c7).toContain('@verdict notguilty');
    expect(c7).not.toContain('@verdict guilty');
    expect(c7).toContain('@end c7');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c7'))).toEqual(['c7.x1.s3', 'c7.key.001', 'c7.x2.s3', 'c7.cold.001', 'c7.x3.s3', 'c7.boots.001', 'c7.name.001']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'boots', 'drift_photo', 'glass_photo', 'key_list', 'weather_log']);
    expect(p.taught.size).toBe(63);
    // One line per case from Case 2 that the player reads without Haru.
    expect(p.reads).toEqual(['c2.price.090', 'c3.epi.090', 'c4.epi.011', 'c5.epi.090', 'c7.epi.091']);
    // Every sound word is heard, and taught, before the court needs it.
    const cross = c7.indexOf('@cross What I heard (Mr. Arai)');
    for (const id of ['kacha', 'gashan', 'dosa', 'kyukkyu', 'zakuzaku']) expect(c7.indexOf('@teach ' + id)).toBeLessThan(cross);
  });

  it('is fair in the snow case: near misses cost nothing', () => {
    const p = player(json!);
    for (const k of SEASON.slice(0, 5)) p.run(k, solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c7.x1.s3': [['@present', 'glass_photo'], ['@next', '']],
      'c7.x1.s4': [['@present', 'drift_photo'], ['@point', 'yuki']],
      'c7.x1.s5': [['@present', 'glass_photo']],
      'c7.key.001': [['@present', 'glass_photo']],
      'c7.x2.s3': [['@present', 'weather_log'], ['@point', 'yuki'], ['@next', '']],
      'c7.x2.s4': [['@present', 'drift_photo']],
      'c7.x2.s2': [['@present', 'drift_photo']],
      'c7.cold.001': [['@present', 'glass_photo']],
      'c7.x3.s1': [['@present', 'weather_log']],
      'c7.x3.s2': [['@present', 'boots']],
      'c7.x3.s3': [['@next', '']],
      'c7.x3.s5': [['@point', 'zutto']],
      'c7.boots.001': [['@present', 'key_list']],
      'c7.name.001': [['@name', 'kitano'], ['@name', 'arai'], ['@name', 'callum']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c7_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(17);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays the hashi case seventh, reading alone, from the first line to the verdict', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    for (const k of SEASON.slice(0, 6)) p.run(k, pick);
    expect(p.taught.size).toBe(63);
    p.run('c6_start', pick);
    const texts = p.seen.map((s) => s.text);
    const c6 = texts.slice(texts.indexOf('@end c7'));
    expect(c6).toContain('@verdict notguilty');
    expect(c6).not.toContain('@verdict guilty');
    expect(c6).toContain('@end c6');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c6'))).toEqual(['c6.x1.s2', 'c6.x2.s4', 'c6.x2.s5', 'c6.haru.007', 'c6.x3.s2', 'c6.sleeve.001']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'cash', 'cctv', 'hina_note']);
    expect(p.taught.size).toBe(66);
    // All three kanji are taught before the first solo cross.
    const cross = c6.indexOf('@cross The note (Detective Kuze)');
    for (const id of ['hashi_bridge', 'hashi_edge', 'hashi_chop']) expect(c6.indexOf('@teach ' + id)).toBeLessThan(cross);
  });

  it('is fair in the hashi case: near misses cost nothing', () => {
    const p = player(json!);
    for (const k of SEASON.slice(0, 6)) p.run(k, solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c6.x1.s2': [['@point', 'hashi_bridge'], ['@point', 'okane'], ['@next', '']],
      'c6.x1.s3': [['@point', 'tsuuyaku']],
      'c6.x1.s5': [['@present', 'hina_note'], ['@present', 'cctv']],
      'c6.x2.s3': [['@point', 'hashi_bridge']],
      'c6.x2.s4': [['@point', 'hashi_edge'], ['@point', 'zutto']],
      'c6.x2.s5': [['@present', 'hina_note'], ['@present', 'cash']],
      'c6.haru.007': [['@present', 'hina_note']],
      'c6.x3.s2': [['@next', '']],
      'c6.x3.s4': [['@present', 'cctv']],
      'c6.x3.s5': [['@point', 'hashi_chop']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c6_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(13);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it('plays Case 8 last, and closes case number one', () => {
    const p = player(json!);
    const log: string[] = [];
    const pick = solver(log);
    for (const k of SEASON.slice(0, 7)) p.run(k, pick);
    p.run('c8_start', solver(log)); // a fresh route: "Talk: Haru" was used up in Case 2
    const texts = p.seen.map((s) => s.text);
    const c8 = texts.slice(texts.indexOf('@end c6'));
    expect(c8).toContain('@verdict notguilty');
    expect(c8).not.toContain('@verdict guilty');
    expect(c8.at(-1)).toBe('@end c8');
    expect(p.v('cred')).toBe(5);
    expect(log.map((l) => l.split(':')[0]).filter((id) => id.startsWith('c8'))).toEqual(['c8.x1.s3', 'c8.pg.s1', 'c8.x2.s4', 'c8.x2.s5']);
    expect(String(p.v('evidence')).split(',').sort()).toEqual(['badge', 'constable', 'query', 'query_original', 'record']);
    expect(p.taught.size).toBe(68);
    expect(p.reads).toEqual(['c2.price.090', 'c3.epi.090', 'c4.epi.011', 'c5.epi.090', 'c7.epi.091', 'c6.epi.008', 'c8.epi.014']);
    // Teach before test, across the whole season: the name on the seal in Case 2, the two sorries in the snow, the sink at the firm.
    const page = texts.indexOf('@cross What the constable heard (Prosecutor Amagi)');
    for (const id of ['amagi', 'gomennasai', 'taihen', 'soorii', 'yua']) {
      expect(texts.indexOf('@teach ' + id), id).toBeGreaterThan(0);
      expect(texts.indexOf('@teach ' + id), id).toBeLessThan(page);
    }
    // The docket counts up from two, and only the last case is number one.
    const docket = texts.filter((t) => /^JUDGE: 「だい.ごう じけん。」$/.test(t)).map((t) => t.match(/だい(.)ごう/)![1]);
    expect(docket.join('')).toBe('23456781');
  });

  it('is fair in Case 8: near misses cost nothing', () => {
    const p = player(json!);
    for (const k of SEASON.slice(0, 7)) p.run(k, solver());
    const base = solver();
    const near: Record<string, [string, string][]> = {
      'c8.x1.s3': [['@present', 'query'], ['@present', 'record'], ['@point', 'gomennasai'], ['@next', '']],
      'c8.x1.s4': [['@point', 'tsuuyaku']],
      'c8.x1.s5': [['@present', 'constable']],
      'c8.pg.s1': [['@point', 'soorii']],
      'c8.x2.s2': [['@present', 'query'], ['@present', 'constable']],
      'c8.x2.s3': [['@present', 'query'], ['@point', 'arimasen']],
      'c8.x2.s4': [['@present', 'query']],
    };
    let tried = 0;
    const start = p.seen.length;
    p.run('c8_start', (texts, ctx) => {
      const next = near[ctx.lastId]?.shift();
      if (next && texts.includes(next[0])) {
        if (next[0] !== '@next') {
          tried++;
          ctx.set(next[0] === '@point' ? 'pointed' : 'presented', next[1]);
        }
        return texts.indexOf(next[0]);
      }
      // The other two names on the seal, and the other sorry, are free too.
      for (const free of ['おかだ', 'はなむら', 'ごめんなさい。'])
        if (texts.includes(free)) {
          tried++;
          return texts.indexOf(free);
        }
      return base(texts, ctx);
    });
    const texts = p.seen.slice(start).map((s) => s.text);
    expect(tried).toBe(14);
    expect(texts.filter((t) => t === '@penalty').length).toBe(0);
    expect(texts).toContain('@verdict notguilty');
  });

  it("accepts the wrapper against either of Kanda's times", () => {
    const p = player(json!);
    const log: string[] = [];
    const sols = { ...SOLUTIONS, 'c1.x4.s2': ['@present', 'wrapper'] } as typeof SOLUTIONS;
    p.run('start', solver(log, sols));
    expect(log.at(-1)).toBe('c1.x4.s2: @present wrapper');
    expect(p.seen.map((s) => s.text)).toContain('@verdict notguilty');
  });
});
