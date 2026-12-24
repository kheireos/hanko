// Tokyo District Court, Pilot Courtroom 2: one room, four cameras.
// VIEW=wide | bench | prosecution | witness. LAYER=fg renders only the furniture in front of the speaker.
import { Scene, noise, fbm, hash, hex, smooth, plain, OAK, PALE, TRIM, DARK, TOP, plaster, white, steel, black, carpet, seat, lamp, COVERS, papers, bundle, highChair, lowChair, sideChair, mic, clock } from '../kit.mjs';

export function build() {
  const V = process.env.VIEW || 'wide', FG = process.env.LAYER === 'fg'; const S = new Scene(); const X = 4.5, CE = 4.0, ZB = 7, ZG = -7.5;
  S.sky = (x, y, z, o, first) => { const t = smooth(-.1, .7, y), c = smooth(.46, .66, fbm(x * 3.1 / (Math.abs(x) + .4) + 4, y * 5, z * 3.1, 5)); const k = first ? .62 : 1.7; o[0] = k * (.52 - .22 * t + .62 * c); o[1] = k * (.80 - .22 * t + .34 * c); o[2] = k * (1.16 + .02 * c); };
  S.bounces = 4; S.kuwa = 1.7; S.kmix = .7; S.ink = [.30, .19, .12]; S.inkA = .62; S.inkD = 5; S.exposure = 1.18; S.sat = 1.02; S.shadow = [.02, .008, .06]; S.bloomT = .86; S.b1 = .22; S.b2 = .4; S.vig = .4; S.grain = .018; S.fgBlur = .9; S.fog = .010; S.fogMax = 11; S.fogC = [1, .93, .8]; if (FG) { S.bloomT = 2.5; S.b1 = S.b2 = .12; S.exposure = .84; S.fog = 0; S.vig = .15; }
  const cams = {
    wide: { p: [0, 2.25, -5.9], R: [1, 0, 0], U: [0, 1, 0], F: [0, 0, 1], tan: .40, top: .29, bot: -1.036 },
    bench: { p: [0, 2.37, 3.26], R: [1, 0, 0], U: [0, 1, 0], F: [0, 0, 1], tan: .43, top: .42, bot: -.886 },
    prosecution: { p: [-1.25, 1.52, 1.8], R: [0, 0, 1], U: [0, 1, 0], F: [-1, 0, 0], tan: .43, top: .5, bot: -.806 },
    witness: { p: [0, 1.66, 1.24], R: [-1, 0, 0], U: [0, 1, 0], F: [0, 0, -1], tan: .43, top: .36, bot: -.946 },
  }; S.cam = cams[V]; S.cam.bot = S.cam.top - S.cam.tan * 2 * (+(process.env.H || 1760)) / 1080;
  const sd = { wide: [-1, .66, -.30], bench: [-1, .72, -.42], prosecution: [-1, .8, .30], witness: [-1, .62, .22] }[V], sl = Math.hypot(...sd); S.sun = { d: sd.map(v => v / sl), c: FG ? [3.4, 2.9, 2.2] : [6.6, 5.6, 4.2], s: .022 };

  // ---- the shell
  S.box(0, -.1, 0, X + .3, .1, 9, carpet, { g: 8000 }); S.box(0, CE + .06, 0, X + .3, .06, 9, white, { g: 8001 });
  for (let i = -3; i <= 4; i++) { S.box(0, CE - .03, i * 1.9 - .4, X, .03, .035, TRIM, { g: 8100 }); }
  for (const x of [-2.3, 0, 2.3]) for (let i = -3; i <= 3; i++) { const z = i * 1.9 + .55; S.box(x, CE - .012, z, .72, .012, .3, lamp(1.25), { nl: 1, g: 8110 }); S.box(x, CE - .02, z - .33, .76, .02, .025, TRIM, { g: 8111 }); S.box(x, CE - .02, z + .33, .76, .02, .025, TRIM, { g: 8111 }); }
  for (const z of [-4.6, -.8, 3, 6]) S.lights.push({ c: [0, CE - .05, z], u: [2.9, 0, 0], v: [0, 0, .5], n: [0, -1, 0], e: [6.4, 5.8, 4.8], min: .4 });
  // the window side (-x): boards, a sill, high windows between plaster piers. Piers are centred on z = 1.8, behind the prosecutor.
  const bay = 2.4, half = .72, wy0 = 2.36, wy1 = 3.66;
  S.box(-X - .12, wy0 / 2, 0, .12, wy0 / 2, 9, plaster, { g: 8200 }); S.box(-X - .12, (wy1 + CE) / 2, 0, .12, (CE - wy1) / 2, 9, plaster, { g: 8200 });
  for (let i = -5; i <= 4; i++) { const z = 1.8 + i * bay; S.box(-X - .12, 3, z, .12, .66, bay / 2 - half, plaster, { g: 8200 }); const c = z + bay / 2; for (const q of [-half, 0, half]) S.box(-X - .05, 3.01, c + q, .035, .65, .022, TRIM, { g: 8210 }); for (const y of [wy0 + .02, wy1 - .02]) S.box(-X - .05, y, c, .035, .022, half, TRIM, { g: 8210 }); S.box(-X - .05, 3.28, c, .025, .012, half, TRIM, { g: 8210 }); }
  S.lights.push({ c: [-X + .06, 3.0, 1], u: [0, .62, 0], v: [0, 0, 7], n: [1, 0, 0], e: [2.6, 3.0, 3.6], min: .5 });
  S.box(X + .12, CE / 2, 0, .12, CE / 2, 9, plaster, { g: 8201 });
  for (const s of [-1, 1]) { for (let i = 0; i < 20; i++) { const z = -8.4 + i * .9; S.box(s * (X - .02), 1.13, z, .025, 1.07, .443, PALE, { sd: 100 + i * 7 + s }); } S.box(s * (X - .03), .07, 0, .04, .07, 9, TRIM, { g: 8220 + s }); S.box(s * (X - .04), 2.235, 0, .055, .03, 9, TRIM, { g: 8222 + s }); }
  for (const p of S.p) p.sd ??= undefined;
  // ---- the bench wall: narrow boards, a door for the judges, the court's one ornament is its height
  S.box(0, CE / 2, ZB + .11, X, CE / 2, .06, plain(V === 'bench' ? '#b99a70' : '#a5855e'), { g: 8300 }); for (let i = 0; i < 60; i++) { const x = -X + .075 + i * .15; if (Math.abs(Math.abs(x) - 3.55) < .56 && x > 0) continue; S.box(x, CE / 2, ZB + .02, .066, CE / 2, .03, PALE, { g: 8310 + (i % 2) }); }
  S.box(3.55, 1.65, ZB + .03, .5, 1.1, .02, OAK); S.box(3.55, 3.4, ZB + .03, .55, .6, .02, PALE); for (const q of [-.53, .53]) S.box(3.55 + q, 1.65, ZB, .03, 1.12, .04, TRIM); S.box(3.55, 2.79, ZB, .56, .03, .04, TRIM); S.box(3.2, 1.55, ZB - .03, .012, .08, .02, steel);
  // dais, chairs
  S.box(0, .275, 5.75, X, .275, 1.3, OAK, { g: 8320 }); for (const x of [-1.02, 0, 1.02]) if (x || V !== 'bench') highChair(S, x, 5.95, .55, x ? 1 : .97); for (const x of [-2.25, 2.25]) lowChair(S, x, 6.0, .55);
  // side wall screens: testimony is shown here
  for (const s of [-1, 1]) { S.box(s * (X - .1), 1.72, 3.9, .03, .42, .72, black); S.box(s * (X - .135), 1.72, 3.9, .006, .385, .685, plain('#2c3648', .18, .04)); }
  // the bench itself
  const bench = (front) => { S.front = front; const z = 4.35; if (front) S.box(0, 1.555, z, 3.7, .03, .12, TOP); else S.box(0, 1.555, z + .24, 3.7, .03, .36, TOP); S.box(0, 1.505, z - .07, 3.68, .022, .03, TRIM); S.box(0, .75, z + .02, 3.62, .75, .05, DARK, { g: 8400 }); for (let i = -4; i <= 4; i++) { S.box(i * .8, .82, z - .05, .37, .62, .025, PALE, { sd: 40 + i }); S.box(i * .8, .82, z - .08, .3, .55, .01, OAK, { sd: 60 + i }); } S.box(0, .1, z - .06, 3.64, .1, .04, TRIM); if (front) { papers(S, -.33, 1.586, z, 7, 1, .6); mic(S, .27, 1.585, z + .02); S.cyl(.385, 1.63, z + .03, .026, .045, plain('#a9c6cf', .4, .03), { tp: 1.15 }); } else { papers(S, -.62, 1.586, z + .2, 5, 1); mic(S, .5, 1.585, z + .12); } S.front = false; };
  bench(V === 'bench');
  // clerk's desk below the bench
  if (V !== 'bench') { S.box(0, .74, 3.45, 1.25, .025, .33, TOP); S.box(0, .37, 3.18, 1.2, .35, .025, PALE); for (const q of [-1.18, 1.18]) S.box(q, .36, 3.45, .03, .36, .3, OAK); S.box(-.45, .93, 3.5, .24, .16, .015, black); S.box(-.45, .78, 3.5, .03, .04, .03, black); papers(S, .4, .766, 3.4, 4, 5); lowChair(S, 0, 4.0, 0); }
  // counsel's tables face each other across the room
  const table = (s, front) => { S.front = front; const x = s * 2.62; if (front) S.box(-2.38, .755, 1.8, .12, .024, 1.5, TOP); else S.box(x, .755, 1.8, .36, .024, 1.5, TOP); S.box(x - s * .3, .71, 1.8, .025, .022, 1.46, TRIM); S.box(x - s * .28, .37, 1.8, .025, .33, 1.44, DARK, { g: 8500 + s }); for (let i = -2; i <= 2; i++) { S.box(x - s * .315, .38, 1.8 + i * .575, .018, .29, .262, PALE, { sd: 70 + i }); } const T = .779;
    if (front) { const fx = -2.38; for (let i = 0; i < 6; i++) S.box(fx + (hash(i, 7, 1) - .5) * .02, T + .016 + i * .03, 1.8 - .35 + (hash(i, 4, 1) - .5) * .02, .10, .014, .125, COVERS[i % 5], { ry: (hash(i, 6, 1) - .5) * .16 }); bundle(S, fx, T, 1.8 + .34); mic(S, fx + .02, T, 1.8 + .13); } else if (s < 0) { // the prosecution: case files carried to court in a wrapping cloth
      for (let i = 0; i < 6; i++) S.box(x + .02, T + .022 + i * .042, 1.8 - .98 + (hash(i, 4, 1) - .5) * .03, .15, .019, .21, COVERS[i % 5], { ry: (hash(i, 6, 1) - .5) * .16 }); bundle(S, x, T, 2.8); papers(S, x - .02, T, 1.8 + .28, 4, 9); mic(S, x - .1, T, 1.8 - .5); } else { papers(S, x, T, 1.2, 6, 12); papers(S, x, T, 2.4, 3, 14); mic(S, x + .1, T, 1.8); }
    S.front = false; };
  if (V !== 'witness') { table(-1, V === 'prosecution'); table(1, false); }
  for (const s of [-1, 1]) for (const z of [1.15, 2.45]) if (!(V === 'prosecution' && s < 0)) sideChair(S, s * 3.35, z, s); else sideChair(S, s * 3.62, z < 1.8 ? .72 : 2.88, s);
  // the stand
  const stand = (front) => { S.front = front; const z = .32; S.box(0, .935, z - .12, .62, .024, .24, TOP); S.box(0, .89, z + .08, .6, .022, .025, TRIM); S.box(0, .45, z + .05, .57, .43, .025, PALE, { sd: 21 }); for (const q of [-.55, .55]) S.box(q, .45, z - .1, .025, .45, .2, OAK); S.box(0, .5, z + .085, .4, .28, .012, OAK, { sd: 23 }); mic(S, -.2, .96, z - .02); S.front = false; };
  if (V === 'witness') { S.front = true; const z = .36; S.box(0, .935, .365, 1.5, .024, .078, TOP); S.box(0, .885, z + .06, 1.46, .024, .03, TRIM); S.box(0, .42, z + .03, 1.42, .44, .025, PALE, { sd: 21 }); for (const q of [-.86, 0, .86]) S.box(q, .43, z + .065, .36, .33, .012, OAK, { sd: 24 + q * 10 }); mic(S, -.25, .96, z); S.front = false; } else if (V === 'wide') stand(false);
  // the public's side
  S.box(0, .88, -1.7, X, .03, .05, TOP); for (let i = 0; i < 30; i++) { const x = -X + .15 + i * .3; if (Math.abs(x) < .5) continue; S.box(x, .47, -1.7, .135, .38, .018, PALE, { sd: 200 + i }); } S.box(0, .06, -1.7, X, .06, .03, TRIM); for (const q of [-.56, .56]) S.box(q, .5, -1.7, .05, .5, .06, TRIM);
  for (let r = 0; r < (V === 'wide' ? 2 : 4); r++) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (.98 + i * .58), z = -2.75 - r * 1.02; S.box(x, .74, z, .25, .24, .04, seat, { rx: -.1 }); S.box(x, .99, z + .02, .25, .018, .045, OAK, { rx: -.1, g: 8600 + r }); S.box(x, .44, z - .26, .25, .045, .22, seat); S.box(x + .285, .4, z - .12, .02, .4, .05, DARK, { g: 8610 }); }
  // the back wall: doors at the sides, plain boards behind the witness
  S.box(0, CE / 2, ZG - .1, X, CE / 2, .1, plaster, { g: 8700 }); for (let i = 0; i < 10; i++) { const x = -4.05 + i * .9; if (Math.abs(Math.abs(x) - 2.85) < .95) continue; S.box(x, 1.42, ZG + .02, .443, 1.36, .025, PALE, { sd: 300 + i }); } S.box(0, 2.81, ZG + .03, X, .03, .05, TRIM); S.box(0, .07, ZG + .03, X, .07, .045, TRIM);
  for (const s of [-1, 1]) { const x = s * 2.85; S.box(x, 1.4, ZG + .01, .9, 1.4, .02, DARK); for (const q of [-1, 1]) { S.box(x + q * .43, 1.22, ZG + .05, .41, 1.2, .025, OAK, { sd: 330 + q + s * 3 }); S.box(x + q * .43, 1.72, ZG + .078, .1, .42, .008, plain('#b9cdd6', .3, .05)); S.box(x + q * .09, 1.12, ZG + .1, .014, .17, .02, steel); } for (const q of [-.93, .93]) S.box(x + q, 1.4, ZG + .06, .05, 1.42, .05, TRIM); S.box(x, 2.6, ZG + .05, .86, .13, .02, PALE); }
  S.cyl(0, -9, 0, .01, .01, white); clock(S, -1.36, 3.3, ZG + .04);
  return S;
}
