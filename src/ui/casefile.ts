// The case file: evidence, people, Haru's sticky notes (the words you have learned) and the log.
// The stamp sheet is laid out the same way, so it is learned once: the testimony above, the
// evidence below, one torn seam between them, and a dotted ring where the seal will land.
import { $, h, openOverlay } from './dom';
import { escapeHtml, renderLine } from '../learn/render';
import { WORDS } from '../learn/vocab';
import { KNOWN_BOX, type Knowledge } from '../learn/knowledge';
import type { LogEntry } from './dialogue';
import type { Claim } from './court';
import { plainTranslation } from '../story/line';
import { cardText, EVIDENCE, PROFILES } from '../cases';
import { assetUrl } from '../assets';
import { audio, haptic } from '../audio';
import { SPEAKERS } from '../speakers';
import { htmlLang, localize, t, tx } from '../lang/lang';
import { faceStyle } from './faces';
import { hanSeal, nameSeal, readSeal, seal } from './ink';

export interface FileState {
  evidence: string[];
  profiles: string[];
  caseN?: number;
}

const HOLD_MS = 450;

/** A photo print's contents: the exhibit, or the person's face. */
function printHtml(id: string, kind: 'evidence' | 'people'): string {
  if (kind === 'evidence') {
    const src = assetUrl(`ev.${id}`);
    return src ? `<img src="${src}" alt="">` : '';
  }
  const face = assetUrl(`face.${id}`);
  if (face) return `<img src="${face}" alt="">`;
  const src = assetUrl(`char.${id}.normal`);
  if (src) return `<img class="crop" src="${src}" style="${faceStyle(id)}" alt="">`;
  return `<b class="no-photo" lang="ja">${escapeHtml((PROFILES[id]?.jp ?? PROFILES[id]?.name ?? '?').slice(0, 1))}</b>`; // someone we never see
}

const nameOf = (id: string, kind: 'evidence' | 'people') => (kind === 'evidence' ? EVIDENCE[id]?.name : PROFILES[id]?.name) ?? id;

/** One exhibit, big: the print, its stamp, its name and what we know. */
function exhibitHtml(id: string, kind: 'evidence' | 'people', k: Knowledge, caseN?: number): string {
  const x = kind === 'evidence' ? EVIDENCE[id] : PROFILES[id];
  if (!x) return '';
  const jp = kind === 'evidence' && x.jp ? `<div class="jpline" lang="ja">${renderLine(x.jp, k, { card: true }).html}</div>` : '';
  const kana = kind === 'people' && x.jp ? `<span class="pjp" lang="ja">${escapeHtml(x.jp)}</span>` : '';
  return `<div class="exhibit"><div class="print">${printHtml(id, kind)}</div><div class="exno"></div><div class="ex-text"><h2>${escapeHtml(x.name)}${kana}</h2><p>${escapeHtml(kind === 'people' ? cardText(PROFILES[id], caseN) : x.desc)}</p></div></div>${jp}`;
}

/** The small seal pressed over the corner of a print: 証 for an exhibit. */
function stampPrint(root: ParentNode, kind: 'evidence' | 'people') {
  const at = root.querySelector('.exno');
  if (at && kind === 'evidence') at.append(seal({ cols: ['証'], w: 50, h: 50, shape: 'ellipse', mode: 'shu', border: 3.2, size: 29, wear: 0.4, seed: 8, ground: '#fffdf6' }));
}

/** On a short screen a long card runs on below its window: a fade and an arrow at the bottom say so. */
function markMore(box: HTMLElement) {
  const mark = h('<div class="more" aria-hidden="true"><i></i></div>');
  box.append(mark);
  const update = () => {
    mark.classList.toggle('on', box.scrollHeight - box.clientHeight - box.scrollTop > 6);
    box.classList.toggle('past', box.scrollTop > 4);
  };
  box.onscroll = update;
  update();
}

function trayHtml(ids: string[], kind: 'evidence' | 'people'): string {
  return ids.map((id) => `<button class="ev" data-id="${id}" aria-label="${escapeHtml(nameOf(id, kind))}"><span>${printHtml(id, kind)}</span></button>`).join('');
}

