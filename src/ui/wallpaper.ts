// The player's copy: a phone wallpaper of the case they closed, with a strip of paper across it where
// Haru has written a line and stamped a seal. The seal holds their game. Drawn once, on a canvas, and
// handed over as a JPEG. No face is in the top third, where the phone puts its clock, and the last
// eighth is left to its buttons.
import { carve, EDGE, FRAME, type Face } from '../seal/cells';
import { assetUrl } from '../assets';
import type { CaseInfo } from '../cases';
import { htmlLang, t } from '../lang/lang';
import { framing } from './faces';
import { noise, random, sheet, SHU } from './ink';

export const WIDE = 1290;
export const TALL = 2796;
/** The strip of paper: its torn edges, on the left and on the right. */
const STRIP = { top: [1962, 1896], bottom: [2482, 2436] };
/** The seal, at the right of the strip: where its middle is, and the most it and its cells may measure. */
const SEAL = { x: 988, y: 2188, max: 470, cell: 5 };
/** What's written, in the room that is left. */
const TEXT = { x: 400, width: 640 };
const PEN = '#232a52';

interface Figure {
  /** A pose: "leo.relieved". */
  who: string;
  /** The middle of the portrait, as a share of the width. */
  x: number;
  size?: number;
  /** What Haru has written on her note. */
  note?: string;
}

interface Scene {
  bg: string;
  /** Which part of the place shows: 0 its left, 1 its right. */
  look?: number;
  /** Whoever comes last stands in front. */
  cast: Figure[];
  /** What Haru has written on the paper. */
  jp: string;
  en: () => string;
}

/** Players show these to people who haven't played: nobody and nothing here may give a case away. */
const CLOSED: Record<string, Scene> = {
  c1: { bg: 'store', cast: [{ who: 'haru.grade', x: 0.575, size: 0.9, note: 'A−' }, { who: 'leo.relieved', x: 0.2 }], jp: '「レオ、 セーフ！」', en: () => t('Leo: safe!') },
  c2: { bg: 'ryokan', cast: [{ who: 'hoshi.delighted', x: 0.74 }, { who: 'nadia.relieved', x: 0.28 }], jp: '「おきゃくさま」', en: () => t('The honoured guest.') },
  c3: { bg: 'florist', cast: [{ who: 'kinoshita.normal', x: 0.74 }, { who: 'joy.normal', x: 0.27 }], jp: '「バラ いっぽん」', en: () => t('One rose.') },
  c4: { bg: 'theatre', cast: [{ who: 'ban.eating', x: 0.78 }, { who: 'ade.grin', x: 0.28 }], jp: '「なんでやねん！」', en: () => t('Why on earth!') },
  c5: { bg: 'gion', cast: [{ who: 'mio.normal', x: 0.75 }, { who: 'sophie.smile', x: 0.27 }], jp: '「また おこしやす」', en: () => t('Do come again.') },
  c7: { bg: 'lodge', cast: [{ who: 'ban.snow', x: 0.78 }, { who: 'callum.grin', x: 0.27 }], jp: '「ゆき：S オリー：B+」', en: () => t('Snow: S. Ollie: B+.') },
  c6: { bg: 'bridge', cast: [{ who: 'haru.smile', x: 0.5, size: 1.06 }], jp: '「わたしは つうやくです。」', en: () => t('I am an interpreter.') },
  c8: { bg: 'lobby_pm', cast: [{ who: 'haru.delight', x: 0.5, size: 1.06 }], jp: '「つうやくは オリーさん！」', en: () => t('Our interpreter is Ollie!') },
};

/** In the middle of a case there is nothing to tell yet: only Haru, and a question mark. */
const open = (c: CaseInfo): Scene => ({
  ...(c.id === 'c6' ? { bg: 'visiting', cast: [{ who: 'haru.dock', x: 0.5, size: 1.08 }] } : { bg: 'firm_night', cast: [{ who: 'haru.grade', x: 0.41, size: 1.02, note: '？' }] }),
  jp: `「${c.jp}……」`,
  en: () => `${c.title}…`,
});

