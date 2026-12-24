// Generates placeholder assets and a <name>.prompt.md file next to each one,
// from public/assets/manifest.json. Run: npm run placeholders
// Only files whose manifest entry has status "placeholder" are (re)written,
// so finished assets are never overwritten.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, join, basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets');
const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const write = (rel, data) => {
  const p = join(root, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, data);
};
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>\n`;
const FONT = "font-family=\"'Zen Kaku Gothic New','Hiragino Sans','Yu Gothic',sans-serif\"";

function wrap(text, max) {
  const out = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) {
      out.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) out.push(line);
  return out;
}
const textBlock = (lines, x, y, size, fill) =>
  lines.map((l, i) => `<text x="${x}" y="${y + i * size * 1.35}" text-anchor="middle" font-size="${size}" fill="${fill}" ${FONT}>${esc(l)}</text>`).join('');

// ---------- images ----------
function portraitSvg(a) {
  const W = a.width, H = a.height, c = a.color;
  const pose = a.id.split('.')[2];
  // A simple silhouette whose posture hints at the pose.
  const tilt = { shout: -8, slam: 0, shock: 10, breakdown: 0, worried: 4, sweat: 3, unsure: 6, smirk: -3, annoyed: -4, eating: 0, relieved: -5 }[pose] ?? 0;
  const headY = pose === 'breakdown' ? H * 0.5 : H * 0.3;
  return svg(W, H, `
<g transform="rotate(${tilt} ${W / 2} ${H})">
  <path d="M${W * 0.14} ${H} C${W * 0.16} ${H * 0.62} ${W * 0.3} ${H * 0.5} ${W / 2} ${H * 0.5} C${W * 0.7} ${H * 0.5} ${W * 0.84} ${H * 0.62} ${W * 0.86} ${H} Z" fill="${c}"/>
  <circle cx="${W / 2}" cy="${headY}" r="${W * 0.16}" fill="#f1d3b3" stroke="#1c2236" stroke-width="8"/>
  <path d="M${W * 0.34} ${headY - W * 0.06} Q${W / 2} ${headY - W * 0.26} ${W * 0.66} ${headY - W * 0.06}" fill="#1c2236"/>
</g>
<rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="26 14" rx="24"/>
<rect x="${W * 0.1}" y="${H * 0.03}" width="${W * 0.8}" height="120" rx="12" fill="#1c2236cc"/>
<text x="${W / 2}" y="${H * 0.03 + 62}" text-anchor="middle" font-size="58" font-weight="700" fill="#f4ecdc" ${FONT}>${esc(a.label)}</text>
<text x="${W / 2}" y="${H * 0.03 + 100}" text-anchor="middle" font-size="22" fill="#f4ecdcaa" font-family="monospace">${a.id} · placeholder</text>`);
}
function faceSvg(a) {
  const W = a.width, c = a.color;
  return svg(W, W, `<rect width="${W}" height="${W}" fill="#f4ecdc"/><circle cx="${W / 2}" cy="${W * 0.46}" r="${W * 0.3}" fill="#f1d3b3" stroke="#1c2236" stroke-width="6"/>
<path d="M${W * 0.2} ${W * 0.4} Q${W / 2} ${W * 0.02} ${W * 0.8} ${W * 0.4}" fill="${c}"/>
<rect x="0" y="${W * 0.8}" width="${W}" height="${W * 0.2}" fill="${c}"/>
<text x="${W / 2}" y="${W * 0.95}" text-anchor="middle" font-size="${W * 0.11}" font-weight="700" fill="#fff" ${FONT}>${esc(a.label)}</text>`);
}
function bgSvg(a) {
  const W = a.width, H = a.height, c = a.color;
  return svg(W, H, `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#1c2236"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<rect x="${W / 3}" y="0" width="${W / 3}" height="${H}" fill="#ffffff08" stroke="#ffffff22" stroke-width="3" stroke-dasharray="16 12"/>
