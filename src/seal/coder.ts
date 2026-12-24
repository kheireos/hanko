// Packs small, predictable things into very few bytes: an adaptive binary arithmetic coder. Every
// yes/no question has a name (its context), and the coder learns how it is usually answered.
// The same function writes and reads: it hands each value to the Io and uses what comes back, so
// the two directions can't drift apart. Only + - * / and floor are used, which give the same
// result on every phone; Math.exp and friends don't.

export interface Io {
  readonly writing: boolean;
  /** One yes/no answer in a context. */
  bit(ctx: string, v?: boolean | number): number;
}

class Model {
  private p = new Map<string, [p: number, n: number]>();
  at(ctx: string): [number, number] {
    let m = this.p.get(ctx);
    if (!m) this.p.set(ctx, (m = [0.5, 0]));
    return m;
  }
  static learn(m: [number, number], bit: number, limit = 40) {
    m[0] += (bit - m[0]) / (m[1] + 1.7);
    if (m[1] < limit) m[1]++;
  }
}

/** The chance of a 1, as a whole number that leaves both answers possible. */
const share = (p: number) => Math.max(48, Math.min(65488, Math.floor(p * 65536)));

const SLOTS = 1 << 18;
/** How many letters back each guess at the next one looks. */
const BACK = [0, 1, 2, 3, 4, 6];

/** Guesses the next bit of a text from the letters before it, the longer matches counting for more. */
class TextModel {
  private slots = BACK.map(() => 0);
  private hash = BACK.map(() => 0);
  constructor(private p = new Float64Array(SLOTS).fill(0.5), private n = new Uint8Array(SLOTS)) {}
  copy() {
    return new TextModel(this.p.slice(), this.n.slice());
  }
  /** Before each letter. */
  after(got: number[]) {
    BACK.forEach((k, i) => {
      let h = k + 1;
      for (let j = Math.max(0, got.length - k); j < got.length; j++) h = Math.imul(h ^ got[j], 0x5bd1e995) ^ (h >>> 13);
      this.hash[i] = h;
    });
  }
  guess(node: number): number {
    let sum = 0;
    let weight = 0;
    for (let i = 0; i < BACK.length; i++) {
      const h = Math.imul(this.hash[i] + node * 0x9e3779b1, 0x85ebca6b);
      const s = (this.slots[i] = ((h ^ (h >>> 15)) >>> 0) % SLOTS);
      const w = this.n[s] * this.n[s] * (1 + i * i * 6) + 0.02;
      sum += w * this.p[s];
      weight += w;
    }
    return sum / weight;
  }
  learn(bit: number) {
    for (const s of this.slots) {
      this.p[s] += (bit - this.p[s]) / (this.n[s] + 1.7);
      if (this.n[s] < 6) this.n[s]++;
    }
  }
  static read(sample: string) {
    const m = new TextModel();
    const got: number[] = [];
    for (const c of new TextEncoder().encode(sample)) {
      m.after(got);
      for (let node = 1, b = 7; b >= 0; b--) {
        const bit = (c >> b) & 1;
        m.guess(node);
        m.learn(bit);
        node = node * 2 + bit;
      }
      got.push(c);
    }
    return m;
  }
}
const primed = new Map<string, TextModel>();

abstract class Arithmetic implements Io {
  abstract readonly writing: boolean;
  protected lo = 0;
  protected hi = 0xffffffff;
  private model = new Model();
  private texts = new TextModel();

  /** Codes one bit, given the chance (out of 65536) that it is a 1. */
  protected abstract code(p: number, v: number): number;

  protected split = (p: number) => this.lo + Math.floor(((this.hi - this.lo) * p) / 65536);

  bit(ctx: string, v: boolean | number = 0): number {
    const m = this.model.at(ctx);
    const b = this.code(share(m[0]), v ? 1 : 0);
    Model.learn(m, b);
    return b;
  }

  /** One letter of a text, guessed from the ones before it. */
  letter(got: number[], v = 0): number {
    this.texts.after(got);
    let node = 1;
    for (let b = 7; b >= 0; b--) {
      const bit = this.code(share(this.texts.guess(node)), (v >> b) & 1);
      this.texts.learn(bit);
      node = node * 2 + bit;
    }
    return node - 256;
  }

  /** Starts with a sample already read: both sides know it, so it costs nothing. */
  prime(sample: string) {
    if (!primed.has(sample)) primed.set(sample, TextModel.read(sample));
    this.texts = primed.get(sample)!.copy();
  }
}

