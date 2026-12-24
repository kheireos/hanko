// Writes public/licences.txt: the game's own licence (LICENSE) and the notices of everything by other
// people that ships with it.
// Run: npm run licences   (after changing LICENSE, a dependency, a font or a voice; npm run site runs it too)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(root + p, 'utf8').replace(/\r\n/g, '\n').trim();
const rule = '='.repeat(78);

const gallery = ['四国めたん', '九州そら', '玄野武宏']; // the murmur in the courtroom: scripts/audio/sfx.py
const voices = [...new Set([...Object.values(JSON.parse(read('scripts/audio/lines.json'))).map((v) => v.voice), ...gallery])].sort();
// Where each voice's own terms are. A new voice needs its page here: read it first.
const virvox = 'https://www.virvoxproject.com/voicevoxの利用規約';
const zunko = 'https://zunko.jp/con_ongen_kiyaku.html';
const terms = {
  'No.7': 'https://voiceseven.com/#j0200',
  九州そら: zunko,
  東北イタコ: zunko,
  中部つるぎ: zunko,
  ちび式じい: 'https://docs.google.com/presentation/d/1AcD8zXkfzKFf2ertHwWRwJuQXjNnijMxhz7AJzEkaI4',
  'ブイブイ・コバコ': 'https://vv-cobaco.com/terms',
  '†聖騎士 紅桜†': 'https://commons.nicovideo.jp/works/nc296132',
  四国めたん: zunko,
  猫使アル: 'https://nekotukarb.wixsite.com/nekonohako/利用規約',
  満別花丸: 'https://100hanamaru.wixsite.com/manbetsu-hanamaru/rule',
  春歌ナナ: 'https://nanahira.jp/haruka_nana/guideline.html',
  離途: 'https://litmus9.com/voicebank#rules',
  雨晴はう: 'https://amehau.com/rules/amehare-hau-rule',
  玄野武宏: virvox,
  白上虎太郎: virvox,
  雀松朱司: virvox,
  青山龍星: virvox,
  麒ヶ島宗麟: virvox,
  黒沢冴白: virvox,
};
for (const v of voices) if (!terms[v]) throw new Error(`No terms page for VOICEVOX:${v}. Read its terms and add the page to scripts/licences.mjs.`);

// The credits in the game name the same voices, no more and no fewer.
const credited = [...new Set([...read('src/ui/panels.ts').matchAll(/VOICEVOX:([^<,(]+)/g)].map((m) => m[1].trim()))].sort();
if (credited.join() !== voices.join()) throw new Error(`The Credits panel (src/ui/panels.ts) names ${credited}, but the game uses ${voices}.`);

const fonts = [
  ['Shippori Mincho', '@fontsource/shippori-mincho'],
  ['Zen Kaku Gothic New', '@fontsource/zen-kaku-gothic-new'],
  ['Klee One', '@fontsource/klee-one'],
];

const parts = [
  `HANKO!: licences and credits

HANKO!'s own licence comes first. After it come the notices of the people whose work
ships with the game: voices, soundfont, fonts and code.`,
  read('LICENSE'),
  `Voices: VOICEVOX (https://voicevox.hiroshiba.jp/)

Every spoken line, the word recordings and the gallery's whispers were synthesised
with VOICEVOX (terms: https://voicevox.hiroshiba.jp/term/). The voices belong to
their own projects. No licence given for the rest of HANKO! covers the recordings:
whoever hosts, copies or changes the game has to keep these credits and follow each
voice's own terms.

${voices.map((v) => `  VOICEVOX:${v}\n    ${terms[v]}`).join('\n')}

The main points, as of December 2026. The pages above decide.

- Keep the credits where a player can find them.
- VOICEVOX:猫使アル and VOICEVOX:ブイブイ・コバコ are free with their credit, but a company
  has to ask their makers first.
${voices.includes('No.7') ? '- VOICEVOX:No.7 is free for non-commercial use only. Ask its makers before you sell\n  the game or use it for a business.\n' : ''}- VOICEVOX:青山龍星: a business, a sole proprietor, or a person under contract with a
  company needs permission first, even if the game earns nothing
  (https://v.seventhh.com/contact/).
- Don't sell the recordings, and don't train voice or other machine-learning models
  on them.
- Don't use the voices for adult content, for political or religious causes, to
  attack or promote real people or groups, or to spread false information.

Please don't take the recordings out of the game to use somewhere else.`,
  `Music: GeneralUser GS soundfont by S. Christian Collins
(https://schristiancollins.com/generaluser.php)

The music was composed for HANKO! and rendered with this soundfont.`,
  ...fonts.map(([name, pkg]) => `Font: ${name}\n\n${read(`node_modules/${pkg}/LICENSE`)}`),
  `Code: inkjs, a JavaScript port of inkle's ink\n\n${read('node_modules/inkjs/LICENSE.md')}`,
];
writeFileSync(root + 'public/licences.txt', parts.join(`\n\n${rule}\n\n`) + '\n');
console.log(`public/licences.txt: ${voices.length} voices, ${fonts.length} fonts, inkjs`);
