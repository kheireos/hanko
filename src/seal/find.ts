// Finds the save seal in any picture of it: the wallpaper itself, one a chat app has shrunk and
// squeezed, a screenshot of it, or a photo taken a little askew.
import { carries, decipher, EDGE, SIZES } from './cells';

export interface Picture {
  width: number;
  height: number;
  /** Red, green, blue, alpha. */
  data: ArrayLike<number>;
}

export type Found = { bytes: Uint8Array } | 'none' | 'damaged';

type Point = [x: number, y: number];

export function findSeal(pic: Picture): Found {
  let seen = false;
  for (const box of redBoxes(pic)) {
    const corners = frame(pic, box);
    if (!corners) continue;
    seen = true;
    // Upright first; then as if the picture had been turned.
    for (let turn = 0; turn < 4; turn++) {
      const c = [0, 1, 2, 3].map((i) => corners[(i + turn) % 4]);
      for (const n of SIZES) {
        const bytes = decipher(n, sample(pic, c, n));
        if (bytes) return { bytes };
      }
    }
  }
  return seen ? 'damaged' : 'none';
}

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

/** Squarish patches of seal red, largest first. */
function redBoxes({ width, height, data }: Picture): Box[] {
  const step = Math.max(1, Math.round(Math.min(width, height) / 560));
  const w = Math.floor(width / step);
  const h = Math.floor(height / step);
  const red = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const p = (y * step * width + x * step) * 4;
      if (data[p] > data[p + 1] + 45 && data[p] > data[p + 2] + 45 && data[p] > 90) red[y * w + x] = 1;
    }
  const boxes: Box[] = [];
  const queue = new Int32Array(w * h);
  for (let s = 0; s < red.length; s++) {
    if (red[s] !== 1) continue;
    const b = { left: w, top: h, right: 0, bottom: 0 };
    let head = 0;
    let tail = 0;
    queue[tail++] = s;
    red[s] = 2;
    while (head < tail) {
      const p = queue[head++];
      const x = p % w;
      const y = (p - x) / w;
      if (x < b.left) b.left = x;
      if (x > b.right) b.right = x;
      if (y < b.top) b.top = y;
      if (y > b.bottom) b.bottom = y;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const q = p + dy * w + dx;
          if (x + dx < 0 || x + dx >= w || q < 0 || q >= red.length || red[q] !== 1) continue;
          red[q] = 2;
          queue[tail++] = q;
        }
    }
    const bw = b.right - b.left + 1;
    const bh = b.bottom - b.top + 1;
    if (bw < 70 / step || bh < 70 / step || bw / bh > 1.45 || bh / bw > 1.45) continue;
    boxes.push({ left: b.left * step, top: b.top * step, right: (b.right + 1) * step, bottom: (b.bottom + 1) * step });
  }
  return boxes.sort((a, b) => (b.right - b.left) * (b.bottom - b.top) - (a.right - a.left) * (a.bottom - a.top)).slice(0, 12);
}

/** Dark on light: the ink takes nearly all the green and blue out of the paper. */
function shade({ width, height, data }: Picture, x: number, y: number): number {
  const cx = Math.max(0, Math.min(width - 1.001, x - 0.5));
  const cy = Math.max(0, Math.min(height - 1.001, y - 0.5));
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const u = cx - x0;
  const v = cy - y0;
  const at = (i: number, j: number) => {
    const p = (Math.min(height - 1, y0 + j) * width + Math.min(width - 1, x0 + i)) * 4;
    return data[p + 1] * 0.65 + data[p + 2] * 0.35;
  };
  return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v;
}

interface Side {
  /** along × a + b = across */
  a: number;
  b: number;
}

