// The dialogue slip: a torn sheet of paper that slides in from the speaker's side, with their
// name seal across the edge. Typewriter text with translation fade; Haru's translation
// underneath on a pink carbon copy (the words she had to supply are marked); testimony; choices.
import { $, overlayOpen } from './dom';
import { escapeHtml, renderLine } from '../learn/render';
import type { Knowledge } from '../learn/knowledge';
import { suppliedKeys, translationParts, type Line } from '../story/line';
import type { Choice } from '../story/runner';
import type { Settings } from '../save';
import { assetUrl } from '../assets';
import { audio } from '../audio';
import { SPEAKERS, type Speaker } from '../speakers';
import { choiceText, htmlLang, t, tx } from '../lang/lang';
import { sceneOf, sceneVoices, voiceFile } from '../voices';
import { doneSeal, haruMark, haruSign, HARU, kanaMark, nameSeal, OLLIE_SIGN, PENCIL, readSeal, ringSeal } from './ink';

export interface DialogueDeps {
  knowledge: Knowledge;
  settings: () => Settings;
  onToken: (id: string, anchor: HTMLElement) => void;
  onSpeaker?: (speaker: Speaker | null) => void;
  /** Who stands on the stage now: Haru needs no photo when she's there herself. */
  onStage?: () => string | null;
  /** The mood somebody was last given, so a clipped photo wears the same face. */
  pose?: (id: string) => string | undefined;
  /** The picture for a clipped photo, when this line calls for another than the usual one. */
  face?: (who: string, line: Line) => string | undefined;
  /** A line Haru no longer needs to translate: returns how many the player has read on their own. */
  onReadOwn?: (line: Line) => number;
  /** False when a line with a recording should wait for a tap: a statement that has been heard. */
  speaks?: (line: Line) => boolean;
}

/** Kept as the script has it, so the Log follows the player into another language. */
export interface LogEntry {
  who: string;
  /** The speaker's code, "HARU", and the line's id (missing in old saves). */
  by?: string;
  id?: string;
  text: string;
  en?: string;
  faded: boolean;
  /** The English is Ollie's own reading (Haru wasn't there), not her translation. */
  mine?: boolean;
  /** Who interpreted it, by speaker code, when it wasn't Haru. */
  through?: string;
}
const LOG_MAX = 50;

/** A choice whose text starts with one of these is drawn as an investigation action. */
const ACTIONS: [RegExp, string, string][] = [
  [/^Look:\s*/, 'look', '見'],
  [/^Talk:\s*/, 'talk', '話'],
  [/^Move:\s*/, 'move', '行'],
];
const NUMERALS = '一二三四五六七八';
const OURS = new Set(['ollie', 'haru']);

export class Dialogue {
  root = $('#dialogue');
  private textEl = $('.text', this.root);
  private bodyEl = $('.body', this.root);
  private nameEl = $('.name', this.root);
  private viaEl = $('.via', this.root);
  private photoEl = $('.photo', this.root);
  private signEl = $('.sign', this.root);
  private sealEl = $('.nameseal', this.root);
  private tlEl = $('.translation', this.root);
  private tlText = $('.tl-text', this.root);
  private byEl = $('.by', this.root);
  private choicesEl = $('.choices', this.root);
  private hearEl = $<HTMLButtonElement>('.hear', this.root);
  /** The scene whose recordings have been fetched. */
  private scene = '';
  private advance: (() => void) | null = null;
  private typing = false;
  private skipTyping: (() => void) | null = null;
  /** Whose slip is on the desk: a new speaker's slides in, the same one's just changes its text. */
  private lastWho = '';
  current: Line | null = null;
  /** The last lines shown, for the case file's Log. */
  log: LogEntry[] = [];
  private shownAt = 0;
  /** A word's note was open when this tap began: the tap only closes it, never skips the line. */
  private closingNote = false;
  /** When set, tapping a word picks it instead of opening its card. */
  pointHandler: ((target: string, el: HTMLElement) => void) | null = null;

