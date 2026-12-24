// A food stall beside the water, after eleven at night in summer.
// CITY=tokyo: a ramen stall on a quiet canal in Fukagawa. CITY=osaka: a takoyaki stall across from the lights of the Dōtonbori river.
import { Scene, fbm, hash, hex, smooth, lin, set, plain, wood, steel, black, PAP, camera, look, limb, water, lit, tiles } from '../kit.mjs';

const W1 = wood('#6b4a31', '#936a47'), W2 = wood('#4f3626', '#71503a'), CT = wood('#a57546', '#cd9b65', { sp: .16, gl: .05, vary: .08 });
const SETTS = (h, M) => { const r = Math.floor(h.z / .24), u = h.x / .36 + (r % 2) * .5, v = h.z / .24, fu = Math.abs(u - Math.round(u)), fv = Math.abs(v - Math.round(v)), s = hash(Math.floor(u), r, 5), n = fbm(h.x * 6, 1, h.z * 6, 3); set(M, lin(hex('#4d5162'), hex('#717585'), n * .6 + s * .4), fu < .03 || fv < .045 ? .58 : 1); M.sp = .06; M.gl = .18; };
const WALLST = (h, M) => { const r = Math.floor(h.y / .3), u = h.z / .62 + (r % 2) * .5, s = hash(Math.floor(u), r, 8), gap = Math.abs(u - Math.round(u)) < .02 || Math.abs(h.y / .3 - Math.round(h.y / .3)) < .035; set(M, lin(hex('#50555f'), hex('#767a84'), fbm(h.x * 5, h.y * 5, h.z * 5, 3) * .6 + s * .4), gap ? .5 : 1); };
const glow = (c, e) => { c = hex(c); return (h, M) => { set(M, c, .6); M.er = c[0] * e; M.eg = c[1] * e; M.eb = c[2] * e; }; };

