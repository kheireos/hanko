// The yard of a ski lodge in Hokkaido, half past three on a still, bitterly cold January afternoon.
// It has to read as a map: the broken office window (left), the packed path (middle), the buried cabin door (right).
import { Scene, noise, fbm, hash, hex, smooth, lin, set, plain, wood, black, camera, look, sunAt, limb, bareTree, tiles } from '../kit.mjs';

const LOG = wood('#5a4236', '#80604d', { vary: .35 }), TRIMW = wood('#8b7360', '#b39a82'), CAB = wood('#6b5648', '#957b67', { vary: .3 });
/** The path: down the middle, bending right to the cabin. */
const pathX = (z) => .1 + smooth(5, 13, z) * 1.35, pathW = (z) => .62;
const DOOR = [2.95, 12.9];
/** Boot prints: out from under the window, over the packed path (which takes none), across the powder, up the drift. */
const prints = []; { const way = [[-1.85, 7.2], [-1.1, 6.35], [.2, 6.5], [1.35, 7.5], [2.2, 9.6], [2.85, 12.4]]; let left = 0, n = 0; for (let i = 1; i < way.length; i++) { const [ax, az] = way[i - 1], [bx, bz] = way[i], L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L; let d = left; for (; d < L; d += .4) { const s = n++ % 2 ? .12 : -.12, x = ax + dx * d - dz * s, z = az + dz * d + dx * s; if (Math.abs(x - pathX(z)) > pathW(z) + .1) prints.push([x, z, dx, dz]); } left = d - L; } }
const bump = (x, z, cx, cz, a, c, y) => y * Math.exp(-(((x - cx) / a) ** 2 + ((z - cz) / c) ** 2));
/** Where Ban dug at seven in the morning: from the packed path through the drift to the door. */
const DUG = [[1.25, 10.7], [2.2, 11.5], [2.86, 13.6]];
const dug = (x, z) => { let m = 9; for (let i = 1; i < DUG.length; i++) { const [ax, az] = DUG[i - 1], [bx, bz] = DUG[i], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t)); } return m; };
/** The whole yard, carved: undulating powder, a shovelled trench, boot prints, a drift against the cabin door. */
const height = (x, z) => {
  let y = .36 + (fbm(x * .45, 1, z * .45, 4) - .45) * .5 + (fbm(x * 2.2, 4, z * 2.2, 3) - .45) * .07;
  y += bump(x, z, -3.6, 3.2, 1.6, 1.7, .4) + bump(x, z, 3.9, 4.2, 1.7, 2.0, .45) + bump(x, z, 5.4, 9, 2, 2.2, .35) + bump(x, z, -2.3, 12.5, 1.6, 2, .25);
  for (const [px, pz, dx, dz] of prints) { const a = x - px, b = z - pz; if (a * a + b * b > .12) continue; const u = (a * dx + b * dz) / .17, v = (-a * dz + b * dx) / .085, r = Math.hypot(u, v); y -= .17 * smooth(1.2, .8, r) - .03 * smooth(.35, .1, Math.abs(r - 1.3)); }
  const w = pathW(z) + (fbm(x * 1.3, 5, z * 1.3, 3) - .45) * .34, d = Math.abs(x - pathX(z)), lip = Math.exp(-(((d - w - .2) / .2) ** 2)) * (.1 + .12 * noise(z * 2.3, 3, x)); const in_ = smooth(w + .16, w - .08, d); y = (y + lip) * (1 - in_) + (.02 + (fbm(x * 3.2, 6, z * 3.2, 3) - .45) * .05) * in_;
  y += bump(x, z, DOOR[0] - .1, DOOR[1] + .35, 1.05, .75, 1.3) + bump(x, z, DOOR[0] + 1.1, DOOR[1] + .3, .9, .6, .7) + bump(x, z, DOOR[0] - 1.1, DOOR[1] + .2, .7, .7, .55); if (Math.hypot((x - DOOR[0]) / 2.1, (z - DOOR[1] + .5) / 1.5) < 1) y += Math.max(0, fbm(x * 3.6, 9, z * 3.6, 3) - .42) * .5;
  if (z > 9.8 && z < 14 && x > .6 && x < 4) { const e = dug(x, z), w = .34 + (noise(x * 4, 8, z * 4) - .5) * .12; y += Math.exp(-(((e - w - .22) / .16) ** 2)) * (.1 + .16 * noise(x * 6, 7, z * 6)) * smooth(11, 12, z); const k = smooth(w + .1, w - .06, e); y = y * (1 - k) + (.05 + (fbm(x * 5, 3, z * 5, 3) - .45) * .09) * k; }
  return y;
};
const SNOW = (h, M) => {
  const n = fbm(h.x * .9, 1, h.z * .9, 4), f = noise(h.x * 30, h.y * 30, h.z * 30), sp = hash(Math.floor(h.x * 110), Math.floor(h.z * 110), 4); let c = lin(hex('#d9e0ed'), hex('#f4f6fb'), n * .7 + f * .25), k = 1;
  const d = Math.abs(h.x - pathX(h.z)); if (h.y < .2 && h.z < 17) { const t = smooth(pathW(h.z) + .1, pathW(h.z) - .15, d); c = lin(c, lin(hex('#aebcd2'), hex('#c9d3e2'), fbm(h.x * 5, 2, h.z * 3, 4)), t); }
  if (sp > .9975) k = 1.18; const g = (noise(h.x * 40, 2, h.z * 40) - .5) * .16; const l = Math.hypot(h.nx + g, h.ny, h.nz + g); M.nx = (h.nx + g) / l; M.ny = h.ny / l; M.nz = (h.nz + g) / l; set(M, c, k); };
