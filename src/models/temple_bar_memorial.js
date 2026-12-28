// A tall stone pier in the middle of the road with royal figures in niches, and a bronze dragon rearing on top. Our own work, worked out from numbers.
import { bag, carved, person, figure, cap, ell, both, chain } from './_own.js';
const TURN = 17 * Math.PI / 180, C = [.28, -.2]; // the street runs 17 degrees north of east here; C is the middle of the plinth on the map
const spin = ([u, v]) => [+(C[0] + u * Math.cos(TURN) + v * Math.sin(TURN)).toFixed(2), +(C[1] - u * Math.sin(TURN) + v * Math.cos(TURN)).toFixed(2)];
export const meta = {
  id: 'temple_bar_memorial', name: 'Temple Bar Memorial',
  about: 'Everyone calls it the Griffin, but it is a dragon: it marks the spot where Westminster ends and the City of London begins.',
  kind: 'landmark',
  at: [51.513693, -0.11192],
  replaces: [21802],
  solid: [[[-2.35, -.6], [-1.75, -1.15], [1.75, -1.15], [2.35, -.6], [2.35, .6], [1.75, 1.15], [-1.75, 1.15], [-2.35, .6]].map(spin)],
};
const dragon = () => [ell([0, .95, 0], [.26, .42, .3], [.45, 0, 0], .12), ell([0, 1.35, .18], [.24, .34, .26], [.3, 0, 0], .1), ...both([ell([.2, .62, -.2], [.17, .34, .26], [0, 0, 0], .1), cap([.22, .45, -.05], [.24, .2, -.22], .1, .07), cap([.24, .2, -.22], [.24, .06, .08], .07, .06), cap([.2, 1.4, .3], [.3, 1.2, .56], .1, .07), cap([.3, 1.2, .56], [.22, 1.36, .78], .065, .05), cap([.07, 2.08, .34], [.13, 2.3, .18], .035, .01)]), ...chain([[0, 1.5, .2], [0, 1.85, .22], [0, 2.05, .4]], [.19, .13, .13], 7, .08), cap([0, 2.05, .42], [0, 1.98, .78], .13, .07), cap([0, 1.94, .45], [0, 1.82, .68], .07, .045), ...chain([[0, .6, -.35], [.1, .25, -.75], [.45, .2, -.85], [.6, .5, -.6], [.5, .75, -.5]], [.17, .13, .09, .06, .03], 14, .05)];
export async function build(k, detail) {
  const far = !!detail, { box, put, plate, prism } = k, { parts, add } = bag(), ST = 0xb8a98c, DK = 0x9c8d72, RED = 0x8d5b4d, BZ = 0x3f3a2e;
  const plan = (w, d) => [[-w, -d * .6], [-w * .8, -d], [w * .8, -d], [w, -d * .6], [w, d * .6], [w * .8, d], [-w * .8, d], [-w, d * .6]];
  add('plain', prism(plan(2.35, 1.15), 0, .32, 0x8f8c85), prism(plan(1.95, 1.0), .32, .6, 0x8f8c85), prism(plan(1.3, .85), .6, 1.5, DK), prism(plan(1.12, .72), 1.5, 5.6, ST), prism(plan(1.3, .88), 5.6, 5.8, DK), prism(plan(1.42, 1.0), 5.8, 6.05, ST), prism(plan(1.05, .75), 6.05, 6.55, DK));
  const tone = carved(k, 0xc9bda3, .5); for (const b of [0, 1]) { const f = g => put(g, { rot: [0, b * Math.PI, 0] }); add('plain', f([put(plate(k.archPts(1.05, 2.9), .06, 0x857760), { at: [0, 1.9, .72] }), put(plate(k.archPts(1.35, 3.1), .16, RED, [k.archPts(1.05, 2.9).map(([x, y]) => [x, Math.max(.01, y)])]), { at: [0, 1.88, .78] }), box(1.3, .3, .5, DK, 0, 1.75, .85), put(k.pediment(1.7, .45, .3, ST), { at: [0, 5.1, .8] })]), f(put(figure(k, person({ robe: 1, crown: 1, cloak: 1, R: [[.33, 1.16, .06], [.28, 1.1, .3]] }), far ? .1 : .04, far ? .08 : .022, tone), { at: [0, 1.9, .92], scale: 1.32 })));
    if (!far) add('paint', f(box(1.15, .5, .05, BZ, 0, 1.1, .87))); for (const s of [-1, 1]) add('plain', f(box(.26, 3.9, .16, ST, s * .84, 3.6, .74))); }
  const g = [figure(k, dragon(), far ? .08 : .032, far ? .08 : .032, carved(k, 0x4d4636))]; for (const s of [-1, 1]) g.push(put(plate([[0, 0], [.35, .35], [.62, 1.05], [.72, 1.5], [.95, 1.1], [1.0, .62], [.86, .3], [.72, .42], [.6, .12], [.42, .2], [.25, -.1]].map(([x, y]) => [x * s, y]), .05, BZ, [], .01), { at: [s * .12, 1.3, -.05], rot: [.15, s * .6, 0] })); g.push(put(plate([[-.26, .3], [.26, .3], [.26, -.05], [0, -.36], [-.26, -.05]], .06, 0x6a6048), { at: [0, 1.05, .74], rot: [-.1, 0, 0] })); add('metal', put(g, { at: [0, 6.53, 0], rot: [0, Math.PI / 2, 0], scale: 1.22 }));
  for (const [x, z] of [[-2.1, 0], [2.1, 0]]) { add('paint', k.lathe([[.12, .3], [.09, .5], [.05, .6], [.045, 2.5], [.09, 2.6]], 0x17191a, 8, x, 0, z), box(.32, .05, .32, 0x17191a, x, 3.1, z)); add('glow', box(.25, .45, .25, 0xffe2a6, x, 2.84, z)); }
  return { parts: {}, joints: { all: { at: [C[0], 0, C[1]], rot: [0, TURN, 0], parts } } };
}
