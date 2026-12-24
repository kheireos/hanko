// Materials and small furniture shared by every place. Lengths are metres.
import { noise, fbm, hash, hex, smooth } from './trace.mjs';
export { Scene, noise, fbm, hash, hex, smooth } from './trace.mjs';
export const lin = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const set = (M, c, k = 1) => { M.r = c[0] * k; M.g = c[1] * k; M.b = c[2] * k; };
/** Sawn boards: grain runs along the longest side, every board is its own piece of tree. */
export const wood = (a, b, o = {}) => {
  a = hex(a); b = hex(b); const { sp = .05, gl = .1, sc = 1, vary = .3 } = o;
  return (h, M, p) => {
    const H = p.h; let u, v, w;
    if (H[0] >= H[1] && H[0] >= H[2]) { u = h.lx; v = h.ly; w = h.lz; } else if (H[1] >= H[2]) { u = h.ly; v = h.lx; w = h.lz; } else { u = h.lz; v = h.ly; w = h.lx; }
    const s = (p.sd ?? p.g) * 3.17; const wob = noise(u * .5 * sc + s, v * 1.6 * sc, w * 1.6 * sc) * 2.2;
    const ring = .5 + .5 * Math.sin((v + w) * 34 * sc + wob * 5 + noise(u * .8 * sc + s, v * 6 * sc, s) * 3);
    const fine = noise(u * 4 * sc, v * 95 * sc, w * 95 * sc + s), pore = noise(u * 14 * sc + s, v * 190 * sc, w * 190 * sc);
    const t = Math.min(1, Math.max(0, .28 + ring * .3 + fine * .24 + (hash(p.sd ?? p.g, 3, 1) - .5) * vary)); set(M, lin(a, b, t), pore > .8 ? .9 : 1); M.sp = sp; M.gl = gl;
  };
};
export const plain = (c, sp = 0, gl = .2) => { c = hex(c); return (h, M) => { set(M, c); M.sp = sp; M.gl = gl; }; };
export const OAK = wood('#bd9b70', '#dcc096'), PALE = wood('#cfb189', '#ecd6b0', { vary: .22 }), TRIM = wood('#8d6844', '#b48d62', { sp: .08, gl: .06 }), DARK = wood('#64462f', '#86633f'), TOP = wood('#cda878', '#efd4a8', { sp: .12, gl: .05, vary: .1 });
export const plaster = (h, M) => { const n = fbm(h.x * 1.4, h.y * 1.4, h.z * 1.4, 4); set(M, lin(hex('#cfc6b3'), hex('#e6decd'), n)); };
export const white = plain('#e4dfd3'), steel = plain('#9a9ea3', .35, .15), black = plain('#20242e', .03, .2), leather = (h, M) => { const n = fbm(h.x * 9, h.y * 9, h.z * 9, 3); set(M, lin(hex('#2a3350'), hex('#48567c'), n)); M.sp = .09; M.gl = .3; };
export const carpet = (h, M) => { const q = noise(h.x * 130, 1, h.z * 130) * .22 + fbm(h.x * 1.3, 3, h.z * 1.3, 4) * .78; let c = lin(hex('#4a5672'), hex('#6d7c99'), q); const tx = Math.abs(h.x / .5 - Math.round(h.x / .5)), tz = Math.abs(h.z / .5 - Math.round(h.z / .5)); if (Math.min(tx, tz) < .012) c = lin(c, hex('#2f3a4e'), .4); set(M, c); };
export const seat = (h, M) => { const n = fbm(h.x * 7, h.y * 7, h.z * 7, 3); set(M, lin(hex('#4a5f86'), hex('#6a80a8'), n)); };
export const lamp = (e) => (h, M) => { set(M, [.8, .8, .78]); M.er = 1 * e; M.eg = .94 * e; M.eb = .82 * e; };
export const cloth = (h, M) => { const a = Math.sin(h.lx * 60) + Math.cos(h.ly * 60 + Math.sin(h.lz * 40)); set(M, lin(hex('#4a2f5e'), hex(a > 1.15 ? '#b99bc6' : '#6b4a82'), a > 1.15 ? .8 : noise(h.lx * 20, h.ly * 20, h.lz * 20))); };
export const PAP = plain('#eee7d8'), COVERS = [plain('#d8cdb4'), plain('#8fa3b8'), plain('#e3dccb'), plain('#c9a98a'), plain('#a9b8a4')];