<text x="${W / 2}" y="${H * 0.12}" text-anchor="middle" font-size="76" font-weight="700" fill="#ffffffdd" ${FONT}>${esc(a.label)}</text>
<text x="${W / 2}" y="${H * 0.12 + 46}" text-anchor="middle" font-size="26" fill="#ffffff99" font-family="monospace">${a.id} · ${W}×${H} · placeholder</text>
${textBlock(wrap(a.prompt, 46).slice(0, 12), W / 2, H * 0.24, 28, '#ffffffbb')}
<text x="${W / 2}" y="${H * 0.96}" text-anchor="middle" font-size="24" fill="#ffffff66" font-family="monospace">dashed: the character stands here</text>`);
}
function evidenceSvg(a) {
  const W = a.width, c = a.color;
  return svg(W, W, `<rect width="${W}" height="${W}" rx="28" fill="#f4ecdc"/>
<rect x="${W * 0.2}" y="${W * 0.16}" width="${W * 0.6}" height="${W * 0.52}" rx="18" fill="${c}" stroke="#1c2236" stroke-width="10"/>
<text x="${W / 2}" y="${W * 0.84}" text-anchor="middle" font-size="${W * 0.085}" font-weight="700" fill="#1c2236" ${FONT}>${esc(a.label)}</text>
<text x="${W / 2}" y="${W * 0.94}" text-anchor="middle" font-size="20" fill="#7a6a4a" font-family="monospace">${a.id} · placeholder</text>`);
}

// ---------- audio ----------
const RATE = 16000;
const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
let seed = 1; // seeded noise: regenerating gives byte-identical files (no git churn)
const noise = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
function render(seconds, events) {
  seed = 1;
  const n = Math.round(seconds * RATE), buf = new Float32Array(n);
  for (const [t0, dur, f, g, wave = 'tri', decay = 3] of events) {
    const s0 = Math.round(t0 * RATE), len = Math.round(dur * RATE);
    for (let i = 0; i < len && s0 + i < n; i++) {
      const t = i / RATE, ph = (t * f) % 1;
      const v = wave === 'sq' ? (ph < 0.5 ? 1 : -1) * 0.5 : wave === 'sine' ? Math.sin(2 * Math.PI * ph) : wave === 'noise' ? noise() * 2 - 1 : 4 * Math.abs(ph - 0.5) - 1;
      const env = Math.min(1, i / (0.005 * RATE)) * Math.exp((-decay * t) / dur);
      buf[s0 + i] += v * g * env;
    }
  }
  return buf;
}
function wav(buf) {
  const data = Buffer.alloc(buf.length * 2);
  for (let i = 0; i < buf.length; i++) data.writeInt16LE((Math.max(-1, Math.min(1, buf[i])) * 32767) | 0, i * 2);
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + data.length, 4); h.write('WAVE', 8); h.write('fmt ', 12);
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(RATE, 24);
  h.writeUInt32LE(RATE * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}
// The motif: A4-C5 then down to G4, like a seal pressed and lifted.
const motif = (t0, g = 0.22, step = 0.22, wave = 'sine') => [[t0, 0.4, NOTE(69), g, wave], [t0 + step, 0.4, NOTE(72), g, wave], [t0 + step * 2.5, 0.8, NOTE(67), g, wave]];
const MUSIC = { investigation: [57, 0.29, 'maj'], lobby: [52, 0.42, 'min'], court: [55, 0.27, 'min'], tension: [50, 0.31, 'min'], night: [53, 0.38, 'maj'], victory: [60, 0.25, 'maj'] };
function musicFor(a) {
  const name = a.id.split('.')[1];
  const [root, beat, mode] = MUSIC[name] ?? [57, 0.3, 'maj'];
  const chord = mode === 'min' ? [0, 3, 7, 10] : [0, 4, 7, 11];
  const ev = [];
  for (let t = 0, i = 0; t < a.seconds - 0.3; t += beat, i++) {
    ev.push([t, beat * 1.5, NOTE(root - 12 + chord[i % 4]), 0.11, 'tri']);
    if (i % 2 === 0) ev.push([t, 0.04, 0, 0.05, 'noise']);
  }
  for (let t = 0.6; t < a.seconds - 2; t += 8) ev.push(...motif(t, 0.15, beat, 'sine'));
  return render(a.seconds, ev);
}
function sfxFor(a) {
  const s = a.seconds;
  switch (a.id) {
    case 'sfx.blip': return render(s, [[0, s, 880, 0.2, 'sq']]);
    case 'sfx.stamp': return render(s, [[0, 0.25, 70, 0.7, 'sine', 4], [0, 0.05, 0, 0.5, 'noise'], [0.02, 0.12, 180, 0.3, 'tri', 5]]);
    case 'sfx.penalty': return render(s, [[0, 0.12, 0, 0.4, 'noise'], [0.08, 0.2, NOTE(60), 0.3, 'tri'], [0.26, 0.3, NOTE(55), 0.3, 'tri']]);
    case 'sfx.verdict': return render(s, [[0, 0.25, 70, 0.7, 'sine', 4], [0, 0.05, 0, 0.5, 'noise'], [0.45, 0.25, 70, 0.7, 'sine', 4], [0.45, 0.05, 0, 0.5, 'noise'], ...motif(0.8, 0.3, 0.12)]);
    case 'sfx.got': return render(s, [[0, 0.12, 0, 0.15, 'noise'], [0.1, 0.25, NOTE(76), 0.25, 'sine'], [0.22, 0.28, NOTE(83), 0.25, 'sine']]);
    case 'sfx.note': return render(s, [[0, 0.15, 0, 0.12, 'noise'], [0.18, 0.06, 120, 0.3, 'sine'], [0.22, 0.15, NOTE(96), 0.1, 'sine']]);
    case 'sfx.door': return render(s, [[0, s, 0, 0.18, 'noise'], [0, s, 90, 0.3, 'tri']]);
    case 'sfx.thud': return render(s, [[0, s, 55, 0.6, 'sine', 5], [0, 0.08, 0, 0.2, 'noise']]);
    case 'sfx.crinkle': return render(s, [[0, 0.08, 0, 0.2, 'noise'], [0.12, 0.08, 0, 0.18, 'noise'], [0.25, 0.1, 0, 0.15, 'noise']]);
    case 'sfx.gallery': return render(s, [[0, s, 0, 0.12, 'noise', 1], [0, s, 220, 0.04, 'tri', 1]]);
    case 'sfx.slam': return render(s, [[0, 0.2, 90, 0.6, 'sine', 5], [0, 0.06, 0, 0.4, 'noise']]);
    case 'sfx.shock': return render(s, [[0, s, NOTE(50), 0.3, 'sq'], [0, s, NOTE(56), 0.3, 'sq']]);
    case 'sfx.phone': return render(s, [[0, 0.2, 1200, 0.2, 'sine', 0.5], [0.3, 0.2, 1200, 0.2, 'sine', 0.5]]);
    case 'sfx.phone_off': return render(s, [[0, s, 600, 0.2, 'sine', 1]]);
    default: return render(s, [[0, s, 440, 0.2, 'sine']]);
  }
}

// ---------- prompts ----------
// The game ships WebP. Deliver PNG if that is what the tool makes: `npm run webp` converts it.
const FORMAT = { portrait: 'WebP with transparency', face: 'WebP', bg: 'WebP', fg: 'WebP with transparency', evidence: 'WebP', music: 'MP3 with loop points', sfx: 'MP3', voice: 'MP3' };
function promptMd(a) {
  const style = manifest.styles[a.style] || '';
  const size = a.width ? `${a.width}×${a.height} px` : a.seconds ? `about ${a.seconds} s placeholder (see the prompt for the real length)` : 'one clip';
  const lines = [
    `# ${a.id}`,
    '',
    `- **Kind:** ${a.kind}`,
    `- **Status:** ${a.status}`,
    `- **${{ placeholder: 'Placeholder', planned: 'Planned' }[a.status] ?? 'Current'} file:** ${a.file ?? '(none: the game uses browser speech synthesis until a clip exists)'}`,
    `- **Final size / format:** ${size}${FORMAT[a.kind] ? ', ' + FORMAT[a.kind] : ''}`,
  ];
  if (a.standIn) lines.push(`- **Shown until it exists:** ${a.standIn}`);
  if (a.text) lines.push(`- **Spoken text:** ${a.text}`);
  if (a.redo) lines.push('', '## Why this is being redone', '', a.redo);
  const block = (title, st, prompt, notes) => {
    lines.push('', `## ${title}`, '', '```text', [st, prompt].filter(Boolean).join('\n\n'), '```');
    if (notes) lines.push('', '### Notes', '', notes);
  };
  if (a.next) block('Prompt (paste this whole block)', manifest.styles[a.next.style], a.next.prompt, a.next.notes);
  block(a.next ? 'For the record: the prompt behind the current file' : a.style === 'render' ? 'Prompt (also the description the scene file was built to)' : 'Prompt (paste this whole block)', style, a.prompt, a.notes);
  lines.push('', '## Acceptance checklist', '');
  if (a.width) lines.push(`- [ ] Exactly ${a.width}×${a.height} px`);
  if (a.kind === 'portrait') lines.push('- [ ] Transparent background; the same person, clothes and line work as in the character\'s other poses');
  if (a.kind === 'bg') lines.push('- [ ] Middle third calm (a character stands there); no legible text anywhere');
  if (a.kind === 'evidence') lines.push('- [ ] Reads clearly at 56 px; one object, centred');
  if (a.kind === 'music') lines.push('- [ ] Loops without a click or gap; quotes the A-C-G motif');
  if (a.kind === 'voice') lines.push('- [ ] Pronunciation checked by a native speaker');
  lines.push('- [ ] No watermark', '- [ ] Licence recorded in the manifest `source` field', '',
    '## When it is done', '', `Save the file next to this one (replacing the current file), change \`file\` for \`${a.id}\` in \`public/assets/manifest.json\`, set \`status\` to \`final\`, delete any \`redo\`, \`next\` and \`standIn\` fields and fill in \`source\`. Then run \`npm run webp\` to convert PNGs.`, '');
  return lines.join('\n');
}

