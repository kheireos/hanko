// Cross-examination: the statement tabs, the desk (Ask, Point, Hint and the big Stamp seal),
// pointing at a word, the credibility seals, and the big moments: the cross's opening title,
// the 矛盾 seal that splits, the judge's 却下, the verdict and the location cards.
import { $, h, overlayOpen, sleep, toast } from './dom';
import { escapeHtml } from '../learn/render';
import { WORDS } from '../learn/vocab';
import { audio, haptic } from '../audio';
import { htmlLang, t, tx } from '../lang/lang';
import { BENCH, HARU, hanSeal, MINE, bigBlock, bigPrint, random, rejectSeal, ringSeal, seal, splash, strikeSeal } from './ink';
import type { Dialogue } from './dialogue';

export const MAX_SEALS = 5;
const NUMERALS = '一二三四五六七八';

/** `target` is the word pointed at, as the script knows it; `word` is what the player saw. */
export type CrossAction = { act: string; target?: string; word?: string; jump?: number };

/** What the seal is pressed across: something said, and the thing that says otherwise. */
export interface Claim {
  /** "Detective Ban says" */
  label: string;
  html: string;
  lang: string;
  en: string;
}
export type Proof = { img: string; name: string } | { word: string; lang?: string };

/** When the seal lands in the 矛盾 moment, in ms after it starts. The stamp's sound is made to it. */
export const STAMP_LAND = 220;
/** Ollie's fist starts this much before the seal: it hits at 150 ms, holds, and lifts as the red seal lands. */
const FIST_LEAD = 130;

export class Court {
  private bar = $('#cross-bar');
  private tabs = $('.tabrow');
  private sealsEl = $('#seals');
  private titleEl = $('.cross-name');
  private title = '';
  /** Haru's last hint in this cross-examination, pinned to the desk until it ends. */
  hint: { text: string; solo: boolean } | null = null;

