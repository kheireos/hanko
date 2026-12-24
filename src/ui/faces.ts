// How each portrait is framed: where the face is (for the small prints in the case file),
// and how tall the person stands (so a seven-year-old isn't the height of a ski instructor).

/** Centre of the face across the portrait, and where the crop starts, in % of the crop box. */
const FACE: Record<string, [number, number?]> = {
  ade: [0.475], amagi: [0.492], arai: [0.445, -16], ban: [0.467], callum: [0.466], haru: [0.496], hina: [0.47, -20], hoshi: [0.43, -14],
  joy: [0.492], judge: [0.493, 0], kanda: [0.452], kanzaki: [0.458], kinoshita: [0.481], kirishima: [0.492], kitano: [0.473], kota: [0.441],
  kuroda: [0.451], kuze: [0.49], leo: [0.466], liam: [0.482], mio: [0.497, -34], nadia: [0.443], nishi: [0.484], okami: [0.472], ota: [0.472],
  sakai: [0.479], sakaki: [0.486], shiraishi: [0.484], sophie: [0.494], tsuji: [0.475],
};

/** Inline style that crops a full portrait to the face inside a square box. */
export function faceStyle(id: string): string {
  const [cx, top] = FACE[id] ?? [0.48];
  return `width:210%;left:calc(50% - ${cx} * 210%);top:${(top ?? 3) * 0.8}%`;
}

/** Portraits slid down behind the slip, and a little smaller, for the people who are. */
const STATURE: Record<string, [down: number, size?: number]> = {
  hina: [22, 0.94], sakai: [12], kinoshita: [11], kitano: [10], hoshi: [10], mio: [10], haru: [7], joy: [8], okami: [8], sophie: [4], nadia: [4], ban: [3], tsuji: [4, 0.92],
  judge: [0, 0.93], amagi: [0, 0.92],
};
/**
 * Poses that need a framing of their own on a phone. `x` moves the picture sideways: a per cent is
 * of the picture's width, and 100cqw is the width of the screen.
 */
const POSE: Record<string, { down?: number; size?: number; x?: string }> = {
  'haru.grade': { x: 'min(0px, 50cqw - 9px - 46.4%)' }, // the whole note stays on the screen
  'haru.outrage': { x: '4.8%', down: 0 }, // her pointing hand clears her name seal
  'haru.delight': { x: '3.8%' }, // and here her fingertips
  'kanda.breakdown': { size: 0.85, down: 10 },
  'ota.breakdown': { x: '50cqw - 50%' }, // he shrinks against the edge of the screen, wherever that is
  'haru.dock': { down: 2, size: 0.88 }, // her folded hands show above the rail
  'haru.sad': { down: 4, size: 0.94 }, // half way there, so that she straightens up and doesn't shrink
  'amagi.slam': { size: 0.89 }, // the book lands on the desk the game draws
  'amagi.bow': { down: -1.5 }, // his hands, flat on his thighs, clear the slip
  'ban.lab': { down: 0 }, // for once she stands up straight
};
export function framing(id: string, pose: string): { down: number; size: number; x: string } {
  const [down, size = 1] = STATURE[id] ?? [0];
  return { down, size, x: '0px', ...POSE[`${id}.${pose}`] };
}