  /** The player's notes, for controls that need to know which words are on them. */
  get knowledge() {
    return this.deps.knowledge;
  }

  constructor(private deps: DialogueDeps) {
    // Registered before any note's own close handler, so it sees the note still open.
    document.addEventListener('pointerdown', () => (this.closingNote = !(document.getElementById('popover')?.hidden ?? true)), true);
    document.addEventListener('click', (e) => this.onClick(e));
    document.addEventListener('keydown', (e) => {
      if (this.root.hidden || overlayOpen()) return;
      if (e.key === ' ' || e.key === 'Enter') {
        if ((e.target as HTMLElement)?.closest('button, input, select, textarea')) return;
        e.preventDefault();
        this.next();
      }
      const n = Number(e.key);
      if (n >= 1 && n <= 9) (this.choicesEl.querySelectorAll('button')[n - 1] as HTMLButtonElement | undefined)?.click();
    });
    // The paper gets smaller when buttons come up under it.
    new ResizeObserver(() => {
      if (!this.typing && this.current) this.markCut();
    }).observe(this.bodyEl);
    this.hearEl.onclick = () => {
      const file = voiceFile(this.current?.id);
      if (file) void audio.sayLine(file);
    };
    this.root.addEventListener('click', (e) => {
      const t = e.target as HTMLElement;
      const target = t.closest('.tok[data-id], .supplied[data-word]') as HTMLElement | null;
      if (!target || this.typing) return;
      e.stopPropagation();
      const key = target.dataset.id ? `jp:${target.dataset.id}` : `en:${target.dataset.word}`;
      if (this.pointHandler) this.pointHandler(key, target);
      else if (target.dataset.id) this.deps.onToken(target.dataset.id, target);
    });
  }

  private onClick(e: MouseEvent) {
    if (this.root.hidden || overlayOpen()) return;
    if (performance.now() - this.shownAt < 250) return; // the tap that opened a scene must not skip its first line
    if (this.closingNote) return;
    const t = e.target as HTMLElement;
    if (t.closest('button, input, #hud, #popover, #overlay, .dev-panel, #cross-bar')) return;
    if (!t.closest('#app')) return;
    this.next();
  }

  /** Go on, as a tap does. `past`: Skip turns a long page without going through it. */
  next(past = false) {
    if (this.typing) {
      this.skipTyping?.();
      return;
    }
    // With large text a page can be longer than the slip: a tap brings up the rest before it turns the page.
    // Testimony and questions have no page to turn, but they can be as long.
    const box = this.bodyEl;
    if (!past && this.below(box)) {
      const calm = document.body.classList.contains('reduced-motion');
      box.scrollBy({ top: Math.max(40, box.clientHeight - 60), behavior: calm ? 'auto' : 'smooth' });
      return;
    }
    if (this.choicesEl.childElementCount) return;
    const a = this.advance;
    this.advance = null;
    a?.();
  }

  /** True while there is more to read under the edge of a box that scrolls. */
  private below(box: HTMLElement): boolean {
    return box.scrollHeight - box.clientHeight - box.scrollTop > 6;
  }

  private markCut() {
    const cut = this.below(this.bodyEl);
    this.root.classList.toggle('cut', cut);
    if (!cut) return;
    const corner = $('.corner', this.root);
    const edge = corner.offsetParent?.getBoundingClientRect().bottom ?? 0;
    corner.style.setProperty('--edge', `${Math.max(0, Math.round(edge - this.bodyEl.getBoundingClientRect().bottom))}px`);
  }

  /** The text size was changed with a line on screen: look again whether it still fits. */
  refit() {
    if (this.root.hidden || this.typing) return;
    this.root.classList.remove('tall', 'full', 'cut', 'more-below');
    if (this.choicesEl.childElementCount) this.fit(this.choicesEl.classList.contains('menu'));
    else this.markEnd();
  }

  /** The last row of a page that goes on fades, and the page corner waits for the end. */
  private markEnd() {
    const box = this.bodyEl;
    const update = () => this.markCut();
    box.onscroll = update;
    update();
  }