/** Progress shown as pips as well as words, never by colour alone. */
function pips(k: Knowledge, id: string): string {
  const box = k.get(id)?.box ?? 0;
  const [n, label] = box >= 3 ? [3, tx('well known')] : box >= KNOWN_BOX ? [2, tx('known')] : [1, tx('learning')];
  return `<span class="n-pips" role="img" aria-label="${label}">${'●'.repeat(n)}${'○'.repeat(3 - n)}</span>`;
}

function noteCards(k: Knowledge, allMeanings: boolean): string {
  const ids = k.introducedItems().filter((id) => WORDS[id]);
  if (!ids.length) return `<p class="empty">${tx('No notes yet. Haru writes one whenever you learn a word.')}</p>`;
  const known = ids.filter((id) => k.level(id) === 'known').length;
  return (
    `<div class="n-head"><span>${tx('Tap a note to turn it over.')}${known ? ` ${tx('{n} known.', { n: known })}` : ''}</span><label><input type="checkbox"${allMeanings ? ' checked' : ''}> ${tx('Show meanings')}</label></div><div class="notes">` +
    ids
      .map((id) => {
        const w = WORDS[id];
        const front = w.kanji ?? w.kana;
        // Front: the Japanese, to test yourself. Tap to turn it over; ▶ to hear it.
        return `<div class="note" data-word="${id}" role="button" tabindex="0" aria-expanded="${allMeanings}"${k.level(id) === 'known' ? ' data-known' : ''}>
          <button class="n-play" aria-label="${tx('Hear {word}', { word: w.kana })}">▶</button>
          <span class="n-jp${[...front].length > 7 ? ' folded' : ''}" style="--n: ${[...front].length}" lang="ja">${escapeHtml(front)}</span>
          <span class="n-back">${w.kanji ? `<span class="n-kana" lang="ja">${escapeHtml(w.kana)}</span>` : ''}<span class="n-ro">${escapeHtml(w.romaji)}</span><span class="n-en">${escapeHtml(w.meaning)}</span>${w.note ? `<span class="n-note">${escapeHtml(w.note)}</span>` : ''}</span>
          ${pips(k, id)}
        </div>`;
      })
      .join('') +
    '</div>'
  );
}

