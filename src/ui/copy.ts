// "Your save": the game in progress as a phone wallpaper, and the way back from one.
import storyJson from '../story/story.ink';
import { audio } from '../audio';
import { assetUrl } from '../assets';
import { CASES, type CaseInfo } from '../cases';
import { t, tx } from '../lang/lang';
import { escapeHtml } from '../learn/render';
import { WORDS } from '../learn/vocab';
import type { SaveData } from '../save';
import { carve } from '../seal/cells';
import { findSeal, type Found } from '../seal/find';
import { NewerCopy, pack, unpack, type Copy } from '../seal/pack';
import { readScript } from '../seal/script';
import { $, h, openOverlay, sleep } from './dom';
import { faceStyle } from './faces';
import { drawCopy, TALL, when, WIDE, type CopyPicture } from './wallpaper';

const caseOf = (save: SaveData): CaseInfo => Object.values(CASES).find((c) => c.n === (save.caseN ?? 1)) ?? CASES.c1;
/** Between two cases: the end card is up, or the next case hasn't begun. */
const isClosed = (save: SaveData) => !!save.finished || (!!save.resumeKnot && caseOf(save).next === save.resumeKnot);
export const hasGame = (save: SaveData) => !!save.ink || !!save.resumeKnot;

// ------------------------------------------------------------ making one
/** Draws a copy of this save, and reads it back before anyone relies on it. */
export async function makeCopy(save: SaveData): Promise<CopyPicture> {
  const script = readScript(storyJson);
  const made = Date.now();
  const closed = isClosed(save);
  let bytes: Uint8Array | null = null;
  try {
    bytes = pack(save, script, made, { closed });
  } catch (err) {
    console.warn('This place in the story does not fit in a copy', err);
  }
  // Without the exact line there's always room: the copy then starts at the beginning of the chapter.
  if (!bytes || !carve(bytes)) bytes = pack(save, script, made, { closed, exact: false });
  const pic = await drawCopy(bytes, caseOf(save), closed, made);
  const back = await seek(await (await fetch(pic.url)).blob());
  if (typeof back === 'string' || back.bytes.join() !== bytes.join()) throw new Error('The copy cannot be read back');
  return pic;
}

/** An iPhone or an iPad: there a picture is saved by pressing on it, and nothing else reaches Photos. */
const apple = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

const FINGER =
  '<svg class="finger" width="76" height="92" viewBox="0 0 76 92" aria-hidden="true"><circle class="ring" cx="28" cy="20" r="16" fill="none" stroke="#fffaf0" stroke-width="4"/><path d="M22 20c0-8 12-8 12 0v24l22 5c7 2 10 6 9 13l-3 17c-1 6-5 9-11 9H36c-5 0-8-2-11-6L10 62c-4-6 3-12 8-8l4 4z" fill="#fffaf0" stroke="#1c2236" stroke-width="4" stroke-linejoin="round"/></svg>';