  private setSpeaker(line: Line): Speaker | undefined {
    const meta = line.speaker ? SPEAKERS[line.speaker] : undefined;
    this.deps.onSpeaker?.(meta ?? null); // may bring them on stage, which decides photo or seal
    const ours = !!meta && OURS.has(meta.cls);
    const staged = meta?.cls === 'haru' && this.deps.onStage?.() === 'haru';
    const mood = meta && this.deps.pose?.(meta.cls);
    const face = meta?.face && !staged ? this.deps.face?.(meta.cls, line) : undefined;
    const photo = meta?.face && !staged ? (face && assetUrl(face)) || (mood && assetUrl(`${meta.face}_${mood}`)) || assetUrl(meta.face) : null;
    this.root.className = [
      meta || line.speaker ? (ours ? 'left' : 'right') : 'narr left',
      meta ? `speaker-${meta.cls}` : line.speaker ? 'speaker-other' : 'narration',
      photo ? 'with-photo' : '',
      line.stmt ? 'statement' : '',
      line.solo ? 'solo' : '',
      line.sound ? 'sound' : '',
    ].filter(Boolean).join(' ');
    this.nameEl.textContent = meta?.name ?? (line.speaker ? line.speaker[0] + line.speaker.slice(1).toLowerCase() : '');
    this.viaEl.hidden = !line.via || !!line.en; // a Japanese line says it on the strip underneath
    this.viaEl.textContent = t('through {name}', { name: line.viaWho ? line.viaWho[0].toUpperCase() + line.viaWho.slice(1) : SPEAKERS.HARU.name });
    this.photoEl.hidden = !photo;
    const img = $<HTMLImageElement>('img', this.photoEl);
    const changed = !!photo && img.getAttribute('src') !== photo;
    if (changed) img.src = photo;
    this.signEl.replaceChildren();
    this.sealEl.replaceChildren();
    if (photo && meta!.cls === 'haru') this.signEl.append(haruSign());
    else if (photo) this.signEl.innerHTML = OLLIE_SIGN;
    else if (meta) this.sealEl.append(nameSeal(meta.kana, meta.cls === 'haru' ? HARU : undefined));
    // Paper slides in for a new speaker; for the same one only the words change.
    const who = `${line.speaker ?? '-'}|${photo ? 'p' : 's'}`;
    this.photoEl.classList.remove('pop');
    if (who !== this.lastWho) this.slideIn();
    else if (changed) {
      void this.photoEl.offsetWidth;
      this.photoEl.classList.add('pop'); // the same person, with another face
    }
    this.lastWho = who;
    return meta;
  }

  private slideIn() {
    this.root.classList.remove('anim');
    void this.root.offsetWidth;
    this.root.classList.add('anim');
  }

  /**
   * Haru's translation, with ^supplied^ words wrapped so they can be seen and pointed at. In every
   * language they answer to the name in the script: "He" and "Él" are both "who".
   */
  private translationHtml(line: Line): string {
    const en = line.en ?? '';
    const keys = suppliedKeys(line.src?.en ?? en);
    let n = 0;
    return translationParts(en)
      .map((p) => (p.supplied ? `<span class="supplied" data-word="${escapeHtml(keys[n++] ?? p.text.toLowerCase())}" role="button" tabindex="0">${escapeHtml(p.text)}</span>` : escapeHtml(p.text)))
      .join('');
  }