function logRows(log: LogEntry[], k: Knowledge): string {
  if (!log.length) return `<p class="empty">${tx('Nothing said yet.')}</p>`;
  return log
    .map((entry) => {
      const said = localize({ speaker: entry.by ?? null, id: entry.id, text: entry.text, en: entry.en, stmt: false, via: false, solo: false, sound: false, read: false });
      const e = { ...entry, text: said.text, en: said.en, who: (entry.by && SPEAKERS[entry.by]?.name) || entry.who };
      const by = entry.by ?? entry.who.toUpperCase();
      const ja = /[぀-ヿ一-鿿]|\[/.test(e.text);
      const text = ja ? `<div class="log-jp" lang="ja">${renderLine(e.text, k, { gloss: false }).html}</div>` : `<div class="log-text">${escapeHtml(e.text)}</div>`;
      const en = ja && e.en ? `<div class="log-en${e.mine ? ' mine' : e.through ? ' other' : ''}"><b>${(e.mine ? SPEAKERS.OLLIE : (SPEAKERS[e.through ?? 'HARU'] ?? SPEAKERS.HARU)).name}:</b> ${e.faded ? `<span class="own-mark" aria-label="${tx('read on your own')}">✓</span> ` : ''}${escapeHtml(plainTranslation(e.en))}</div>` : '';
      return `<div class="log-row${by === 'HARU' ? ' h' : by === 'OLLIE' ? ' o' : ''}">${e.who ? `<b class="log-who">${escapeHtml(e.who)}</b>` : ''}${text}${en}</div>`;
    })
    .join('');
}

export interface CaseFileOptions {
  log?: LogEntry[];
  onToken?: (id: string, el: HTMLElement) => void;
  allMeanings?: boolean;
  setAllMeanings?: (v: boolean) => void;
}

type Tab = 'evidence' | 'people' | 'notes' | 'log';

export function openCaseFile(state: FileState, k: Knowledge, tab: Tab = 'evidence', opts: CaseFileOptions = {}) {
  const learned = k.introducedItems().filter((id) => WORDS[id]).length;
  const panel = h(`<div class="file" role="dialog" aria-label="${tx('Case file')}">
    <div class="ftabs" role="tablist">
      <button data-tab="evidence">${tx('Evidence')}</button><button data-tab="people">${tx('People')}</button><button data-tab="notes">${tx('Notes')}${learned ? ` <small>${learned}</small>` : ''}</button><button data-tab="log">${tx('Log')}</button>
    </div>
    <div class="view"></div>
    <div class="tray"></div>
    <div class="f-foot"><button class="close key-wide">${tx('Back to the case')}</button></div>
  </div>`);
  const close = openOverlay(panel, 'full');
  const view = $('.view', panel);
  const tray = $('.tray', panel);
  let allMeanings = !!opts.allMeanings;
  // Newest evidence first: it is usually the one you want.
  const lists = { evidence: [...state.evidence].reverse(), people: state.profiles };
  const show = (t: Tab) => {
    panel.dataset.view = t;
    panel.querySelectorAll<HTMLElement>('.ftabs button').forEach((b) => {
      b.classList.toggle('on', b.dataset.tab === t);
      b.setAttribute('aria-selected', String(b.dataset.tab === t));
    });
    view.scrollTop = 0;
    if (t === 'evidence' || t === 'people') {
      const ids = lists[t];
      tray.innerHTML = trayHtml(ids, t);
      tray.scrollTop = 0;
      markMore(tray);
      const select = (id: string) => {
        view.innerHTML = exhibitHtml(id, t, k, state.caseN);
        stampPrint(view, t);
        if (t === 'people' && PROFILES[id]?.jp) $('.exno', view).append(nameSeal(PROFILES[id].jp!.split(/[\s・]/)[0]));
        view.scrollTop = 0;
        markMore(view);
        view.querySelectorAll<HTMLElement>('.tok[data-id]').forEach((el) => (el.onclick = () => opts.onToken?.(el.dataset.id!, el)));
        tray.querySelectorAll<HTMLElement>('.ev').forEach((b) => b.classList.toggle('sel', b.dataset.id === id));
      };
      tray.querySelectorAll<HTMLElement>('.ev').forEach((b) => (b.onclick = () => select(b.dataset.id!)));
      if (ids.length) select(ids[0]);
      else view.innerHTML = `<p class="empty">${tx('Nothing yet.')}</p>`;
    }
    if (t === 'log') {
      view.innerHTML = `<div class="log">${logRows(opts.log ?? [], k)}</div>`;
      view.scrollTop = view.scrollHeight;
      view.querySelectorAll<HTMLElement>('.tok[data-id]').forEach((el) => (el.onclick = () => opts.onToken?.(el.dataset.id!, el)));
    }
    if (t === 'notes') {
      view.innerHTML = noteCards(k, allMeanings);
      const box = view.querySelector<HTMLInputElement>('.n-head input');
      if (box)
        box.onchange = () => {
          allMeanings = box.checked;
          opts.setAllMeanings?.(allMeanings);
          show('notes');
        };
      view.querySelectorAll<HTMLElement>('.note').forEach((n) => {
        if (n.dataset.known !== undefined) n.append(readSeal(28));
        const id = n.dataset.word!;
        const flip = () => n.setAttribute('aria-expanded', String(n.getAttribute('aria-expanded') !== 'true'));
        n.onclick = (e) => {
          if ((e.target as HTMLElement).closest('.n-play')) void audio.say(`voice.word.${id}`, WORDS[id].kana);
          else flip();
        };
        n.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            flip();
          }
        };
      });
    }
  };
  panel.querySelectorAll<HTMLElement>('.ftabs button').forEach((b) => (b.onclick = () => show(b.dataset.tab as Tab)));
  $('.close', panel).onclick = close;
  show(tab);
}

export interface PickOptions {
  prompt?: string;
  /** Choose a person instead of a piece of evidence: the court wants a name. */
  people?: boolean;
}

/**
 * Choose what to press the seal on. `claim` is what was said, kept in view above the seam.
 * Resolves with the evidence (or person) id, or null if the player backs out.
 */
