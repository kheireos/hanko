// Title screen, settings, menu and the end-of-case card.
import { $, h, openOverlay } from './dom';
import { escapeHtml } from '../learn/render';
import type { Knowledge } from '../learn/knowledge';
import type { SaveData, Settings } from '../save';
import { CASES, type CaseInfo } from '../cases';
import { WORDS } from '../learn/vocab';
import { assetUrl } from '../assets';
import { audio, haptic } from '../audio';
import { STAMP_LAND } from './court';
import { hanSeal, seal } from './ink';
import { LANGUAGES, language, t, tx } from '../lang/lang';
import { SPEAKERS } from '../speakers';

/** What the title's big button does: a first game, the game in progress, or the finished season once more. */
export type TitleOffer = 'new' | 'continue' | 'again';
/** Or a game loaded from the player's copy. */
export type TitleChoice = TitleOffer | 'load';
const OFFER: Record<TitleOffer, { label: () => string; seal: string }> = {
  new: { label: () => tx('Begin'), seal: '一' },
  continue: { label: () => tx('Continue'), seal: '続' },
  again: { label: () => tx('Play again'), seal: '再' },
};

export function showTitle(offer: TitleOffer, caseTitle: string, s: Settings, apply: () => void, sound: { allowed: boolean; play: () => void }, onLanguage?: () => void, load?: () => Promise<boolean>): Promise<TitleChoice> {
  return new Promise((resolve) => {
    const small = { new: t('Case {n}: {title}', { n: 1, title: CASES.c1.title }), continue: caseTitle, again: t('From Case 1, with your words') }[offer];
    const night = assetUrl('bg.title') ?? assetUrl('bg.firm_night');
    let first = true;
    const open = () => {
      // No browser lets a page make sound before the first tap, so the first tap is the stamp: the seal
      // lands, and the theme starts on it. Where sound is allowed already, the seal lands by itself.
      const wait = first && !sound.allowed;
      const panel = h(`<div class="title-screen${first && !s.reducedMotion ? ' go' : ''}${wait ? ' wait' : ''}">
        <div class="t-art"><div class="night">${night ? `<img src="${night}" alt="">` : ''}</div>
          <h1 class="big han" aria-label="HANKO!">HAN</h1>
          <div class="page"><div class="big ko" aria-hidden="true">KO</div><svg class="bang" viewBox="0 0 60 92" aria-hidden="true"><path d="M31 1c14 0 22 9 19 27l-13 57c-1 6-11 6-12 0L11 28C8 10 17 1 31 1z" fill="#1c2236"/></svg><p class="sub">${tx('A foreign lawyer in Tokyo')}<br><span lang="ja">がいこくの べんごし</span></p></div>
          <div class="mark" aria-hidden="true"></div></div>
        <div class="t-menu title-buttons">
          <button class="main"><b>${OFFER[offer].label()}</b><small>${escapeHtml(small)}</small></button>
          <div class="t-row">${offer === 'new' ? '' : `<button class="new">${tx('New game')}</button>`}<button class="t-settings">${tx('Settings')}</button><button class="t-credits">${tx('Credits')}</button></div>
          ${load ? `<button class="t-load"><u>${tx('Load your save')}</u> <small>${tx('from a wallpaper')}</small></button>` : ''}
        </div>
        ${wait ? `<button class="t-tap"><b>${tx('Tap to stamp')}</b><span lang="ja">タップして はじめる</span></button>` : ''}
      </div>`);
      if (wait) {
        const menu = $('.t-menu', panel);
        menu.inert = true;
        $<HTMLButtonElement>('.t-tap', panel).onclick = (e) => {
          (e.currentTarget as HTMLElement).remove();
          panel.classList.replace('wait', 'hit');
          sound.play();
          haptic(30);
          setTimeout(() => (menu.inert = false), s.reducedMotion ? 300 : 550); // a second tap must not hit the menu on its way in
        };
      } else if (first) setTimeout(() => panel.isConnected && sound.play(), s.reducedMotion ? 0 : 700 - STAMP_LAND);
      first = false;
      $('.mark', panel).append(hanSeal(112));
      $('.main', panel).prepend(seal({ cols: [OFFER[offer].seal], w: 76, h: 76, shape: 'ellipse', mode: 'shu', border: 4.5, size: 44, wear: 0.35, seed: 9 }));
      const close = openOverlay(panel, 'full');
      const pick = (v: TitleOffer) => {
        close();
        resolve(v);
      };
      $<HTMLButtonElement>('.main', panel).onclick = () => pick(offer);
      panel.querySelector<HTMLButtonElement>('.new')?.addEventListener('click', async () => {
        const q = offer === 'again' ? t('Start with a blank notepad? Every word you have learned will be forgotten.') : t('Start again from Case 1? Your current progress will be replaced.');
        if (await confirmIn($('.title-buttons', panel), q, t('Start again'), offer === 'again' ? t('Keep my words') : t('Keep my progress'))) pick('new');
      });
      $<HTMLButtonElement>('.t-settings', panel).onclick = () => showSettings(s, apply, { onClose: open, reload: onLanguage });
      $<HTMLButtonElement>('.t-credits', panel).onclick = () => showCredits(open);
      panel.querySelector<HTMLButtonElement>('.t-load')?.addEventListener('click', async () => {
        if (await load!()) resolve('load');
        else if (!panel.isConnected) open();
      });
    };
    open();
  });
}