export function bundle(S, x, y, z, k = 1) { // a wrapping cloth tied round a stack of files
  const g = S.group(), o = { g }; S.box(x, y + .06 * k, z, .088 * k, .06 * k, .108 * k, cloth, { g, ry: .1 }); S.ell(x, y + .105 * k, z, .098 * k, .05 * k, .118 * k, cloth, { g, ry: .1 });
  for (const q of [-1, 1]) { S.ell(x + .02 * k, y + .15 * k, z + q * .058 * k, .024 * k, .021 * k, .062 * k, cloth, { rx: q * -.55 }); S.ell(x + .05 * k, y + .135 * k, z + q * .05 * k, .02 * k, .013 * k, .058 * k, cloth, { rx: q * .45 }); }
  S.ell(x + .025 * k, y + .152 * k, z, .026 * k, .022 * k, .022 * k, cloth);
}
export function papers(S, x, y, z, k, sd, w = 1) { for (let i = 0; i < k; i++) S.box(x + (hash(i, sd, 2) - .5) * .02, y + .006 + i * .012, z + (hash(i, sd, 3) - .5) * .02, w * .148, .0055, w * .148, i % 3 === 1 ? COVERS[(sd + i) % 5] : PAP, { ry: (hash(i, sd, 4) - .5) * .3 }); }
export function highChair(S, x, z, y0, k) { const y = y0 + .48; S.box(x, y + .52 * k, z + .24, .29, .56 * k, .035, TRIM); for (let i = 0; i < 4; i++) S.box(x, y + .14 + i * .27 * k, z + .19, .245, .125 * k, .035, leather); S.box(x, y + 1.09 * k, z + .24, .31, .022, .05, TRIM); S.box(x, y, z, .28, .05, .26, leather); for (const q of [-1, 1]) { S.box(x + q * .31, y + .22, z, .028, .025, .24, TRIM); S.box(x + q * .31, y + .1, z - .16, .02, .12, .02, TRIM); } S.box(x, y - .25, z, .04, .22, .04, black); }
export function lowChair(S, x, z, y0) { const y = y0 + .45; S.box(x, y + .32, z + .22, .23, .2, .03, leather); S.box(x, y, z, .24, .04, .23, leather); S.box(x, y - .22, z, .035, .2, .035, black); }
export function sideChair(S, x, z, s) { const y = .45; S.box(x + s * .22, y + .42, z, .035, .32, .25, leather); S.box(x + s * .25, y + .42, z, .02, .35, .275, TRIM); S.box(x, y, z, .23, .045, .25, leather); S.box(x, y - .22, z, .035, .2, .035, black); }
export function mic(S, x, y, z) { S.box(x, y + .012, z, .05, .012, .04, black); for (let i = 0; i < 30; i++) { const a = i / 30; S.box(x + a * a * .05, y + .02 + a * .2, z, .006, .005, .006, black, { g: 9410 }); } S.cyl(x + .053, y + .245, z, .014, .028, black, { tp: .9 }); }
/** Ten o'clock, facing +z: the clock over the public seats. */
export function clock(S, x, y, z) { for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; S.box(x + Math.cos(a) * .19, y + Math.sin(a) * .19, z + .03, .014, .014, .03, TRIM, { rz: a, g: 9500 }); } S.ell(x, y, z + .012, .184, .184, .01, plain('#f2eee2'), { g: 9501 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; S.box(x + Math.sin(a) * .15, y + Math.cos(a) * .15, z + .024, .004, .011, .003, black, { rz: a }); } S.box(x + .042, y + .024, z + .03, .009, .052, .003, black, { rz: Math.PI / 3 }); S.box(x, y + .068, z + .03, .006, .078, .003, black); }

