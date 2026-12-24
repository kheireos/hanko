// The save seal's face: a square of small cells, inked or bare, round a carved name. It is a code of
// the game's own, but it works like the ones on tickets: at least a seventh of it can be wrong
// and it still reads.
import { protect, repair } from './repair';

/** Around the cells: a solid frame, and a bare strip inside it. In cells. */
export const FRAME = 2;
export const GAP = 1;
export const EDGE = FRAME + GAP;

/** How many cells a side has. The smallest seal that holds the save is used, so the cells stay bold. */
export const SIZES = [72, 88, 104, 120];
/** The share of the seal that is there to repair the rest: at least the last of these, and more when there's room. */
const SPARES = [0.52, 0.46, 0.4, 0.34, 0.28];
const LEAST = SPARES[SPARES.length - 1];

export interface Face {
  n: number;
  /** The bare square in the middle, for the name: where it starts, and its side. */
  nameAt: number;
  name: number;
  /** n × n: 1 is ink. */
  cells: Uint8Array;
}

interface Layout {
  nameAt: number;
  name: number;
  order: number[];
  bytes: number;
  blocks: number[];
  spare: number;
  room: number;
}

const layouts = new Map<string, Layout>();
function layout(n: number, share = LEAST): Layout {
  const known = layouts.get(`${n} ${share}`);
  if (known) return known;
  const name = 2 * Math.round(n * 0.14);
  const nameAt = (n - name) / 2;
  const order: number[] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (x < nameAt || y < nameAt || x >= nameAt + name || y >= nameAt + name) order.push(y * n + x);
  const bytes = Math.floor(order.length / 8);
  const count = Math.ceil(bytes / 255);
  const spare = 2 * Math.floor((bytes * share) / count / 2);
  const blocks = Array.from({ length: count }, (_, i) => Math.floor(bytes / count) + (i < bytes % count ? 1 : 0));
  const l = { nameAt, name, order, bytes, blocks, spare, room: bytes - count * spare };
  layouts.set(`${n} ${share}`, l);
  return l;
}

/** Bytes that fit on a seal of this size, once its length and its check are on it. */
export const roomOn = (n: number, share = LEAST) => layout(n, share).room - 4;

/** Any even mix of ink and paper would do: this keeps large blank or solid patches off the seal. */
function mixer(n: number) {
  let s = 0x5ea1 + n;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return (t ^ (t >>> 14)) & 255;
  };
}

function check(data: Uint8Array): number {
  let c = 0xffff;
  for (const b of data) {
    c ^= b << 8;
    for (let i = 0; i < 8; i++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c;
}

/** Cuts the bytes into a seal, or null when they don't fit on the largest. */
export function carve(data: Uint8Array): Face | null {
  const n = SIZES.find((s) => data.length <= roomOn(s));
  if (!n) return null;
  const l = layout(n, SPARES.find((s) => data.length <= roomOn(n, s)));
  const plain = new Uint8Array(l.room);
  plain.set([data.length >> 8, data.length & 255]);
  plain.set(data, 2);
  const c = check(data);
  plain.set([c >> 8, c & 255], 2 + data.length);
  const mix = mixer(n);
  for (let i = 0; i < plain.length; i++) plain[i] ^= mix();
  let at = 0;
  const parts = l.blocks.map((size) => protect(plain.subarray(at, (at += size - l.spare)), l.spare));
  // One byte of each block in turn, so a smudge hurts every block a little and none of them badly.
  const cells = new Uint8Array(n * n);
  let k = 0;
  for (let i = 0; i < l.blocks[0]; i++)
    for (const p of parts) {
      if (i >= p.length) continue;
      for (let b = 7; b >= 0; b--) cells[l.order[k++]] = (p[i] >> b) & 1;
    }
  return { n, nameAt: l.nameAt, name: l.name, cells };
}

/** The bytes from n × n cells, or null when they make no sense at this size. */
export function decipher(n: number, cells: ArrayLike<number>): Uint8Array | null {
  for (const share of SPARES) {
    const data = decipherAs(layout(n, share), n, cells);
    if (data) return data;
  }
  return null;
}

function decipherAs(l: Layout, n: number, cells: ArrayLike<number>): Uint8Array | null {
  const parts = l.blocks.map((size) => new Uint8Array(size));
  let k = 0;
  for (let i = 0; i < l.blocks[0]; i++)
    for (const p of parts) {
      if (i >= p.length) continue;
      let v = 0;
      for (let b = 0; b < 8; b++) v = v * 2 + (cells[l.order[k++]] ? 1 : 0);
      p[i] = v;
    }
  const plain = new Uint8Array(l.room);
  let at = 0;
  for (const p of parts) {
    const good = repair(p, l.spare);
    if (!good) return null;
    plain.set(good, at);
    at += good.length;
  }
  const mix = mixer(n);
  for (let i = 0; i < plain.length; i++) plain[i] ^= mix();
  const size = plain[0] * 256 + plain[1];
  if (size > l.room - 4) return null;
  const data = plain.slice(2, 2 + size);
  return check(data) === plain[2 + size] * 256 + plain[3 + size] ? data : null;
}

/** True for the cells that carry something: not the ones under the name. */
export function carries(n: number, x: number, y: number): boolean {
  const l = layout(n);
  return x < l.nameAt || y < l.nameAt || x >= l.nameAt + l.name || y >= l.nameAt + l.name;
}
