// Eight arches on clustered shafts round four granite basins, and a steep spire in bands of coloured enamel. Our own work, worked out from numbers.
import { bag, archBand } from './_own.js';
const TURN = 8.2 * Math.PI / 180, A0 = Math.PI / 8; // the gardens run 8 degrees west of north; an octagon's corners sit 22.5 degrees off its faces
const corner = (r, i) => { const a = A0 + i * Math.PI / 4, c = r / Math.cos(A0); return [Math.sin(a) * c, -Math.cos(a) * c]; }; // r is measured to the middle of a side
const spin = ([x, z]) => [+(x * Math.cos(TURN) + z * Math.sin(TURN)).toFixed(2), +(-x * Math.sin(TURN) + z * Math.cos(TURN)).toFixed(2)];
export const meta = {
  id: 'buxton_memorial', name: 'Buxton Memorial Fountain',
  about: 'Built in 1865 to celebrate the end of slavery in the British Empire. It stood in Parliament Square until 1949.',
  kind: 'landmark', at: [51.49613, -0.12474], replaces: [],
  solid: [[0, 1, 2, 3, 4, 5, 6, 7].map(i => spin(corner(2.06, i)))],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, lathe, oct } = k, { parts, add } = bag(), ST = 0xb9ab93, PINK = 0x9b5f52, GREY = 0x8b8c8a, r = 1.72;
  add('plain', oct([[3.95, 0], [3.95, .06], [0, .06]], 0x9d978a), oct([[2.55, .06], [2.55, .22], [2.3, .22], [2.3, .4], [0, .4]], GREY));
  add('plain', oct([[.62, .4], [.55, .6], [.55, 3.6], [.8, 3.9], [0, 3.9]], ST)); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; add('plain', put(lathe([[.2, .4], [.16, .9], [.5, 1.12], [.56, 1.22], [.44, 1.2], [.1, 1.08]], PINK, far ? 8 : 18), { at: [Math.sin(a) * .95, 0, Math.cos(a) * .95] })); }
  const side = 2 * r * Math.tan(Math.PI / 8);
  add('plain', k.around(8, r, () => { const w = k.wallWith(side + .05, 2.05, .34, ST, [{ x: 0, y: 0, w: side * .72, h: 1.35, rise: 'pointed' }]); return [put(w, { at: [0, 2.6, 0] }), put(archBand(k, side * .72, 1.35, .12, .44, PINK, 'pointed'), { at: [0, 2.6, 0] }), put(k.plate([[-side / 2, 0], [side / 2, 0], [0, 1.15]], .22, ST), { at: [0, 4.6, .08] })]; }));
  add('plain', k.around(8, r / Math.cos(Math.PI / 8), () => [...[[0, 0], [-.15, -.08], [.15, -.08]].slice(0, far ? 1 : 3).map(([x, z], i) => k.cyl(i ? .07 : .12, i ? .07 : .13, 2.0, i ? 0x6f7f74 : PINK, far ? 6 : 10, x, 1.45, z)), box(.5, .16, .5, ST, 0, .5, 0), lathe([[.14, 2.4], [.25, 2.6], [.27, 2.7], [0, 2.7]], ST, 8), put(k.spire(.13, 0, 1.2, ST, 4), { at: [0, 4.6, 0] }), ...(far ? [] : [put(lathe([[.05, 0], [.1, .12], [.07, .3], [.09, .38], [0, .5]], 0x6a5a44, 8), { at: [0, 5.75, 0] })])], Math.PI / 8));
  const BAND = [0x5d6f78, 0x9a8a66, 0x62756a, 0x7f5a50, 0x5d6f78, 0x9f9278, 0x62756a, 0x5b6266], y0 = 5.0, y1 = 10.3; for (let i = 0; i < 8; i++) { const a = i / 8, b = (i + 1) / 8, R = t => 1.62 * (1 - t) + .06; add('paint', oct([[R(a), y0 + (y1 - y0) * a], [R(b), y0 + (y1 - y0) * b]], BAND[i])); if (!far) add('gold', oct([[R(a) + .03, y0 + (y1 - y0) * a - .03], [R(a) + .035, y0 + (y1 - y0) * a + .03]], 0xa88a4a)); }
  if (!far) add('paint', k.around(8, 1.1, () => put(k.plate([[-.2, 0], [.2, 0], [0, .55]], .3, 0x7d6b4a), { at: [0, 6.2, .06] })));
  add('gold', lathe([[.07, 10.25], [.14, 10.4], [.05, 10.55], [.03, 11.0], [0, 11.17]], 0xb08d4c, 8), box(.34, .05, .05, 0xb08d4c, 0, 10.85, 0));
  return { parts: {}, joints: { all: { at: [0, 0, 0], rot: [0, TURN, 0], parts } } };
}