/** The number the judge calls the case by. */
const docket = (c: CaseInfo) => `だい${c.shown ?? c.n + 1}ごう`;

export interface CopyPicture {
  /** The wallpaper, as a data: address: the only kind an iPhone will save to Photos from a press. */
  url: string;
  /** The same without its seal, small, to be shown until the seal lands. */
  before: string;
  /** Where the seal is, in shares of the picture: left, top, right, bottom. */
  at: [number, number, number, number];
  file: string;
}

export const when = (made: number) =>
  new Intl.DateTimeFormat(htmlLang() === 'en' ? 'en-GB' : htmlLang(), { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(made);

function load(id: string): Promise<HTMLImageElement | null> {
  const src = assetUrl(id);
  if (!src) return Promise.resolve(null);
  const im = new Image();
  im.src = src;
  return im.decode().then(() => im, () => null);
}

/** Draws the copy. `closed`: the case is over, so its people are in it. */
export async function drawCopy(bytes: Uint8Array, c: CaseInfo, closed: boolean, made: number): Promise<CopyPicture> {
  const face = carve(bytes);
  if (!face) throw new RangeError('The save does not fit on a seal');
  const scene = closed ? CLOSED[c.id] ?? open(c) : open(c);
  const en = scene.en();
  const print = [`${t('Case {n}', { n: c.shown ?? c.n })} · ${c.title}`, when(made)];
  const [bg, ...cast] = await Promise.all([
    load(`bg.${scene.bg}`),
    ...scene.cast.map((f) => load(`char.${f.who}`)),
    document.fonts.load("600 80px 'Klee One'", scene.jp + en + 'A−？'),
    document.fonts.load("800 80px 'Shippori Mincho'", `オリー${docket(c)}`),
    document.fonts.load("700 30px 'Zen Kaku Gothic New'", print.join('')),
  ].map((p) => (p as Promise<unknown>).catch(() => null))) as (HTMLImageElement | null)[];

  const cv = document.createElement('canvas');
  cv.width = WIDE;
  cv.height = TALL;
  const x = cv.getContext('2d')!;
  // The place fills the whole picture. Dusk at the top for the clock, and at the bottom for the buttons.
  x.fillStyle = '#1c2236';
  x.fillRect(0, 0, WIDE, TALL);
  if (bg) {
    const s = Math.max(WIDE / bg.naturalWidth, TALL / bg.naturalHeight);
    x.imageSmoothingQuality = 'high';
    x.drawImage(bg, (WIDE - bg.naturalWidth * s) * (scene.look ?? 0.5), 0, bg.naturalWidth * s, bg.naturalHeight * s);
  }
  shadeDown(x, 0, 860, 0.62, 0);
  // The people end under the paper. Below it there's only the room, with the lights down.
  x.save();
  x.beginPath();
  x.rect(0, 0, WIDE, 2200);
  x.clip();
  scene.cast.forEach((f, i) => cast[i] && figure(x, cast[i]!, f));
  x.restore();
  shadeDown(x, 2200, 2796, 0.44, 0.62);

  paper(x);
  // What Haru wrote, a little uphill, as people do on paper without lines.
  const lines = scene.jp.split(' ');
  const big = Math.min(...lines.map((l) => fit(x, l, 600, "'Klee One'", 92, TEXT.width)));
  const tall = lines.length * big * 1.22 + 62 + 96;
  let y = SEAL.y - tall / 2 + big * 0.9;
  x.save();
  x.translate(TEXT.x, y);
  x.rotate(-0.026);
  x.textAlign = 'center';
  x.fillStyle = PEN;
  x.font = `600 ${big}px 'Klee One'`;
  lines.forEach((l, i) => x.fillText(l, 0, i * big * 1.22));
  x.globalAlpha = 0.86;
  fit(x, en, 600, "'Klee One'", 42, TEXT.width);
  x.fillText(en, 0, (lines.length - 1) * big * 1.22 + 66);
  x.restore();
  y += (lines.length - 1) * big * 1.22 + 66 + 72;
  x.textAlign = 'center';
  x.fillStyle = '#5b5a66';
  print.forEach((l, i) => {
    fit(x, l, 700, "'Zen Kaku Gothic New'", 27, TEXT.width - 40);
    x.fillText(l, TEXT.x, y + i * 38);
  });

  const small = document.createElement('canvas');
  small.width = WIDE / 2;
  small.height = TALL / 2;
  small.getContext('2d')!.drawImage(cv, 0, 0, small.width, small.height);

  const cell = Math.min(SEAL.cell, Math.floor(SEAL.max / (face.n + 2 * EDGE)));
  const side = cell * (face.n + 2 * EDGE);
  const left = Math.round(SEAL.x - side / 2);
  const top = Math.round(SEAL.y - side / 2);
  x.drawImage(impression(face, cell, docket(c)), left, top);
  const d = new Date(made);
  const two = (n: number) => String(n).padStart(2, '0');
  return {
    url: cv.toDataURL('image/jpeg', 0.93),
    before: small.toDataURL('image/jpeg', 0.8),
    at: [left / WIDE, top / TALL, (left + side) / WIDE, (top + side) / TALL],
    file: `hanko-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.jpg`,
  };
}

/** Sets the largest type, up to `size`, that fits the width, and says how large that is. */
function fit(x: CanvasRenderingContext2D, text: string, weight: number, family: string, size: number, width: number): number {
  do x.font = `${weight} ${size}px ${family}`;
  while (x.measureText(text).width > width && --size > 12);
  return size;
}

function shadeDown(x: CanvasRenderingContext2D, from: number, to: number, a: number, b: number) {
  const g = x.createLinearGradient(0, from, 0, to);
  for (const k of [0, 0.25, 0.5, 0.75, 1]) g.addColorStop(k, `rgba(12,16,34,${a + (b - a) * k})`);
  x.fillStyle = g;
  x.fillRect(0, from, WIDE, to - from);
}

/** Somebody from the case, standing behind the paper with their hair just under the clock. */
function figure(x: CanvasRenderingContext2D, im: HTMLImageElement, f: Figure) {
  const [id, pose] = f.who.split('.');
  const { down, size } = framing(id, pose);
  const s = 1.46 * size * (f.size ?? 1);
  const w = im.naturalWidth * s;
  const left = f.x * WIDE - w / 2;
  const top = 836 + down * 7;
  x.save();
  x.shadowColor = 'rgba(12,16,34,.5)';
  x.shadowBlur = 60;
  x.drawImage(im, left, top, w, im.naturalHeight * s);
  x.restore();
  if (!f.note) return;
  x.save();
  x.translate(left + 738 * s, top + 204 * s);
  x.rotate(-0.052);
  x.fillStyle = PEN;
  x.textAlign = 'center';
  x.font = `600 ${172 * s}px 'Klee One'`;
  x.fillText(f.note, 0, 52 * s);
  x.restore();
}

/** The strip of paper: torn above and below, like everything else in the game. */
function paper(x: CanvasRenderingContext2D) {
  const torn = (grow: number) => {
    const p = new Path2D();
    const edge = (seed: number, [a, b]: number[], out: number) => {
      const r = random(seed);
      let lo = 0;
      const pts: [number, number][] = [];
      for (let i = -7; i < WIDE + 14; i += 7) {
        lo = lo * 0.9 + (r() - 0.5) * 6;
        pts.push([i, a + (b - a) * (i / WIDE) + lo + (r() - 0.5) * 4 + out * grow * (0.6 + r() * 0.6)]);
      }
      return pts;
    };
    for (const [i, y] of edge(40, STRIP.top, -1)) p.lineTo(i, y);
    for (const [i, y] of edge(77, STRIP.bottom, 1).reverse()) p.lineTo(i, y);
    p.closePath();
    return p;
  };
  x.save();
  x.shadowColor = 'rgba(12,16,34,.6)';
  x.shadowBlur = 44;
  x.fillStyle = '#fffdf6'; // the torn edges show the white inside of the paper
  x.fill(torn(8));
  x.restore();
  const washi = x.createPattern(sheet('#f4ecdc', { size: 600, fibres: 150 }), 'repeat')!;
  washi.setTransform(new DOMMatrix().scale(1.3));
  x.fillStyle = washi;
  x.fill(torn(0));
}

/** The seal as it comes off the stamp: cells that touch run together, and their corners are cut round. */
function impression(f: Face, c: number, number: string): HTMLCanvasElement {
  const span = f.n + 2 * EDGE;
  const side = span * c;
  const cv = document.createElement('canvas');
  cv.width = cv.height = side;
  const x = cv.getContext('2d', { willReadFrequently: true })!;
  x.fillStyle = SHU;
  x.beginPath();
  x.roundRect(0, 0, side, side, c * 1.5);
  x.roundRect(FRAME * c, FRAME * c, side - 2 * FRAME * c, side - 2 * FRAME * c, c * 0.8);
  x.fill('evenodd');
  const ink = (i: number, j: number) => i >= 0 && j >= 0 && i < f.n && j < f.n && f.cells[j * f.n + i] === 1;
  const r = c * 0.46;
  const o = EDGE * c;
  x.beginPath();
  for (let j = 0; j < f.n; j++)
    for (let i = 0; i < f.n; i++) {
      const [up, right, down, left] = [ink(i, j - 1), ink(i + 1, j), ink(i, j + 1), ink(i - 1, j)];
      const [px, py] = [o + i * c, o + j * c];
      if (ink(i, j)) x.roundRect(px, py, c, c, [up || left ? 0 : r, up || right ? 0 : r, down || right ? 0 : r, down || left ? 0 : r]);
      else {
        // Where two strokes meet, the paste fills the corner.
        for (const [a, b, cx, cy, sx, sy] of [[up, left, px, py, 1, 1], [up, right, px + c, py, -1, 1], [down, right, px + c, py + c, -1, -1], [down, left, px, py + c, 1, -1]] as [boolean, boolean, number, number, number, number][]) {
          if (!a || !b) continue;
          x.moveTo(cx, cy);
          x.lineTo(cx + sx * c * 0.34, cy);
          x.quadraticCurveTo(cx, cy, cx, cy + sy * c * 0.34);
          x.closePath();
        }
      }
    }
  x.fill();
  // The name, cut out of a solid block.
  const n0 = o + f.nameAt * c;
  const nw = f.name * c;
  x.clearRect(n0, n0, nw, nw);
  x.beginPath();
  x.roundRect(n0 + c, n0 + c, nw - 2 * c, nw - 2 * c, c * 1.5);
  x.fill();
  x.globalCompositeOperation = 'destination-out';
  x.textAlign = 'center';
  const mid = side / 2;
  x.font = `800 ${nw * 0.285}px 'Shippori Mincho'`;
  x.fillText('オリー', mid, n0 + nw * 0.5);
  x.font = `800 ${nw * 0.165}px 'Shippori Mincho'`;
  x.fillText(number, mid, n0 + nw * 0.755);
  x.globalCompositeOperation = 'source-over';
  // The paste is thicker here and thinner there, but never so thin that a cell is lost.
  const im = x.getImageData(0, 0, side, side);
  const [n1, n2] = [noise(17), noise(41)];
  const k = 3 / 770;
  for (let j = 0; j < side; j++)
    for (let i = 0; i < side; i++) {
      const p = (j * side + i) * 4;
      if (!im.data[p + 3]) continue;
      const patch = n1(i * k * 6, j * k * 6);
      const grain = n2(i / 2.2, j / 2.2);
      const tone = 1.03 - patch * 0.1;
      for (let q = 0; q < 3; q++) im.data[p + q] *= tone;
      im.data[p + 3] *= 1 - Math.max(0, Math.min(0.3, patch * 0.5 + grain * 0.45 - 0.55));
    }
  x.putImageData(im, 0, 0);
  return cv;
}
