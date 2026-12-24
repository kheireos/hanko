// A police station visiting room. The background is the far side of the glass; LAYER=fg is the glass itself,
// with its speaking holes, its reflections and our half of the counter.
import { Scene, noise, fbm, hash, hex, smooth, lin, set, plain, steel, black, lamp, stone, camera, look } from '../kit.mjs';

const paint = (a, b) => { a = hex(a); b = hex(b); return (h, M) => { const n = fbm(h.x * 1.7, h.y * 1.7, h.z * 1.7, 5), d = smooth(.62, .8, fbm(h.x * 5, h.y * 2.2, h.z * 5, 4)); set(M, lin(a, b, n), 1 - d * .08); M.sp = .03; M.gl = .35; }; };
const GREEN = paint('#a9b8ab', '#c3cec0'), BAND = paint('#7f9589', '#93a899'), LINE = plain('#5f766d'), DOOR = paint('#71828a', '#84959b'), RAIL = plain('#aeb5b8', .3, .12);

export function build() {
  const S = new Scene(), FG = process.env.LAYER === 'fg', CE = 2.5, ZB = 3.7, GZ = 1.12, EYE = 1.36;
  look(S, { exposure: FG ? .58 : .78, ink: [.16, .19, .2], shadow: [.004, .02, .05], sat: .94, fog: 0, bloomT: 1.0, vig: .5, fgBlur: .5 });
  if (FG) { S.b1 = S.b2 = .1; S.vig = .15; }
  S.cam = camera(0, EYE, 0, 0, .43, .37); S.sky = (x, y, z, o) => { o[0] = .35; o[1] = .42; o[2] = .46; };
  // the far room: painted concrete, a dark band to waist height, one tube of light
  S.box(0, -.1, 2, 3, .1, 3, stone('#6f7b78', '#8a9692', .45, .09, .06), { g: 8000 }); S.box(0, CE + .1, 2, 3, .1, 3, plain('#c9cfca'), { g: 8001 }); S.box(0, CE / 2, -1.2, 3, CE / 2, .1, GREEN, { g: 8009 });
  for (const s of [-1, 1]) { S.box(s * 1.75, CE / 2, 2, .1, CE / 2, 3, GREEN, { g: 8002 + s }); S.box(s * 1.655, .56, 2, .01, .56, 3, BAND, { g: 8005 + s }); S.box(s * 1.65, 1.135, 2, .012, .014, 3, LINE, { g: 8007 }); S.box(s * 1.65, .05, 2, .015, .05, 3, LINE, { g: 8007 }); }
  S.box(0, CE / 2, ZB + .1, 1.8, CE / 2, .1, GREEN, { g: 8010 }); S.box(0, .56, ZB - .008, 1.8, .56, .01, BAND, { g: 8011 }); S.box(0, 1.135, ZB - .014, 1.8, .014, .012, LINE, { g: 8012 }); S.box(0, .05, ZB - .02, 1.8, .05, .015, LINE, { g: 8012 });
  S.box(-.25, CE - .035, 2.75, .62, .035, .09, plain('#dfe4e2')); S.box(-.25, CE - .085, 2.75, .6, .018, .03, lamp(2.1), { nl: 1 }); S.lights.push({ c: [-.25, CE - .12, 2.75], u: [.6, 0, 0], v: [0, 0, .05], n: [0, -1, 0], e: [9.5, 10.6, 10.6], min: .15 });
  // the steel door on the right, with its little wired window
  const dx = 1.05; S.box(dx, 1.02, ZB - .02, .44, 1.02, .03, DOOR); for (const q of [-.46, .46]) S.box(dx + q, 1.04, ZB - .03, .035, 1.06, .045, LINE); S.box(dx, 2.09, ZB - .03, .49, .035, .045, LINE);
  S.box(dx, 1.56, ZB - .055, .13, .19, .008, plain('#39464d', .25, .05)); for (const q of [-1, 1]) { S.box(dx + q * .14, 1.56, ZB - .06, .014, .205, .012, steel); S.box(dx, 1.56 + q * .2, ZB - .06, .15, .014, .012, steel); } for (let i = -2; i <= 2; i++) { S.box(dx + i * .045, 1.56, ZB - .066, .0018, .19, .002, steel, { g: 8020 }); S.box(dx, 1.56 + i * .066, ZB - .066, .13, .0018, .002, steel, { g: 8020 }); }
  S.box(dx - .36, 1.0, ZB - .06, .025, .07, .012, steel); S.box(dx - .32, 1.02, ZB - .1, .07, .012, .012, steel);
  // left: a barred window up high, and the officer's empty chair
  const wx = -1.08; S.box(wx, 1.98, ZB - .01, .36, .25, .012, (h, M) => { const t = smooth(1.75, 2.25, h.y); set(M, [.6, .7, .78]); M.er = .55 + .2 * t; M.eg = .72 + .18 * t; M.eb = .86 + .16 * t; }, { nl: 1 }); S.lights.push({ c: [wx, 1.98, ZB - .06], u: [.34, 0, 0], v: [0, .23, 0], n: [0, 0, -1], e: [1.5, 2.0, 2.5], min: .1 });
  for (const q of [-1, 1]) { S.box(wx + q * .38, 1.98, ZB - .03, .025, .29, .04, LINE); S.box(wx, 1.98 + q * .265, ZB - .03, .4, .025, .04, LINE); } for (let i = -2; i <= 2; i++) S.cyl(wx + i * .125, 1.98, ZB - .06, .011, .25, steel);
  const cx = -1.2, cz = 3.15; S.box(cx, .45, cz, .2, .018, .19, plain('#4d5f73', .1)); S.box(cx, .8, cz + .2, .2, .11, .014, plain('#4d5f73', .1), { rx: -.12 }); for (const q of [-1, 1]) { S.box(cx + q * .19, .45, cz + .19, .011, .45, .011, RAIL, { rx: -.1 }); S.box(cx + q * .19, .22, cz - .17, .011, .23, .011, RAIL); }
  // the far half of the counter
  S.box(0, .7, GZ + .2, 1.7, .02, .16, plain('#b9bfba', .12, .08)); S.box(0, .34, GZ + .06, 1.7, .34, .03, BAND);
  if (FG) {
    S.front = true;
    // the pane: only what it reflects is visible, so its alpha is the picture
    const tube = (h, x0, y0, L, w) => { const u = (h.x - x0) * .94 + (h.y - y0) * .34, v = -(h.x - x0) * .34 + (h.y - y0) * .94; return smooth(L, L * .8, Math.abs(u)) * smooth(w, w * .25, Math.abs(v)); };
    const band = (h, c, w) => { const v = h.x * .86 - (h.y - EYE) * .5 - c; return smooth(w, w * .82, Math.abs(v)); };
    S.box(0, EYE, GZ, .7, .75, .002, (h, M) => { set(M, [.02, .02, .02]); M.er = .86; M.eg = .97; M.eb = 1.0; }, { g: 7000, ns: 1, nl: 1 }).al = (h) => Math.min(.7, .05 + .15 * band(h, -.36, .085) + .1 * band(h, -.2, .028) + .13 * band(h, .47, .06) + .62 * tube(h, -.27, EYE + .43, .13, .013) + .05 * fbm(h.x * 6, h.y * 6, 1, 3) * smooth(.2, .5, Math.abs(h.x)));
    // speaking holes: three rings in a steel plate you could cover with one hand
    const hy = EYE - .355; for (const [n, r] of [[1, 0], [7, .026], [13, .05]]) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; S.ell(Math.cos(a) * r, hy + Math.sin(a) * r, GZ - .004, .0052, .0052, .002, plain('#26313a'), { g: 7001, ns: 1 }); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; S.box(Math.cos(a) * .072, hy + Math.sin(a) * .072, GZ - .004, .0038, .0042, .003, plain('#c4d0d4', .3, .1), { rz: a, g: 7002, ns: 1 }); }
    // the frame at the edges, and our half of the counter
    for (const s of [-1, 1]) { S.box(s * .505, EYE, GZ - .01, .045, .8, .035, RAIL); S.box(s * .452, EYE, GZ - .02, .006, .8, .02, plain('#56666e')); } S.box(0, EYE + .56, GZ - .01, .6, .045, .035, RAIL);
    S.box(0, .735, GZ - .012, .7, .016, .03, RAIL); S.box(0, .7, GZ - .22, .8, .02, .2, plain('#bcc3be', .14, .07)); S.box(0, .665, GZ - .415, .8, .018, .012, RAIL); S.box(0, .3, GZ - .36, .8, .35, .03, BAND);
    S.lights.push({ c: [0, CE - .1, .2], u: [.6, 0, 0], v: [0, 0, .05], n: [0, -1, 0], e: [8.5, 9.4, 9.4], min: .15 }); S.front = false;
  }
  return S;
}