/**
 * Ask in place: the box's buttons give way to a question with two answers, and come back
 * if the player says no. In the game's own look, unlike the browser's confirm().
 */
export function confirmIn(box: HTMLElement, question: string, yes: string, no: string): Promise<boolean> {
  return new Promise((resolve) => {
    const kept = [...box.childNodes];
    const ask = h(`<div class="confirm-in" role="alertdialog" aria-label="${escapeHtml(question)}"><p>${escapeHtml(question)}</p><div class="ci-row"><button class="ci-no">${escapeHtml(no)}</button><button class="ci-yes">${escapeHtml(yes)}</button></div></div>`);
    box.replaceChildren(ask);
    const done = (v: boolean) => {
      if (!v) box.replaceChildren(...kept);
      resolve(v);
    };
    // The yes answer wakes up a moment later, so a second tap on the button that asked can't hit it.
    const yesBtn = $<HTMLButtonElement>('.ci-yes', ask);
    yesBtn.disabled = true;
    setTimeout(() => (yesBtn.disabled = false), 450);
    $<HTMLButtonElement>('.ci-no', ask).onclick = () => done(false);
    yesBtn.onclick = () => done(true);
    $<HTMLButtonElement>('.ci-no', ask).focus({ preventScroll: true });
  });
}

export function showSettings(s: Settings, apply: () => void, opts: { onClose?: () => void; restart?: () => void; reload?: () => void } = {}) {
  const panel = h(`<div class="panel settings" role="dialog" aria-label="${tx('Settings')}">
    <h2>${tx('Settings')}</h2>
    ${LANGUAGES.length > 1 ? `<label class="lang">${tx('Language')} <select name="language">${LANGUAGES.map((l) => `<option value="${l.code}"${l.code === language() ? ' selected' : ''}>${escapeHtml(l.name)}</option>`).join('')}</select></label>` : ''}
    <label>${tx('Text speed')} <input type="range" min="10" max="95" step="5" name="textSpeed" aria-valuetext=""><span class="ends"><span>${tx('Slow')}</span><span>${tx('Instant')}</span></span></label>
    <label>${tx('Text size')} <input type="range" min="0.85" max="1.4" step="0.05" name="textSize"></label>
    <label class="check"><input type="checkbox" name="autoTurn"> ${tx('Turn pages by themselves')}</label>
    <label class="check"><input type="checkbox" name="translationsAlways"> ${tx("Always show Haru's translation")}</label>
    <label>${tx('Music')} <input type="range" min="0" max="1" step="0.05" name="musicVolume"></label>
    <label>${tx('Japanese voices')} <input type="range" min="0" max="1" step="0.05" name="voiceVolume"></label>
    <label>${tx('Sound effects')} <input type="range" min="0" max="1" step="0.05" name="sfxVolume"></label>
    <label class="check"><input type="checkbox" name="reducedMotion"> ${tx('Reduce motion')}</label>
    ${opts.restart ? `<div class="danger"><button class="restart">${tx('Start again from Case 1')}</button></div>` : ''}
    <button class="close">${tx('Done')}</button>
  </div>`);
  const close = openOverlay(panel);
  const restart = panel.querySelector<HTMLButtonElement>('.restart');
  if (restart && opts.restart)
    restart.onclick = async () => {
      if (await confirmIn($('.danger', panel), t('Start again from Case 1? Your progress will be lost.'), t('Start again'), t('Keep playing'))) opts.restart!();
    };
  // Every table and page is filled in once, in one language, so a new one starts the page again. The game keeps its place.
  const lang = panel.querySelector<HTMLSelectElement>('select[name=language]');
  if (lang)
    lang.onchange = () => {
      s.language = lang.value;
      opts.reload?.();
    };
  panel.querySelectorAll<HTMLInputElement>('input').forEach((inp) => {
    const key = inp.name as keyof Settings;
    // Text speed is stored as characters per second, with 0 meaning instant. On the slider,
    // instant is the far right end (95), so the slider always reads slow → fast.
    const speed = key === 'textSpeed';
    if (inp.type === 'checkbox') inp.checked = Boolean(s[key]);
    else inp.value = String(speed && s.textSpeed === 0 ? 95 : s[key]);
    inp.oninput = () => {
      const v = Number(inp.value);
      (s as any)[key] = inp.type === 'checkbox' ? inp.checked : speed && v >= 95 ? 0 : v;
      if (speed) inp.setAttribute('aria-valuetext', v >= 95 ? t('Instant') : t('{n} characters a second', { n: v }));
      apply();
    };
  });
  $('.close', panel).onclick = () => {
    close();
    opts.onClose?.();
  };
}