/** The copy, to be kept. `handover`: Haru gives it to the player, at the end of a case. */
export function showCopy(making: Promise<CopyPicture>, { handover = false, reduced = false } = {}): Promise<void> {
  return new Promise((resolve) => {
    const ios = apple();
    const haru = assetUrl('char.haru.smile');
    const panel = h(`<div class="copy${reduced ? '' : ' go'}" role="dialog" aria-label="${tx('Your save')}">
      ${handover ? `<div class="copy-haru">${haru ? `<span><img src="${haru}" alt="" style="${faceStyle('haru')}"></span>` : ''}<p>${tx('The court keeps the record. This is your save.')}</p></div>` : ''}
      <div class="copy-pic" style="aspect-ratio:${WIDE}/${TALL}"><p class="copy-wait">${tx('Inking the seal…')}</p></div>
      <div class="copy-low">
        <p class="copy-how">${ios ? t('Press and hold the picture, then tap <b>Save to Photos</b>.') : t('Save the picture, then set it as your wallpaper from your gallery.')}</p>
        <div class="copy-keys">${ios ? '' : `<a class="copy-save" aria-disabled="true">${tx('Save picture')}</a>`}<button class="copy-done">${ios ? tx('Close') : tx('Done')}</button></div>
        <p class="copy-small">${tx('This picture holds your game as it is now. Make a new one to carry on from later.')}${ios ? ` <a class="copy-files">${tx('Save to Files instead')}</a>` : ''}</p>
      </div>
    </div>`);
    const close = openOverlay(panel, 'full');
    let blobUrl = '';
    $<HTMLButtonElement>('.copy-done', panel).onclick = () => {
      close();
      if (blobUrl) setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
      resolve();
    };
    const frame = $('.copy-pic', panel);
    making.then(
      async (pic) => {
        const im = h(`<img class="copy-img" alt="${tx('Your save: a wallpaper with a red seal that holds your game')}">`) as HTMLImageElement;
        im.src = pic.url;
        await im.decode().catch(() => {});
        const [l, tp, r, b] = pic.at.map((v) => v * 100);
        frame.style.backgroundImage = `url(${pic.before})`;
        frame.style.setProperty('--seal', `inset(${tp - 0.3}% ${100 - r - 0.6}% ${100 - b - 0.3}% ${l - 0.6}%)`);
        frame.style.setProperty('--mid', `${(l + r) / 2}% ${(tp + b) / 2}%`);
        frame.replaceChildren(im);
        frame.classList.add('ready');
        if (!reduced) setTimeout(() => panel.isConnected && void audio.sfx('stamp'), 400);
        if (ios) {
          const finger = h(FINGER);
          frame.append(finger);
          // Only a long press can have saved it: until then the button doesn't say "Done".
          let hold = 0;
          im.addEventListener('pointerdown', () => {
            hold = window.setTimeout(() => {
              finger.remove();
              $('.copy-done', panel).textContent = t('Done');
            }, 500);
          });
          im.addEventListener('pointerup', () => clearTimeout(hold));
        }
        blobUrl = URL.createObjectURL(await (await fetch(pic.url)).blob());
        const link = panel.querySelector<HTMLAnchorElement>('.copy-save, .copy-files')!;
        link.href = blobUrl;
        link.download = pic.file;
        link.removeAttribute('aria-disabled');
      },
      (err) => {
        console.error(err);
        $('.copy-wait', panel).textContent = t("This browser couldn't draw the picture. Your game is still saved here, as always.");
        $('.copy-low', panel).classList.add('failed');
      },
    );
  });
}

// ------------------------------------------------------------ loading one
/** The device's own photo picker. Has to be called straight from a tap. */
function pickPicture(): Promise<File | null> {
  return new Promise((resolve) => {
    const input = h('<input type="file" accept="image/*" hidden>') as HTMLInputElement;
    const done = (f: File | null) => {
      input.remove();
      resolve(f);
    };
    input.onchange = () => done(input.files?.[0] ?? null);
    input.oncancel = () => done(null);
    document.body.append(input);
    input.click();
  });
}