export function pickEvidence(state: FileState, k: Knowledge, claim: Claim | null, opts: PickOptions = {}): Promise<string | null> {
  const kind = opts.people ? 'people' : 'evidence';
  // You can't accuse your own side of the room.
  const ids = opts.people ? state.profiles.filter((id) => !['ollie', 'haru', 'judge', 'amagi'].includes(id)) : [...state.evidence].reverse();
  const prompt = opts.prompt ?? (opts.people ? t('Who was it?') : t('Which piece of evidence says otherwise?'));
  return new Promise((resolve) => {
    const panel = h(`<div class="file picking" role="dialog" aria-label="${escapeHtml(prompt)}">
      <div class="p-low none"><p>${escapeHtml(prompt)}</p></div>
      <div class="p-top"><div class="lab">${escapeHtml(claim?.label ?? '')}</div><div class="p-said" lang="${claim?.lang ?? htmlLang()}">${claim?.html ?? escapeHtml(prompt)}</div>${claim?.en ? `<div class="p-en">${claim.en}</div>` : ''}</div>
      <div class="ghost" lang="ja" aria-hidden="true">印</div><div class="falling" aria-hidden="true"></div>
      <div class="tray">${trayHtml(ids, kind)}</div>
      <div class="f-foot"><button class="back">${tx('Back')}</button><button class="hold" disabled><i class="fill"></i><span class="lbl">${opts.people ? tx('Choose a name') : tx('Choose evidence')}</span></button></div>
    </div>`);
    $('.falling', panel).append(hanSeal(112));
    const close = openOverlay(panel, 'full');
    markMore($('.tray', panel));
    // The ring and the seal stand on the seam, which a long question in large text pushes down.
    panel.style.setProperty('--seam', `${$('.p-top', panel).offsetHeight}px`);
    let chosen: string | null = null;
    const low = $('.p-low', panel);
    const hold = $<HTMLButtonElement>('.hold', panel);
    panel.querySelectorAll<HTMLElement>('.ev').forEach((b) => {
      b.onclick = () => {
        panel.querySelectorAll('.ev').forEach((x) => x.classList.toggle('sel', x === b));
        void audio.sfx('point');
        chosen = b.dataset.id!;
        low.className = 'p-low';
        low.innerHTML = exhibitHtml(chosen, kind, k, state.caseN);
        low.scrollTop = 0;
        markMore(low);
        hold.disabled = false;
        $('.lbl', hold).textContent = t('Press and hold');
        hold.setAttribute('aria-label', t('Press and hold to stamp: {name}', { name: nameOf(chosen, kind) }));
      };
    });
    const finish = (v: string | null) => {
      close();
      resolve(v);
    };
    $('.back', panel).onclick = () => finish(null);
    let timer = 0;
    const start = (e: Event) => {
      e.preventDefault();
      if (!chosen) return;
      panel.classList.add('holding');
      // The charge: a rising tick while the seal comes down, a tap of haptics as it commits.
      void audio.sfx('charge');
      timer = window.setTimeout(() => {
        haptic(15);
        finish(chosen);
      }, HOLD_MS);
    };
    const cancel = () => {
      if (panel.classList.contains('holding')) audio.stopSfx('charge');
      panel.classList.remove('holding');
      clearTimeout(timer);
    };
    hold.addEventListener('pointerdown', start);
    hold.addEventListener('pointerup', cancel);
    hold.addEventListener('pointerleave', cancel);
    hold.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && chosen) finish(chosen);
    });
  });
}

/** A new exhibit is pinned to the file: its print drops on, and 証 is stamped across the corner. */
export function showGot(id: string, k: Knowledge, kind: 'evidence' | 'profile', caseN?: number): Promise<void> {
  return new Promise((resolve) => {
    void audio.sfx('got');
    const k2 = kind === 'evidence' ? 'evidence' : 'people';
    const panel = h(`<div class="got${kind === 'profile' ? ' of-person' : ''}" role="dialog" aria-label="${tx('Added to the case file')}"><div class="got-title">${kind === 'evidence' ? tx('New evidence') : tx('New to the case')}</div><div class="got-body">${exhibitHtml(id, k2, k, caseN)}</div><button class="ok key-wide">${tx('Put it in the file')}</button></div>`);
    stampPrint(panel, k2);
    if (kind === 'profile' && PROFILES[id]?.jp) $('.exno', panel).append(nameSeal(PROFILES[id].jp!.split(/[\s・]/)[0]));
    const close = openOverlay(panel, 'low');
    // Large text on a small phone: the words scroll, the button stays in reach.
    const body = $('.got-body', panel);
    if (body.lastElementChild!.getBoundingClientRect().bottom > body.getBoundingClientRect().bottom + 2) {
      body.classList.add('long');
      markMore(body);
    }
    $<HTMLButtonElement>('.ok', panel).onclick = () => {
      close();
      resolve();
    };
    $<HTMLButtonElement>('.ok', panel).focus({ preventScroll: true });
  });
}
