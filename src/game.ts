// Wires everything together: story runner, scene, dialogue, court, case file, save.
import storyJson from './story/story.ink';
import { CASES, EVIDENCE, PROFILES, type CaseInfo } from './cases';
import { StoryRunner, type Choice, type RunnerHandlers } from './story/runner';
import { parseCommand, plainTranslation, type Line } from './story/line';
import { plainText } from './learn/render';
import { Knowledge, KNOWN_BOX } from './learn/knowledge';
import { WORDS } from './learn/vocab';
import { Dialogue } from './ui/dialogue';
import { SPEAKERS, type Speaker } from './speakers';
import { choiceText, htmlLang, LANGUAGES, localize, preferred, setLanguage, storyText, t } from './lang/lang';
import { Court, MAX_SEALS, STAMP_LAND, type Claim, type Proof } from './ui/court';
import { Stage } from './ui/stage';
import { prepareInk } from './ui/ink';
import { escapeHtml } from './learn/render';
import { $, sleep, toast } from './ui/dom';
import { openCaseFile, pickEvidence, showGot, type FileState } from './ui/casefile';
import { reviewWords, showWordPopover, teachWord } from './ui/learning';
import { hasGame, loadCopy, makeCopy, showCopy } from './ui/copy';
import { readScript } from './seal/script';
import { courtDoors, nightPasses } from './ui/passage';
import { showEnd, showMenu, showSettings, showTitle } from './ui/panels';
import { assetUrl, loadManifest } from './assets';
import { audio } from './audio';
import { clearSave, loadSave, newSave, writeSave, type SaveData } from './save';
import type { Copy } from './seal/pack';

const CROSS_ACTIONS = new Set(['@prev', '@next', '@press', '@present', '@point', '@hint', '@name']);

/** Cues that stay on through a right answer, and where in the file each starts again when it lands. */
const CHASE: Record<string, number> = { tsuikyu: 0, saigo: 53.684 }; // saigo: its last chorus, bar 33
/** What to have ready while a track plays: the stamp starts its music on the beat, or late. */
const FOLLOWS: Record<string, string[]> = { kaitei: ['jinmon', 'ronpa'], jinmon: ['ronpa', 'tsuikyu'], hitori: ['tsuikyu', 'saigo'], ronpa: ['jinmon'], saigo: ['jihaku'] };

/** The choice that ends a talk. */
const LEAVE = "Talk: That's all for now.";

/** Dev autoplay: lines advance by themselves, choices come from `pick`. */
export interface Auto {
  pick: (texts: string[], vars: (name: string) => unknown) => number | [number, Record<string, string>];
  log: string[];
  delay: number;
}

function lockPortrait() {
  const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
  o?.lock?.('portrait').catch(() => {});
}

export class Game {
  save!: SaveData;
  knowledge!: Knowledge;
  runner!: StoryRunner;
  dialogue!: Dialogue;
  court = new Court();
  stage = new Stage();
  inStory = false;
  started = false;
  auto: Auto | null = null;
  private saveTimer = 0;
  private queuedKnot: string | null = null;
  /** Wrong answers already paid for in this cross-examination: repeating one is free. */
  private tried = new Set<string>();
  private lastTry = '';
  /** The last cross action, so the lines after ✎ Hint can be pinned as the hint. */
  private lastAct = '';
  private crossTitle = '';
  /** Statements of this cross-examination already asked about (their dots get a ring). */
  private asked = new Set<number>();
  /** Statements of this cross-examination already broken with a stamp (their dots get a 矛). */
  private struck = new Set<number>();
  /** After a guilty rewind: skip the lead-up lines and go straight to the first statement. */
  private retrying = false;
  /** The calendar or the doors, until they have left the screen. */
  private passage: Promise<void> = Promise.resolve();
  /** The last line skipped by a rewind: a judge's question, if a choice comes before any statement. */
  private skipped: Line | null = null;
  /** Lines heard in this cross-examination: they speak by themselves once, then when tapped. */
  private heard = new Set<string>();
  /** Lines shown before, in this game or an earlier one. */
  private read = new Set<string>();
  /** Running through lines already read, until something new or something to do. */
  private skipping = false;
  /** The id of the line on screen: wrong answers are remembered per statement or question. */
  private lineId = '';
  /** What the seal is about to be pressed on, for the 矛盾 moment: the words said, and the proof. */
  private claim: Claim | undefined;
  private proof: Proof | undefined;
  /** How the last stamp or penalty left Ollie, until he has said something. */
  private mood: 'sure' | 'wince' | null = null;
  /** The camera has moved in on a face, and the line it's for hasn't been shown yet. */
  private closing = false;
  /** Putting a saved line back on screen: the stage is already as it was. */
  private restoring = false;

