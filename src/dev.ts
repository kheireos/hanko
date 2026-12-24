// Dev-only playtest helpers, loaded with ?dev in the URL. They click the real UI.
//   await hankoDev.play()                 advance until a choice the route doesn't cover
//   await hankoDev.play({ until: 'text' }) stop when the dialogue shows this text
//   await hankoDev.solve()                 also answers cross-examinations with SOLUTIONS
import type { Game } from './game';
import { WORDS } from './learn/vocab';
import { plainText } from './learn/render';

const ROUTE = [
  'Konnichiwa?', 'I believe you.',
  'Look: The register', 'Look: The onigiri shelf', 'Talk: Detective Ban',
  'Talk: "Who else works here?"', 'Talk: "When was the manager hit?"',
  'Move: Call it a day',
  'Move: Back corridor', 'Look: The umbrella stand', 'Look: The delivery crate', 'Look: The walk-in cooler',
  'Move: Back office', 'Look: The safe', 'Keep it to ourselves for now.', 'Look: The shift schedule', 'かんだ', 'Look: Where the manager fell',
  'きんこ', "There's no money.",
  // Case 2
  'Look: The old photograph', 'Look: The front desk', 'Talk: Mr. Hoshi',
  'Talk: Mrs. Fujimura', 'Talk: "Tell me about the bowl."', 'Talk: "Who was here last night?"', 'Talk: "What did you see at eleven?"',
  'Talk: The man at the door', 'Talk: "How\'s the ramen business?"', 'Talk: "What do you think happened?"',
  'Talk: Haru', 'Move: The Kiri room',
  'いらっしゃいました', 'まいりました',
  // Case 3
  'Look: The counter', 'Look: The fish tank', 'Look: Where the master fell', 'Look: The kitchen',
  'Talk: Detective Ban', 'Talk: "What happened to the master?"', 'Talk: "Why Joy?"',
  'Move: The flower stall', 'Move: Toyosu Market',
  '2まい', '3びき',
  // Case 4
  'Look: The dressing room', 'Look: The harisen', 'Look: The stage', 'なんでやねん！',
  'Talk: Ban and her takoyaki', 'Talk: The stagehand', 'Talk: The director', 'Talk: The woman with the clipboard',
  'ほんまや', 'ぼく ちゃう！',
  // Case 5
  'Look: The tea room', 'Look: The tea-house kitchen', 'Talk: Mio', 'Talk: Ban, still on loan', 'Talk: The guest from Tokyo',
  'おおきに。そろそろ しつれいします。', 'もう こんな じかん！',
  // Case 6
  'Look: The soba counter', 'Look: The chopstick drawer', 'Look: The bridge', 'Talk: Hina', 'Talk: Ban at the soba shop', 'Talk: Mr. Ōta',
  '箸', '橋', '端',
  // Case 7
  'Look: The lodge office', 'Look: Outside, in the snow', 'Look: The drying room', 'Talk: Mrs. Kitano', 'Talk: The novelist', 'Talk: The snowmobile man', 'Talk: Ban, on holiday',
  'カチャ', 'キュッキュッ',
  // Case 8
  'Look: The photocopy', 'Look: The sign over the sink', 'Talk: Haru', 'Talk: Ms. Okada', 'Move: Ask for the hearing', 'あまぎ', 'たいへんでしたね。',
];
// Choices that may be taken more than once, when nothing on the route is left.
const REPEAT = ["Talk: That's all for now.", 'Move: Call it a day'];
// Keyed by the statement or question text the player is looking at.
const SOLUTIONS: [RegExp, string, string?][] = [
  [/Nobody's touched that register/, '@present', 'crisps_receipt'],
  [/じむしつに いました/, '@present', 'scanner'],
  [/とって いました/, '@point', 'who'],
  [/evidence that the person at the register was someone else/, '@present', 'camera_back'],
  [/anyone else was in Kumo Mart/, '@present', 'umbrella'],
  [/おかねは ありません/, '@point', 'arimasen'],
  [/where the register's money went/, '@present', 'journal'],
  [/left there the day before/, '@present', 'weather'],
  [/2じ まえに/, '@present', 'wrapper'],
  [/11じに へやに まいりました/, '@point', 'mairimashita'],
  [/つぎの あさ 10じに/, '@present', 'service_slip'],
  [/3000まんえん/, '@present', 'notebook'],
  [/その ひまで/, '@present', 'listing'],
  [/connects this witness to the sale/, '@present', 'insurance'],
  [/なにかを 2まい/, '@point', 'mai'],
  [/Does the defence know what they were/, '@present', 'receipt'],
  [/その ひとは (なにかを )?いっぽん/, '@present', 'tuna'],
  [/^「だれが？」$/, '@name', 'kuroda'],
  [/おれの てかぎ/, '@present', 'hook'],
  [/beside the master's knives/, '@present', 'knife_roll'],
  [/ほんまだ、あかん/, '@point', 'da'],
  [/には いって いません/, '@present', 'note'],
  [/ひとつも まちがえて/, '@present', 'cue_sheet'],
  [/ほんまだ！ うそ/, '@present', 'memo'],
  [/turn of phrase is not a motive/, '@present', 'envelope'],
  [/でも どうどす？」と いいました/, '@point', 'bubuzuke'],
  [/ええ とけい してはりますなあ」と いいました/, '@point', 'tokei'],
  [/Who left ten thousand yen under that bowl/, '@present', 'tip'],
  [/Did the victim agree to sell/, '@present', 'contract'],
  [/はずした ことが/, '@present', 'link'],
  [/に かくしたよ」と ありました/, '@present', 'hina_note'],
  [/に すわって いました。$/, '@press'],
  [/ひきだしなんか/, '@point', 'hashi_chop'],
  [/しょうこは ありません/, '@present', 'cctv'],
  [/かばんに さわって/, '@present', 'cash'],
  [/と おとが しました。まどが われたんです/, '@point', 'kacha'],
  [/Who holds a key to that office/, '@present', 'key_list'],
  [/と はしって いきました/, '@point', 'kyukkyu'],
  [/The temperature at eleven/, '@present', 'weather_log'],
  [/キャビンに はいりました/, '@present', 'drift_photo'],
  [/where were the defendant's boots/, '@present', 'boots'],
  [/on somebody's feet/, '@name', 'tsuji'],
  [/ひこくにんは 「ごめんなさい」と/, '@present', 'constable'],
  [/グランマ/, '@point', 'yua'],
  [/ページを よみました/, '@press'],
  [/だれにも いいませんでした/, '@present', 'query'],
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
// A route entry, and a button's text (which starts with an icon and a number badge).
const norm = (s: string) => s.replace(/^(Look|Talk|Move):\s*/, '').replace(/\s/g, '');
// The script's own name for a choice: the route works in any language.
const label = (b: HTMLElement) => norm(b.dataset.src?.replace(/\[(\w+)\]/g, (x) => plainText(x)) ?? b.textContent ?? '');

export function installDev(game: Game) {
  const done = new Set<string>();
  const once = (x: string) => `${game.save.caseN}|${x}`; // two cases can share a choice's name
  const text = () => {
    const line = game.dialogue.current;
    if (line?.src && line.src.text !== line.text) return plainText(line.src.text);
    return document.querySelector('#dialogue .text')?.textContent ?? '';
  };

  async function pickEvidence(id: string) {
    for (let i = 0; i < 20 && document.querySelector<HTMLElement>('#overlay')!.hidden; i++) await sleep(100);
    document.querySelector<HTMLElement>(`#overlay .ev[data-id="${id}"]`)?.click();
    await sleep(100);
    document.querySelector('#overlay .hold')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await sleep(300);
  }

  /** Instant text only while autoplay runs; the player's own setting comes back afterwards. */
  async function play(opts: { until?: string; solve?: boolean; max?: number } = {}) {
    const speed = game.save.settings.textSpeed;
    game.save.settings.textSpeed = 0;
    try {
      return await playRun(opts);
    } finally {
      game.save.settings.textSpeed = speed;
    }
  }

  async function playRun(opts: { until?: string; solve?: boolean; max?: number }) {
    for (let i = 0; i < (opts.max ?? 2000); i++) {
      const t = text();
      // A verdict waits for a tap.
      if (document.querySelector('.verdict.free, .cross-open')) {
        document.querySelector('#app')!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        await sleep(300);
        continue;
      }
      if (opts.until && t.includes(opts.until)) return `stopped at: ${t}`;
      const ov = document.querySelector<HTMLElement>('#overlay')!;
      if (!ov.hidden) {
        const rv = ov.querySelector<HTMLElement>('.review[data-id]');
        if (rv && !rv.querySelector('.rv-opt[disabled]')) {
          const meaning = WORDS[rv.dataset.id!]?.meaning;
          [...rv.querySelectorAll<HTMLButtonElement>('.rv-opt')].find((b) => b.textContent === meaning)?.click();
          await sleep(150);
          continue;
        }
        const ok = ov.querySelector<HTMLButtonElement>('.ok:not([hidden]), .end-next');
        if (!ok) return 'overlay';
        ok.click();
        await sleep(200);
        continue;
      }
      const bar = document.querySelector<HTMLElement>('#cross-bar')!;
      const choices = [...document.querySelectorAll<HTMLButtonElement>('#dialogue .choices button')];
      if ((!bar.hidden && !bar.inert) || choices.length) {
        await sleep(240); // answers ignore a tap in their first moments
        const sol = SOLUTIONS.find(([re]) => re.test(t));
        if (opts.solve && sol) {
          const [, act, arg] = sol;
          if (act === '@point') {
            const el = document.querySelector<HTMLElement>(`#dialogue .tok[data-id="${arg}"], #dialogue .supplied[data-word="${arg}"]`);
            el?.click();
            await sleep(100);
            document.querySelector<HTMLButtonElement>('.cx-point-go')?.click();
          } else {
            (bar.querySelector<HTMLButtonElement>(`[data-a="${act}"]`) ?? choices.find((b) => b.classList.contains('act-present')))?.click();
            if (arg) await pickEvidence(arg);
          }
          await sleep(600);
          continue;
        }
        if (!bar.hidden && !bar.inert) {
          if (!opts.solve) return `cross: ${t}`;
          document.querySelector<HTMLButtonElement>('#dialogue [data-a="@next"]')?.click();
          await sleep(300);
          continue;
        }
        const r =
          ROUTE.find((x) => !done.has(once(x)) && choices.some((b) => label(b) === norm(x))) ??
          REPEAT.find((x) => choices.some((b) => label(b) === norm(x)));
        if (!r) return `choices: ${choices.map((b) => b.textContent).join(' | ')}`;
        done.add(once(r));
        choices.find((b) => label(b) === norm(r))!.click();
        await sleep(250);
        continue;
      }
      game.dialogue.next();
      await sleep(120);
    }
    return 'max';
  }

  (window as any).hankoDev = { play, solve: (o = {}) => play({ ...o, solve: true }), done };
}
