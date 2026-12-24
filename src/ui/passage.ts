// The two scene changes that are more than a dip of the lights: a night that passes, as a page torn
// off a day calendar, and the doors of the courtroom. Both cover the whole screen; a tap skips them.
import { $, h } from './dom';
import { audio } from '../audio';
import { ready } from './stage';

/** Resolves after `ms`, or as soon as the player taps. */
function beat(el: HTMLElement, ms: number): Promise<void> {
  if (el.dataset.tapped) return Promise.resolve();
  return new Promise((done) => {
    const t = setTimeout(done, ms);
    el.addEventListener('pointerdown', () => {
      el.dataset.tapped = '1';
      clearTimeout(t);
      done();
    }, { once: true });
  });
}

function cover(html: string): HTMLElement {
  const el = h(html);
  $('#app').append(el);
  return el;
}

async function lift(el: HTMLElement, ms: number) {
  el.classList.add('out');
  await beat(el, ms);
  el.remove();
}

/**
 * `from` and `to` are month/day, as in "6/14". Resolves when the new day is showing and the next place
 * may be put on the stage; `gone` resolves when the calendar has left.
 */
export async function nightPasses(from: string, to: string): Promise<{ gone: Promise<void> }> {
  const page = (d: string, cls: string) => {
    const [m, day] = d.split('/');
    return `<div class="cal-page ${cls}"><small lang="ja">${m}月</small><b>${day}</b></div>`;
  };
  const el = cover(`<div class="passage calendar" aria-hidden="true"><div class="cal">${page(to, 'under')}${page(from, 'over')}<i></i></div></div>`);
  await beat(el, 420);
  if (!el.dataset.tapped) void audio.sfx('note');
  el.classList.add('torn');
  await beat(el, 560);
  // The morning's picture goes up behind the page before it leaves.
  return { gone: new Promise((r) => setTimeout(r, 200)).then(() => lift(el, 240)) };
}

/**
 * The doors of the courtroom, over `room` (the picture behind them, waited for). `inside` is called while
 * they are shut. Resolves when they begin to open, so the court's music starts with the light.
 */
export async function courtDoors(room: string, inside: () => void): Promise<{ gone: Promise<void> }> {
  const leaf = (side: string) => `<div class="leaf ${side}"><i></i><i></i><b></b></div>`;
  const el = cover(`<div class="passage doors" aria-hidden="true"><div class="light"></div>${leaf('l')}${leaf('r')}</div>`);
  await beat(el, 180); // the lobby is covered
  inside();
  await Promise.all([beat(el, 320), Promise.race([ready(room), new Promise((r) => setTimeout(r, 2500))])]);
  if (!el.dataset.tapped) void audio.sfx('door');
  el.classList.add('open');
  return { gone: beat(el, 800).then(() => el.remove()) };
}