  async boot() {
    this.save = loadSave() ?? newSave();
    // ?lang=es shows a language without choosing it.
    const asked = new URLSearchParams(location.search).get('lang');
    await setLanguage(LANGUAGES.find((l) => l.code === (asked ?? this.save.settings.language))?.code ?? preferred(navigator.languages ?? []));
    await loadManifest();
    await prepareInk([...Object.values(SPEAKERS).map((s) => s.kana), ...Object.values(PROFILES).map((p) => p.jp ?? '')]);
    this.knowledge = new Knowledge(this.save.knowledge);
    this.runner = new StoryRunner(storyJson);
    this.dialogue = new Dialogue({
      knowledge: this.knowledge,
      settings: () => this.save.settings,
      onToken: (id, el) => showWordPopover(id, el, this.knowledge),
      onReadOwn: (line) => {
        const ids = (this.save.readOwnIds ??= []);
        const id = line.id ?? line.text;
        if (!ids.includes(id)) ids.push(id);
        return ids.length;
      },
      speaks: (line) => {
        const id = line.id ?? '';
        if (!this.crossTitle) return true;
        const first = !this.heard.has(id);
        this.heard.add(id);
        return first;
      },
      onSpeaker: (s) => this.onSpeaker(s),
      onStage: () => this.save.presentation.actor,
      pose: (id) => this.save.presentation.poses[id] ?? 'normal',
      face: (who, line) => this.faceFor(who, line),
    });
    this.dialogue.log = this.save.talk ?? [];
    this.read = new Set(this.save.readIds);
    this.bindHud();
    this.applySettings();
    this.knowledge.onChange(() => this.scheduleSave());
    // Closing the tab or switching apps doesn't wait for the timer.
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.saveTimer) this.writeNow();
    });

    let choice = await this.title();
    // A finished season loaded from a copy has nothing to continue: the title offers it again.
    while (choice === 'load' && this.save.finished && !this.save.onEnd) choice = await this.title();
    audio.unlock();
    lockPortrait();
    if (choice === 'new' || choice === 'again') this.reset(choice === 'again');
    await this.start();
  }

  private async title() {
    const heard = await audio.allowed();
    audio.preload('title');
    // A player who finished the last case before a new one was added picks up at the new one.
    const last = Object.values(CASES).find((x) => x.n === (this.save.caseN ?? 1));
    if (this.save.ink && this.save.finished && last?.next) {
      this.save.finished = false;
      this.save.resumeKnot = last.next;
    }
    const resume = this.save.resumeKnot ? Object.values(CASES).find((x) => x.start === this.save.resumeKnot) : undefined;
    const c = resume ?? last ?? CASES.c1;
    // The last case is number one on the docket. Here, on its own, "Case 1" would look like a lost save.
    const name = c.shown ? t('Case number one: {title}', { title: c.title }) : t('Case {n}: {title}', { n: c.n, title: c.title });
    return showTitle(this.save.finished && !this.save.onEnd ? 'again' : hasGame(this.save) ? 'continue' : 'new', name, this.save.settings, () => this.applySettings(), {
      allowed: heard,
      play: () => {
        audio.unlock();
        void audio.sfx('stamp');
        void audio.music('title', { delay: STAMP_LAND / 1000 }); // on the hit
      },
    }, () => this.reload(), async () => {
      const copy = await loadCopy(this.save);
      if (copy) this.adopt(copy);
      return !!copy;
    });
  }

  /** Play on from the player's copy, in place of the game that was here. */
  private adopt({ save, exact }: Copy) {
    const other = (save.settings.language ?? this.save.settings.language) !== this.save.settings.language;
    save.settings.language ??= this.save.settings.language;
    this.save = save;
    this.knowledge.data = save.knowledge;
    this.runner = new StoryRunner(storyJson);
    this.dialogue.log = [];
    this.read = new Set(save.readIds);
    this.applySettings();
    this.writeNow();
    if (other) location.reload(); // every table is filled in once, in one language
    if (!exact) toast(t("The story has changed since this picture was made, so you'll start at the beginning of the chapter."), 5000);
  }

  /** Start the page again, with everything saved: for a new language. */
  private reload() {
    this.writeNow();
    location.reload();
  }

  /** Back to the first page. Playing the season again keeps the words, so more of it comes without English. */
  private reset(keepWords = false) {
    clearSave();
    const { settings, knowledge, readIds } = this.save;
    this.save = newSave();
    this.save.settings = settings;
    this.save.readIds = readIds;
    if (keepWords) this.save.knowledge = knowledge;
    this.knowledge.data = this.save.knowledge;
    this.runner = new StoryRunner(storyJson);
    this.dialogue.log = [];
  }

  private async start() {
    this.started = true;
    if (!this.save.ink) {
      // resumeKnot stays until the case ends, so a save made before the first line keeps its place.
      await this.runKnot(this.save.resumeKnot ?? 'start');
      return;
    }
    this.runner.loadState(this.save.ink);
    // When the story has changed: back to the line on screen, or to one read just before it, or to
    // the start of the chapter.
    let chapter = '';
    if (this.save.midScene && this.save.story !== readScript(storyJson).mark) {
      const ids = [this.save.line?.id, ...(this.save.talk ?? []).map((l) => l.id).reverse()].filter((id): id is string => !!id);
      if (!this.runner.goToLine(ids)) chapter = String(this.runner.get('checkpoint') ?? '');
    }
    const p = this.save.presentation;
    this.setBg(p.bg);
    this.setActor(p.actor);
    void audio.music(p.music);
    this.updateHud();
    if (this.save.finished && this.save.onEnd) return this.closeCase(this.caseInfo() ?? CASES.c8);
    if (this.runner.hasKnot(chapter)) {
      this.save.cross = this.save.line = this.save.tries = undefined;
      await this.runKnot(chapter);
      return;
    }
    if (this.save.cross) this.court.setCross(storyText('cross', (this.crossTitle = this.save.cross)));
    for (const x of this.save.tries?.wrong ?? []) this.tried.add(x);
    for (const i of this.save.tries?.asked ?? []) this.asked.add(i);
    for (const i of this.save.tries?.struck ?? []) this.struck.add(i);
    // Loaded at a question: put it back on screen before asking for the answer.
    if (this.save.midScene && this.runner.atChoice) {
      if (this.save.line) {
        this.lineId = this.save.line.id ?? this.save.line.text;
        this.restoring = true;
        await this.dialogue.show(localize(this.save.line), true);
        this.restoring = false;
      } else this.dialogue.clear(); // a menu in a place where nobody has spoken yet
    }
    if (this.save.midScene && this.runner.midScene) await this.runStory(() => this.runner.resume(this.handlers()));
    else if (this.save.resumeKnot) await this.runKnot(this.save.resumeKnot);
  }

  // ------------------------------------------------------------ story
  async runKnot(knot: string) {
    if (this.inStory || !this.runner.hasKnot(knot)) return;
    await this.runStory(() => this.runner.run(knot, this.handlers()));
  }

  private async runStory(go: () => Promise<void>) {
    this.inStory = true;
    try {
      await go();
    } catch (err) {
      console.error(err);
      toast(t('Something went wrong in the story. Progress is saved.'));
    } finally {
      this.dialogue.hide();
      this.court.hideControls();
      this.inStory = false;
      this.save.midScene = false;
      this.save.ink = this.runner.stateJson();
      this.writeNow();
      this.updateHud();
    }
    const next = this.queuedKnot;
    this.queuedKnot = null;
    if (next) await this.runKnot(next);
  }

  private handlers(): RunnerHandlers {
    return {
      line: (line, ask) => this.showLine(line, ask),
      command: (text) => this.runCommand(text),
      choose: (choices) => this.choose(choices),
      snapshot: (json) => {
        this.save.ink = json;
        this.save.story = readScript(storyJson).mark;
        this.save.midScene = true;
        this.writeNow();
      },
      afterStep: () => this.updateHud(),
    };
  }

  private async showLine(written: Line, ask = false) {
    this.lineId = written.id ?? written.text;
    this.save.line = written; // in English, whatever is on screen: the player may change language
    const line = localize(written);
    if (this.auto) {
      this.auto.log.push(`${line.speaker ?? '-'}: ${line.text}${line.en ? `  {${line.en}}` : ''}`);
      this.onSpeaker(line.speaker ? SPEAKERS[line.speaker] ?? null : null);
      if (this.auto.delay) await new Promise((r) => setTimeout(r, this.auto!.delay));
      return;
    }
    if (this.lastAct === '@hint' && !line.stmt && (line.speaker === 'HARU' || line.speaker === 'OLLIE')) {
      const text = (line.en ? plainTranslation(line.en) : line.text).replace(/^\((.*)\)$/s, '$1');
      const prev = this.court.hint;
      this.court.hint = { text: prev && this.hintOpen ? `${prev.text} ${text}` : text, solo: !!line.solo || line.speaker === 'OLLIE' };
      this.hintOpen = true;
    }
    if (this.retrying) {
      if (!line.stmt) {
        this.skipped = line;
        return;
      }
      this.retrying = false;
      this.skipped = null;
    }
    if (line.stmt) this.court.select(Number(this.runner.get('stmt')) || 1);
    else this.court.hideControls();
    const again = this.read.has(this.lineId) && !line.stmt && !ask;
    this.read.add(this.lineId);
    if (!again) this.setSkipping(false);
    $('#btn-skip').hidden = !again;
    if (!this.closing) this.stage.closeUp(false);
    this.closing = false;
    const shown = this.dialogue.show(line, ask, this.skipping);
    if (this.skipping) {
      await sleep(55);
      if (this.skipping) this.dialogue.next(true);
    }
    await shown;
  }

  /**
   * Which of their drawn faces a clipped photo wears. Haru cups a hand to her mouth for an aside. In court
   * Ollie grins after a stamp, winces after a penalty, and has his pencil behind his ear when he's thinking.
   */
  private faceFor(who: string, line: Line): string | undefined {
    if (line.face) return [`face.${who}.${line.face}`, `face.${who}_${line.face}`].find(assetUrl);
    const aside = (line.src ?? line).text.startsWith('(');
    if (who === 'haru') return aside ? 'face.haru.whisper' : undefined;
    if (who !== 'ollie' || !this.runner.get('in_trial')) return undefined;
    const mood = this.mood;
    this.mood = null;
    if (mood === 'wince' || (mood && !aside)) return `face.ollie.${mood}`;
    return aside ? 'face.ollie.read' : undefined;
  }

  private keepTries() {
    this.save.tries = { wrong: [...this.tried], asked: [...this.asked], struck: [...this.struck] };
  }

  private question(line: Line | null | undefined): boolean {
    return !!line && !line.stmt && /[?？][」』"”)]*$/.test(line.text.trim());
  }

  /** True when the evidence is to answer something, and not to contradict it. */
  private wants(line: Line | null | undefined): boolean {
    return this.question(line) || (!!line && !line.stmt && line.speaker === 'JUDGE');
  }

  private asks(line: Line | null | undefined): string {
    const who = line?.speaker ? SPEAKERS[line.speaker]?.name : '';
    if (!who) return '';
    return this.question(line) ? t('{who} asks', { who }) : t('{who} says', { who });
  }

  /** A rewind that reaches a choice before any statement stops there, and shows the question first. */
  private async endRetry() {
    if (!this.retrying) return;
    this.retrying = false;
    const q = this.skipped;
    this.skipped = null;
    if (q) {
      this.lineId = q.id ?? q.text;
      await this.dialogue.show(q, true);
    }
  }

  private setSkipping(on: boolean) {
    if (this.skipping === on) return;
    this.skipping = on;
    $('#btn-skip').setAttribute('aria-pressed', String(on));
    document.body.classList.toggle('skipping', on);
  }

  private hintOpen = false;

  private fileState(): FileState {
    const list = (v: string) => String(this.runner.get(v) || '').split(',').filter(Boolean);
    return { evidence: list('evidence'), profiles: list('profiles'), caseN: this.save.caseN };
  }

  /** The line on screen, as the upper sheet of the stamp: who said it, their words, Haru's English. */
  private readClaim(): Claim {
    const line = this.dialogue.current;
    const text = $('.text', this.dialogue.root);
    // A question in English with a Japanese word in it is set as English.
    const latin = (line?.text.match(/[a-z]/gi) ?? []).length;
    const kana = (line?.text.match(/[\u3040-\u30ff\u4e00-\u9fff]/g) ?? []).length;
    const clean = (el: HTMLElement) => {
      const c = el.cloneNode(true) as HTMLElement;
      c.querySelectorAll('.gloss, .ring').forEach((x) => x.remove());
      c.querySelectorAll('.pulse').forEach((x) => x.classList.remove('pulse'));
      return c.innerHTML;
    };
    return { label: this.asks(line), html: clean(text), lang: latin > kana ? htmlLang() : text.lang || htmlLang(), en: line?.en ? clean($('.tl-text', this.dialogue.root)) : '' };
  }

  private async choose(choices: Choice[]): Promise<number> {
    const texts = choices.map((c) => c.text);
    if (this.auto) {
      const r = this.auto.pick(texts, (n) => this.runner.get(n));
      const [i, vars] = Array.isArray(r) ? r : [r, {}];
      for (const [k, v] of Object.entries(vars)) this.runner.set(k, v);
      const idx = Math.max(0, Math.min(i, choices.length - 1));
      this.auto.log.push(`choice: ${texts.map((t, j) => `${j + 1}${t}`).join(' | ')} -> ${idx + 1}`);
      return choices[idx].index;
    }
    this.setSkipping(false);
    $('#btn-skip').hidden = true;
    const byText = (t: string) => choices.find((c) => c.text === t)!.index;
    await this.endRetry();
    for (;;) {
      if (texts.every((t) => CROSS_ACTIONS.has(t))) {
        const pos = { i: Number(this.runner.get('stmt')) || 1, n: Number(this.runner.get('stmts')) || 1, asked: this.asked, struck: this.struck };
        const a = await this.court.controls(texts, this.dialogue, pos);
        if (a.act === '@press') this.asked.add(pos.i);
        if (a.act === '@press') this.keepTries();
        // A tapped tab: the script's @next steps on by one, so start it one short of the tab.
        if (a.jump) this.runner.set('stmt', a.jump - 1);
        let value = '';
        if (a.act !== '@next' && a.act !== '@prev') this.claim = this.readClaim();
        if (a.act === '@present' || a.act === '@name') {
          const people = a.act === '@name';
          const prompt = people || !this.wants(this.dialogue.current) ? undefined : t('Which piece of evidence answers that?');
          const ev = await pickEvidence(this.fileState(), this.knowledge, this.claim!, { people, prompt });
          if (!ev) continue;
          this.runner.set('presented', ev);
          this.proof = this.proofOf(ev, people);
          value = ev;
        }
        // Ink sees "who" for one of Haru's supplied words, or a word id like "kinko".
        if (a.act === '@point') {
          value = (a.target ?? '').replace(/^(jp|en):/, '');
          const w = a.target?.startsWith('jp:') ? WORDS[value] : undefined;
          const seen = a.word || value;
          this.proof = w ? { word: escapeHtml(a.word || w.kana) } : { word: escapeHtml(t('“{word}”', { word: seen[0].toUpperCase() + seen.slice(1) })), lang: htmlLang() };
          this.runner.set('pointed', value);
        }
        this.lastAct = a.act;
        this.hintOpen = false;
        this.lastTry = `${this.lineId}|${a.act}|${value}`;
        audio.stopLine();
        return byText(a.act);
      }
      this.lastAct = '';
      // Investigation spots already tried are marked, so the player can see what is left.
      const seen = new Set(this.save.seen ?? []);
      const key = (t: string) => `${this.save.caseN ?? 1}|${t}`;
      const asked = this.askedBefore(choices);
      const picked = await this.dialogue.choose(choices, { '@present': t('Present evidence'), '@file': t('Check the case file') }, (t) => t !== LEAVE && seen.has(key(t)), this.goal(texts), asked && this.spoken(asked));
      const text = choices.find((c) => c.index === picked)!.text;
      // An answer picked from a list: a seal that comes down on it shows the question, and the answer.
      if (!/^(@|Look:|Talk:|Move:)/.test(text)) {
        this.lastTry = `${asked ? (asked.id ?? asked.text) : this.lineId}|${text}`;
        this.claim = asked ? { label: this.asks(asked), html: escapeHtml(this.spoken(asked)), lang: htmlLang(), en: '' } : this.readClaim();
        const answer = plainText(choiceText(text));
        this.proof = { word: escapeHtml(answer), lang: /[\u3040-\u30ff\u4e00-\u9fff]/.test(answer) ? 'ja' : htmlLang() };
      }
      // Places can be visited again and again: Look and Talk are marked as done here, a place only when the
      // script says there's nothing left in it (@done). The person being talked to is always the last one
      // on the list, and comes off it if a question to them is still open.
      if (text === LEAVE) {
        const open = texts.some((x) => x.startsWith('Talk: "') && !seen.has(key(x)));
        const who = [...seen].reverse().find((x) => x.startsWith(key('Talk: ')) && !x.startsWith(key('Talk: "')));
        if (open && who) seen.delete(who);
        this.save.seen = [...seen];
      } else if (/^(Look|Talk):/.test(text)) {
        seen.delete(key(text));
        this.save.seen = [...seen, key(text)];
      }
      if (text === '@present') {
        // In a conversation nothing has been claimed: the sheet says who you're showing it to.
        const actor = this.save.presentation.actor;
        const who = texts.includes(LEAVE) && actor ? Object.values(SPEAKERS).find((s) => s.actor === actor)?.name : '';
        this.claim = who ? { label: t('Talking to'), html: escapeHtml(who), lang: htmlLang(), en: '' } : this.readClaim();
        const ev = await pickEvidence(this.fileState(), this.knowledge, this.claim, { prompt: t('Show them which evidence?') });
        if (!ev) continue;
        this.runner.set('presented', ev);
        this.proof = this.proofOf(ev, false);
      }
      return picked;
    }
  }

  /** What to do next, above a menu. Once everything is found, that's to leave. */
  private goal(texts: string[]): string {
    if (texts.includes('Move: Call it a day')) return t("You've found everything here. Call it a day.");
    if (texts.includes('Move: Ask for the hearing')) return t("You've found everything here. Ask for the hearing.");
    return storyText('goal', String(this.runner.get('objective') || ''));
  }

  /** A question asked again after a wrong answer: its line, because the slip now holds the reply to that answer. */
  private askedBefore(choices: Choice[]): Line | undefined {
    if (choices.some((c) => /^(@|Look:|Talk:|Move:)/.test(c.text))) return undefined;
    const q = this.save.question;
    const line = this.save.line;
    if (q && choices.every((c) => c.at && q.at?.includes(c.at)) && q.line.text !== line?.text) return q.line;
    this.save.question = line && { at: choices.map((c) => c.at ?? ''), line };
    return undefined;
  }

  /** A line's words in the player's language. */
  private spoken(line: Line): string {
    const l = localize(line);
    return l.en ? plainTranslation(l.en) : plainText(l.text);
  }

  async runCommand(text: string) {
    const { name, args, rest } = parseCommand(text, text.startsWith('@cross') || text.startsWith('@card') ? 0 : 3);
    const p = this.save.presentation;
    const reduced = this.save.settings.reducedMotion;
    const quiet = !!this.auto;
    if (this.auto) this.auto.log.push(text);
    switch (name) {
      case 'bg': {
        const place = args[0] === 'none' ? null : args[0];
        // From the lobby into court, through the doors. A saved game or a second try is in court already.
        if (place === 'court' && p.bg?.startsWith('lobby') && !quiet && !reduced && !this.retrying && !this.skipping) {
          await this.passage;
          this.passage = (await courtDoors(this.stage.picture(place), () => this.setBg(place))).gone;
        } else this.setBg(place);
        break;
      }
      case 'day':
        if (!quiet && !reduced && !this.retrying && !this.skipping) this.passage = (await nightPasses(args[0], args[1])).gone;
        break;
      case 'show':
        // @show <who> [pose] [grade], @pose <who> <pose> [grade]: the grade is what Haru writes on her note.
        if (args[1]) p.poses[args[0]] = args[1];
        if (args[0] === 'haru' && args[1]) p.grade = args[2];
        this.setActor(args[0]);
        break;
      case 'pose':
        p.poses[args[0]] = args[1] ?? 'normal';
        if (args[0] === 'haru') p.grade = args[2];
        if (p.actor === args[0]) this.setActor(args[0]);
        break;
      case 'hide':
        this.setActor(null);
        break;
      case 'look':
        // @look <x> <y>: lean in towards a clue, in per cent of the picture. Any person or place leans back out.
        // @look face: move in on whoever is there, for the next line only.
        if (args[0] === 'face') {
          this.closing = true;
          this.stage.closeUp(true);
          break;
        }
        this.stage.look(args.length === 2 ? [Number(args[0]), Number(args[1])] : null);
        break;
      case 'music':
        // @music <track|none> [restart] [cut] [late]: play the intro again; stop the old track dead and
        // leave a held breath before the next line (a shock); come in a moment later (after one).
        p.music = args[0] === 'none' ? null : args[0];
        void audio.music(p.music, { restart: args.includes('restart'), fade: args.includes('cut') ? 0.025 : undefined, delay: args.includes('late') ? 1.5 : 0 });
        if (p.music) audio.preload(...(FOLLOWS[p.music] ?? []));
        if (args.includes('cut') && !quiet) await sleep(350);
        break;
      case 'sfx':
        void audio.sfx(args[0], 1, true);
        break;
      case 'teach': {
        // A word you know already (from an earlier game) doesn't stop the scene.
        if (quiet || this.knowledge.level(args[0]) === 'known') this.knowledge.introduce(args[0]);
        else {
          this.dialogue.clear();
          await teachWord(args[0], this.knowledge);
        }
        // Remember which case taught it, so Haru's review can ask about earlier cases.
        const rec = this.knowledge.get(args[0]);
        if (rec && rec.caseN === undefined) rec.caseN = Number(this.runner.get('case_n')) || 1;
        break;
      }
      case 'review': {
        const caseN = Number(this.runner.get('case_n')) || 1;
        // Seeds (@review 4 okane) are always asked if they're on the notes and not yet known:
        // they're the words a coming "you read that yourself" line is built from.
        const seeds = args.slice(1).filter((id) => {
          const r = this.knowledge.get(id);
          return !!WORDS[id] && !!r?.introduced && r.box < KNOWN_BOX;
        });
        const done = this.save.reviewed ?? [];
        const left = seeds.filter((id) => !done.includes(id));
        const n = Math.max((Number(args[0]) || 4) - done.length, left.length);
        const ids = [...left, ...this.knowledge.reviewItems(n - left.length, (id) => {
          const w = WORDS[id];
          return !!w && w.taught && w.kind !== 'name' && this.knowledge.get(id)?.caseN !== caseN && !seeds.includes(id) && !done.includes(id);
        })];
        this.save.reviewed = undefined;
        if (!ids.length) break;
        if (quiet) {
          for (const id of ids) this.knowledge.answer(id, true);
          break;
        }
        this.dialogue.clear();
        this.save.reviewed = done;
        await reviewWords(ids, this.knowledge, (id, ok) => {
          this.save.log.push({ t: Date.now(), item: id, mode: 'review', correct: ok });
          done.push(id);
          this.scheduleSave();
        }, done.length);
        this.save.reviewed = undefined;
        break;
      }
      case 'done': {
        // Nothing left to do in this place: it gets the same mark as everything else that's finished.
        // "@done Talk: ..." is for somebody whose button gets another name: the mark goes with them.
        const what = args.join(' ');
        const talk = what.startsWith('Talk: ');
        const key = `${this.save.caseN ?? 1}|${talk ? '' : 'Move: '}${what}`;
        const rest = (this.save.seen ?? []).filter((x) => x !== key);
        this.save.seen = talk ? [...rest, key] : [key, ...rest];
        break;
      }
      case 'open': {
        // There's a new question for this person: they're no longer marked as done.
        const key = `${this.save.caseN ?? 1}|Talk: ${args.join(' ')}`;
        this.save.seen = this.save.seen?.filter((x) => x !== key);
        break;
      }
      case 'evidence':
      case 'profile': {
        const v = name === 'evidence' ? 'evidence' : 'profiles';
        const list = String(this.runner.get(v) || '').split(',').filter(Boolean);
        if (!list.includes(args[0])) {
          list.push(args[0]);
          this.runner.set(v, list.join(','));
          if (!quiet && !this.skipping && args[1] !== 'quiet') {
            this.dialogue.clear();
            await showGot(args[0], this.knowledge, name === 'evidence' ? 'evidence' : 'profile', this.save.caseN);
          }
        }
        break;
      }
      case 'cross':
        this.crossTitle = rest;
        this.save.cross = this.crossTitle;
        this.court.hideControls();
        this.tried.clear();
        this.asked.clear();
        this.struck.clear();
        this.heard.clear();
        this.keepTries();
        this.court.setCross(storyText('cross', this.crossTitle));
        if (!quiet && !this.retrying) {
          this.dialogue.clear();
          await this.court.openCross(storyText('cross', this.crossTitle), reduced);
        }
        audio.duck(1, 0, 0.8); // back from a guilty verdict's silence
        break;
      case 'endcross':
        this.crossTitle = '';
        if (this.mood === 'wince') this.mood = null;
        this.save.cross = undefined;
        this.court.setCross(null);
        break;
      case 'stamp': {
        if (this.crossTitle) this.struck.add(Number(this.runner.get('stmt')) || 1);
        this.keepTries();
        // In court a right answer changes the music on the seal's impact: rebuttal, unless the story names
        // a cue (@stamp tsuikyu) or the chase is already on, when that starts again at its best part.
        // `@stamp quiet` leaves the music as it is.
        const cue = args[0] === 'quiet' || !this.runner.get('in_trial') ? null : (args[0] ?? (p.music && p.music in CHASE ? p.music : 'ronpa'));
        // The stamp that wins the last cross-examination comes down in Ollie's own hand.
        const fist = this.crossTitle && p.music === 'saigo' ? assetUrl('cut.ollie.stamp') : null;
        if (cue) p.music = cue;
        this.mood = args[0] === 'quiet' ? null : 'sure';
        if (!quiet)
          await this.court.stamp(reduced, this.claim, this.proof, this.lastAct === '@name', () => {
            if (cue) void audio.music(cue, { restart: true, fade: 0.02, delay: STAMP_LAND / 1000, from: CHASE[cue] || undefined });
          }, fist);
        break;
      }
      case 'penalty': {
        // The same wrong answer twice on the same statement only costs the first time.
        const repeat = !!this.lastTry && this.tried.has(this.lastTry);
        if (repeat) this.runner.set('cred', Number(this.runner.get('cred')) + 1);
        else if (this.lastTry) this.tried.add(this.lastTry);
        this.keepTries();
        this.mood = 'wince';
        if (!quiet) await this.court.penalty(Number(this.runner.get('cred')), reduced, repeat);
        break;
      }
      case 'verdict':
        if (!quiet) {
          this.dialogue.hide();
          await this.court.verdict(args[0] === 'guilty' ? 'guilty' : 'notguilty', this.clientPortrait(args[0] !== 'guilty'), reduced);
        }
        if (args[0] === 'guilty') this.tried.clear(); // a rewind starts the cross afresh
        this.keepTries();
        break;
      case 'retry':
        // Rewinding after a guilty verdict: skip straight to the first statement (or the
        // judge's question), and bring the music back up out of the verdict's silence.
        this.retrying = !quiet;
        this.skipped = null;
        audio.duck(1, 0, 1.6, 0.3);
        break;
      case 'card':
        if (!quiet && !this.retrying && !this.skipping) {
          this.dialogue.clear();
          await this.passage;
          await this.court.card(storyText('card', rest), reduced);
        }
        break;
      case 'mark': {
        const ok = args[1] === '1';
        if (WORDS[args[0]]) this.knowledge.answer(args[0], ok);
        this.save.log.push({ t: Date.now(), item: args[0], mode: 'read', correct: ok });
        break;
      }
      case 'end': {
        const c = CASES[args[0]];
        if (!c) break;
        this.save.resumeKnot = c.next ?? null;
        this.save.finished = !c.next;
        this.save.midScene = false; // closed: a reload on the card goes on to the next case
        p.poses = {}; // nobody carries a mood into the next case
        if (quiet) break;
        this.save.onEnd = !c.next;
        this.writeNow();
        this.dialogue.hide();
        await this.closeCase(c);
        break;
      }
      default:
        console.warn('Unknown story command', text);
    }
    this.writeNow();
  }

  /** The card at the end of a case. */
  private async closeCase(c: CaseInfo) {
    // Drawn while the player reads the card, so it's there when they ask for it.
    const making = makeCopy(this.save);
    making.catch(() => {});
    const reduced = this.save.settings.reducedMotion;
    const act = await showEnd(this.save, this.knowledge, c, { seals: Number(this.runner.get('cred')), retrial: !!this.runner.get('retrial') }, () => showCopy(making, { handover: c.n === 1, reduced }));
    if (act === 'next' && c.next) {
      this.save.resumeKnot = null;
      this.queuedKnot = c.next;
      return;
    }
    this.save.onEnd = false;
    this.writeNow();
    location.reload();
  }

  // ------------------------------------------------------------ scene
  private caseInfo() {
    return Object.values(CASES).find((c) => c.n === (Number(this.runner.get('case_n')) || 1));
  }

  setBg(id: string | null) {
    this.stage.client = this.caseInfo()?.client ?? '';
    // What was said in the last place stays there.
    if (this.inStory && id !== this.save.presentation.bg) {
      this.save.line = undefined;
      if (!this.auto && !this.dialogue.root.hidden) this.dialogue.clear();
    }
    this.save.presentation.bg = id;
    this.dress();
  }

  setActor(id: string | null) {
    this.save.presentation.actor = id;
    this.dress();
  }

  private dress() {
    const p = this.save.presentation;
    this.stage.look(null);
    this.stage.closeUp(false);
    this.stage.set(p.bg, p.actor, p.poses, p.grade);
  }

  private onSpeaker(s: Speaker | null) {
    if (this.restoring) return;
    const p = this.save.presentation;
    // Somebody whose portrait isn't drawn yet is heard but not seen, and nobody has to leave for them.
    if (s?.actor && assetUrl(`char.${s.actor}.normal`)) {
      this.stage.look(null);
      if (s.actor !== p.actor) this.setActor(s.actor);
    } else if (s?.cls === 'haru' && !p.actor && p.bg && !this.runner.get('in_trial')) {
      // Haru has the stage to herself when nobody else is on it, instead of talking to an empty room.
      p.poses.haru ??= 'normal';
      this.setActor('haru');
    }
  }

  private proofOf(id: string, people: boolean): Proof {
    const img = people ? assetUrl(`char.${id}.normal`) : assetUrl(`ev.${id}`);
    return { img: img ?? '', name: (people ? PROFILES[id]?.name : EVIDENCE[id]?.name) ?? id };
  }

  /** The client, for the verdict: at their happiest, or their worst. */
  private clientPortrait(free: boolean): string | null {
    const c = this.caseInfo();
    if (!c?.client) return null;
    if (!free && c.n === 8) return null; // Mr. Marsh is only a voice on the phone: behind the seal the bench is empty
    const poses = free ? ['relieved', 'smile', 'grin', 'normal'] : ['worried', 'sad', 'normal'];
    for (const p of poses) {
      const url = assetUrl(`char.${c.client}.${p}`);
      if (url) return url;
    }
    return null;
  }

  // ------------------------------------------------------------ HUD
  private bindHud() {
    $('#btn-skip').onclick = () => {
      if (this.skipping) return this.setSkipping(false);
      this.setSkipping(true);
      this.dialogue.next(); // finishes the typing, if any
      this.dialogue.next(true);
    };
    // Any other touch stops it where it is.
    document.addEventListener('pointerdown', (e) => {
      if (this.skipping && !(e.target as HTMLElement).closest('#btn-skip')) this.setSkipping(false);
    }, true);
    $('#btn-file').onclick = () =>
      openCaseFile(this.fileState(), this.knowledge, 'evidence', {
        log: this.dialogue.log,
        onToken: (id, el) => showWordPopover(id, el, this.knowledge),
        allMeanings: !!this.save.settings.notesAllMeanings,
        setAllMeanings: (v) => {
          this.save.settings.notesAllMeanings = v;
          this.scheduleSave();
        },
      });
    $('#btn-menu').onclick = () =>
      showMenu({
        settings: () =>
          showSettings(this.save.settings, () => this.applySettings(), {
            restart: () => {
              this.reset();
              location.reload();
            },
            reload: () => this.reload(),
          }),
        copy: () => {
          this.writeNow();
          void showCopy(makeCopy(this.save), { reduced: this.save.settings.reducedMotion });
        },
        dev: new URLSearchParams(location.search).has('dev'),
        devJump: (knot) => void this.runKnot(knot),
      });
  }

  updateHud() {
    $('#hud').hidden = !this.started;
    const caseN = Number(this.runner.get('case_n')) || 1;
    this.save.caseN = caseN;
    document.title = `HANKO! — ${t('Case {n}', { n: Object.values(CASES).find((c) => c.n === caseN)?.shown ?? caseN })}`;
    const trial = !!this.runner.get('in_trial');
    this.court.setSeals(Number(this.runner.get('cred') ?? MAX_SEALS), trial);
  }

  applySettings() {
    const s = this.save.settings;
    audio.musicVolume = s.musicVolume;
    audio.sfxVolume = s.sfxVolume;
    audio.voiceVolume = s.voiceVolume;
    audio.applyVolumes();
    document.documentElement.style.setProperty('--text-scale', String(s.textSize));
    this.dialogue?.refit();
    document.body.classList.toggle('reduced-motion', s.reducedMotion);
    this.scheduleSave();
  }

  // ------------------------------------------------------------ saving
  private scheduleSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => this.writeNow(), 400);
  }

  /** The game as it stands now. */
  current(): SaveData {
    this.save.knowledge = this.knowledge.data;
    this.save.talk = this.dialogue.log;
    this.save.readIds = [...this.read];
    return this.save;
  }

  writeNow() {
    clearTimeout(this.saveTimer);
    this.saveTimer = 0;
    writeSave(this.current());
  }
}
