// An eight-sided summer house in fancy dress: oak posts below, a black-and-white floor hanging over them, four little gables and a pointed tile roof. Our own work, worked out from numbers.
import { bag, pane } from './_own.js';
const TURN = 113.7 * Math.PI / 180, W = 2.72, R = 3.2;            // W: length of each of the eight sides, R: middle of a side from the centre
export const meta = {
  id: 'soho_hut', name: 'Soho Square hut',
  about: 'It looks like a Tudor gardener\'s hut, but it was built in the 1920s to disguise an electricity substation under the square.',
  kind: 'landmark',
  at: [51.515292, -0.132198],
  replaces: [745],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, oct, spire, plate } = k, { parts, add } = bag(), OAK = 0x2c241d, LIME = 0xe2dccb, TILE = 0x7a4c38, r2 = 3.55, w1 = 2 * R * Math.tan(Math.PI / 8), w2 = 2 * r2 * Math.tan(Math.PI / 8);
  add('plain', oct([[4.6, 0], [4.6, .08], [3.7, .08], [3.7, .22], [0, .22]], 0x9c968a), oct([[2.35, .2], [2.35, 2.6]], LIME), oct([[r2, 2.75], [r2, 4.75]], LIME)); add('timber', oct([[2.3, 2.52], [r2 + .1, 2.52], [r2 + .1, 2.8], [r2, 2.82]], OAK));
  const f = (i, g) => put(g, { rot: [0, i * Math.PI / 4, 0] });
  for (let i = 0; i < 8; i++) { const face = (g, r) => f(i, put(g, { at: [0, 0, r] }));
    add('timber', face([box(w1, .16, .16, OAK, 0, 2.42, 0), ...[-1, 1].map(s => put(box(.75, .1, .12, OAK), { at: [s * (w1 / 2 - .32), 2.15, 0], rot: [0, 0, s * -.8] }))], R)); add('timber', f(i + .5, box(.24, 2.45, .24, OAK, 0, 1.35, R / Math.cos(Math.PI / 8)))); add('brick', f(i, i % 2 ? box(w1 - .2, .8, .16, 0x7c5644, 0, .6, R - .02) : box(.01, .01, .01, OAK, 0, .3, 0)));
    if (i % 2) { const p = pane(k, 0, .95, 1.0, 1.25, OAK, [1, far ? 0 : 2]); add('window', face(p.win, 2.36)); add('timber', face(p.frame, 2.36)); } else add('timber', face([box(1.0, 2.0, .06, 0x3b2b1e, 0, 1.2, .03), box(.06, 2.0, .05, OAK, 0, 1.2, .06)], 2.35));
    { const p = pane(k, 0, 3.35, 1.15, .85, OAK, [2, far ? 0 : 1], .08); add('window', face(p.win, r2)); add('timber', face(p.frame, r2), face([box(w2, .16, .1, OAK, 0, 4.67, .02), box(w2, .12, .08, OAK, 0, 3.2, .02), ...[-1, 1].flatMap(s => [box(.13, 1.95, .1, OAK, s * (w2 / 2 - .05), 3.75, .02), box(.11, 1.95, .09, OAK, s * .82, 3.75, .02), ...(far ? [] : [put(box(.09, .75, .07, OAK), { at: [s * 1.13, 4.2, .02], rot: [0, 0, s * .7] })])])], r2)); } }
  add('roof', oct([[r2 + .55, 4.68], [r2 + .5, 4.85], [1.9, 6.35], [.12, 7.7]], TILE), oct([[2.2, 4.66], [r2 + .55, 4.68]], 0x4a3126)); add('timber', k.lathe([[.14, 7.6], [.2, 7.72], [.09, 7.85], [.05, 8.15], [0, 8.2]], OAK, 8));
  for (let i = 0; i < 4; i++) { const g = s => f(i * 2, s); add('plain', g(put(plate([[-.95, 0], [.95, 0], [0, 1.15]], .1, LIME), { at: [0, 4.75, r2 + .28] }))); for (const s of [-1, 1]) { add('timber', g(put(box(1.62, .14, .2, OAK), { at: [s * .52, 5.36, r2 + .36], rot: [0, 0, -s * .88] }))); add('roof', g(put(box(1.62, .07, 1.9, TILE), { at: [s * .53, 5.42, r2 - .5], rot: [0, 0, -s * .88] }))); } add('timber', g([box(.1, .9, .08, OAK, 0, 5.15, r2 + .34), box(1.9, .12, .1, OAK, 0, 4.8, r2 + .34)])); }
  add('glow', k.around(4, R - .4, () => box(.18, .24, .18, 0xffd894, 0, 2.2, 0)));
  return { parts: {}, joints: { hut: { at: [0, 0, 0], rot: [0, TURN, 0], parts } } };
}