export function build() {
  const osaka = process.env.CITY === 'osaka', S = new Scene();
  look(S, { exposure: 1.16, sat: 1.03, ink: [.10, .10, .2], shadow: [.010, .012, .085], bloomT: .82, b1: .3, b2: .55, vig: .42, inkD: 6.5 });
  S.cam = camera(0, 1.52, 0, -3, .5, .39);
  S.sky = (x, y, z, o, first) => { const t = smooth(0, .7, y), w = Math.exp(-Math.max(0, y) * 7), c = smooth(.52, .78, fbm(x * 2 + 3, y * 7, 2, 5)) * smooth(.03, .16, y), k = first ? 1 : .9, g = osaka ? 1.5 : 1; o[0] = k * (.085 - .045 * t + .17 * w * g + .035 * c); o[1] = k * (.115 - .06 * t + .10 * w * g + .03 * c); o[2] = k * (.29 - .12 * t + .11 * w * g + .04 * c); };
  S.haze = { k: .008, s: 10, c: osaka ? [.34, .25, .42] : [.22, .23, .42] };
  // the path, its stone edge, a rail, the water and the far wall
  S.box(-4, -.1, 20, 5.6, .1, 24, SETTS, { g: 8000 }); S.box(1.62, -.04, 20, .14, .12, 24, plain('#83868f'), { g: 8001 }); S.box(1.74, -.8, 20, .06, .8, 24, WALLST, { g: 8002 });
  const RAIL = plain('#3c4654', .14, .15); for (let i = 0; i < 26; i++) S.cyl(1.62, .52, 1.4 + i * 1.5, .028, .46, RAIL); for (const y of [.5, .95]) S.box(1.62, y, 20, .022, .022, 24, RAIL, { g: 8003 });
  S.box(9, -1.35, 30, 7.4, .02, 42, water('#0b1122', .46, .03, .05), { g: 8004 }); S.box(11.4, -.7, 40, .1, .75, 40, WALLST, { g: 8005 }); S.box(19, -.05, 40, 7.6, .1, 40, plain('#4a4d5c'), { g: 8006 }); S.box(-2, -.12, 74, 40, .1, 30, plain('#3b3e4d'), { g: 8007 });
  if (osaka) { // tall shops shoulder to shoulder, their signs alight: colours and shapes, never words
    const C = ['#58c7e8', '#f2c14e', '#e98ab4', '#7ad39b', '#f4ead0', '#8f9cf0', '#f09a52']; let z = 13, i = 0;
    while (z < 74) { const d = 3 + hash(i, 1, 4) * 3, hh = 4.6 + hash(i, 2, 4) * 5.5; S.box(13.6, hh, z + d, 2, hh, d - .06, lit('#343652', .5, 1.35, 2.5), { g: 8100 + i }); for (let k = 0; k < 3; k++) { const sy = 1.6 + k * 2.7 + hash(i, k, 5) * .9, w = .5 + hash(i, k, 6) * (d - .8); if (sy + 1 > hh * 2) break; const c = C[(i * 3 + k * 2) % 7]; S.box(11.52, sy, z + d + (hash(i, k, 7) - .5) * (d - w), .07, .5 + hash(i, k, 8) * .55, w, glow(c, 1.15 + hash(i, k, 9) * .5), { ns: 1, g: 8200 + i * 3 + k }); if (k % 2) S.box(11.42, sy, z + d, .02, .14, w * .55, glow('#fff6de', 1.5), { ns: 1 }); } if (i % 2) S.box(11.3, hh + .4, z + .3, .3, hh * .5, .1, glow(C[(i + 4) % 7], .95), { ns: 1 }); S.lights.push({ c: [11.3, 3, z + d], u: [0, 0, d * .7], v: [0, 1.8, 0], n: [-1, 0, 0], e: hex(C[(i * 3) % 7]).map((v) => v * 2.2), min: .8 }); z += d * 2; i++; }
    S.box(5, 1.5, 38, 7, .22, 1.3, plain('#6b6a78'), { g: 8300 }); for (let k = 0; k < 15; k++) { S.box(-1.6 + k * .95, 2.05, 36.8, .05, .36, .05, plain('#4b4a58')); if (k % 3 === 1) S.sphere(-1.6 + k * .95, 2.75, 36.8, .17, glow('#ffe6ac', 1.7), { ns: 1 }); } S.box(5, 2.42, 36.8, 7, .05, .06, plain('#4b4a58'));
    for (const [x, zz, w, hh] of [[-7, 60, 5, 15], [2, 78, 5, 19], [11, 82, 4, 13], [-16, 66, 6, 12]]) S.box(x, hh, zz, w, hh, 4, lit('#2c3054', .42, 1.8, 2.9), { ns: 1 });
  } else { // low roofs, a few windows still awake, one small bridge
    for (let i = 0; i < 9; i++) { const z = 12 + i * 6.6, hh = 1.9 + hash(i, 2, 4) * 1.3; S.box(14.2, hh, z, 2.1, hh, 3.1, lit('#33364c', .22, 1.2, 2.1), { g: 8100 + i }); S.box(12.6, hh * 2 + .3, z, 1.35, .05, 3.3, tiles('#2a3349', '#465470'), { rz: -.42 }); S.box(14.2, hh * 2 + .85, z, .16, .08, 3.32, plain('#36415a')); }
    S.box(5.5, .72, 30, 7.4, .16, 1.0, W2, { g: 8300 }); for (let k = 0; k < 15; k++) S.box(-1.4 + k, 1.15, 29.1, .05, .36, .05, W2); S.box(5.5, 1.5, 29.1, 7.4, .05, .06, W2); for (const x of [2.5, 9.5]) { S.cyl(x, 2.0, 29.1, .04, .8, plain('#39424d')); S.sphere(x, 2.95, 29.1, .16, glow('#ffd894', 1.6), { ns: 1 }); }
    for (const [x, zz, w, hh] of [[-8, 58, 5, 8], [3, 80, 5, 9.5], [12, 88, 5, 7], [-18, 64, 7, 7]]) S.box(x, hh, zz, w, hh, 4, lit('#2b3054', .2, 1.9, 3), { ns: 1 });
  }
  // along the left, dark shop fronts with their shutters down
  for (let i = 0; i < 6; i++) { const z = 8.4 + i * 5.2, hh = 2.5 + hash(i, 3, 3) * .9; S.box(-5.4, hh, z, 1.9, hh, 2.55, lit('#373a4e', osaka ? .3 : .12, 1.3, 2.4), { g: 8400 + i }); S.box(-3.46, 1.2, z, .03, 1.1, 1.9, (h, M) => { set(M, hex('#565b6c'), Math.abs(Math.sin(h.y * 42)) < .25 ? .7 : 1); }); S.box(-3.1, 2.5, z, .5, .04, 2.2, tiles('#2d364d', '#4c5874'), { rz: -.2 }); }

  // the stall: a cart under a cloth roof, its long counter towards the path
  const x0 = -2.75, x1 = -1.02, z0 = 2.75, z1 = 5.75, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, hx = (x1 - x0) / 2, hz = (z1 - z0) / 2;
  const A = hex(osaka ? '#e2b04a' : '#2f4676'), B = hex(osaka ? '#f0e4c8' : '#dcd8ca');
  const CLOTH = (h, M) => { const u = (Math.abs(h.lnz) > .5 ? h.x : h.z) / .3; set(M, u - Math.floor(u) < .5 ? A : osaka ? B : lin(A, [0, 0, 0], .12)); const f = fbm(h.x * 7, h.y * 7, h.z * 7, 3); M.r *= .85 + f * .3; M.g *= .85 + f * .3; M.b *= .85 + f * .3; };
  const NOREN = (h, M) => { const mark = Math.abs(h.ly + .12) < .011; const c = lin(osaka ? hex('#7a4a22') : hex('#26365c'), osaka ? hex('#9a6531') : hex('#3b4f7e'), fbm(h.x * 6, h.y * 4, h.z * 6, 3)); set(M, mark ? hex('#e8dfc6') : c); };
  S.box(xm, 2.52, zm, hx + .3, .03, hz + .3, CLOTH, { rz: -.09, g: 8500 }); S.box(x1 + .27, 2.36, zm, .012, .085, hz + .3, CLOTH, { g: 8501 }); S.box(xm + .02, 2.44, z0 - .3, hx + .28, .085, .012, CLOTH, { rz: -.09, g: 8502 });
  for (const x of [x0, x1]) for (const z of [z0, z1]) S.box(x, 1.24, z, .035, 1.24, .035, W2); S.box(x1, 2.27, zm, .03, .03, hz, W2); S.box(xm, 2.3, z0, hx, .03, .03, W2);
  for (let i = 0; i < 9; i++) S.box(x1 + .05 + Math.sin(i * 1.7) * .012, 2.07, z0 + .19 + i * .329, .006, .185, .15, NOREN, { g: 8510 + i }); for (let i = 0; i < 5; i++) S.box(x0 + .19 + i * .34, 2.1, z0 - .05 + Math.sin(i * 1.3) * .012, .155, .175, .006, NOREN, { g: 8520 + i });
  // body and counter
  S.box(xm - .1, .5, zm, hx - .12, .42, hz - .04, W1, { g: 8530 }); for (let i = 0; i < 8; i++) S.box(x1 - .2, .5, z0 + .2 + i * .37, .012, .41, .012, W2); for (let i = 0; i < 5; i++) S.box(x0 + .2 + i * .33, .5, z0 + .03, .012, .41, .012, W2); S.box(x1 - .06, .98, zm, .26, .03, hz + .04, CT, { g: 8531 }); S.box(xm - .22, .95, zm, hx - .2, .03, hz, steel, { g: 8532 });
  for (const z of [z0 + .55, z1 - .55]) { for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; S.box(x1 - .16, .3 + Math.sin(a) * .27, z + Math.cos(a) * .27, .022, .03, .025, black, { rx: -a, g: 8540 }); } for (let i = 0; i < 6; i++) limb(S, [x1 - .16, .3, z], [x1 - .16, .3 + Math.sin(i * 1.047) * .26, z + Math.cos(i * 1.047) * .26], .01, W2, { g: 8541 }); }
  if (osaka) { // two iron plates of round dumplings, a tub of batter, wooden boats to serve them in
    for (const z of [z0 + .55, z0 + 1.55]) { S.box(xm + .12, 1.02, z, .33, .045, .4, plain('#2f3238', .2, .12)); for (let a = 0; a < 6; a++) for (let b = 0; b < 8; b++) if (hash(a, b, z) > .12) S.sphere(xm - .14 + a * .104, 1.075, z - .33 + b * .095, .042, (h, M) => { set(M, lin(hex('#a8662c'), hex('#e0ab5c'), fbm(h.x * 22, h.y * 22, h.z * 22, 3))); M.sp = .12; M.gl = .12; }); }
    S.cyl(xm + .1, 1.1, z0 + 2.35, .16, .12, plain('#dfe3e4', .25, .1)); S.cyl(xm + .1, 1.215, z0 + 2.35, .145, .006, plain('#efe2bd')); for (let i = 0; i < 4; i++) { const z = z0 + .5 + i * .62; S.box(x1 - .02, 1.03, z, .075, .014, .13, CT); if (i < 2) for (let k = 0; k < 6; k++) S.sphere(x1 - .055 + (k % 2) * .07, 1.075, z - .08 + (k >> 1) * .08, .036, plain('#c98a43', .12, .12)); } for (let i = 0; i < 3; i++) S.cyl(xm - .4, 1.09, z0 + .5 + i * .16, .04, .12, plain(['#5a3a22', '#e8ddb8', '#5d7a45'][i], .15));
  } else { // two tall pots, a stack of bowls, somebody's supper
    for (const z of [z0 + .6, z0 + 1.35]) { S.cyl(xm + .02, 1.2, z, .25, .22, plain('#9aa0a5', .35, .1)); S.cyl(xm + .02, 1.425, z, .26, .014, plain('#bcc2c6', .35, .1)); S.cyl(xm + .02, 1.415, z, .235, .006, plain('#c99a5a', .1)); } for (let j = 0; j < 3; j++) for (let k = 0; k < 6 - j; k++) S.cyl(xm + .1 - (j % 2) * .24, 1.01 + k * .045, z0 + 1.98 + j * .22, .07, .034, plain(['#e9e4d6', '#4e6a92', '#e9e4d6'][j], .12), { tp: 1.4 });
    for (const z of [z0 + .8, z0 + 1.9]) { S.cyl(x1 - .02, 1.055, z, .068, .042, plain('#4e6a92', .14), { tp: 1.5 }); S.cyl(x1 - .02, 1.09, z, .092, .004, plain('#b98546', .1)); S.box(x1 - .02, 1.105, z + .02, .1, .004, .005, W2, { ry: 1.2 }); S.cyl(x1 + .08, 1.05, z + .24, .03, .042, plain('#d5dcdf', .25)); }
  }
  for (let i = 0; i < 3; i++) { S.cyl(x1 - .04, 1.05, z0 + .28 + i * 1.1, .022, .045, plain('#8a6b48')); for (let k = 0; k < 6; k++) S.box(x1 - .04 + (hash(k, i, 1) - .5) * .022, 1.12, z0 + .28 + i * 1.1 + (hash(k, i, 2) - .5) * .022, .002, .05, .002, PAP, { rz: (hash(k, i, 3) - .5) * .25, g: 8560 }); }
  // stools on the path side
  for (let i = 0; i < 4; i++) { const z = z0 + .42 + i * .72, x = x1 + .42 + hash(i, 1, 1) * .05; S.cyl(x, .5, z, .15, .022, osaka ? plain('#c9973f', .08) : plain('#3a4f7c', .06)); for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2; limb(S, [x + Math.cos(a) * .1, .49, z + Math.sin(a) * .1], [x + Math.cos(a) * .16, 0, z + Math.sin(a) * .16], .012, plain('#8f959b', .3, .12), { g: 8570 + i }); } }
  // light: bare bulbs under the roof, paper lanterns at the corners
  for (const z of [z0 + .7, z1 - .7]) { S.sphere(xm + .35, 2.14, z, .055, glow('#ffe2a4', 3), { ns: 1, nl: 1 }); S.cyl(xm + .35, 2.25, z, .03, .05, black, { ns: 1 }); S.lights.push({ c: [xm + .35, 2.12, z], r: .08, e: [15, 10.6, 5.6], min: .12 }); }
  for (const [x, z] of [[x1 + .2, z0 - .2], [x1 + .22, z1 + .1]]) { S.ell(x, 1.98, z, .145, .2, .145, (h, M) => { set(M, hex('#f3dcae')); const rib = Math.abs(Math.sin(h.ly * 78)) < .16 ? .8 : 1, e = (1.05 + .2 * smooth(.16, -.1, h.ly)) * rib; M.er = e; M.eg = e * (osaka ? .66 : .74); M.eb = e * (osaka ? .30 : .40); }, { ns: 1, nl: 1 }); for (const y of [1.79, 2.17]) S.cyl(x, y, z, .06, .014, black, { ns: 1 }); S.box(x, 2.27, z, .004, .09, .004, black, { ns: 1 }); S.lights.push({ c: [x, 1.98, z], r: .12, e: [3.6, 2.5, 1.25], min: .15 }); }
  // one street lamp further along the rail
  S.cyl(1.42, 1.7, 6.3, .045, 1.7, RAIL); S.sphere(1.42, 3.5, 6.3, .15, glow('#ffe0a0', 2.2), { ns: 1, nl: 1 }); S.lights.push({ c: [1.42, 3.5, 6.3], r: .12, e: [13, 9.6, 5.2], min: .3 });
  return S;
}