  setCross(title: string | null) {
    this.title = title ?? '';
    // The script's title carries the witness too ("What I saw (Mrs. Sakai)"): their name is on the slip already.
    this.titleEl.textContent = this.title.replace(/\s*\([^)]*\)\s*$/, '');
    this.titleEl.hidden = !title;
    document.body.classList.toggle('in-cross', !!title);
    if (!title) this.hint = null;
  }

  setSeals(n: number, show: boolean) {
    this.sealsEl.hidden = !show;
    if (!show) return;
    this.sealsEl.replaceChildren(
      ...Array.from({ length: MAX_SEALS }, (_, i) => {
        const s = h(`<span class="seal ${i < n ? 'on' : 'off'}"></span>`);
        if (i < n) s.append(hanSeal(26));
        return s;
      }),
    );
    this.sealsEl.setAttribute('aria-label', t('Credibility: {n} of {max} seals', { n, max: MAX_SEALS }));
  }

  /** Two strips of paper cross the picture: whose testimony, and what about. A tap moves on. */
  async openCross(title: string, reduced: boolean) {
    const m = title.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    const [what, who] = m ? [m[1], m[2]] : [title, ''];
    const el = h(`<div class="cross-open${reduced ? '' : ' go'}" role="status"><div class="co-a"><b lang="ja">証言</b><span>${escapeHtml(who || t('Testimony'))}</span></div><div class="co-b">${escapeHtml(what)}</div></div>`);
    $('#app').append(el);
    void audio.sfx('clack');
    await skippable(1300, 400);
    el.classList.add('out');
    await sleep(reduced ? 0 : 200);
    el.remove();
  }

  /** Shows the cross-examination controls for the current statement and resolves with the player's action. */
  controls(actions: string[], dialogue: Dialogue, pos: { i: number; n: number; asked?: Set<number>; struck?: Set<number> }): Promise<CrossAction> {
    const has = (a: string) => actions.includes(a);
    // A question from the bench ("Who left the money?") has no statements to move between and no
    // witness to press: only the Stamp, without the last cross-examination's tabs.
    const question = !has('@next') && !has('@prev') && !has('@press');
    const naming = has('@name');
    this.bar.hidden = false;
    this.bar.inert = this.tabs.inert = false;
    this.tabs.hidden = question;
    dialogue.root.classList.toggle('question', question);
    if (!question) {
      this.tabs.innerHTML =
        Array.from({ length: pos.n }, (_, i) => {
          const n = i + 1;
          const state = `${n === pos.i ? ' on' : ''}${pos.asked?.has(n) ? ' asked' : ''}${pos.struck?.has(n) ? ' struck' : ''}`;
          const at = { n, max: pos.n };
          const label = pos.struck?.has(n) ? tx('Statement {n} of {max}, broken', at) : pos.asked?.has(n) ? tx('Statement {n} of {max}, asked', at) : tx('Statement {n} of {max}', at);
          return `<button class="tab${state}" data-n="${n}" aria-label="${label}"${n === pos.i ? ' aria-current="true"' : ''}>${NUMERALS[i] ?? n}</button>`;
        }).join('') +
        (has('@next') ? `<button class="nextst" data-a="@next" aria-label="${tx('Next statement')}"><svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M0 7h13V0l13 10-13 10v-7H0z" fill="#1c2236"/></svg></button>` : '');
      this.tabs.querySelectorAll('.tab.struck').forEach((t) => t.append(strikeSeal()));
    }
    this.bar.innerHTML = `
      ${this.hint ? `<details class="cx-hintnote${this.hint.solo ? ' mine' : ''}"><summary>${this.hint.solo ? tx('Your note') : tx("Haru's hint")}: ${escapeHtml(this.hint.text)}</summary>${escapeHtml(this.hint.text)}</details>` : ''}
      <div class="keys">
        ${question ? '' : `<button class="key cx-ask" data-a="@press" data-k="問" data-c="${MINE}" ${has('@press') ? '' : 'disabled'}>${tx('Ask')}</button>`}
        ${has('@point') ? `<button class="key cx-pointchip" data-k="指" data-c="${MINE}" aria-label="${tx('Point at a word: tap a word in the statement')}">${tx('Point')}</button>` : ''}
        ${has('@hint') ? `<button class="key hint" data-a="@hint" data-k="助" data-c="${HARU}" aria-label="${tx("Haru's hint")}">${tx('Hint')}</button>` : ''}
        ${question ? `<p class="cx-asked">${naming ? tx('Name the one you mean.') : tx('Stamp the evidence that answers this.')}</p>` : ''}
        <div class="cx-point" hidden></div>
      </div>
      <button class="bigseal cx-stamp" data-a="${naming ? '@name' : '@present'}" ${has('@present') || naming ? '' : 'disabled'}><b>${naming ? tx('Name them') : tx('Stamp')}</b></button>`;
    this.bar.querySelectorAll<HTMLElement>('.key').forEach((k) => k.prepend(ringSeal(k.dataset.k!, k.dataset.c!, 32)));
    $('.bigseal', this.bar).prepend(hanSeal(108));
    return new Promise((resolve) => {
      let startX = 0;
      let startY = 0;
      const root = dialogue.root;
      const done = (a: CrossAction) => {
        // The desk stays where it is, out of reach, so the slip doesn't jump between statements;
        // the next line that isn't testimony clears it away.
        this.bar.inert = this.tabs.inert = true;
        root.classList.remove('pointing');
        $('.cx-point', this.bar).hidden = true;
        dialogue.pointHandler = null;
        root.querySelectorAll('.ring').forEach((el) => el.remove());
        root.removeEventListener('touchstart', onStart);
        root.removeEventListener('touchend', onEnd);
        document.removeEventListener('keydown', onKey);
        resolve(a);
      };
      root.querySelectorAll<HTMLButtonElement>('button[data-a]').forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          if (!b.disabled) done({ act: b.dataset.a! });
        };
      });
      this.tabs.querySelectorAll<HTMLButtonElement>('.tab').forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          const n = Number(b.dataset.n);
          if (n !== pos.i) done({ act: '@next', jump: n });
        };
      });
      // Point: show which words can be pointed at. In a solo read only the words on the
      // player's notes pulse, so the pulse never gives away a word they couldn't read.
      const chip = this.bar.querySelector<HTMLButtonElement>('.cx-pointchip');
      if (chip)
        chip.onclick = (e) => {
          e.stopPropagation();
          const solo = !!dialogue.current?.solo;
          const words = [...root.querySelectorAll<HTMLElement>('.text .tok[data-id], .supplied[data-word]')].filter(
            (el) => !solo || !el.dataset.id || dialogue.knowledge.get(el.dataset.id)?.introduced,
          );
          if (!words.length) {
            toast(solo ? t('None of these words are on your notes yet. You can still tap any word to point at it.') : t("There's no word to point at in this statement. Try another one."), 3200);
            return;
          }
          words.forEach((el) => {
            el.classList.remove('pulse');
            void el.offsetWidth;
            el.classList.add('pulse');
          });
          setTimeout(() => words.forEach((el) => el.classList.remove('pulse')), 1100);
        };
      // Swipe the statement: left for the next one, right for the previous one.
      const onStart = (e: TouchEvent) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      };
      const onEnd = (e: TouchEvent) => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
        if (dx < 0 && has('@next')) done({ act: '@next' });
        if (dx > 0 && has('@prev') && pos.i > 1) done({ act: '@prev' });
      };
      const onKey = (e: KeyboardEvent) => {
        if (overlayOpen()) return;
        if (e.key === 'ArrowRight' && has('@next')) done({ act: '@next' });
        if (e.key === 'ArrowLeft' && has('@prev') && pos.i > 1) done({ act: '@prev' });
      };
      document.addEventListener('keydown', onKey);
      root.addEventListener('touchstart', onStart, { passive: true });
      root.addEventListener('touchend', onEnd);
      if (has('@point')) {
        const box = $('.cx-point', this.bar);
        dialogue.pointHandler = (target, el) => {
          root.querySelectorAll('.ring').forEach((x) => x.remove());
          void audio.sfx('point');
          // Ollie circles the word in blue pencil.
          el.append(pencilRing(el));
          // Name the word as it is drawn: 箸, not the はし on top of it, so the three はし differ.
          const jp = el.querySelector('.jp')?.cloneNode(true) as HTMLElement | undefined;
          jp?.querySelectorAll('rt').forEach((rt) => rt.remove());
          const label = target.startsWith('jp:') ? jp?.textContent || (WORDS[target.slice(3)]?.kana ?? target.slice(3)) : t('“{word}”', { word: el.textContent ?? target.slice(3) });
          const word = target.startsWith('jp:') ? label : (el.textContent ?? '');
          const id = target.startsWith('jp:') ? target.slice(3) : '';
          const noted = WORDS[id] && dialogue.knowledge.get(id)?.introduced ? WORDS[id].meaning : t('A wrong point costs a seal.');
          box.hidden = false;
          root.classList.add('pointing');
          box.innerHTML = `<span>${t('Point at <b>{word}</b>?', { word: escapeHtml(label) })}<small>${escapeHtml(noted)}</small></span><button class="cx-point-go">${tx('Point')}</button><button class="cx-point-no" aria-label="${tx('Cancel')}">✕</button>`;
          ($('.cx-point-go', box) as HTMLButtonElement).onclick = (e) => {
            e.stopPropagation();
            done({ act: '@point', target, word });
          };
          ($('.cx-point-no', box) as HTMLButtonElement).onclick = (e) => {
            e.stopPropagation();
            el.querySelector('.ring')?.remove();
            root.classList.remove('pointing');
            box.hidden = true;
          };
        };
      }
    });
  }

  hideControls() {
    this.bar.hidden = true;
    this.bar.replaceChildren();
    this.tabs.hidden = true;
    this.tabs.replaceChildren();
    $('#dialogue').classList.remove('question', 'pointing');
  }

  /** Bring a statement's tab forward as soon as its text starts, before the controls wake up. */
  select(n: number) {
    this.tabs.querySelectorAll<HTMLElement>('.tab').forEach((t) => t.classList.toggle('on', t.dataset.n === String(n)));
  }

  /**
   * Naming the culprit uses the same moment with 犯人, and the papers hold: the seal joins them.
   *
   * 矛盾. Two sheets slam together, the testimony above and what says otherwise below; the seal
   * lands across the seam, and the papers shear apart along it, taking half the seal each.
   * The seal lands at STAMP_LAND, with the impact in the sound; `onStart` runs as it begins, for music that has to
   * start on the impact. `fist` is the picture of Ollie's own hand, for the stamp that wins a case.
   */
  async stamp(reduced: boolean, claim?: Claim, proof?: Proof, naming = false, onStart?: () => void, fist?: string | null) {
    const LAND = STAMP_LAND;
    const said = claim?.html ?? '';
    const long = said.replace(/<rt>.*?<\/rt>|<[^>]+>/g, '').length > (claim?.lang === 'ja' ? 26 : 60);
    const below = !proof
      ? ''
      : 'word' in proof
        ? `<div class="lab">${tx('The word')}</div><div class="proof word" lang="${proof.lang ?? 'ja'}">${proof.word}</div>`
        : `<div class="lab">${naming ? tx('The defence names') : tx('The evidence')}</div><div class="proof"><img src="${proof.img}" alt=""><b>${escapeHtml(proof.name)}</b></div>`;
    const el = h(`<div id="moment" class="${reduced ? 'still' : 'go'}${naming ? ' named' : ''}${fist ? ' fist' : ''}" role="alert" aria-label="${naming ? tx('Named') : tx('Contradiction')}"><div class="squash">
      <div class="strike"><span>${tx('Contradiction!')}</span></div>
      <div class="half lo">${below}<div class="impr"></div></div>
      <div class="half hi"><div class="lab">${escapeHtml(claim?.label ?? '')}</div><div class="said${long ? ' long' : ''}" lang="${claim?.lang ?? htmlLang()}">${said}</div><div class="impr"></div></div>
      </div><div class="flashy"></div><div class="splash"></div><div class="falls"></div></div>`);
    el.querySelectorAll('.impr').forEach((i) => i.append(bigPrint(naming ? '犯人' : '矛盾')));
    $('.falls', el).append(bigBlock(naming ? '犯人' : '矛盾'));
    $('.splash', el).append(splash(330, 490));
    if (fist && !reduced) {
      const hand = h(`<div id="fist"><img src="${fist}" alt=""></div>`);
      $('#app').append(hand);
      setTimeout(() => hand.remove(), 500);
      setTimeout(() => haptic(15), 150);
      await sleep(FIST_LEAD);
    }
    $('#app').append(el);
    fit(el, '.strike span');
    fitWords(el.querySelector('.proof.word'));
    fitSaid(el);
    // Only now, with the picture built, so the sound, the music and the seal share one start.
    void audio.sfx('stamp');
    onStart?.();
    await sleep(LAND);
    haptic(30);
    await sleep(reduced ? 1100 : 1500 - LAND);
    el.remove();
  }

  /** The bench says no: a black 却下 lands on the testimony and a seal is struck out. */
  async penalty(left: number, reduced: boolean, repeat = false) {
    if (repeat) {
      toast(t('Already tried that. The judge remembers, too.'), 2600);
      return;
    }
    audio.muffle();
    void audio.sfx('penalty');
    haptic([40, 60, 40], true);
    this.setSeals(left + 1, true);
    this.sealsEl.children[left]?.classList.add('breaking');
    const box = $('#dialogue');
    const miss = h(`<div class="reject${reduced ? '' : ' play'}" role="status"><i>${tx('Overruled')}</i></div>`);
    miss.prepend(rejectSeal());
    box.append(miss);
    await sleep(900);
    miss.remove();
    this.setSeals(left, true);
  }

  /**
   * Not guilty: the banner a runner unrolls outside a Japanese courthouse. Guilty: no paper and
   * no red, the bench stamps twice in black. `client` is the portrait of the one it's about.
   */
  async verdict(kind: 'notguilty' | 'guilty', client: string | null, reduced: boolean) {
    const free = kind === 'notguilty';
    // One beat of silence, then the verdict sounds on its own.
    audio.duck(0, Infinity, 0, 0.15);
    await sleep(450);
    void audio.sfx(free ? 'verdict' : 'guilty');
    haptic(free ? [20, 40, 60] : 80);
    const r = random(5);
    const face = client ? `<img class="v-client" src="${client}" alt="">` : '';
    const scraps = Array.from({ length: 26 }, (_, i) => `<i class="scrap${i % 3 ? '' : ' g'}" style="left:${(r() * 100).toFixed(1)}%;--x:${((r() - 0.5) * 120).toFixed(0)}px;--t:${((r() - 0.5) * 900).toFixed(0)}deg;--d:${(1500 + r() * 1100).toFixed(0)}ms;--w:${(200 + r() * 900).toFixed(0)}ms"></i>`).join('');
    const el = h(
      free
        ? `<div class="verdict free${reduced ? '' : ' go'}" role="alert" aria-label="${tx('Not guilty')}">${face}${reduced ? '' : scraps}<div class="clip"><div class="runner" lang="ja"><b>無</b><b>罪</b></div></div><div class="roll"></div><div class="pr"></div><div class="band"><span>${tx('Not guilty!')}</span></div><div class="v-tap">${tx('Tap to go on')}</div></div>`
        : `<div class="verdict lost${reduced ? '' : ' go'}" role="alert" aria-label="${tx('Guilty')}">${face}<div class="slab"></div><div class="two"><div></div><div></div></div><div class="ge">${tx('Guilty')}</div></div>`,
    );
    if (free) $('.pr', el).append(hanSeal(92));
    else ['有', '罪'].forEach((c, i) => $('.two', el).children[i].append(seal({ cols: [c], w: 158, h: 176, radius: 8, mode: 'shu', border: 9, inner: 3, size: 124, ink: BENCH, wear: 0.55, seed: 20 + i * 7 })));
    $('#app').append(el);
    fit(el, '.band span');
    fit(el, '.ge', $('#app').clientWidth - 52);
    if (free) {
      // The best moment of the case waits for the player to have had enough of it.
      await sleep(1600);
      audio.duck(1, 0, 1.0); // the epilogue's music comes back under it
      setTimeout(() => el.classList.add('ready'), 1600);
      await skippable(20000, 0);
    } else await sleep(2600);
    // Guilty: the silence holds under the judge and Haru, until the cross-examination restarts.
    el.classList.add('out');
    await sleep(400);
    el.remove();
  }

  /** "14 June, 3:00 p.m. / Kumo Mart": a strip of the court diary that types itself in. */
  async card(text: string, reduced: boolean) {
    const cut = text.indexOf(' / ');
    const [when, where] = cut < 0 ? [text, ''] : [text.slice(0, cut).trim(), text.slice(cut + 3).trim()];
    const el = h(`<div class="loc-card${reduced ? '' : ' go'}" aria-live="polite" role="button" aria-label="${escapeHtml(text.replace(' / ', ', '))}"><div class="when"></div><div class="where"></div></div>`);
    const app = $('#app');
    app.append(el);
    let taps = 0;
    const onTap = () => taps++;
    app.addEventListener('pointerdown', onTap, true);
    const type = async (target: HTMLElement, s: string) => {
      for (const [i, ch] of [...s].entries()) {
        if (taps) {
          target.textContent += s.slice(i);
          return;
        }
        target.textContent += ch;
        if (!reduced) await sleep(18);
      }
    };
    await type($('.when', el), when ?? '');
    await type($('.where', el), where ?? '');
    const typed = taps;
    for (let t = 0; t < 900 && taps === typed; t += 50) await sleep(50);
    app.removeEventListener('pointerdown', onTap, true);
    el.classList.add('out');
    await sleep(200);
    el.remove();
  }
}

/**
 * A loose pencil circle around a word, drawn at the word's own size. (A small one stretched to fit leaves
 * a gap: browsers measure the line that draws itself before the stretching.)
 */
function pencilRing(el: HTMLElement) {
  const w = el.offsetWidth + 26; // as much bigger than the word as .ring in styles.css
  const tall = el.offsetHeight + 14;
  const d = 'M44 6C30 0 8 4 4 18c-4 14 12 22 28 21 18-1 27-12 23-22C51 8 38 3 24 6'.replace(/(-?\d+)[ ]?(-?\d+)/g, (_, x, y) => ` ${((x * w) / 60).toFixed(1)} ${((y * tall) / 44).toFixed(1)}`);
  return h(`<svg class="ring" viewBox="0 0 ${w} ${tall}" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="${d}"/></svg>`);
}

/** Big words on one line: smaller when another language's word is longer, never cut or wrapped. */
function fit(root: HTMLElement, sel: string, room = $('#app').clientWidth - 28) {
  const el = root.querySelector<HTMLElement>(sel);
  if (!el || el.offsetWidth <= room) return;
  el.style.fontSize = `${Math.floor((parseFloat(getComputedStyle(el).fontSize) * room) / el.offsetWidth)}px`;
}

/** Smaller until its longest word fits on a line, so no word is broken in two. */
function fitWords(el: HTMLElement | null) {
  if (!el) return;
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth && size > 16) el.style.fontSize = `${(size -= 2)}px`;
}

/** The words above the seal: smaller until no word is broken in two and the last line clears the band. */
function fitSaid(moment: HTMLElement) {
  const el = moment.querySelector<HTMLElement>('.said');
  if (!el) return;
  const room = moment.clientHeight / 2 - 8 - el.offsetTop; // the sheet starts 30 px above the screen, the band 34 px above the middle
  let size = parseFloat(getComputedStyle(el).fontSize);
  // A 。 is half empty: it may hang over the edge.
  const wide = () => el.scrollWidth - el.clientWidth > (el.lang === 'ja' ? size / 2 : 0);
  while ((wide() || el.offsetHeight > room) && size > 13) el.style.fontSize = `${--size}px`;
  if (wide()) el.style.overflowWrap = 'anywhere';
}

/** Wait, or until a tap after `from` ms. */
async function skippable(ms: number, from: number) {
  let tapped = false;
  const onTap = () => (tapped = true);
  await sleep(from);
  const app = $('#app');
  app.addEventListener('pointerdown', onTap, true);
  const onKey = (e: KeyboardEvent) => (e.key === 'Enter' || e.key === ' ') && (tapped = true);
  document.addEventListener('keydown', onKey);
  for (let t = from; t < ms && !tapped; t += 40) await sleep(40);
  app.removeEventListener('pointerdown', onTap, true);
  document.removeEventListener('keydown', onKey);
}