  /** `ask`: a choice comes straight after, so resolve as soon as the line is up. `instant`: no typing. */
  show(line: Line, ask = false, instant = false): Promise<void> {
    this.current = line;
    this.shownAt = performance.now();
    this.root.hidden = false;
    const meta = this.setSpeaker(line);
    const k = this.deps.knowledge;
    const s = this.deps.settings();
    // In court a statement always keeps its translation; elsewhere Haru's version fades
    // once every word in the line is known. In a solo read the line under the Japanese
    // is Ollie's own guess, pieced together from his notes.
    const probe = renderLine(line.text, k, { read: line.read });
    const showTl = !!line.en && (line.stmt || line.solo || !probe.hasTokens || !probe.allKnown || s.translationsAlways);
    const rendered = renderLine(line.text, k, { expose: true, gloss: !showTl, solo: line.solo });
    this.textEl.innerHTML = rendered.html;
    this.textEl.lang = probe.hasTokens || /[぀-ヿ一-鿿]/.test(line.text) ? 'ja' : htmlLang();
    this.bodyEl.onscroll = null;
    this.bodyEl.scrollTop = 0;
    this.choicesEl.replaceChildren();
    $('#objective', this.root).hidden = true;
    this.tlEl.hidden = !line.stmt || !line.en; // under testimony the copy's place is kept while the words arrive
    // Haru's translation fades once every word is known; she still leaves a way to check.
    const peek = !showTl && !!line.en;
    // Whose English it is: Haru's, or someone else's while she can't be there (#via:liam).
    const other = line.en && line.viaWho ? line.viaWho.toUpperCase() : undefined;
    const by = SPEAKERS[other ?? 'HARU'] ?? SPEAKERS.HARU;
    const mark = () => (other ? kanaMark(by.kana) : haruMark());
    this.tlEl.classList.toggle('mine', line.solo);
    this.tlEl.classList.toggle('other', !!other);
    this.tlEl.classList.toggle('own', peek);
    $('.tl-who', this.root).textContent = showTl ? `${(line.solo ? SPEAKERS.OLLIE : by).name}: ` : '';
    if (line.solo) this.byEl.innerHTML = PENCIL;
    else this.byEl.replaceChildren(peek ? readSeal() : mark());
    // Reading a line without Haru is the point of the game: mark it, and count it.
    // So is testimony read without her in the room, though that has her place taken by his own notes.
    const own = peek || (line.solo && line.stmt) ? this.deps.onReadOwn?.(line) : undefined;
    const ownText = line.read ? tx('You read that yourself.') : tx('You know every word here.');
    this.tlText.innerHTML = showTl
      ? this.translationHtml(line)
      : peek
        ? `<span class="own-text">${ownText}${own ? ` <span class="own-count">${tx('{n} on your own', { n: own })}</span>` : ''}</span><button class="tl-peek">${tx('Check')}</button>`
        : '';
    // Moving back and forth through testimony shows the same statements again: log each once.
    const last = this.log[this.log.length - 1];
    const asWritten = line.src ?? line;
    const repeat = line.stmt ? this.log.some((e) => e.text === asWritten.text) : last?.text === asWritten.text;
    if (!repeat) {
      this.log.push({ who: this.nameEl.textContent ?? '', by: line.speaker ?? undefined, id: line.id, text: asWritten.text, en: asWritten.en, faded: peek, mine: line.solo || undefined, through: other });
      if (this.log.length > LOG_MAX) this.log.shift();
    }
    if (peek)
      $<HTMLButtonElement>('.tl-peek', this.tlText).onclick = (e) => {
        e.stopPropagation();
        this.tlEl.classList.remove('own');
        this.byEl.replaceChildren(mark());
        this.tlText.innerHTML = this.translationHtml(line);
      };
    const speak = this.voice(line, instant);
    const stay = line.stmt || ask;
    this.root.classList.toggle('stay', stay); // no page corner: nothing to turn yet
    return new Promise((resolve) => {
      this.typewrite(instant ? 0 : s.textSpeed, meta?.blip ?? 1, speak).then(() => {
        if (showTl || peek) this.tlEl.hidden = false;
        this.markEnd();
        if (stay) {
          // The line stays on screen while the player decides what to do with it.
          this.advance = null;
          resolve();
        } else if (s.autoTurn && !instant) this.turnLater(line, resolve);
      });
      this.advance = resolve;
    });
  }

