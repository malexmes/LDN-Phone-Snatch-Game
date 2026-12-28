// Three diminishing stages of Gothic stonework on eight steps: shields, then queens under canopies, then a crocketed spire and a cross. Our own work, worked out from numbers.
import { bag, archBand, carved, person, figure } from './_own.js';
const YAW = .853, COS = Math.cos(YAW), SIN = Math.sin(YAW), turn = ([x, z]) => [x * COS + z * SIN, z * COS - x * SIN]; // square to the station front
const LAMP = 2.24, PAVE = 2.72, corners = r => [[-r, -r], [r, -r], [r, r], [-r, r]];
export const meta = {
  id: 'eleanor_cross', name: 'Queen Eleanor Memorial Cross', kind: 'landmark',
  about: 'A Victorian replacement for the cross Edward I raised to Queen Eleanor nearby; distances from London are measured from the old site.',
  at: [51.50844, -0.12529], replaces: [],
  solid: [Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4; return turn([Math.cos(a) * 2.6, Math.sin(a) * 2.6]); }), ...corners(LAMP).map(c => corners(.2).map(d => turn([c[0] + d[0], c[1] + d[1]])))],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, oct, lathe, plate } = k, { parts, add } = bag(), ST = 0xb3a78f, DK = 0x94886f, IRON = 0x15171a;
  add('plain', box(PAVE * 2, .1, PAVE * 2, 0x8b8b88, 0, .03, 0), oct([[2.25, .05], [2.25, .38], [2.0, .38], [2.0, .7], [1.75, .7], [1.75, 1.0], [0, 1.0]], DK));
  const stage = (r, y0, y1, open) => { const w = 2 * r * Math.tan(Math.PI / 8), h = y1 - y0; add('plain', oct([[r * .93, y0], [r * .93, y1], [0, y1]], ST), oct([[r * 1.1, y0 - .05], [r * 1.1, y0 + .14], [r, y0 + .28]], DK), oct([[r, y1 - .25], [r * 1.12, y1 - .1], [r * 1.12, y1 + .06], [0, y1 + .06]], DK));
    add('plain', k.around(8, r * .93, () => [put(archBand(k, w * .62, h * .72, w * .08, .16, DK, 'pointed'), { at: [0, y0 + .28, .05] }), put(plate([[-w * .46, 0], [w * .46, 0], [0, h * .34]], .14, ST), { at: [0, y0 + .28 + h * .7, .1] }), ...(open || far ? [] : [put(plate([[-.14, .12], [.14, .12], [.14, -.05], [0, -.2], [-.14, -.05]], .06, 0x7d725e), { at: [0, y0 + .28 + h * .4, .1] })])]));
    add('plain', k.around(8, r / Math.cos(Math.PI / 8), () => [box(.2, h, .24, ST, 0, y0 + h / 2, 0), put(k.spire(.13, 0, h * .42, DK, 4), { at: [0, y1, 0] })], Math.PI / 8)); };
  stage(1.45, 1.0, 4.9); stage(1.24, 5.0, 8.4); stage(.98, 8.6, 12.4, 1);
  { const q = figure(k, person({ robe: 1, crown: 1, cloak: 1, R: [[.31, 1.2, .1], [.2, 1.36, .24]] }), far ? .14 : .05, far ? .12 : .03, carved(k, 0xc4b89f)); add('plain', k.around(8, 1.12, () => put(k.copy(q), { at: [0, 9.0, 0], scale: 1.22 })).filter((_, i) => i % 2 === 0)); }
  const S = (y0, y1, r0, r1) => { add('plain', oct([[r0, y0], [r1, y1]], ST)); if (!far) for (let j = 1; j < 9; j++) { const t = j / 9, r = r0 + (r1 - r0) * t; add('plain', k.around(8, r / Math.cos(Math.PI / 8) + .03, () => k.box(.09, .13, .16, DK, 0, y0 + (y1 - y0) * t, 0, .5), Math.PI / 8)); } }; add('plain', oct([[.72, 12.4], [.66, 14.6], [.78, 14.75], [0, 14.8]], ST)); add('plain', k.around(8, .66, () => put(plate([[-.26, 0], [.26, 0], [0, .8]], .1, DK), { at: [0, 13.9, .06] }))); S(14.7, 20.4, .6, .08);
  add('gold', lathe([[.06, 20.3], [.15, 20.5], [.05, 20.65]], 0xa88c4e, 8), box(.07, 1.15, .07, 0xa88c4e, 0, 21.12, 0), box(.6, .07, .07, 0xa88c4e, 0, 21.3, 0));
  for (const [x, z] of corners(LAMP)) { add('paint', lathe([[.2, .05], [.17, .3], [.09, .42], [.07, 2.2], [.11, 2.3], [.05, 2.4]], IRON, 8, x, 0, z), box(.32, .05, .32, IRON, x, 3.0, z)); add('glow', box(.25, .42, .25, 0xffdf9e, x, 2.72, z)); add('paint', put(k.spire(.18, 0, .26, IRON, 4), { at: [x, 3.0, z] })); }
  for (let i = 0; i < 4; i++) { const g = [box(LAMP * 2, .05, .05, IRON, 0, 1.0, LAMP), box(LAMP * 2, .04, .04, IRON, 0, .3, LAMP), ...Array.from({ length: far ? 14 : 28 }, (_, j, n = far ? 14 : 28) => k.bar([-LAMP + .2 + j * (LAMP * 2 - .4) / (n - 1), .08, LAMP], [-LAMP + .2 + j * (LAMP * 2 - .4) / (n - 1), 1.18, LAMP], .013, IRON, 4))]; add('paint', put(g, { rot: [0, i * Math.PI / 2, 0] })); }
  return { parts: {}, joints: { all: { at: [0, 0, 0], rot: [0, YAW, 0], parts } } };
}
