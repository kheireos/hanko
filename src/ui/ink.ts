// INK: washi paper, torn edges and seal impressions, drawn once on canvas and cached.
// Nothing here runs per frame. The one graphic idea of the game's look: two papers meet at a
// slanted tear and a seal lands across it (割印). When they contradict, the seal splits.

const rng = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
export const random = rng;

/** Tiling value noise on a 64-cell lattice. */
export const noise = (seed: number) => {
  const r = rng(seed);
  const N = 64;
  const g = Float32Array.from({ length: N * N }, r);
  const at = (x: number, y: number) => g[(((y % N) + N) % N) * N + (((x % N) + N) % N)];
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const u = x - xi;
    const v = y - yi;
    const a = u * u * (3 - 2 * u);
    const b = v * v * (3 - 2 * v);
    return (at(xi, yi) * (1 - a) + at(xi + 1, yi) * a) * (1 - b) + (at(xi, yi + 1) * (1 - a) + at(xi + 1, yi + 1) * a) * b;
  };
};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** A tiling washi sheet: faint mottling and long fibres. */
export function sheet(base: string, { seed = 7, size = 300, fibres = 80, strength = 1 } = {}): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d')!;
  x.fillStyle = base;
  x.fillRect(0, 0, size, size);
  const im = x.getImageData(0, 0, size, size);
  const n = noise(seed);
  const k = 64 / size;
  const r = rng(seed + 1);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const p = (j * size + i) * 4;
      const v = ((n(i * k * 4, j * k * 4) - 0.5) * 7 + (r() - 0.5) * 5) * strength;
      im.data[p] += v;
      im.data[p + 1] += v;
      im.data[p + 2] += v * 0.9;
    }
  x.putImageData(im, 0, 0);
  x.lineCap = 'round';
  for (let i = 0; i < fibres; i++) {
    const a = r() * Math.PI * 2;
    const L = 14 + r() * 60;
    const px = r() * size;
    const py = r() * size;
    const bend = (r() - 0.5) * 30;
    x.strokeStyle = r() > 0.45 ? `rgba(255,255,255,${0.3 * strength})` : `rgba(120,88,48,${0.13 * strength})`;
    x.lineWidth = 0.5 + r() * 0.8;
    for (const ox of [-size, 0, size])
      for (const oy of [-size, 0, size]) {
        x.beginPath();
        x.moveTo(px + ox, py + oy);
        x.quadraticCurveTo(px + ox + Math.cos(a) * L * 0.5 + bend, py + oy + Math.sin(a) * L * 0.5 - bend, px + ox + Math.cos(a) * L, py + oy + Math.sin(a) * L);
        x.stroke();
      }
  }
  return c;
}
/** The same as a CSS url() for background-image. */
const washi = (...args: Parameters<typeof sheet>) => `url(${sheet(...args).toDataURL()})`;

interface CutOptions {
  /** How far the tear climbs from one side to the other, in px, so one cut fits any width. */
  rise?: number;
  /** Which side stands taller. */
  high?: 'left' | 'right';
  /** 'mate' is the bottom edge that fits a 'top' cut with the same seed and rise. */
  edge?: 'top' | 'bottom' | 'mate';
  rough?: number;
  seed?: number;
}