  /** Sets up a line's recording. Returns what starts it, or null when it has none or should wait for a tap. */
  private voice(line: Line, instant: boolean): (() => void) | null {
    audio.stopLine();
    const on = this.deps.settings().voiceVolume > 0;
    if (on && line.id && sceneOf(line.id) !== this.scene) {
      this.scene = sceneOf(line.id);
      audio.preloadLines(sceneVoices(this.scene));
    }
    const file = voiceFile(line.id);
    this.hearEl.hidden = !file || !on;
    if (!file || !on || instant || this.deps.speaks?.(line) === false) return null;
    return () => void audio.sayLine(file);
  }

  /** Auto: turn the page once there has been time to read it, but never under an open note or panel. */
  private turnLater(line: Line, page: () => void) {
    const text = line.text + (this.tlEl.hidden || this.tlEl.classList.contains('own') ? '' : (line.en ?? ''));
    const kana = (text.match(/[぀-ヿ一-鿿]/g) ?? []).length;
    const wait = (ms: number) =>
      setTimeout(() => {
        if (this.advance !== page) return; // turned by hand
        const busy = document.hidden || overlayOpen() || !(document.getElementById('popover')?.hidden ?? true);
        if (busy || !this.deps.settings().autoTurn) return wait(600);
        if (audio.speaking) return wait(300);
        this.next();
        if (this.advance === page) wait(whole / 2); // a long page: that brought up the rest of it
      }, ms);
    const whole = 1200 + (text.length - kana) * 40 + kana * 130;
    wait(whole);
  }