const ROOF = (h, M) => { SNOW(h, M); const k = .78 + .3 * smooth(-.2, .8, h.ny); M.r *= k * .94; M.g *= k * .97; M.b *= k; };
const PINE = (h, M) => { const n = fbm(h.x * 3, h.y * 5, h.z * 3, 4), s = smooth(.42, .6, n + h.ny * .22); set(M, lin(hex('#2c4450'), hex('#dfe7f2'), s)); };
const BIRCH = (h, M) => { const b = noise(h.x * 3, h.y * 16, h.z * 3) > .74; set(M, b ? hex('#4b4650') : lin(hex('#c9c6c8'), hex('#eeebe8'), noise(h.x * 9, h.y * 3, h.z * 9))); };

export function build() {
  const S = new Scene(); look(S, { exposure: .84, sat: 1.05, ink: [.16, .2, .36], inkA: .5, shadow: [.01, .02, .09], inkD: 8, bloomT: .92, b1: .22, b2: .4, vig: .32 });
  S.cam = camera(0, 2.45, 0, 0, .5, .325); S.sun = sunAt([.9, .17, .62], [3.5, 1.78, .98], .03);
  // sunset at Niseko is about 4:20 in the middle of January; the visit is at four
  S.sky = (x, y, z, o, first) => { const t = smooth(0, .5, y), w = Math.exp(-Math.max(0, y) * 5.5), g = Math.exp(-Math.max(0, y) * 13), c = smooth(.52, .72, fbm(x * 1.7 + 2, y * 8, 4, 5)) * smooth(.03, .15, y), k = first ? .92 : 1.05; o[0] = k * (.34 - .16 * t + .82 * w + .26 * g + .26 * c); o[1] = k * (.35 - .14 * t + .17 * w + .24 * g + .07 * c); o[2] = k * (.72 - .22 * t - .02 * w - .20 * g + .04 * c); };
  S.haze = { k: .0062, s: 12, c: [.92, .66, .76] };
  // ground: sculpted near us, plain and rolling beyond
  S.terrain(-7, 9, 1.2, 17.2, .035, height, SNOW, { g: 8000 }); S.box(0, -.45, 116, 160, .5, 99.2, SNOW, { g: 8000 }); for (const [x, z, a, b, c] of [[-7, 20, 6, .9, 4], [10, 21, 6, 1.1, 4], [1.5, 24, 5, .7, 4], [-16, 27, 8, 1.4, 4], [18, 28, 8, 1.6, 4]]) S.ell(x, 0, z, a, b, c, SNOW, { g: 8000 });
  // the lodge: log wall facing us at the left, deep eaves loaded with snow, the office window
  const LZ = 7.9, xr = -.98, wx = -1.95, wy = 1.62, ww = .5, wh = .46; const logs = 13; for (let i = 0; i < logs; i++) { const y = .14 + i * .27; if (y > wy - wh - .1 && y < wy + wh + .1) { S.box((-7 + wx - ww) / 2, y, LZ + .3, (wx - ww + 7) / 2, .13, .3, LOG, { sd: 20 + i }); S.box((wx + ww + xr) / 2, y, LZ + .3, (xr - wx - ww) / 2, .13, .3, LOG, { sd: 20 + i }); } else S.box((-7 + xr) / 2, y, LZ + .3, (xr + 7) / 2, .13, .3, LOG, { sd: 20 + i }); S.cyl(xr, y, LZ + .16, .001, .001, LOG); } S.box((-7 + wx - ww) / 2, 1.8, LZ + .3, (wx - ww + 7) / 2, 1.8, .2, plain('#3f2f28')); S.box((wx + ww + xr) / 2, 1.8, LZ + .3, (xr - wx - ww) / 2, 1.8, .2, plain('#3f2f28')); S.box(xr + .02, 1.85, LZ + .02, .09, 1.85, .09, TRIMW); S.box(xr - .1, 1.8, LZ + 3.5, .1, 1.8, 3.2, LOG);
  S.box(-4, 3.72, LZ - .15, 3.5, .09, .95, TRIMW); for (let i = 0; i < 24; i++) S.ell(-7.4 + i * .262, 3.94, LZ + .3, .62, .29 + hash(i, 2, 4) * .035, 1.36, ROOF, { g: 8020 }); for (let i = 0; i < 26; i++) { const x = -5.6 + i * .2, L = .1 + hash(i, 6, 1) * .3; S.cyl(x, 3.6 - L / 2, LZ - 1.04, .004, L / 2, plain('#cfe0f2', .35, .05), { tp: 5.5, g: 8021 }); }
  // that window: dark inside, a jagged hole, splinters lying on top of the snow below
  S.box(wx, wy, LZ + .5, ww, wh, .02, plain('#1c2233')); for (const q of [-1, 1]) { S.box(wx + q * ww, wy, LZ - .03, .05, wh + .06, .05, TRIMW); S.box(wx, wy + q * wh, LZ - .03, ww + .05, .05, .06, TRIMW); } S.box(wx, wy - wh - .06, LZ - .07, ww + .12, .03, .1, TRIMW); S.ell(wx, wy - wh - .02, LZ - .08, ww + .08, .035, .09, SNOW, { g: 8022 });
  const GL = (h, M) => { set(M, hex('#8fb0cc')); M.er = .16; M.eg = .26; M.eb = .4; M.sp = .25; M.gl = .04; }; for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2 + hash(i, 9, 9) * .3, X = Math.cos(a) * 1.25, Y = Math.sin(a) * 1.25, ex = Math.max(-1, Math.min(1, X)) * ww, ey = Math.max(-1, Math.min(1, Y)) * wh, r = .42 + hash(i, 3, 9) * .4; limb(S, [wx + ex, wy + ey, LZ + .02], [wx + ex * r, wy + ey * r, LZ + .02], .1 + hash(i, 4, 9) * .06, GL, { g: 8030 }).h[2] = .006; }
  for (let i = 0; i < 46; i++) { const x = wx - .75 + hash(i, 1, 5) * 1.6, z = LZ - .35 - hash(i, 2, 5) * 1.15, y = height(x, z) + .012 + hash(i, 7, 5) * .02; S.box(x, y, z, .02 + hash(i, 3, 5) * .06, .004, .014 + hash(i, 4, 5) * .045, GL, { ry: hash(i, 5, 5) * 6, rz: (hash(i, 6, 5) - .5) * .7, rx: (hash(i, 8, 5) - .5) * .6 }); }
  S.box(-3.7, 1.75, LZ - .03, .55, .55, .03, (h, M) => { set(M, [.4, .3, .2]); const e = 1.05 * (.8 + .3 * fbm(h.x * 3, h.y * 3, 1, 3)); M.er = e; M.eg = e * .7; M.eb = e * .36; }, { nl: 1 }); for (const q of [-1, 0, 1]) S.box(-3.7 + q * .55, 1.75, LZ - .07, .035, .6, .03, TRIMW); for (const q of [-1, 0, 1]) S.box(-3.7, 1.75 + q * .56, LZ - .07, .58, .035, .03, TRIMW); S.lights.push({ c: [-3.7, 1.75, LZ - .2], u: [.5, 0, 0], v: [0, .5, 0], n: [0, -.2, -1], e: [2.6, 1.7, .8], min: .3 });
  // the cabin: one side of its roof has let go, and the snow is piled against the door
  const cx = 3.55, cz = 13.6; S.box(cx, 1.1, cz + 1.5, 1.95, 1.1, 1.5, CAB, { g: 8040 }); for (let i = 0; i < 9; i++) S.box(cx, .13 + i * .245, cz - .01, 1.97, .112, .03, CAB, { sd: 60 + i }); S.box(DOOR[0], .98, cz - .06, .42, .98, .03, plain('#54657c')); for (const q of [-.45, .45]) S.box(DOOR[0] + q, 1.0, cz - .08, .05, 1.02, .04, TRIMW); S.box(DOOR[0], 2.0, cz - .08, .5, .05, .04, TRIMW); S.box(4.5, 1.32, cz - .06, .36, .32, .03, plain('#2b3850', .3, .05)); for (const q of [-1, 0, 1]) { S.box(4.5 + q * .36, 1.32, cz - .09, .03, .35, .02, TRIMW); S.box(4.5, 1.32 + q * .33, cz - .09, .39, .03, .02, TRIMW); }
  S.box(cx, 2.66, cz + .5, 2.3, .06, 1.25, tiles('#46566e', '#6a7a92', .3), { rx: -.48 }); S.box(cx, 3.12, cz + 1.9, 2.32, .26, .7, SNOW, { g: 8041 }); S.ell(cx, 3.2, cz + 1.62, 2.36, .3, .62, SNOW, { g: 8041 }); S.box(cx + 1.3, 3.5, cz + 1.9, .16, .5, .16, plain('#5f6470')); S.ell(cx + 1.3, 4.02, cz + 1.9, .2, .09, .2, SNOW, { g: 8042 });
  for (let i = 0; i < 16; i++) { const x = 1.6 + hash(i, 1, 8) * 2.9, z = cz - 2.5 - hash(i, 2, 8) * .7; S.ell(x, height(x, z) + .03, z, .05 + hash(i, 3, 8) * .1, .05 + hash(i, 4, 8) * .07, .05 + hash(i, 5, 8) * .1, SNOW, { g: 8000 }); }
  // wood behind: snow-loaded firs, two birches, a volcano far away
  for (let i = 0; i < 46; i++) { const x = -26 + i * 1.18 + hash(i, 1, 6) * .9, z = 27 + hash(i, 2, 6) * 13, H = 3.4 + hash(i, 3, 6) * 3.6; if (Math.abs(x + .4) < 1.8 && i % 2) continue; const g = S.group(); for (let k = 0; k < 4; k++) S.cyl(x, H * (.2 + k * .22), z, H * (.21 - k * .045), H * .15, PINE, { tp: .22, g }); }
  bareTree(S, 4.15, 0, 8.6, 6.4, 11, BIRCH, { levels: 5, spread: .34 }); bareTree(S, 7.4, 0, 16, 7.6, 23, BIRCH, { levels: 5, spread: .36 }); bareTree(S, -.35, 0, 21, 6.5, 31, BIRCH, { levels: 4, spread: .36 });
  S.cyl(-60, 44, 420, 190, 52, (h, M) => { const a = Math.atan2(h.lx, h.lz), n = fbm(a * 30, h.ly * .06, 1, 4), t = smooth(-30, 30, h.ly) * .4 + .5; set(M, lin(hex('#8fa0c4'), hex('#eef2fa'), smooth(.32, .6, n * .7 + t * .35))); }, { tp: .13, ns: 1 });
  return S;
}