/** Looks for a seal in a picture file, at a few sizes: a big blurred photo reads better small. */
async function seek(file: Blob): Promise<Found> {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    const long = Math.max(im.naturalWidth, im.naturalHeight);
    let found: Found = 'none';
    for (const max of [2800, 1700, 1000]) {
      if (max !== 2800 && long <= max) continue;
      const s = Math.min(1, max / long);
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(im.naturalWidth * s));
      c.height = Math.max(1, Math.round(im.naturalHeight * s));
      const x = c.getContext('2d', { willReadFrequently: true })!;
      x.imageSmoothingQuality = 'high';
      x.drawImage(im, 0, 0, c.width, c.height);
      const f = findSeal(x.getImageData(0, 0, c.width, c.height));
      if (typeof f !== 'string') return f;
      if (f === 'damaged') found = f;
    }
    return found;
  } catch {
    return 'none'; // not a picture
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** From the photo picker to a yes. Resolves with the copy to play on from, or null. */
export async function loadCopy(here: SaveData): Promise<Copy | null> {
  let file = await pickPicture();
  while (file) {
    const wait = h(`<div class="panel copy-ask" role="status"><p>${tx('Reading the seal…')}</p></div>`);
    openOverlay(wait);
    await sleep(30); // let it be drawn first
    let found: Found | 'newer' = await seek(file);
    let copy: Copy | null = null;
    if (typeof found !== 'string')
      try {
        copy = unpack(found.bytes, readScript(storyJson));
      } catch (err) {
        found = err instanceof NewerCopy ? 'newer' : 'damaged';
      }
    if (copy) return (await confirmCopy(copy, here)) ? copy : null;
    file = await tryAgain(found as 'none' | 'damaged' | 'newer');
  }
  return null;
}

function tryAgain(why: 'none' | 'damaged' | 'newer'): Promise<File | null> {
  const text = {
    none: () => t("There's no save seal in this picture. Choose the wallpaper itself, or a screenshot where nothing covers the red square."),
    damaged: () => t("Part of the seal can't be read. Try the original picture, not one sent through a chat app."),
    newer: () => t('This picture comes from a newer HANKO!. Reload the page to update, then try again.'),
  }[why]();
  return new Promise((resolve) => {
    const panel = h(`<div class="panel copy-ask" role="alertdialog" aria-label="${tx('Load your save')}">
      <h2>${tx('Load your save')}</h2><p>${escapeHtml(text)}</p>
      <div class="ci-row"><button class="ci-no">${tx('Cancel')}</button><button class="ci-again">${why === 'newer' ? tx('Reload') : tx('Choose another picture')}</button></div>
    </div>`);
    const close = openOverlay(panel);
    $<HTMLButtonElement>('.ci-no', panel).onclick = () => {
      close();
      resolve(null);
    };
    $<HTMLButtonElement>('.ci-again', panel).onclick = async () => {
      if (why === 'newer') return location.reload();
      const file = await pickPicture();
      if (file) resolve(file); // a picker closed without choosing leaves the question up
    };
  });
}

/** Where a save stands, in the player's terms. */
function standing(save: SaveData) {
  const next = isClosed(save) ? Object.values(CASES).find((c) => c.start === save.resumeKnot) : undefined;
  const c = next ?? caseOf(save);
  let trial = false;
  try {
    trial = !!JSON.parse(save.ink ?? '{}').variablesState?.in_trial;
  } catch {
    /* an unreadable place: the case is enough */
  }
  return {
    c,
    place: save.finished ? t('Every case closed') : next ? t('About to begin') : trial ? t('In court') : t('Before the trial'),
    words: Object.entries(save.knowledge.items).filter(([id, r]) => r.introduced && WORDS[id]).length,
    alone: save.readOwnIds?.length ?? 0,
    /** For telling which of two games is further on. */
    far: (save.finished ? 100 : c.n) * 10_000 + (save.readIds?.length ?? 0),
  };
}

function card(title: string, save: SaveData, note: string): string {
  const s = standing(save);
  return `<section class="cc"><h3>${escapeHtml(title)}</h3>
    <b>${tx('Case {n}', { n: s.c.shown ?? s.c.n })}</b><span class="cc-title">${escapeHtml(s.c.title)}</span><span>${escapeHtml(s.place)}</span>
    <dl><div><dt>${tx('Words')}</dt><dd>${s.words}</dd></div><div><dt>${tx('Read without Haru')}</dt><dd>${s.alone}</dd></div></dl>
    <small>${escapeHtml(note)}</small></section>`;
}

function confirmCopy(copy: Copy, here: SaveData): Promise<boolean> {
  const mine = hasGame(here);
  const behind = mine && standing(copy.save).far < standing(here).far;
  const made = t('Made {when}', { when: when(copy.made) });
  return new Promise((resolve) => {
    const show = () => {
      const panel = h(`<div class="panel copy-ask" role="alertdialog" aria-label="${tx('Load your save')}">
        <h2>${tx('Load your save')}</h2>
        <div class="cc-row">${mine ? card(t('On this device'), here, t('Saved as you play')) : ''}${card(t('In the picture'), copy.save, made)}</div>
        ${copy.exact ? '' : `<p>${tx("The story has changed since this picture was made, so you'll start at the beginning of the chapter.")}</p>`}
        ${behind ? `<p class="cc-behind">${tx('The picture is behind the game on this device.')}</p>` : ''}
        ${mine ? `<p>${tx('Replace the game on this device with the one in the picture?')}</p>
        <div class="ci-row${behind ? ' stay' : ''}"><button class="ci-no">${tx("Keep this device's game")}</button><button class="ci-yes" disabled>${tx("Load the picture's game")}</button></div>
        <button class="copy-link">${tx("Save this device's game as a wallpaper first")}</button>` : `<div class="ci-row"><button class="ci-no">${tx('Cancel')}</button><button class="ci-yes" disabled>${tx('Continue from it')}</button></div>`}
      </div>`);
      const close = openOverlay(panel);
      const done = (v: boolean) => {
        close();
        resolve(v);
      };
      const yes = $<HTMLButtonElement>('.ci-yes', panel);
      setTimeout(() => (yes.disabled = false), 450); // not under a second tap
      yes.onclick = () => done(true);
      const no = $<HTMLButtonElement>('.ci-no', panel);
      no.onclick = () => done(false);
      no.focus({ preventScroll: true });
      panel.querySelector<HTMLButtonElement>('.copy-link')?.addEventListener('click', () => void showCopy(makeCopy(here), { reduced: here.settings.reducedMotion }).then(show));
    };
    show();
  });
}
