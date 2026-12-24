// Notes from whoever is testing: a tab on the edge of every screen opens a sheet to write on, and the note is
// filed in feedback/ on the computer running `npm run dev`, with the exact place in the game (scripts/notes.mjs).
// Only `npm run dev` has this. A build leaves the file out, so its texts are not in the language packs.
import type { Game } from './game';
import type { SaveData } from './save';
import { CASES } from './cases';
import { plainText } from './learn/render';
import { plainTranslation } from './story/line';
import { SPEAKERS } from './speakers';
import { $, h, toast } from './ui/dom';
import './note.css';

interface Spot {
  id?: string;
  who: string;
  text: string;
  en?: string;
}

/** What the game looked like when the tab was touched, before the touch changed anything. */
interface Place {
  where: string[];
  lines: Spot[];
  /** The line on screen, as an index into `lines`; -1 when nothing has been said yet. */
  at: number;
  seen: string;
  save: SaveData | null;
}

const KEY = 'hanko.note.'; // one key per note, so two tabs can't overwrite each other's
const DRAFT = 'hanko.note-draft';
const HEIGHT = 'hanko.note-tab';
const errors: string[] = [];

function look(game: Game): Place {
  const where: string[] = [];
  const lines: Spot[] = [];
  let at = -1;
  if (!game.dialogue) return { where: ['Loading'], lines, at, seen: '', save: null };
  if (!game.started) where.push('Title');
  else {
    const n = Number(game.runner.get('case_n')) || 1;
    const c = Object.values(CASES).find((x) => x.n === n);
    where.push(`Case ${c?.shown ?? n}: ${c?.title ?? '?'}`);
    if (game.save.cross) where.push(`Cross-examination: ${game.save.cross}`);
    else if (game.runner.get('in_trial')) where.push('In court');
    for (const e of game.dialogue.log) lines.push({ id: e.id, who: (e.by && SPEAKERS[e.by]?.name) || e.who, text: plainText(e.text), en: e.en && plainTranslation(e.en) });
    at = lines.length - 1;
    // Going back through testimony doesn't log a statement twice, so the line on screen may be an older one.
    const id = game.dialogue.current?.id;
    const shown = id ? lines.map((l) => l.id).lastIndexOf(id) : -1;
    if (shown >= 0) at = shown;
  }
  // Panels, verdicts and place cards all carry a name for screen readers.
  for (const el of document.querySelectorAll('#app [role="dialog"], #app [role="alertdialog"], #app [role="alert"], #app .loc-card')) where.push(el.getAttribute('aria-label') ?? '');
  const pop = document.getElementById('popover');
  if (pop && !pop.hidden) where.push(`Word: ${pop.innerText.trim().split('\n')[0]}`);
  const pointing = document.querySelector<HTMLElement>('.cx-point span');
  if (pointing && $('#overlay').hidden) where.push(pointing.innerText.split('\n')[0]);
  return {
    where: where.filter(Boolean),
    lines,
    at,
    seen: $('#app').innerText.replace(/\s*\n\s*/g, '\n').trim().slice(0, 4000),
    save: structuredClone(game.current()),
  };
}

const waiting = new Map<string, unknown>();
function keep(id: string, note: unknown) {
  waiting.set(id, note);
  try {
    localStorage.setItem(KEY + id, JSON.stringify(note));
  } catch {
    /* storage full or blocked: it stays in memory until it's sent */
  }
}

