// Reed–Solomon codes over GF(256): spare bytes that let a scratched or smudged seal be read whole.
// `spare` extra bytes put right spare / 2 damaged ones, wherever they are.

const EXP = new Uint8Array(512);
const LOG = new Uint8Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = EXP[i + 255] = x;
  LOG[x] = i;
  x = (x << 1) ^ (x & 128 ? 0x11d : 0);
}
const mul = (a: number, b: number) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
const div = (a: number, b: number) => (a ? EXP[LOG[a] + 255 - LOG[b]] : 0);
/** Polynomials, highest power first. */
const evaluate = (p: ArrayLike<number>, x: number) => {
  let y = 0;
  for (let i = 0; i < p.length; i++) y = mul(y, x) ^ p[i];
  return y;
};

const generators = new Map<number, number[]>();
function generator(spare: number): number[] {
  let g: number[] = generators.get(spare) ?? [];
  if (!g.length) {
    g = [1];
    for (let i = 0; i < spare; i++) {
      const next: number[] = [...g, 0];
      for (let j = 0; j < g.length; j++) next[j + 1] ^= mul(g[j], EXP[i]);
      g = next;
    }
    generators.set(spare, g);
  }
  return g;
}

/** The data with its spare bytes after it. At most 255 bytes in all. */
export function protect(data: Uint8Array, spare: number): Uint8Array {
  const g = generator(spare);
  const out = new Uint8Array(data.length + spare);
  out.set(data);
  for (let i = 0; i < data.length; i++) {
    const c = out[i];
    if (c) for (let j = 1; j < g.length; j++) out[i + j] ^= mul(g[j], c);
  }
  out.set(data);
  return out;
}

/** The data put right, or null when too much of it is damaged. */
export function repair(block: Uint8Array, spare: number): Uint8Array | null {
  const msg = Uint8Array.from(block);
  const syndromes = Array.from({ length: spare }, (_, i) => evaluate(msg, EXP[i]));
  if (syndromes.every((s) => !s)) return msg.subarray(0, msg.length - spare);
  // Berlekamp–Massey: the polynomial whose roots say where the damage is (lowest power first here).
  let loc = [1];
  let old = [1];
  let size = 0;
  let gap = 1;
  let b = 1;
  for (let n = 0; n < spare; n++) {
    let d = syndromes[n];
    for (let i = 1; i <= size; i++) d ^= mul(loc[i] ?? 0, syndromes[n - i]);
    if (!d) {
      gap++;
      continue;
    }
    const before = loc;
    const k = div(d, b);
    loc = Array.from({ length: Math.max(loc.length, old.length + gap) }, (_, i) => (loc[i] ?? 0) ^ (i >= gap ? mul(k, old[i - gap] ?? 0) : 0));
    if (2 * size <= n) {
      size = n + 1 - size;
      old = before;
      b = d;
      gap = 1;
    } else gap++;
  }
  if (size * 2 > spare) return null;
  const places: number[] = [];
  for (let i = 0; i < msg.length; i++) {
    let y = 0;
    for (let j = 0; j < loc.length; j++) y ^= mul(loc[j], EXP[(255 - (i % 255)) * j % 255]);
    if (!y) places.push(i); // power of x, counted from the end
  }
  if (places.length !== size) return null;
  // Forney: how much each damaged byte is off by.
  const omega = Array.from({ length: spare }, (_, i) => {
    let s = 0;
    for (let j = 0; j <= i; j++) s ^= mul(loc[j] ?? 0, syndromes[i - j]);
    return s;
  });
  for (const p of places) {
    const inv = EXP[(255 - p) % 255];
    let top = 0;
    let bottom = 0;
    for (let i = 0; i < spare; i++) top ^= mul(omega[i], EXP[(LOG[inv] * i) % 255]);
    for (let i = 1; i < loc.length; i += 2) bottom ^= mul(loc[i], EXP[(LOG[inv] * (i - 1)) % 255]);
    if (!bottom) return null;
    msg[msg.length - 1 - p] ^= mul(div(top, bottom), EXP[p % 255]);
  }
  for (let i = 0; i < spare; i++) if (evaluate(msg, EXP[i])) return null;
  return msg.subarray(0, msg.length - spare);
}