/** A clip-path whose top (or bottom) edge is torn along the seam. */
function cut({ rise = 39, high = 'right', edge = 'top', rough = 1.5, seed = 3 }: CutOptions = {}): string {
  const r = rng(seed);
  const pts: [number, number][] = [];
  let lo = 0;
  for (let p = 0; p <= 100.001; p += 1.1) {
    const base = high === 'right' ? rise * (1 - p / 100) : rise * (p / 100);
    lo = lo * 0.72 + (r() - 0.5) * rough * 1.1;
    const j = lo + (r() - 0.5) * rough * 0.9 + (r() > 0.95 ? rough * 1.3 : 0); // slow wander plus fine fibres
    pts.push([p, Math.max(0, base + j)]);
  }
  if (pts[pts.length - 1][0] < 100) pts.push([100, high === 'right' ? 0 : rise]);
  if (edge === 'top') return `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}px`).join(',')},100% 100%,0% 100%)`;
  const back = pts.reverse().map(([x, y]) => `${x.toFixed(1)}% calc(100% - ${(edge === 'mate' ? rise - y : y).toFixed(1)}px)`);
  return `polygon(0% 0%,100% 0%,${back.join(',')})`;
}

export interface SealOptions {
  /** Columns of characters, read right to left, top to bottom, like a real seal. */
  cols: string[];
  w: number;
  h: number;
  shape?: 'round-rect' | 'ellipse';
  /** 'haku': characters cut out of solid ink. 'shu': ink characters in a ring. */
  mode?: 'haku' | 'shu';
  ink?: string;
  border?: number;
  radius?: number;
  size?: number;
  wear?: number;
  seed?: number;
  dpr?: number;
  inner?: number;
  rough?: number;
  /** A scrap of paper under the ink, so it reads over a picture. */
  ground?: string;
}

function draw(o: SealOptions): HTMLCanvasElement {
  const { cols, w, h, shape = 'round-rect', mode = 'haku', ink = SHU, border = 4, radius = 8, size, wear = 0.5, seed = 5, dpr = 3, inner = 0, rough = 1, ground } = o;
  const W = Math.round(w * dpr);
  const H = Math.round(h * dpr);
  const m = document.createElement('canvas');
  m.width = W;
  m.height = H;
  const x = m.getContext('2d', { willReadFrequently: true })!;
  x.scale(dpr, dpr);
  const path = (inset: number) => {
    x.beginPath();
    const a = 1.5 + inset;
    const ww = w - 2 * a;
    const hh = h - 2 * a;
    if (shape === 'ellipse') x.ellipse(w / 2, h / 2, ww / 2, hh / 2, 0, 0, Math.PI * 2);
    else x.roundRect(a, a, ww, hh, Math.max(1, radius - inset));
  };
  x.fillStyle = x.strokeStyle = '#000';
  if (mode === 'haku') {
    path(0);
    x.fill();
    x.globalCompositeOperation = 'destination-out';
    if (inner) {
      path(inner);
      x.lineWidth = 1.3;
      x.stroke();
    }
  } else {
    path(border / 2);
    x.lineWidth = border;
    x.stroke();
    if (inner) {
      path(border + inner);
      x.lineWidth = Math.max(1, border * 0.28);
      x.stroke();
    }
  }
  const pad = (mode === 'haku' ? 5 : border + 4) + (inner ? inner * 0.6 : 0);
  const cw = (w - pad * 2) / cols.length;
  const ch = (h - pad * 2) / Math.max(...cols.map((c) => [...c].length));
  const fs = size ?? Math.min(cw, ch) * 1.02;
  x.textAlign = 'center';
  x.textBaseline = 'alphabetic';
  x.font = `800 ${fs}px 'Shippori Mincho'`;
  x.lineJoin = 'round';
  cols.forEach((col, ci) => {
    const glyphs = [...col];
    const ph = (h - pad * 2) / glyphs.length;
    glyphs.forEach((g, i) => {
      const cx = w - pad - cw * (ci + 0.5);
      const cy = pad + ph * (i + 0.5);
      const mt = x.measureText(g);
      const by = cy + (mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2;
      const bx = cx + (mt.actualBoundingBoxLeft - mt.actualBoundingBoxRight) / 2;
      x.save();
      if (g === 'ー') {
        // Written downwards, the long-vowel mark stands upright.
        x.translate(cx, cy);
        x.rotate(Math.PI / 2);
        x.scale(1, -1);
        x.translate(-cx, -cy);
      }
      x.lineWidth = fs * 0.025;
      x.fillText(g, bx, by);
      x.strokeText(g, bx, by);
      x.restore();
    });
  });
  // The impression: edges wander, paste pools at the rim, the paper wins in patches.
  const src = x.getImageData(0, 0, W, H);
  const A = src.data;
  const out = x.createImageData(W, H);
  const O = out.data;
  const [n1, n2, n3, n4] = [seed, seed + 9, seed + 21, seed + 33].map(noise);
  const [R, G, B] = rgb(ink);
  const al = (i: number, j: number) => (i < 0 || j < 0 || i >= W || j >= H ? 0 : A[(j * W + i) * 4 + 3]);
  const e = Math.round(2.2 * dpr);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const u = i / dpr;
      const v = j / dpr;
      const dx = Math.round(((n1(u / 4, v / 4) - 0.5) * 1.6 + (n1(u / 1.3 + 9, v / 1.3) - 0.5) * 0.9) * dpr * rough);
      const dy = Math.round(((n2(u / 4, v / 4) - 0.5) * 1.6 + (n2(u / 1.3 + 9, v / 1.3) - 0.5) * 0.9) * dpr * rough);
      let a = al(i + dx, j + dy);
      if (!a) continue;
      const edge = 1 - (al(i + dx - e, j + dy) + al(i + dx + e, j + dy) + al(i + dx, j + dy - e) + al(i + dx, j + dy + e)) / 1020;
      const patch = n3(u / 26, v / 26);
      const t = patch * 0.62 + n4(u / 1.1, v / 1.1) * 0.5;
      a *= 1 - Math.max(0, Math.min(1, (t - (0.86 - wear * 0.16)) / 0.1)) * (1 - edge * 0.8) * 0.92;
      const tone = 1 - edge * 0.16 - (patch - 0.5) * 0.08;
      const p = (j * W + i) * 4;
      O[p] = Math.min(255, R * tone);
      O[p + 1] = Math.min(255, G * tone);
      O[p + 2] = Math.min(255, B * tone);
      O[p + 3] = a;
    }
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'source-over';
  x.clearRect(0, 0, W, H);
  x.putImageData(out, 0, 0);
  if (ground) {
    x.globalCompositeOperation = 'destination-over';
    x.scale(dpr, dpr);
    path(2.5);
    x.fillStyle = ground;
    x.fill();
  }
  m.style.width = `${w}px`;
  m.style.height = `${h}px`;
  m.setAttribute('aria-hidden', 'true');
  return m;
}

const cache = new Map<string, HTMLCanvasElement>();
const copyOf = (c: HTMLCanvasElement) => {
  const n = c.cloneNode() as HTMLCanvasElement;
  n.getContext('2d')!.drawImage(c, 0, 0);
  return n;
};

/** A seal impression as a <canvas>. The same options are only ever drawn once. */
export function seal(o: SealOptions): HTMLCanvasElement {
  const key = JSON.stringify(o);
  let c = cache.get(key);
  if (!c) cache.set(key, (c = draw(o)));
  return copyOf(c);
}

/** Flecks of paste thrown out by a hard landing. One canvas, animated as a whole. */
export function splash(w: number, h: number, seed = 4, count = 170): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w * 2;
  c.height = h * 2;
  c.style.width = `${w}px`;
  c.style.height = `${h}px`;
  const x = c.getContext('2d')!;
  x.scale(2, 2);
  x.fillStyle = SHU;
  const r = rng(seed);
  for (let i = 0; i < count; i++) {
    const a = r() * 6.283;
    const d = 1 + Math.pow(r(), 2.2) * 0.55;
    const s = Math.pow(r(), 4) * 5 + 0.6;
    x.save();
    x.translate(w / 2 + Math.cos(a) * w * 0.27 * d, h / 2 + Math.sin(a) * h * 0.385 * d);
    x.rotate(a);
    x.beginPath();
    x.ellipse(0, 0, s * (1 + r() * 0.7), s * 0.85, 0, 0, 6.283);
    x.fill();
    x.restore();
  }
  return c;
}

// ------------------------------------------------------------ the game's seals
export const SHU = '#c8321f';
export const HARU = '#a3174c';
export const MINE = '#23508c';
export const BENCH = '#14161f';
const SLIP = '#fffaf0';

/** A speaker's name seal: vertical kana, straddling the torn edge. */
export const nameSeal = (kana: string, ink = SHU) =>
  seal({ cols: [kana], ink, w: 44, h: 22 + 25 * [...kana].length, radius: 7, size: 25, wear: 0.35, ground: SLIP, seed: kana.charCodeAt(0) % 40, rough: 0.8 });
/** A small ring seal for something you can press: 見, 話, 一, 問. */
export const ringSeal = (ch: string, ink = SHU, w = 36) =>
  seal({ cols: [ch], w, h: w, shape: 'ellipse', mode: 'shu', ink, border: 2.4, size: w * 0.56, wear: 0.22, seed: ch.charCodeAt(0) % 50, rough: 0.7 });
/** 済, "done". `onBlue`: on the dark button of a place. */
export const doneSeal = (onBlue = false) => seal({ cols: ['済'], w: 36, h: 36, radius: 5, border: 2.6, mode: 'shu', size: 22, wear: 0.5, seed: 8, ink: onBlue ? '#c2c6d8' : '#5b5a66' });
export const haruMark = () => seal({ cols: ['はる'], w: 27, h: 36, shape: 'ellipse', mode: 'shu', border: 2, size: 13, ink: HARU, wear: 0.1, rough: 0.6 });
/** The same small mark for somebody else who interprets, their kana one above the other. */
export const kanaMark = (kana: string) => seal({ cols: [kana], w: 27, h: 12 + 12 * [...kana].length, shape: 'ellipse', mode: 'shu', border: 2, size: 12, ink: '#5a5320', wear: 0.1, rough: 0.6 });
export const haruSign = () => seal({ cols: ['はる'], w: 40, h: 40, shape: 'ellipse', mode: 'shu', border: 2.6, size: 16, ink: HARU, wear: 0.2, rough: 0.7 });
export const readSeal = (w = 38) => seal({ cols: ['読'], w, h: w, shape: 'ellipse', size: w * 0.6, ink: MINE, wear: 0.3, seed: 14, rough: 0.7 });
export const hanSeal = (w: number) => seal({ cols: ['判'], w, h: w, shape: 'ellipse', size: w * 0.64, inner: w > 60 ? w * 0.06 : 0, wear: w > 60 ? 0.42 : 0.25, seed: 17, ground: SLIP, rough: w > 60 ? 1 : 0.5 });
export const strikeSeal = () => seal({ cols: ['矛'], w: 32, h: 32, radius: 5, mode: 'shu', border: 2.4, size: 21, wear: 0.4, seed: 8 });
/** 却下, set left to right for modern readers. */
export const rejectSeal = () => seal({ cols: ['下', '却'], w: 176, h: 100, radius: 7, mode: 'shu', border: 7, inner: 3, size: 70, ink: BENCH, wear: 0.45, seed: 23, ground: SLIP });
export const bigBlock = (text: string) => seal({ cols: [text], w: 166, h: 370, radius: 20, inner: 8, size: 140, wear: 0, seed: 29, rough: 0.4, dpr: 2, ink: '#8e1f10', ground: SHU });
export const bigPrint = (text: string) => seal({ cols: [text], w: 166, h: 370, radius: 20, mode: 'shu', border: 12, inner: 5, size: 140, wear: 0.62, seed: 29, rough: 1.5, dpr: 2 });

export const PENCIL =
  '<svg width="28" height="30" viewBox="0 0 28 30" fill="none" stroke="#23508c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 25l3-8L21 3l5 4L12 21zM5 25l7-4M18 6l5 4"/></svg>';
export const OLLIE_SIGN =
  '<svg width="66" height="34" viewBox="0 0 66 34" fill="none" stroke="#23508c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6C6 5 2 14 4 21c2 7 12 6 15-2 3-7 0-13-5-13 3 5 8 6 12 3 3-3 4-8 2-8-3 0-6 20-3 22 2 2 6-6 8-12 2-6 3-11 1-11-3 1-6 22-2 23 3 0 5-7 6-10-1 4-2 9 1 9s5-5 6-7c4-1 6-6 3-6-4 0-6 13 0 13 5 0 9-6 14-8"/><path d="M43 7l1-1M8 31c16-5 34-5 54-3"/></svg>';

/** Every character a seal may need, so its font subset is loaded before the first impression. */
const SEAL_TEXT = '判印証読続再矛盾犯人無罪有却下済見話行問指助名金銀銅一二三四五六七八';

/** Load the seals' type and draw the papers. Called once, before the title. */
export async function prepareInk(names: string[]) {
  await Promise.race([
    Promise.all([
      document.fonts.load("800 40px 'Shippori Mincho'", SEAL_TEXT + names.join('')),
      document.fonts.load("500 20px 'Zen Kaku Gothic New'", 'Aあ'),
      document.fonts.load("900 20px 'Zen Kaku Gothic New'", 'Aあ'),
      document.fonts.load("600 20px 'Klee One'", 'A'),
    ]).catch(() => {}),
    new Promise((r) => setTimeout(r, 4000)), // never hold the title hostage to a slow connection
  ]);
  const css = document.documentElement.style;
  css.setProperty('--washi-img', washi('#f4ecdc'));
  css.setProperty('--slip-img', washi(SLIP, { seed: 19, strength: 0.6 }));
  css.setProperty('--kraft-img', washi('#e6d4ae', { seed: 51, strength: 1.3 }));
  const cuts: Record<string, CutOptions> = {
    '--cut-right': { high: 'right', seed: 4 },
    '--cut-left': { high: 'left', seed: 9 },
    '--wedge-right': { high: 'right', rise: 13, seed: 21, rough: 0.8 },
    '--wedge-left': { high: 'left', rise: 13, seed: 27, rough: 0.8 },
    // One torn line, two papers: the same seed cuts the bottom of one and the top of the other.
    '--cut-top': { high: 'right', edge: 'mate', rise: 36, seed: 40, rough: 1.2 },
    '--cut-low': { high: 'right', rise: 36, seed: 40, rough: 1.2 },
    '--cut-hi': { high: 'right', edge: 'mate', rise: 45, seed: 40, rough: 1.2 },
    '--cut-lo': { high: 'right', rise: 45, seed: 40, rough: 1.2 },
    '--cut-view': { high: 'right', edge: 'mate', rise: 26, seed: 40, rough: 1.2 },
    '--cut-title': { high: 'right', seed: 40, rough: 1.8 },
    '--cut-desk': { high: 'left', rise: 20, seed: 14, rough: 1.2 },
    '--cut-band': { high: 'right', rise: 6, seed: 9, rough: 1.4 },
    '--cut-slab': { high: 'right', rise: 40, seed: 12 },
    '--cut-page': { high: 'left', rise: 14, seed: 33, rough: 1.2 },
  };
  for (const [k, o] of Object.entries(cuts)) css.setProperty(k, cut(o));
}