  /** `speak` starts the line's voice, which takes the place of the blips. */
  private typewrite(cps: number, blipRate: number, speak: (() => void) | null = null): Promise<void> {
    const units: HTMLElement[] = [];
    const walk = (node: Node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === Node.TEXT_NODE) {
          const frag = document.createDocumentFragment();
          // Closing punctuation stays glued to the word before it, so a 。 never starts a line alone.
          for (const ch of (child.textContent ?? '').match(/[\s\S][。、！？」』）…]*/gu) ?? []) {
            const span = document.createElement('span');
            span.className = 'ch';
            span.textContent = ch;
            frag.append(span);
            units.push(span);
          }
          child.replaceWith(frag);
        } else if (child instanceof HTMLElement) {
          if (child.classList.contains('tok')) units.push(child);
          else walk(child);
        }
      }
    };
    walk(this.textEl);
    if (cps <= 0 || units.length === 0) {
      speak?.();
      return Promise.resolve();
    }
    // Japanese quoted in a line of the player's own language is heard when the typing gets to it.
    const quote = units.findIndex((u) => u.textContent?.includes('「'));
    const from = quote > 0 && units.slice(0, quote).some((u) => /(?![぀-ヿ一-鿿])\p{L}/u.test(u.textContent ?? '')) ? quote : 0;
    let spoken = false;
    const say = () => {
      if (!spoken) speak?.();
      spoken = true;
    };
    units.forEach((u) => u.classList.add('hidden'));
    this.typing = true;
    this.root.classList.add('typing');
    return new Promise((resolve) => {
      let i = 0;
      const finish = () => {
        clearInterval(timer);
        say();
        units.forEach((u) => u.classList.remove('hidden'));
        this.typing = false;
        this.skipTyping = null;
        this.root.classList.remove('typing');
        resolve();
      };
      this.skipTyping = finish;
      const timer = window.setInterval(() => {
        if (i >= units.length) return finish();
        units[i].classList.remove('hidden');
        if (i === from) say();
        if (i % 3 === 0 && !(speak && spoken) && units[i].textContent?.trim()) void audio.sfx('blip', blipRate);
        i++;
      }, 1000 / cps);
    });
  }

  /**
   * Ordinary and investigation choices, dealt onto the desk. `labels` names "@present" and similar.
   * Above a menu stands what to do next; above answers, the question if it isn't on the slip any more.
   */
  choose(choices: Choice[], labels: Record<string, string> = {}, seen: (text: string) => boolean = () => false, objective = '', question = ''): Promise<number> {
    this.root.hidden = false;
    this.root.classList.add('stay');
    const isMenu = choices.some((c) => ACTIONS.some(([re]) => re.test(c.text)) || c.text.startsWith('@'));
    const obj = $('#objective', this.root);
    const above = isMenu ? objective : question;
    obj.hidden = !above;
    obj.innerHTML = `<b>${isMenu ? tx('Next') : tx('The question')}</b> ${escapeHtml(above)}`;
    const dealt = performance.now();
    return new Promise((resolve) => {
      this.choicesEl.className = 'choices' + (isMenu ? ' menu' : '');
      this.choicesEl.replaceChildren(
        ...choices.map((c, i) => {
          const b = document.createElement('button');
          b.dataset.src = c.text; // what the script calls it, in any language
          const action = ACTIONS.find(([re]) => re.test(c.text));
          const text = choiceText(c.text);
          const label = document.createElement('span');
          if (c.text.startsWith('@')) {
            b.className = `choice act act-${c.text.slice(1)}`;
            label.textContent = labels[c.text] ?? c.text.slice(1);
            b.append(ringSeal('印', '#fffaf0'), label);
          } else if (action) {
            const done = seen(c.text);
            b.className = `choice act act-${action[1]}${done ? ' seen' : ''}`;
            label.innerHTML = renderLine(text, this.deps.knowledge).html;
            b.append(done ? doneSeal(action[1] === 'move') : ringSeal(action[2], action[1] === 'move' ? '#f4ecdc' : undefined), label);
            if (done) b.setAttribute('aria-description', t('already checked'));
          } else {
            b.className = 'choice';
            label.innerHTML = renderLine(text, this.deps.knowledge).html;
            b.append(ringSeal(NUMERALS[i] ?? '・'), label);
          }
          b.onclick = (e) => {
            e.stopPropagation();
            // The tap that hurried the line along must not land on an answer dealt under the thumb.
            if (performance.now() - dealt < 220) return;
            this.choicesEl.replaceChildren();
            obj.hidden = true;
            resolve(c.index);
          };
          return b;
        }),
      );
      requestAnimationFrame(() => this.fit(isMenu));
    });
  }

  /**
   * On a small screen or with large text the answers stay in view and the words above them give way.
   * Above a menu they have been read already, so a line that would be cut goes. A question gets more
   * of the screen, and if that isn't enough its last row fades to show there's more to scroll to.
   * A list too long for the desk gets more of the screen too, and then scrolls in the same way.
   */
  private fit(isMenu: boolean) {
    const box = this.bodyEl;
    const desk = $('.desk', this.root);
    box.scrollTop = desk.scrollTop = 0;
    const cut = () => this.below(box);
    const sheet = $('.sheet', this.root);
    const over = () => desk.getBoundingClientRect().bottom - sheet.getBoundingClientRect().bottom > 1;
    if (isMenu && cut()) this.empty();
    if (!cut() && !over()) return;
    this.root.classList.add('tall');
    if (over()) this.root.classList.add('full');
    const update = () => {
      this.markCut();
      this.root.classList.toggle('more-below', this.below(desk));
    };
    box.onscroll = desk.onscroll = update;
    update();
  }

  clearChoices() {
    this.choicesEl.replaceChildren();
  }

  /** An empty slip that stays on the desk, so the picture above it doesn't jump. */
  clear() {
    audio.stopLine();
    this.root.hidden = false;
    this.empty();
    this.choicesEl.replaceChildren();
    $('#objective', this.root).hidden = true;
  }

  private empty() {
    this.hearEl.hidden = true;
    this.current = null;
    this.lastWho = '';
    this.root.className = 'right blank';
    this.nameEl.textContent = '';
    this.viaEl.hidden = true;
    this.photoEl.hidden = true;
    this.signEl.replaceChildren();
    this.sealEl.replaceChildren();
    this.textEl.innerHTML = '';
    this.tlEl.hidden = true;
  }

  hide() {
    audio.stopLine();
    this.root.hidden = true;
    this.current = null;
    this.lastWho = '';
    this.choicesEl.replaceChildren();
  }
}
