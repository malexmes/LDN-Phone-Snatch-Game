// Two old friends in bronze on a teak bench, with room between them. Our own work, worked out from numbers.
import { bag, carved, sitter, figure } from './_own.js';
const FACE = -57.4 * Math.PI / 180, C = Math.cos(FACE), S = Math.sin(FACE); // they sit with their backs to the shops and look across the street
const out = ([x, z]) => [+(x * C + z * S).toFixed(2), +(-x * S + z * C).toFixed(2)]; // bench frame (x along the bench, z towards their feet) to the map
export const meta = {
  id: 'allies_bench', name: 'Allies',
  about: 'Roosevelt and Churchill have been sharing this Bond Street bench since 1995, with a gap left just wide enough for you.',
  kind: 'landmark',
  at: [51.510456, -0.142509],
  replaces: [],
  solid: [[[-1.12, -.5], [1.12, -.5], [1.12, .74], [-1.12, .74]].map(out)],
};
export async function build(k, detail) {
  const far = !!detail, { parts, add } = bag(), W = 0x6d4a30, y = .45, tone = carved(k, 0x5a4a35);
  for (let i = 0; i < 6; i++) add('timber', k.box(2.04, .03, .07, W, 0, y - .015, -.02 + i * .085)); for (let i = 0; i < 9; i++) add('timber', k.box(.07, .36, .025, W, -.8 + i * .2, .68, -.1, -.12));
  add('timber', k.box(2.1, .08, .05, W, 0, .9, -.13, -.12), k.box(2.1, .06, .045, W, 0, .5, -.075)); for (const s of [-1, 1]) add('timber', k.box(.08, .92, .08, W, s * 1.03, .46, -.11), k.box(.08, .66, .08, W, s * 1.03, .33, .44), k.box(.09, .05, .66, W, s * 1.03, .68, .17), k.box(.06, .06, .5, W, s * 1.03, .16, .17));
  const man = (o, x, r, s) => k.put(figure(k, sitter(o), far ? .06 : .03, far ? .05 : .018, tone), { at: [x, 0, -.02], rot: [0, r, 0], scale: s });
  add('metal', man({ hat: 1, L: [[-.42, .86, .02], [-.66, .84, .12]], R: [[.34, .8, .05], [.2, .68, .3]] }, .66, -.35, 1.02), man({ R: [[.4, .84, 0], [.5, .72, .24]], L: [[-.34, .8, .05], [-.12, .66, .3]], kick: .1 }, -.64, .35, 1.04));
  return { parts: {}, joints: { bench: { at: [0, 0, 0], rot: [0, FACE, 0], parts } } };
}
