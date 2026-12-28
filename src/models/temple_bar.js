// A baroque gate: one wide low arch for carts, a doorway each side for walkers, a room above with four statues and a curved top. Our own work, worked out from numbers.
import { bag, pane, archBand, carved, person, figure } from './_own.js';
const TURN = .105, C = Math.cos(TURN), S = Math.sin(TURN), OX = .65, OZ = .28, turn = ([x, z]) => [OX + x * C + z * S, OZ - x * S + z * C];
const pier = s => [[3.06, -2.55], [4.15, -2.55], [4.15, 2.55], [3.06, 2.55]].map(([x, z]) => turn([x * s, z]));
export const meta = {
  id: 'temple_bar', name: 'Temple Bar',
  about: "Wren's City gateway left Fleet Street in 1878, spent over a century in a Hertfordshire park, and came home in 2004.",
  kind: 'landmark', at: [51.51426, -0.09952],
  replaces: [32836, 32837, 32838],
  solid: [pier(1), pier(-1)],          // the piers beside the great arch; the wings keep the map's own walls
};
export async function build(k, detail) {
  const far = !!detail, { box, put, plate } = k, { parts, add } = bag(), ST = 0xc3baa3, DK = 0xa79e88, D = 4.6, seg = (w, y, h, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1; return [t * w, y + h * (1 - t * t)]; });
  const low = [[-6.2, 0], [6.2, 0], [6.2, 5.0], [4.6, 5.0], [4.4, 6.2], [-4.4, 6.2], [-4.6, 5.0], [-6.2, 5.0]], big = [[-3.06, .002], [3.06, .002], ...k.archPts(6.12, 5.35, 'segment').slice(2)], door = s => k.archPts(1.15, 3.1, 'round').map(([x, y]) => [x + s * 5.15, Math.max(y, .002)]);
  add('stone', plate(low, D, ST, [big, door(1), door(-1)])); add('plain', box(9.2, .35, D + .5, DK, 0, 6.3, 0)); const wall = plate([[-4.1, 6.4], [4.1, 6.4], [4.1, 11.1], [-4.1, 11.1]], D - .7, ST); add('stone', wall);
  add('plain', box(9, .35, D + .3, DK, 0, 11.15, 0), plate([[-4.1, 11.3], [4.1, 11.3], ...seg(4.1, 11.3, 1.75).reverse()], D - .7, ST)); add('roof', plate([...seg(4.3, 11.4, 1.85), ...seg(4.3, 11.28, 1.82).reverse()], D + .1, 0x8b9296));
  const tone = carved(k, 0xcfc7b2, .5); [0, 1].forEach(b => { const f = g => put(g, { rot: [0, b ? Math.PI : 0, 0] }), z = D / 2, zu = (D - .7) / 2;
    add('plain', f([put(plate(k.archPts(6.7, 5.75, 'segment'), .25, DK, [big]), { at: [0, 0, z] }), box(.7, .95, .4, ST, 0, 5.75, z), ...[-1, 1].flatMap(s => [put(archBand(k, 1.15, 3.1, .2, .2, DK), { at: [s * 5.15, 0, z] }), box(.75, 5.4, .22, ST, s * 3.75, 3.1, z + .05), box(.95, .3, .36, DK, s * 3.75, 5.75, z + .05), box(.95, .5, .36, DK, s * 3.75, .25, z + .05), box(1.9, .24, .3, DK, s * 5.25, 5.0, z)])]));
    add('plain', f([-3.85, -1.3, 1.3, 3.85].map(x => box(.42, 4.6, .24, ST, x, 8.75, zu + .06)))); { const p = pane(k, 0, 7.2, 1.45, 2.9, 0xe0dccf, [2, 3]); add('window', f(put(p.win, { at: [0, 0, zu] }))); add('plain', f(put(p.frame, { at: [0, 0, zu] })), f(put(plate(seg(1.15, 10.3, .55), .3, DK), { at: [0, 0, zu + .1] }))); }
    for (const s of [-1, 1]) { add('plain', f(put(plate(k.archPts(1.35, 3.4), .06, 0x8d8573), { at: [s * 2.55, 7.0, zu + .02] })), f(put(archBand(k, 1.35, 3.4, .16, .24, DK), { at: [s * 2.55, 7.0, zu + .06] })), f(box(1.7, .3, .75, DK, s * 2.55, 6.85, zu + .25)), f(put(figure(k, person({ robe: 1, crown: !b, cloak: 1, L: [[-.34, 1.18, .08], [s < 0 ? -.4 : -.16, 1.02, .26]] }), far ? .12 : .045, far ? .1 : .026, tone), { at: [s * 2.55, 7.0, zu + .26], scale: 1.45 }))); }
    add('plain', f([box(1.6, .9, .16, DK, 0, 11.95, zu + .06)])); for (const s of [-1, 1]) add('plain', f(put(plate([[0, 0], [1.5, 0], [1.35, .35], [.7, .55], [.35, 1.1], [0, 1.6]].map(([x, y]) => [x * s, y]), .5, ST), { at: [s * 4.45, 5.1, z - .3] }))); });
  add('plain', k.mirror(put(k.lathe([[.3, 0], [.2, .15], [.38, .6], [.3, .85], [.1, 1.0], [.15, 1.15], [0, 1.4]], DK, 10), { at: [4.0, 11.35, D / 2 - .5] })));
  return { parts: {}, joints: { gate: { at: [OX, 0, OZ], rot: [0, TURN, 0], parts } } };
}