export function showHowTo() {
  const panel = h(`<div class="panel howto" role="dialog" aria-label="${tx('How to play')}">
    <h2>${tx('How to play')}</h2>
    <ul>
      <li>${t("<b>Tap</b> to carry on. <b>Tap a Japanese word</b> to see Haru's note for it.")}</li>
      <li>${t('Japanese lines are spoken. Tap the <b>speaker</b> on the paper to hear one again. In court each statement is spoken once, then when you tap.')}</li>
      <li>${t("<b>Skip</b> appears on lines you've read before. It runs on to the next new line or question; tap to stop.")}</li>
      <li>${t("<b>File</b> holds your evidence, the people, and every word you've learned, under <b>Notes</b>.")}</li>
      <li>${t('<b>In court</b>, swipe, or tap the numbered tabs, to move between statements.')}</li>
      <li>${t('<b>Ask</b> presses the witness on the line on screen.')}</li>
      <li>${t('<b>Stamp</b>: pick the evidence that contradicts the line, then press and hold.')}</li>
      <li>${t('<b>Point</b>: tap a word that gives them away, then tap Point. <span class="supplied">Pink</span> words are ones Haru had to add.')}</li>
      <li>${t('<b>Hint</b> is a free nudge from Haru.')}</li>
      <li>${t('<b>Seals</b>: you have five. A wrong stamp or point costs one. Near misses are free.')}</li>
      <li>${t("Haru's translation fades from lines where you know every word. Tap to check, or turn on <b>Settings › Always show Haru's translation</b>.")}</li>
    </ul>
    <button class="close">${tx('Got it')}</button>
  </div>`);
  const close = openOverlay(panel);
  $('.close', panel).onclick = close;
}

export function showCredits(onClose?: () => void) {
  const panel = h(`<div class="panel credits" role="dialog" aria-label="${tx('Credits')}">
    <h2>${tx('Credits')}</h2>
    <h3>${tx('Voices')}</h3>
    <p>${tx("The Japanese lines, the word recordings and the gallery's whispers are spoken by VOICEVOX, a free speech synthesiser:")}</p><p lang="ja">VOICEVOX:満別花丸 (${escapeHtml(SPEAKERS.HARU.name)}), VOICEVOX:黒沢冴白 (${escapeHtml(SPEAKERS.AMAGI.name)}), VOICEVOX:麒ヶ島宗麟 (${escapeHtml(SPEAKERS.JUDGE.name)}), VOICEVOX:猫使アル (${escapeHtml(SPEAKERS.BAN.name)}), VOICEVOX:No.7, VOICEVOX:四国めたん, VOICEVOX:九州そら, VOICEVOX:玄野武宏, VOICEVOX:白上虎太郎, VOICEVOX:青山龍星, VOICEVOX:雨晴はう, VOICEVOX:春歌ナナ, VOICEVOX:離途, VOICEVOX:†聖騎士 紅桜†, VOICEVOX:中部つるぎ, VOICEVOX:東北イタコ, VOICEVOX:ちび式じい, VOICEVOX:ブイブイ・コバコ</p>
    <h3>${tx('Music and sound')}</h3>
    <p>${tx('Composed and synthesised for HANKO!, played on the GeneralUser GS soundfont by S. Christian Collins, rendered with FluidSynth.')}</p>
    <h3>${tx('Art')}</h3>
    <p>${tx("Characters, evidence and some of the backgrounds made for HANKO! with image generation. The courtroom and the other backgrounds are modelled and rendered by the game's own code, which also draws the seals and the papers.")}</p>
    <h3>${tx('Type')}</h3>
    <p>${tx("Shippori Mincho, Zen Kaku Gothic New and, for Haru's handwriting, Klee One. All under the SIL Open Font License.")}</p>
    <p><a href="licences.txt" target="_blank" rel="noopener">${tx('Every licence in full')}</a></p>
    <h3>${tx('Game')}</h3>
    <p>${tx('Story, design and code written for HANKO! with Claude Code. Built with TypeScript, Vite and inkjs (Ink by inkle).')}</p>
    <button class="close">${tx('Back')}</button>
  </div>`);
  const close = openOverlay(panel);
  $('.close', panel).onclick = () => {
    close();
    onClose?.();
  };
}

