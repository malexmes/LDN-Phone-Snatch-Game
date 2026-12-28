// A marble queen on a curved pedestal, four seated companions at her feet, round steps and an iron railing. Our own work, worked out from numbers.
import { bag, carved, person, sitter, figure } from './_own.js';
const SIZE = .762; // Art UK gives about 6.5 m high; the map outline is 7 m across
const TAU = Math.PI * 2, { sin, cos, hypot, max, min, exp } = Math;
export const meta = {
  id: 'queen_anne_statue', name: "Queen Anne at St Paul's",
  about: 'This Queen Anne is a Victorian copy, unveiled in 1886. At her feet sit Britannia, France, Ireland and North America.',
  kind: 'landmark',
  at: [51.51368, -0.099936],
  replaces: [],
  solid: [Array.from({ length: 16 }, (_, i) => [+(sin(i / 16 * TAU) * 4.95 * SIZE).toFixed(2), +(cos(i / 16 * TAU) * 4.95 * SIZE).toFixed(2)])],
};
export async function build(k, detail) {
  const far = !!detail, { put, lathe, box } = k, { parts, add } = bag(), M = 0xd3cec0, G = 0x9b978d, n = far ? 24 : 56, IRON = 0x17191a, tone = carved(k, M, .5);
  add('plain', lathe([[4.93, 0], [4.93, .34], [4.45, .36], [4.45, .1], [3.6, .1], [3.6, .38], [3.1, .38], [3.1, .68], [2.6, .68], [2.6, .98], [0, .98]], G, n));
  add('plain', put(k.oct([[1.75, .98], [1.75, 1.3], [1.6, 1.42], [1.5, 2.4], [1.62, 2.5], [1.62, 2.66], [1.15, 2.8], [1.05, 4.5], [1.3, 4.7], [1.3, 4.9], [.95, 5.05], [0, 5.05]], M, 0, 0, 0, 8), {}));
  add('plain', k.around(4, 1.2, () => [put(lathe([[.05, 0], [.24, .2], [.2, .6], [.1, 1.5], [.16, 1.75], [0, 1.8]], M, 10), { at: [0, 2.75, 0] })], Math.PI / 4));
  const q = figure(k, person({ robe: 1, crown: 1, cloak: 1, L: [[-.36, 1.14, .05], [-.42, 1.06, .32]], R: [[.36, 1.14, .05], [.44, 1.1, .3]] }), far ? .09 : .036, far ? .08 : .02, tone); add('plain', put(q, { at: [0, 5.05, 0], scale: 1.86 })); add('gold', box(.045, 1.1, .045, 0xb8923f, .84, 6.9, .58, .2), k.ball(.12, 0xb8923f, -.78, 7.1, .6), k.ball(.1, 0xb8923f, 0, 8.52, .02));
  const Q = [{ robe: 1, hat: 1, R: [[.4, 1.1, .1], [.42, 1.42, .2]] }, { robe: 1, crown: 1 }, { robe: 1, L: [[-.4, .84, .05], [-.42, .7, .3]] }, { robe: 1, hat: 1, L: [[-.4, .9, .1], [-.3, .76, .3]] }]; Q.forEach((o, i) => { const a = i * Math.PI / 2; add('plain', put(figure(k, sitter(o), far ? .09 : .036, far ? .08 : .022, tone), { at: [Math.sin(a) * 1.62, 1.35, Math.cos(a) * 1.62], rot: [0, a, 0], scale: 1.32 }), put(k.rbox(1.15, .6, .8, .05, M), { at: [Math.sin(a) * 1.55, 1.62, Math.cos(a) * 1.55], rot: [0, a, 0] })); });
  add('paint', k.around(far ? 36 : 84, 4.69, () => [k.bar([0, .34, 0], [0, 1.45, 0], .016, IRON, 4), ...(far ? [] : [k.spire(.028, 1.45, 1.58, IRON, 4)])]), put(k.torus(4.69, .025, IRON), { at: [0, 1.32, 0], rot: [Math.PI / 2, 0, 0] }), put(k.torus(4.69, .025, IRON), { at: [0, .55, 0], rot: [Math.PI / 2, 0, 0] }), k.around(8, 4.69, () => lathe([[.09, .34], [.06, .5], [.05, 1.5], [.1, 1.6], [0, 1.75]], IRON, 8)));
  for (const s in parts) put(parts[s], { scale: SIZE }); return { parts };
}
