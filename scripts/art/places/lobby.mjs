// The defendants' lobby. TIME=am (cool, before the hearing) | pm (warm, after it). The windows face south.
import { Scene, fbm, hash, smooth, plain, OAK, PALE, TRIM, DARK, TOP, plaster, white, steel, lamp, stone, facade, camera, look, sunAt, vending, waitBench, wallClock, leaf } from '../kit.mjs';

export function build() {
  const pm = process.env.TIME === 'pm', S = new Scene(), XL = -3, ZB = 7, CE = 3.7;
  look(S, { exposure: pm ? .80 : .84, fog: pm ? .014 : .008, fogMax: 9, fogC: pm ? [1, .78, .5] : [.86, .95, 1.05], shadow: pm ? [.03, .008, .05] : [.012, .014, .07], sat: 1.03 });
  S.cam = camera(0, 1.5, 0, 13, .5, .37);
  S.sun = pm ? sunAt([-1, .46, .62], [11, 7.0, 3.5]) : sunAt([-1, .62, -.34], [5.6, 5.5, 5.2]);
  S.sky = (x, y, z, o, first) => {
    const t = smooth(-.05, .6, y), c = smooth(.44, .68, fbm(z * 2.2 / (Math.abs(x) + .3) + 7, y * 4.5, x, 5)), k = first ? .62 : 1.5;
    if (pm) { o[0] = k * (1.25 - .45 * t + .25 * c); o[1] = k * (.98 - .22 * t + .16 * c); o[2] = k * (.74 + .22 * t + .06 * c); } else { o[0] = k * (.72 - .3 * t + .42 * c); o[1] = k * (.94 - .24 * t + .22 * c); o[2] = k * (1.16 - .02 * t); }
  };
  // shell
  S.box(0, -.1, 3, 4.5, .1, 6, stone('#7d776f', '#a59d92', .9, .16, .03), { g: 8000 }); S.box(0, CE + .08, 3, 4.5, .08, 6, white, { g: 8001 }); S.box(3.6, CE / 2, 3, .1, CE / 2, 6, plaster, { g: 8002 }); S.box(0, CE / 2, -3.1, 4.5, CE / 2, .1, plaster, { g: 8003 });
  for (const z of [1.2, 4.6]) {
    S.box(-.4, CE - .012, z, 1.5, .012, .16, lamp(1.05), { nl: 1, g: 8110 }); for (const q of [-.19, .19]) S.box(-.4, CE - .02, z + q, 1.54, .022, .025, TRIM, { g: 8111 });
    S.lights.push({ c: [-.4, CE - .05, z], u: [1.5, 0, 0], v: [0, 0, .16], n: [0, -1, 0], e: pm ? [.9, .75, .55] : [1.5, 1.45, 1.35], min: .4 });
  }
  // the window wall: tall sashes from bench height to the ceiling, buildings across the street
  const wy0 = .62, wy1 = 3.3, bay = 1.7, half = .68;
  S.box(XL - .15, wy0 / 2, 3, .15, wy0 / 2, 6, plaster, { g: 8200 }); S.box(XL - .15, (wy1 + CE) / 2, 3, .15, (CE - wy1) / 2, 6, plaster, { g: 8200 });
  for (let i = -3; i <= 3; i++) {
    const z = 6.83 + (i - 3) * bay, c = z - bay / 2; S.box(XL - .15, 1.96, z, .15, 1.36, bay / 2 - half, plaster, { g: 8200 });
    for (const q of [-half, 0, half]) S.box(XL - .13, 1.96, c + q, .035, 1.34, .024, TRIM, { g: 8210 }); for (const y of [wy0 + .02, 2.62, wy1 - .02]) S.box(XL - .13, y, c, .034, .022, half, TRIM, { g: 8210 });
  }
  S.box(XL + .03, wy0 + .012, 3, .1, .02, 6, TOP, { g: 8212 });
  S.lights.push({ c: [XL + .02, 1.95, 4], u: [0, 1.3, 0], v: [0, 0, 3], n: [1, 0, 0], e: pm ? [3.4, 2.7, 2.0] : [2.8, 3.3, 4.0], min: .5 });
  const [wall, glass] = pm ? ['#c9a988', '#8d93a0'] : ['#b9c2cb', '#8fa6bb'];
  S.box(-38, 2, 4, 6, 13, 13, facade(wall, glass), { ns: 1 }); S.box(-46, 5, 40, 8, 22, 12, facade(wall, glass, 2.6, 3.2), { ns: 1 }); S.box(-60, 8, 74, 8, 34, 12, facade(wall, glass, 4, 3.8), { ns: 1 }); S.box(-30, 0, 22, 5, 5, 5, facade(wall, glass, 2.2, 3), { ns: 1 });
  S.haze = { k: .012, s: 12, c: pm ? [1.0, .78, .55] : [.72, .84, .98] };
  // the back wall: oak to shoulder height, plaster above, the courtroom door, two drinks machines
  S.box(0, CE / 2, ZB + .1, 4.5, CE / 2, .1, plaster, { g: 8300 }); for (let i = 0; i < 9; i++) S.box(-2.62 + i * .76, .6, ZB - .015, .374, .5, .02, PALE, { sd: 30 + i }); S.box(0, 1.125, ZB - .02, 4.5, .025, .035, TRIM); S.box(0, .07, ZB - .025, 4.5, .07, .03, TRIM);
  const dx = -.02; S.box(dx, 1.17, ZB - .03, .55, 1.2, .05, DARK); S.box(dx, 1.13, ZB - .085, .46, 1.1, .02, OAK, { sd: 91 }); S.box(dx, 1.13, ZB - .11, .3, .92, .01, PALE, { sd: 92 }); for (const q of [-.53, .53]) S.box(dx + q, 1.2, ZB - .08, .05, 1.24, .05, TRIM);
  S.box(dx, 2.44, ZB - .08, .58, .05, .05, TRIM); S.box(dx - .37, 1.06, ZB - .15, .014, .16, .02, steel); S.box(dx, 2.68, ZB - .05, .3, .085, .03, plain('#efe9da')); S.box(dx, 2.695, ZB - .084, .2, .011, .004, plain('#6d7686')); S.box(dx - .05, 2.655, ZB - .084, .15, .007, .004, plain('#9aa2ad'));
  vending(S, 1.18, ZB - .4, '#e9ecec'); vending(S, 2.22, ZB - .4, '#41618c'); S.cyl(.63, .34, ZB - .24, .13, .34, plain('#7f8b94', .15), { tp: 1.05 }); S.cyl(.63, .69, ZB - .24, .138, .02, plain('#4b5560', .1));
  wallClock(S, -.98, 2.72, ZB, pm ? 15.17 : 9.75, .2);
  // benches: one along the windows, one against the back wall
  waitBench(S, XL + .5, 4.6, 2.5, Math.PI / 2); waitBench(S, -1.75, ZB - .32, 1.6);
  // a pot plant that is green all year
  const px = -2.66, pz = 6.62; S.cyl(px, .22, pz, .15, .22, plain('#8c8378', .05), { tp: 1.15 }); S.cyl(px, .43, pz, .165, .015, plain('#4a3a2c'));
  for (let i = 0; i < 64; i++) { const a = i * 2.4, r = .05 + hash(i, 1, 1) * .27, y = .75 + hash(i, 2, 1) * 1.05, k = 1 - Math.abs(y - 1.2) * .5; S.ell(px + Math.cos(a) * r * k, y, pz + Math.sin(a) * r * k * .8, .032, .009, .105, leaf(i), { ry: a, rx: .5 - hash(i, 3, 1) * .9, rz: (hash(i, 4, 1) - .5) * .8, g: 8800 + (i % 4) }); }
  for (const q of [-.03, 0, .03]) S.cyl(px + q, .95, pz + q, .011, .52, plain('#6f5a42'));
  return S;
}
