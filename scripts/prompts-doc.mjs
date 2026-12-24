// Collects every asset prompt into one hand-off document for an image, music or
// voice model: docs/asset-prompts.md. Run: npm run prompts
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const manifest = JSON.parse(readFileSync(new URL('../public/assets/manifest.json', import.meta.url), 'utf8'));
const out = fileURLToPath(new URL('../docs/asset-prompts.md', import.meta.url));

const KINDS = [
  ['portrait', 'Character portraits', 'Transparent WebP, 900×1200. All poses of one character share one design; the game evens out size and height (`src/ui/faces.ts`).'],
  ['face', 'Name-plate faces', 'WebP, 256×256, shown in a circle beside the speaker\'s name.'],
  ['bg', 'Backgrounds', 'WebP. Painted ones are 1080×1350 (4:5); rendered ones are 1080×1760, made by `node scripts/art/render.mjs <id>` from the scene files in scripts/art/places/. The character stands in the middle third.'],
  ['fg', 'Foreground layers', 'Transparent WebP, 1080×1760, drawn over the character: desks in court, the glass in the visiting room. Made by the same renderer.'],
  ['evidence', 'Evidence icons', 'WebP, 512×512, shown at 56 px in the case file.'],
  ['music', 'Music', 'MP3, 44.1 kHz stereo, with a lead-in and loop points in the manifest. Made by scripts/audio/score/.'],
  ['sfx', 'Sound effects', 'Mono 44.1 kHz MP3. Made by scripts/audio/sfx.py.'],
  ['voice', 'Word voice clips', 'Mono 44.1 kHz MP3, voiced by VOICEVOX:満別花丸. Made by scripts/audio/voice.py. Without a clip the game falls back to the browser\'s Japanese speech synthesis.'],
];

const status = manifest.assets.reduce((m, a) => ((m[a.status] = (m[a.status] ?? 0) + 1), m), {});
const lines = [
  '# HANKO! — asset prompts',
  '',
  `Generated from \`public/assets/manifest.json\` by \`npm run prompts\`. ${manifest.assets.length} assets (${Object.entries(status).map(([k, v]) => `${v} ${k}`).join(', ')}).`,
  '',
  'How to use: give each block below to the model for its kind (image, music, sound, voice). Every block already contains the shared style text for its kind, so it can be pasted on its own. Save the result next to the file named under the block, then in the manifest change `file`, set `status` to `final` and fill in `source` (model or artist, licence). Images ship as WebP: `npm run webp` converts PNGs. Entries with status `redo` have a finished image that needs doing again, for the reason given: use the prompt under "Make this"; the older prompt is the record of how the current file was made. Entries with status `planned` have no file yet; the game shows their stand-in until the file exists and the status is `final`. The same prompts also sit next to each placeholder as `<name>.prompt.md`.',
  '',
  '## Shared style blocks',
  '',
];
for (const [k, v] of Object.entries(manifest.styles)) lines.push(`**${k}**`, '', '```text', v, '```', '');
for (const [kind, title, spec] of KINDS) {
  const list = manifest.assets.filter((a) => a.kind === kind);
  const block = (style, prompt) => ['```text', [manifest.styles[style], prompt].filter(Boolean).join('\n\n'), '```', ''];
  if (!list.length) continue;
  lines.push(`## ${title} (${list.length})`, '', spec, '');
  for (const a of list) {
    lines.push(`### ${a.id}`, '');
    lines.push(`${a.status === 'placeholder' ? 'Placeholder' : a.status === 'planned' ? 'To make' : 'File'}: \`${a.file ?? '(speech synthesis)'}\` · status: ${a.status}${a.standIn ? ` · until then: ${a.standIn}` : ''}${a.text ? ` · says: ${a.text}` : ''}`, '');
    if (a.redo) lines.push(`**Redo:** ${a.redo}`, '');
    if (a.next) lines.push('**Make this:**', '', ...block(a.next.style, a.next.prompt), `> ${a.next.notes}`, '', '**The current file was made from:**', '');
    lines.push(...block(a.style, a.prompt));
    if (a.notes) lines.push(`> ${a.notes}`, '');
  }
}
writeFileSync(out, lines.join('\n'));
console.log(`Wrote docs/asset-prompts.md: ${manifest.assets.length} assets`);