/** The outer edge of the frame, side by side, and where the sides meet: top left, top right, bottom right, bottom left. */
function frame(pic: Picture, box: Box): Point[] | null {
  const w = box.right - box.left;
  const h = box.bottom - box.top;
  const reach = Math.max(w, h);
  // Each side is looked for from outside in, at many places along it.
  const side = (upright: boolean, from: number, inward: 1 | -1): Side | null => {
    const start = upright ? box.top : box.left;
    const long = upright ? h : w;
    const pts: Point[] = [];
    for (let i = 0; i < 60; i++) {
      const along = start + long * (0.06 + (0.88 * i) / 59);
      const look = (d: number) => {
        const across = from + inward * d;
        return upright ? shade(pic, across, along) : shade(pic, along, across);
      };
      let light = look(-reach * 0.012);
      const unit = Math.max(0.5, reach / 700);
      for (let d = -reach * 0.012; d < reach * 0.09; d += unit) {
        const v = look(d);
        light = Math.max(light, v);
        // Well into the ink, and still in it a little further on.
        if (v > light * 0.62 || light < 90 || look(d + unit) > light * 0.68) continue;
        const dark = Math.min(v, look(d + unit), look(d + 2 * unit));
        const half = (light + dark) / 2;
        let lo = d - 2 * unit;
        let hi = d + unit;
        for (let k = 0; k < 12; k++) {
          const m = (lo + hi) / 2;
          if (look(m) > half) lo = m;
          else hi = m;
        }
        pts.push([along, from + inward * ((lo + hi) / 2)]);
        break;
      }
    }
    return fit(pts, reach);
  };
  const left = side(true, box.left, 1);
  const right = side(true, box.right, -1);
  const top = side(false, box.top, 1);
  const bottom = side(false, box.bottom, -1);
  if (!left || !right || !top || !bottom) return null;
  const meet = (up: Side, flat: Side): Point => {
    const x = (up.a * flat.b + up.b) / (1 - up.a * flat.a);
    return [x, flat.a * x + flat.b];
  };
  return [meet(left, top), meet(right, top), meet(right, bottom), meet(left, bottom)];
}

/** The straight line most of the points are on, or null when they aren't on one. */
function fit(pts: Point[], reach: number): Side | null {
  let best: Point[] = [];
  const near = Math.max(1, reach * 0.004);
  for (let i = 0; i < pts.length; i += 2)
    for (let j = i + 12; j < pts.length; j += 3) {
      const a = (pts[j][1] - pts[i][1]) / (pts[j][0] - pts[i][0]);
      if (Math.abs(a) > 0.35) continue;
      const on = pts.filter(([x, y]) => Math.abs(pts[i][1] + a * (x - pts[i][0]) - y) < near);
      if (on.length > best.length) best = on;
    }
  if (best.length < 24) return null;
  const mx = best.reduce((s, p) => s + p[0], 0) / best.length;
  const my = best.reduce((s, p) => s + p[1], 0) / best.length;
  const a = best.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / best.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
  return { a, b: my - a * mx };
}

/** Which cells are inked, if the seal has n to a side and its frame has these corners. */
function sample(pic: Picture, [p0, p1, p2, p3]: Point[], n: number): Uint8Array {
  // The flat square seen from anywhere: a plane in perspective.
  const sx = p0[0] - p1[0] + p2[0] - p3[0];
  const sy = p0[1] - p1[1] + p2[1] - p3[1];
  const dx1 = p1[0] - p2[0];
  const dy1 = p1[1] - p2[1];
  const dx2 = p3[0] - p2[0];
  const dy2 = p3[1] - p2[1];
  const det = dx1 * dy2 - dx2 * dy1 || 1e-9;
  const g = (sx * dy2 - dx2 * sy) / det;
  const k = (dx1 * sy - sx * dy1) / det;
  const [a, b] = [p1[0] - p0[0] + g * p1[0], p3[0] - p0[0] + k * p3[0]];
  const [d, e] = [p1[1] - p0[1] + g * p1[1], p3[1] - p0[1] + k * p3[1]];
  const side = n + 2 * EDGE;
  const shades = new Float32Array(n * n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let sum = 0;
      for (const [ox, oy] of [[0.5, 0.5], [0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]]) {
        const u = (x + EDGE + ox) / side;
        const v = (y + EDGE + oy) / side;
        const z = g * u + k * v + 1;
        sum += shade(pic, (a * u + b * v + p0[0]) / z, (d * u + e * v + p0[1]) / z) * (ox === 0.5 ? 2 : 1);
      }
      shades[y * n + x] = sum / 6;
    }
  // About half the cells in any neighbourhood are inked, so its average divides ink from paper,
  // even when the light falls across the picture.
  const R = 5;
  const w = n + 1;
  const sums = new Float64Array(w * w);
  const counts = new Float64Array(w * w);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const c = carries(n, x, y) ? 1 : 0;
      const i = (y + 1) * w + x + 1;
      sums[i] = sums[i - 1] + sums[i - w] - sums[i - w - 1] + shades[y * n + x] * c;
      counts[i] = counts[i - 1] + counts[i - w] - counts[i - w - 1] + c;
    }
  const out = new Uint8Array(n * n);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const [x0, x1, y0, y1] = [Math.max(0, x - R), Math.min(n, x + R + 1), Math.max(0, y - R), Math.min(n, y + R + 1)];
      const over = (t: Float64Array) => t[y1 * w + x1] - t[y0 * w + x1] - t[y1 * w + x0] + t[y0 * w + x0];
      out[y * n + x] = shades[y * n + x] < over(sums) / Math.max(1, over(counts)) ? 1 : 0;
    }
  return out;
}