export class Writer extends Arithmetic {
  readonly writing = true;
  private out: number[] = [];
  protected code(p: number, v: number): number {
    const mid = this.split(p);
    if (v) this.hi = mid;
    else this.lo = mid + 1;
    while (((this.lo ^ this.hi) >>> 24) === 0) {
      this.out.push(this.hi >>> 24);
      this.lo = (this.lo << 8) >>> 0;
      this.hi = ((this.hi << 8) | 255) >>> 0;
    }
    return v;
  }
  /** How many bytes finish() would give now. */
  get size() {
    return this.out.length + 2;
  }
  finish(): Uint8Array {
    // Two bytes are enough to land between lo and hi; the reader takes zeros after the end.
    const top = Math.min(this.hi >>> 16, (this.lo >>> 16) + 1);
    return Uint8Array.from([...this.out, top >>> 8, top & 255]);
  }
}

export class Reader extends Arithmetic {
  readonly writing = false;
  private x = 0;
  private at = 0;
  constructor(private data: Uint8Array) {
    super();
    for (let i = 0; i < 4; i++) this.x = ((this.x << 8) | this.next()) >>> 0;
  }
  private next() {
    return this.data[this.at++] ?? 0;
  }
  /** True when far more was asked for than was ever written: the data is not what it seems. */
  get overrun() {
    return this.at > this.data.length + 8;
  }
  protected code(p: number): number {
    const mid = this.split(p);
    const v = this.x <= mid ? 1 : 0;
    if (v) this.hi = mid;
    else this.lo = mid + 1;
    while (((this.lo ^ this.hi) >>> 24) === 0) {
      this.lo = (this.lo << 8) >>> 0;
      this.hi = ((this.hi << 8) | 255) >>> 0;
      this.x = ((this.x << 8) | this.next()) >>> 0;
    }
    return v;
  }
}

// ------------------------------------------------------------ values

/** A number of at most `bits` bits. Its high bits steer the low ones. */
export function num(io: Io, ctx: string, bits: number, v = 0): number {
  if (io.writing && !(Number.isInteger(v) && v >= 0 && v < 2 ** bits)) throw new RangeError(`${ctx}: ${v} is not a ${bits}-bit number`);
  let n = 1;
  for (let i = bits - 1; i >= 0; i--) n = n * 2 + io.bit(`${ctx}/${bits > 8 && n >= 256 ? 'x' + i : n}`, Math.floor(v / 2 ** i) % 2);
  return n - 2 ** bits;
}

/** A number that is usually small, with no upper limit. */
export function small(io: Io, ctx: string, v = 0): number {
  let n = 0;
  while (io.bit(`${ctx}>${Math.min(n, 12)}`, n < v)) {
    n++;
    if (n > 4096) throw new RangeError(ctx);
    if (n === 12) return 12 + num(io, `${ctx}+`, 14, Math.max(0, v - 12));
  }
  return n;
}

export const flag = (io: Io, ctx: string, v?: boolean) => !!io.bit(ctx, v);

/** One of a list, or nothing. The place in the list is what is written, so a list may only ever grow at its end. */
export function pick(io: Io, ctx: string, list: readonly string[], v?: string | null): string | null {
  if (io.writing && v != null && !list.includes(v)) throw new RangeError(`${ctx}: "${v}" is not on the list`);
  if (!io.bit(`${ctx}?`, v != null)) return null;
  const bits = 10; // room to grow, at next to no cost: the unused high bits are always 0
  const i = num(io, ctx, bits, v == null ? 0 : list.indexOf(v));
  if (i >= list.length) throw new RangeError(`${ctx}: ${i} is past the end of the list`);
  return list[i];
}

export function picks(io: Io, ctx: string, list: readonly string[], v: readonly string[] = []): string[] {
  const n = small(io, `${ctx}#`, v.length);
  return Array.from({ length: n }, (_, i) => pick(io, ctx, list, v[i])!);
}

/** Any text, letter by letter. */
export function text(io: Io, v = ''): string {
  const data = io.writing ? new TextEncoder().encode(v + '\0') : null;
  const got: number[] = [];
  for (let i = 0; ; i++) {
    const c = (io as Arithmetic).letter(got, data?.[i]);
    if (c === 0) break;
    got.push(c);
    if (got.length > 8000 || (io instanceof Reader && io.overrun)) throw new RangeError('text runs on');
  }
  return new TextDecoder().decode(Uint8Array.from(got));
}
