// The stage: a fixed picture over the top 70% of the screen, the person in it, and whatever
// furniture stands in front of them. In court there is one room and three cameras, and the
// shot changes with the speaker.
import { $ } from './dom';
import { assetUrl } from '../assets';
import { framing } from './faces';

/** Which way the court's camera points for each speaker; anyone else is a witness. */
const COURT_VIEW: Record<string, string> = { judge: 'bench', amagi: 'prosecution' };

const loaded = new Map<string, Promise<void>>();
/** Resolves when the picture can be shown without a flash. */
export function ready(url: string): Promise<void> {
  let p = loaded.get(url);
  if (!p) {
    const im = new Image();
    im.src = url;
    p = im.decode().catch(() => {});
    loaded.set(url, p);
  }
  return p;
}

export class Stage {
  private bg = $<HTMLImageElement>('#bg');
  private fg = $<HTMLImageElement>('#fg');
  private actor = $('#actor');
  private portrait = $<HTMLImageElement>('#actor img');
  private grade = $('#actor .grade');
  private dip = $('#dip');
  private root = $('#stage');
  private turn = 0;
  /** Who is in custody: in the visiting room they sit behind the glass, and everyone else in front of it. */
  client = '';
  private now = { bg: '', fg: '', actor: '', place: '', who: '', grade: '' };

  private urls(place: string | null, who: string | null, poses: Record<string, string>) {
    const view = place === 'court' && who ? COURT_VIEW[who] ?? 'witness' : null;
    const bg = (view && assetUrl(`bg.court_${view}`)) || (place && assetUrl(`bg.${place}`)) || '';
    const fg = (view ? assetUrl(`fg.court_${view}`) : place ? assetUrl(`fg.${place}`) : null) ?? '';
    const actor = (who && (assetUrl(`char.${who}.${poses[who] ?? 'normal'}`) ?? assetUrl(`char.${who}.normal`))) || '';
    return { bg, fg, actor };
  }

  /** The picture this place shows before anyone speaks. */
  picture(place: string): string {
    return this.urls(place, null, {}).bg;
  }

  /**
   * Put this place and this person on the stage. Pictures are swapped only once they're decoded.
   * `grade` is what Haru has written on the note she holds up.
   */
  set(place: string | null, who: string | null, poses: Record<string, string>, grade = '') {
    const pose = (who && poses[who]) || 'normal';
    const next = { ...this.urls(place, who, poses), place: place ?? '', who: who ?? '', grade: who === 'haru' && pose === 'grade' ? grade : '' };
    const was = this.now;
    if (next.bg === was.bg && next.fg === was.fg && next.actor === was.actor && next.who === was.who && next.grade === was.grade) return;
    this.now = next;
    const turn = ++this.turn;
    const moved = next.place !== was.place;
    // A new place: the lights dip. A new shot of the same court: a straight cut that settles.
    if (moved) this.dip.classList.add('on');
    const wait = [next.bg, next.fg, next.actor].filter(Boolean).map(ready);
    if (moved) wait.push(new Promise((r) => setTimeout(r, 160)));
    void Promise.race([Promise.all(wait), new Promise((r) => setTimeout(r, 2500))]).then(() => {
      if (turn !== this.turn) return;
      this.show(this.bg, next.bg);
      this.show(this.fg, next.fg);
      this.show(this.portrait, next.actor);
      const f = framing(next.who, pose);
      this.actor.style.setProperty('--down', `${f.down}%`);
      this.actor.style.setProperty('--size', String(f.size));
      this.actor.style.setProperty('--x', f.x);
      $('text', this.grade).textContent = next.grade;
      if (next.grade && next.grade !== was.grade) this.replay(this.grade, 'write');
      // Always: a dip begun by a change this one overtook would otherwise never end.
      const dipped = this.dip.classList.contains('on');
      this.dip.classList.remove('on');
      if (!dipped && next.bg !== was.bg) this.replay(this.root, 'cut');
      // Only somebody new walks on; a change of expression just changes.
      if (next.who && next.who !== was.who && next.bg === was.bg) this.replay(this.actor, 'enter');
      this.root.classList.toggle('empty', !next.actor);
      this.root.classList.toggle('this-side', next.place === 'visiting' && next.who !== this.client);
    });
  }

  private show(img: HTMLImageElement, url: string) {
    img.hidden = !url;
    if (url && img.getAttribute('src') !== url) img.src = url;
  }

  private replay(el: HTMLElement, cls: string) {
    el.classList.remove(cls);
    el.getBoundingClientRect();
    el.classList.add(cls);
  }

  /** Lean in towards a clue: the person steps aside and the picture moves up. null leans back out. */
  look(focus: [x: number, y: number] | null) {
    // Growing the picture by half from this point carries the clue most of the way to the middle.
    const from = (at: number, to: number) => Math.max(0, Math.min(100, 3 * at - 2 * (to + (at - to) * 0.4)));
    if (focus) {
      this.root.style.setProperty('--fx', `${from(focus[0], 50)}%`);
      this.root.style.setProperty('--fy', `${from(focus[1], 42)}%`);
    }
    this.root.classList.toggle('looking', !!focus);
  }

  /** The camera moves in on the face of whoever is there, for one line. */
  closeUp(on: boolean) {
    this.root.classList.toggle('close', on);
  }
}