/** A level camera: yaw in degrees turns it left, horizon is how far down the frame eye level sits. */
export function camera(x, y, z, yaw, tan, horizon) {
  const a = yaw * Math.PI / 180, h = tan * 2 * (+(process.env.H || 1760)) / 1080;
  return { p: [x, y, z], R: [Math.cos(a), 0, Math.sin(a)], U: [0, 1, 0], F: [-Math.sin(a), 0, Math.cos(a)], tan, top: horizon * h, bot: (horizon - 1) * h };
}
/** The look every place shares; each scene then sets its own light. */
export function look(S, o = {}) { Object.assign(S, { bounces: 4, kuwa: 1.7, kmix: .7, ink: [.30, .19, .12], inkA: .58, inkD: 5, exposure: 1.1, sat: 1.02, shadow: [.02, .008, .06], bloomT: .86, b1: .22, b2: .4, vig: .38, grain: .018, fgBlur: .9, fogMax: 11, fogC: [1, .93, .8] }, o); }
export const sunAt = (d, c, s = .022) => { const l = Math.hypot(...d); return { d: d.map((v) => v / l), c, s }; };
/** Polished stone in square slabs. */
export const stone = (a, b, tile = .9, sp = .1, gl = .035) => { a = hex(a); b = hex(b); return (h, M) => { const u = h.x / tile, v = h.z / tile, s = hash(Math.floor(u), 3, Math.floor(v)); const n = fbm(h.x * 2.4 + s * 9, 2, h.z * 2.4, 5), k = noise(h.x * 55, 1, h.z * 55); const joint = Math.min(Math.abs(u - Math.round(u)), Math.abs(v - Math.round(v))) * tile < .004; set(M, lin(a, b, Math.min(1, n * .85 + s * .18 + (k - .5) * .12)), joint ? .72 : 1); M.sp = sp; M.gl = gl; }; };
/** A city wall across the street: rows of windows, pale with distance. */
export const facade = (wall, glass, w = 3, hgt = 3.4) => { wall = hex(wall); glass = hex(glass); return (h, M, p) => { const u = (Math.abs(h.lnx) > .5 ? h.z : h.x) / w, v = h.y / hgt; const fu = u - Math.floor(u), fv = v - Math.floor(v); const win = fu > .14 && fu < .86 && fv > .3 && fv < .82; const q = hash(Math.floor(u), Math.floor(v), p.g); set(M, win ? lin(glass, [.75, .8, .85], q * .5) : wall, 1); }; };
/** A drinks machine: face towards -z. */
export function vending(S, x, z, body, o = {}) {
  const w = .5, d = .36, hh = .915, g = S.group(), night = o.glow ?? 1; S.box(x, hh, z, w, hh, d, plain(body, .12, .08), { g }); S.box(x, .06, z - d - .004, w - .03, .05, .01, black);
  const y0 = 1.28, f = z - d; S.box(x, y0, f - .004, w - .06, .43, .006, (h, M) => { set(M, hex('#eaf1f4')); const e = .75 * night; M.er = .86 * e; M.eg = .95 * e; M.eb = 1.0 * e; }); S.lights.push({ c: [x, y0, f - .09], u: [w - .1, 0, 0], v: [0, .4, 0], n: [0, 0, -1], e: [1.6 * night, 1.8 * night, 2.0 * night], min: .1 });
  const cans = ['#d9dde0', '#3f6ea8', '#4f8a5b', '#d8a64a', '#7a4a34', '#8f7bb5', '#e6e2d4', '#2f3f63', '#c98f5e'];
  for (let r = 0; r < 3; r++) { const y = y0 - .36 + r * .275; S.box(x, y - .008, f - .035, w - .07, .006, .03, plain('#c9ced2', .1)); for (let i = 0; i < 9; i++) { const c = plain(cans[(i * 5 + r * 4 + (i >> 1)) % 9], .15, .1); S.cyl(x - .375 + i * .094, y + (r ? .062 : .08), f - .034, .028, r ? .06 : .078, c); S.box(x - .375 + i * .094, y - .03, f - .042, .03, .009, .006, plain(i % 4 === 2 ? '#7fa8c4' : '#dfe6ea')); } }
  S.box(x + .3, .74, f - .006, .1, .085, .008, plain('#b8bfc4', .2)); S.box(x + .3, .765, f - .016, .05, .006, .004, black); S.box(x - .1, .3, f - .006, .3, .11, .008, plain('#39424f', .15, .08)); S.box(x - .1, .3, f - .018, .27, .085, .004, plain('#59656f', .25, .05)); S.box(x, .56, f - .006, w - .06, .015, .005, plain('#c3ccd2', .15));
}
/** A long waiting-room bench with its back towards +z; turn swings it round (radians). */
export function waitBench(S, x, z, len, turn = 0) {
  const c = Math.cos(turn), s = Math.sin(turn); const put = (u, y, v, a, b, d, m) => S.box(x + u * c - v * s, y, z + u * s + v * c, a, b, d, m, { ry: turn });
  const n = Math.max(1, Math.round(len / .62)), w = len / n; for (let i = 0; i < n; i++) { const u = -len / 2 + w * (i + .5); put(u, .43, 0, w / 2 - .012, .045, .235, seat); put(u, .69, .235, w / 2 - .012, .17, .035, seat); }
  put(0, .365, 0, len / 2, .025, .22, OAK); put(0, .875, .245, len / 2 + .02, .02, .04, TOP); for (const q of [-1, 1]) { put(q * (len / 2 - .08), .18, 0, .03, .18, .2, TRIM); put(q * (len / 2 + .02), .6, .03, .022, .02, .24, TOP); put(q * (len / 2 + .02), .3, .03, .02, .3, .03, TRIM); }
}
/** A wall clock showing any hour, facing -z. */
export function wallClock(S, x, y, z, hour, r = .19) {
  const g = S.group(); for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; S.box(x + Math.cos(a) * r, y + Math.sin(a) * r, z - .03, .014, .014, .03, TRIM, { rz: a, g }); }
  S.cyl(x, y, z, .001, .001, white); S.ell(x, y, z - .012, r * .97, r * .97, .01, plain('#f2eee2'));
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; S.box(x + Math.sin(a) * r * .8, y + Math.cos(a) * r * .8, z - .024, .004, r * .06, .003, black, { rz: a }); }
  const hand = (t, l, w) => S.box(x + Math.sin(t) * l * .5, y + Math.cos(t) * l * .5, z - .03, w, l * .55, .003, black, { rz: t }); hand(hour / 12 * Math.PI * 2, r * .5, .009); hand((hour % 1) * Math.PI * 2, r * .76, .006);
}
/** One leaf of a plant; i picks its own shade between a and b. */
export const leaf = (i, a = '#3e6b4f', b = '#7ba06c') => { a = hex(a); b = hex(b); return (h, M) => { set(M, lin(a, b, hash(i, 9, 1) * .6 + fbm(h.x * 8, h.y * 8, h.z * 8, 2) * .4)); M.sp = .05; M.gl = .3; }; };