export function showMenu(actions: { settings: () => void; copy: () => void; dev: boolean; devJump?: (knot: string) => void }) {
  const panel = h(`<div class="panel menu" role="dialog" aria-label="${tx('Menu')}">
    <h2>${tx('Menu')}</h2>
    <button class="howto">${tx('How to play')}</button>
    <button class="settings">${tx('Settings')}</button>
    <button class="copy-open">${tx('Save as wallpaper')}<small>${tx('Your whole game, in one picture')}</small></button>
    <button class="credits-open">${tx('Credits')}</button>
    ${actions.dev ? '<label class="dev-jump">Dev: run knot <input name="knot" placeholder="c1_trial"></label>' : ''}
    <button class="close">${tx('Back to the case')}</button>
  </div>`);
  const close = openOverlay(panel);
  $('.settings', panel).onclick = () => {
    close();
    actions.settings();
  };
  $('.copy-open', panel).onclick = () => {
    close();
    actions.copy();
  };
  $('.howto', panel).onclick = () => {
    close();
    showHowTo();
  };
  $('.credits-open', panel).onclick = () => {
    close();
    showCredits();
  };
  const jump = panel.querySelector<HTMLInputElement>('input[name=knot]');
  if (jump)
    jump.onkeydown = (e) => {
      if (e.key === 'Enter') {
        close();
        actions.devJump?.(jump.value.trim());
      }
    };
  $('.close', panel).onclick = close;
}

/** `copy` shows the player's copy of the game, and comes back here. */
export function showEnd(save: SaveData, k: Knowledge, c: CaseInfo, stats: { seals: number; retrial: boolean }, copy: () => Promise<void>): Promise<'next' | 'stay'> {
  const words = k.introducedItems().filter((id) => WORDS[id]).length;
  const alone = save.readOwnIds?.length ?? 0;
  // How cleanly the case was won: gold keeps every seal, silver loses one or two. After a guilty
  // verdict the seals start again at five, so the count says so and silver is the best there is.
  const [grade, metal, ink] = stats.seals >= 5 && !stats.retrial ? ['金', tx('Gold'), '#a87d1f'] : stats.seals >= 3 ? ['銀', tx('Silver'), '#6d7482'] : ['銅', tx('Bronze'), '#98542c'];
  const kept = { n: stats.seals, max: 5 };
  return new Promise((resolve) => {
    let first = true;
    const open = () => {
      const panel = h(`<div class="panel end${save.settings.reducedMotion || !first ? '' : ' go'}" role="dialog" aria-label="${tx('Case closed')}">
        <div class="end-kicker">${tx('Case {n} closed', { n: c.shown ?? c.n })}</div>
        <h2>${escapeHtml(c.title)}</h2>
        <div class="end-jp" lang="ja">${escapeHtml(c.jp)}</div>
        <p class="end-then">${escapeHtml(c.then)}</p>
        <div class="grade" role="img" aria-label="${metal}: ${tx('{n} of {max} seals kept', kept)}"></div>
        <dl class="end-stats">
          <div><dt>${tx('Seals kept')}</dt><dd>${stats.retrial ? tx('{n} of {max} (retrial)', kept) : tx('{n} of {max}', kept)}</dd></div>
          <div><dt>${tx('Words on your notes')}</dt><dd>${words}</dd></div>
          <div><dt>${tx('Lines read without Haru')}</dt><dd>${alone}</dd></div>
        </dl>
        ${c.next ? '' : `<p class="end-soon"><span lang="ja">おつかれさまでした。</span><br>${tx('What you say when the work is done, together.')}</p>`}
        ${c.next ? `<button class="end-next primary">${tx('Next case')}</button>` : ''}
        <div class="end-row"><button class="end-copy${c.next ? '' : ' primary'}">${tx('Save as wallpaper')}</button><button class="stay">${tx('Back to the title')}</button></div>
        ${c.n === 1 ? `<p class="end-hint">${tx('The wallpaper holds your whole game. It works on a new phone too.')}</p>` : ''}
      </div>`);
      $('.grade', panel).append(seal({ cols: [grade], w: 92, h: 92, shape: 'ellipse', size: 56, inner: 6, wear: 0.4, seed: 17, ink }));
      if (first) setTimeout(() => void audio.sfx('got'), 520);
      first = false;
      const close = openOverlay(panel);
      $<HTMLButtonElement>('.end-copy', panel).onclick = () => void copy().then(open);
      panel.querySelector<HTMLButtonElement>('.end-next')?.addEventListener('click', () => {
        close();
        resolve('next');
      });
      $<HTMLButtonElement>('.stay', panel).onclick = () => {
        close();
        resolve('stay');
      };
    };
    open();
  });
}