let line: Promise<number> = Promise.resolve(0);
/** Sends every note that hasn't arrived yet, one queue at a time. Gives the number of the last one filed, or 0. */
function send(): Promise<number> {
  return (line = line.then(async () => {
    let filed = 0;
    for (const [id, note] of [...waiting]) {
      const r = await fetch('/__notes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(note), signal: AbortSignal.timeout(6000) }).catch(() => null);
      if (!r) break; // the computer can't be reached
      if (!r.ok) continue;
      filed = (await r.json().catch(() => null))?.n ?? filed;
      waiting.delete(id);
      localStorage.removeItem(KEY + id);
    }
    return filed;
  }));
}

const stamp = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}-${Math.random().toString(36).slice(2, 6).padEnd(4, '0')}`;
};

export function installNotes(game: Game) {
  addEventListener('error', (e) => void errors.push(`${e.message} (${e.filename}:${e.lineno})`));
  addEventListener('unhandledrejection', (e) => void errors.push(String(e.reason?.stack ?? e.reason)));

  const tab = h('<button id="note-tab" aria-label="Write a note about this moment"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 20l1.2-5L16.4 3.8a1.6 1.6 0 0 1 2.3 0l1.5 1.5a1.6 1.6 0 0 1 0 2.3L9 18.8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 6.2l3.8 3.8" stroke="currentColor" stroke-width="2.2"/></svg></button>') as HTMLButtonElement;
  document.body.append(tab);
  const put = (y: number) => {
    const share = Math.min(0.9, Math.max(0.09, y));
    tab.style.top = `${share * 100}%`;
    return share;
  };
  put(Number(localStorage.getItem(HEIGHT)) || 0.22); // between the tabs at the top and the speaker's name seal

  let place: Place | null = null;
  let from = 0;
  let dragged = false;
  // Before any other listener: the same touch closes a word's card.
  addEventListener('pointerdown', (e) => {
    if (tab.contains(e.target as Node)) place = look(game);
  }, true);
  // It can be slid up and down the edge, out of the way of whatever is under it.
  tab.onpointerdown = (e) => {
    from = e.clientY;
    dragged = false;
    tab.setPointerCapture(e.pointerId);
  };
  tab.onpointermove = (e) => {
    if (!tab.hasPointerCapture(e.pointerId)) return;
    if (Math.abs(e.clientY - from) > 8) dragged = true;
    if (dragged) localStorage.setItem(HEIGHT, String(put(e.clientY / innerHeight)));
  };
  tab.onclick = () => {
    const p = place ?? look(game);
    place = null;
    if (!dragged) write(p);
    dragged = false;
  };

  function write(p: Place) {
    const sheet = h(`<div id="note" role="dialog" aria-label="Your note"><div class="nt-sheet">
      <p class="nt-where"></p>
      <div class="nt-line"><button class="nt-back" aria-label="The line before">‹</button><p></p><button class="nt-on" aria-label="The line after">›</button></div>
      <textarea rows="4" aria-label="Your note" placeholder="Write anything about this moment"></textarea>
      <div class="nt-row"><button class="nt-close">Close</button><button class="nt-save">Save note</button></div>
    </div></div>`);
    const text = $<HTMLTextAreaElement>('textarea', sheet);
    const save = $<HTMLButtonElement>('.nt-save', sheet);
    const back = $<HTMLButtonElement>('.nt-back', sheet);
    const on = $<HTMLButtonElement>('.nt-on', sheet);
    let at = p.at;
    const point = (i: number) => {
      at = i;
      const l = p.lines[at];
      $('.nt-line', sheet).hidden = !l;
      back.disabled = at <= 0;
      on.disabled = at >= p.lines.length - 1;
      $('.nt-line p', sheet).textContent = l ? `${l.who ? `${l.who}: ` : ''}${l.text}` : '';
    };
    point(at);
    $('.nt-where', sheet).textContent = p.where.join(' · ');
    back.onclick = () => point(at - 1);
    on.onclick = () => point(at + 1);
    // A note half written survives the sheet being closed, and the page being loaded again.
    text.value = sessionStorage.getItem(DRAFT) ?? '';
    const typed = () => {
      sessionStorage.setItem(DRAFT, text.value);
      save.disabled = !text.value.trim();
    };
    text.oninput = typed;
    typed();
    // The game waits: nothing typed here turns its page or picks an answer.
    for (const type of ['keydown', 'keyup', 'keypress'] as const) sheet.addEventListener(type, (e) => {
      e.stopPropagation();
      if (type === 'keydown' && (e as KeyboardEvent).key === 'Escape') close();
    });
    const app = $('#app');
    const close = () => {
      sheet.remove();
      app.inert = false;
      tab.hidden = false;
      document.body.classList.remove('noting');
      tab.blur();
    };
    $('.nt-close', sheet).onclick = close;
    save.onclick = async () => {
      const now = new Date();
      const id = stamp(now);
      keep(id, {
        id,
        made: now.toLocaleString('sv-SE'),
        text: text.value.trim(),
        where: p.where,
        line: p.lines[at],
        /** How many lines before the one on screen. */
        earlier: p.at - at,
        seen: p.seen,
        errors: errors.slice(-10),
        view: `${innerWidth}×${innerHeight} at ${devicePixelRatio}`,
        device: navigator.userAgent,
        save: p.save,
      });
      sessionStorage.removeItem(DRAFT);
      close();
      const n = await send();
      if (waiting.has(id)) toast('Your note is kept on this device. It will be sent when the game reaches the computer.', 5000);
      else toast(n ? `Note ${n} saved.` : 'Note saved.');
    };
    document.body.append(sheet);
    document.body.classList.add('noting');
    app.inert = true;
    tab.hidden = true;
    text.focus();
  }

  for (const k of Object.keys(localStorage).filter((x) => x.startsWith(KEY))) {
    try {
      waiting.set(k.slice(KEY.length), JSON.parse(localStorage.getItem(k)!));
    } catch {
      /* not a note */
    }
  }
  const again = () => void (waiting.size && !document.hidden && send());
  again();
  setInterval(again, 20_000);
  addEventListener('online', again);
  document.addEventListener('visibilitychange', again);
}