/** Rows of windows after dark; `on` is the share that are lit. */
export const lit = (wall, on, w, hh) => { wall = hex(wall); return (h, M, p) => { const u = (Math.abs(h.lnx) > .5 ? h.z : h.x) / w, v = h.y / hh, fu = u - Math.floor(u), fv = v - Math.floor(v), q = hash(Math.floor(u), Math.floor(v), p.g * 7); set(M, wall); if (Math.abs(h.lny) < .5 && fu > .18 && fu < .82 && fv > .3 && fv < .8) { if (q > 1 - on) { const warm = hash(Math.floor(u), Math.floor(v), 77) > .35, e = .5 + q * .6; M.er = e * (warm ? 1.0 : .7); M.eg = e * (warm ? .74 : .86); M.eb = e * (warm ? .42 : 1.0); } else set(M, wall, .6); } }; };
/** A round stick from a to b: branches, ropes, handrails. */
export function limb(S, a, b, r, mat, o = {}) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d) || 1e-6, Y = d.map((v) => v / L), t = Math.abs(Y[1]) < .9 ? [0, 1, 0] : [1, 0, 0]; let X = [t[1] * Y[2] - t[2] * Y[1], t[2] * Y[0] - t[0] * Y[2], t[0] * Y[1] - t[1] * Y[0]]; const l = Math.hypot(...X); X = X.map((v) => v / l); const Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
  const q = S.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, r, L / 2 * (o.box ? 1 : 1.12), r, mat, o); if (!o.box) q.k = 3; q.m = [...X, ...Y, ...Z]; return q;
}
/** The foot of a tree: wide where it meets the ground, narrower up to the first fork, with a few roots. */
function trunk(S, a, b, r, mat, g) {
  const N = 26, R = (t) => r * (1.02 - .3 * t + .62 * Math.exp(-t * 11)), at = (t) => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t + (i === 0 ? Math.sin(t * 5.2) * r * .28 * t : 0));
  for (let i = 0; i < N; i++) { const p = at((i + .5) / N), r0 = R(i / N), r1 = R((i + 1) / N); S.cyl(...p, r0, (b[1] - a[1]) / N / 2 * 1.01, mat, { g, tp: r1 / r0 }); }
  S.sphere(...at(1), R(1) * 1.04, mat, { g });
  for (let i = 0; i < 5; i++) { const u = i * 1.257 + .5, L = r * (2.3 + hash(i, 3, 9)); limb(S, [a[0] + Math.cos(u) * r * .7, a[1] + r * .75, a[2] + Math.sin(u) * r * .7], [a[0] + Math.cos(u) * L, a[1] - r * .12, a[2] + Math.sin(u) * L], r * .34, mat, { g }); }
}
/** A bare winter tree. droop > 0 bends the ends down like a willow. Returns the twig ends, to hang leaves on. */
export function bareTree(S, x, y, z, hgt, seed, mat, o = {}) {
  const g = S.group(), tips = [], top = o.levels ?? 5; let n = 0; const grow = (p, d, L, r, lv) => { const e = [p[0] + d[0] * L, p[1] + d[1] * L, p[2] + d[2] * L]; if (lv === top) trunk(S, p, e, r, mat, g); else limb(S, p, e, r, mat, { g }); if (lv <= 1) tips.push(e); if (lv <= 0) return; const k = lv > 3 ? 2 : 3; for (let i = 0; i < k; i++) { const a = hash(n++, seed, 1) * 6.283, s = (o.spread ?? .55) + hash(n, seed, 2) * .3; let v = [d[0] + Math.cos(a) * s, d[1] * .9 + .12 - (o.droop || 0) * (5 - lv) * .25, d[2] + Math.sin(a) * s]; const l = Math.hypot(...v); v = v.map((c) => c / l); grow(e, v, L * (.66 + hash(n, seed, 3) * .18), r * .62, lv - 1); } };
  grow([x, y, z], [(hash(seed, 1, 1) - .5) * .2, 1, 0], hgt * .32, hgt * .022, top);
  return tips;
}
/** Still, dark water: mostly what it reflects. */
export const water = (deep, sp = .32, rough = .05, ripple = .035) => { deep = hex(deep); return (h, M) => { const a = fbm(h.x * 2.2, 1, h.z * 7, 3) - .45, b = fbm(h.x * 2.2 + 30, 2, h.z * 7, 3) - .45; const l = Math.hypot(a * ripple, 1, b * ripple * 2.4); M.nx = a * ripple / l; M.ny = 1 / l; M.nz = b * ripple * 2.4 / l; set(M, deep); M.sp = sp; M.gl = rough; }; };
/** A roof slope: rows of tiles running down it (its long side is x). */
export const tiles = (a, b, w = .26) => { a = hex(a); b = hex(b); return (h, M) => { const u = h.lx / w, v = h.lz / (w * 1.1), fu = u - Math.floor(u), q = hash(Math.floor(u), Math.floor(v), 3); const edge = v - Math.floor(v) < .09; set(M, lin(a, b, Math.sin(fu * Math.PI) * .7 + q * .3), edge ? .6 : 1); M.sp = .05; M.gl = .2; }; };
