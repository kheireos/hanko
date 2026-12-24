// Haru's sticky notes: a new word arrives as a note in her handwriting.
// Tapping a word in any line opens its note as a popover.
import { $, h, openOverlay, shuffle } from './dom';
import { escapeHtml } from '../learn/render';
import { WORDS, type Word } from '../learn/vocab';
import type { Knowledge } from '../learn/knowledge';
import { audio } from '../audio';
import { t, tx } from '../lang/lang';

export function teachWord(id: string, k: Knowledge): Promise<void> {
  const w = WORDS[id];
  if (!w) return Promise.resolve();
  return new Promise((resolve) => {
    void audio.sfx('note');
    const panel = h(`<div class="panel teach" role="dialog" aria-label="${tx("Haru's note: new word")}">
      <div class="sticky">
        <div class="pin" aria-hidden="true"></div>
        <div class="t-from">${tx("Haru's note")}</div>
        ${bigWord(w)}
        <div class="t-ro">${escapeHtml(w.romaji)}</div>
        <div class="t-en">${escapeHtml(w.meaning)}</div>
        ${w.note ? `<div class="t-note">${escapeHtml(w.note)}</div>` : ''}
        <div class="t-kept">${tx('Kept in File › Notes. Tap the word in any line to see this again.')}</div>
      </div>
      <div class="t-actions"><button class="listen">▶ ${tx('Listen')}</button><button class="ok">${tx('Got it')}</button></div>
    </div>`);
    const close = openOverlay(panel);
    const say = () => void audio.say(`voice.word.${id}`, w.kana);
    $<HTMLButtonElement>('.listen', panel).onclick = say;
    say();
    $<HTMLButtonElement>('.ok', panel).onclick = () => {
      k.introduce(id);
      close();
      resolve();
    };
    $<HTMLButtonElement>('.ok', panel).focus({ preventScroll: true });
  });
}

/** The word itself, as big as the note allows. A long one breaks before its ending, never inside it. */
function bigWord(w: Word): string {
  if (w.kanji) return `<div class="t-jp" lang="ja"><ruby>${escapeHtml(w.kanji)}<rt>${escapeHtml(w.kana)}</rt></ruby></div>`;
  const end = w.kana.length > 6 ? w.kana.match(/^(.+)(ました|ません|です)$/) : null;
  const parts = end ? [end[1], end[2]] : [w.kana];
  return `<div class="t-jp" lang="ja" style="--n:${Math.max(...parts.map((p) => p.length))}">${parts.map((p) => `<span class="nb">${escapeHtml(p)}</span>`).join('<wbr>')}</div>`;
}

/**
 * Haru's review: one sticky note per word, three meanings to choose from.
 * A wrong answer shows the right one; nothing is lost but the word's place in the schedule.
 */
export async function reviewWords(ids: string[], k: Knowledge, log: (id: string, ok: boolean) => void, before = 0): Promise<void> {
  const all = Object.values(WORDS).filter((w) => w.taught && w.kind !== 'name');
  let hits = before; // words answered before a reload may have been right: then nothing is said about it
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i];
    const w = WORDS[id];
    if (!w) continue;
    // Wrong answers from the same case's notes, so they're plausible (レジ: register, safe or umbrella?).
    const caseN = k.get(id)?.caseN;
    const meanings = (ws: typeof all) => [...new Set(ws.map((x) => x.meaning))].filter((m) => m !== w.meaning);
    const near = caseN === undefined ? [] : shuffle(meanings(all.filter((x) => k.get(x.id)?.caseN === caseN)));
    const far = shuffle(meanings(all)).filter((m) => !near.includes(m));
    const options = shuffle([w.meaning, ...[...near, ...far].slice(0, 2)]);
    await new Promise<void>((resolve) => {
      const panel = h(`<div class="panel teach review" role="dialog" aria-label="${tx("Haru's review")}" data-id="${escapeHtml(id)}">
        <div class="sticky">
          <div class="pin" aria-hidden="true"></div>
          <div class="t-from">${tx('From your notes · {n} of {max}', { n: before + i + 1, max: before + ids.length })}</div>
          ${bigWord(w)}
          <button class="rv-listen" aria-label="${tx('Listen')}">▶</button>
          <div class="rv-opts">${options.map((m) => `<button class="rv-opt">${escapeHtml(m)}</button>`).join('')}</div>
          <div class="rv-said" role="status"></div>
        </div>
        <div class="t-actions"><button class="ok" hidden>${tx('Next')}</button></div>
      </div>`);
      const close = openOverlay(panel);
      const say = () => void audio.say(`voice.word.${id}`, w.kana);
      $<HTMLButtonElement>('.rv-listen', panel).onclick = say;
      say();
      const ok = $<HTMLButtonElement>('.ok', panel);
      panel.querySelectorAll<HTMLButtonElement>('.rv-opt').forEach((b) => {
        b.onclick = () => {
          const right = b.textContent === w.meaning;
          k.answer(id, right);
          log(id, right);
          if (right) hits++;
          void audio.sfx(right ? 'note' : 'miss');
          panel.querySelectorAll<HTMLButtonElement>('.rv-opt').forEach((o) => {
            o.disabled = true;
            if (o.textContent === w.meaning) o.classList.add('right');
          });
          if (!right) b.classList.add('wrong');
          $('.rv-said', panel).textContent = right ? (k.level(id) === 'known' ? t('Yes! That one is yours now.') : t('Yes!')) : t("{word}: {meaning}. It'll come round again.", { word: w.romaji, meaning: w.meaning });
          if (!hits && ids.length > 1 && i === ids.length - 1) $('.rv-said', panel).textContent = t("None this time. They'll all come round again. So will I.");
          ok.hidden = false;
          ok.focus({ preventScroll: true });
          // Right: carry on without another tap. Wrong: stay, and let the answer sink in.
          if (right) setTimeout(() => ok.isConnected && ok.click(), 900);
        };
      });
      ok.onclick = () => {
        close();
        resolve();
      };
      $<HTMLButtonElement>('.rv-opt', panel).focus({ preventScroll: true });
    });
  }
}

export function showWordPopover(id: string, anchor: HTMLElement, k: Knowledge) {
  const w = WORDS[id];
  const pop = $('#popover');
  if (!w) return;
  const level = k.level(id);
  pop.innerHTML = `<div class="pop-jp" lang="ja">${escapeHtml(w.kanji ?? w.kana)}${w.kanji ? ` <small>${escapeHtml(w.kana)}</small>` : ''}</div><div class="pop-ro">${escapeHtml(w.romaji)}</div><div class="pop-en">${escapeHtml(w.meaning)}</div>${w.note ? `<div class="pop-note">${escapeHtml(w.note)}</div>` : ''}<div class="pop-lv ${level}">${level === 'unseen' ? tx('new word') : level === 'known' ? tx('known') : tx('learning')}</div>`;
  pop.hidden = false;
  const r = anchor.getBoundingClientRect();
  const app = $('#app').getBoundingClientRect();
  const width = Math.min(260, app.width - 24);
  pop.style.width = `${width}px`;
  pop.style.left = `${Math.max(app.left + 12, Math.min(r.left + r.width / 2 - width / 2, app.right - width - 12))}px`;
  pop.style.top = `${Math.max(12, r.top - pop.offsetHeight - 10)}px`;
  void audio.say(`voice.word.${id}`, w.kana);
  const off = (e: Event) => {
    if ((e.target as HTMLElement).closest('#popover')) return;
    pop.hidden = true;
    document.removeEventListener('pointerdown', off, true);
  };
  setTimeout(() => document.addEventListener('pointerdown', off, true), 0);
}