// ---------- run ----------
const index = ['# Asset list', '', 'Generated by `npm run placeholders` from `manifest.json`. Each asset has a prompt file next to it.', '', '| ID | Kind | Status | File | Prompt |', '| --- | --- | --- | --- | --- |'];
let made = 0;
for (const a of manifest.assets) {
  const promptRel = a.file ? join(dirname(a.file), basename(a.file, extname(a.file)) + '.prompt.md') : join('voice', a.id.replace(/^voice\./, '') + '.prompt.md');
  write(promptRel, promptMd(a));
  index.push(`| ${a.id} | ${a.kind} | ${a.status} | ${a.file ?? '(speech synthesis)'} | [prompt](${promptRel.replace(/\\/g, '/')}) |`);
  if (a.status !== 'placeholder' || !a.file) continue;
  let data = null;
  if (a.kind === 'portrait') data = portraitSvg(a);
  else if (a.kind === 'face') data = faceSvg(a);
  else if (a.kind === 'bg') data = bgSvg(a);
  else if (a.kind === 'evidence') data = evidenceSvg(a);
  else if (a.kind === 'music') data = wav(musicFor(a));
  else if (a.kind === 'sfx') data = wav(sfxFor(a));
  if (data) {
    write(a.file, data);
    made++;
  }
}
write('ASSETS.md', index.join('\n') + '\n');
console.log(`Placeholders written: ${made}; prompt files: ${manifest.assets.length}`);
