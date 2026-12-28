// A granite drum with slit windows and one narrow door, a big lantern on top and a low parapet running off behind. Our own work, worked out from numbers.
import { bag } from './_own.js';
const TURN = Math.PI / 12;
const spin = ([x, z]) => [+(x * Math.cos(TURN) + z * Math.sin(TURN)).toFixed(2), +(-x * Math.sin(TURN) + z * Math.cos(TURN)).toFixed(2)];
const WALL = [-1.0, -5.0]; // the parapet, from the drum to its end pier
export const meta = {
  id: 'smallest_police_station', name: "Britain's smallest police station",
  about: 'This hollow lamp plinth became a one-man police lookout in the 1920s, with a phone line straight to Scotland Yard.',
  kind: 'landmark',
  at: [51.507943, -0.127406],
  replaces: [27475, 32479],
  solid: [
    Array.from({ length: 8 }, (_, i) => { const a = (i + .5) * Math.PI / 4; return spin([Math.sin(a) * 1.28, Math.cos(a) * 1.28]); }),
    [[-.32, -.9], [.32, -.9], [.32, WALL[1] - .3], [-.32, WALL[1] - .3]].map(spin),
  ],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, oct, lathe } = k, { parts, add } = bag(), extra = [], G = 0x9a9891, D = 0x827f78, IRON = 0x1d1c1a;
  add('stone', oct([[1.32, 0], [1.32, .5], [1.2, .58], [1.2, .72], [1.05, .8], [1.02, 3.05]], G)); add('plain', oct([[1.02, 3.05], [1.18, 3.15], [1.26, 3.3], [1.26, 3.45], [1.05, 3.52], [.98, 4.0], [1.08, 4.08], [.8, 4.25], [0, 4.3]], D));
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, f = g => put(g, { rot: [0, a, 0] }); if (i === 0) { add('timber', f([box(.62, 1.95, .06, 0x2a2f38, 0, 1.75, 1.03)])); add('glass', f(k.card(.34, .5, 0, 2.2, 1.065))); add('plain', f([box(.12, 2.1, .1, D, -.37, 1.8, 1.03), box(.12, 2.1, .1, D, .37, 1.8, 1.03), box(.86, .14, .14, D, 0, 2.82, 1.03)])); } else add('matte', f([box(.09, .95, .03, 0x0d0e10, -.13, 2.2, 1.03), box(.09, .95, .03, 0x0d0e10, .13, 2.2, 1.03)])); if (!far) add('plain', f(box(.8, .04, .03, D, 0, 1.2, 1.045))); }
  add('metal', lathe([[.5, 4.28], [.42, 4.4], [.2, 4.55], [.22, 4.75], [.42, 4.95], [.44, 5.0]], IRON, far ? 10 : 16)); add('glow', oct([[.4, 5.0], [.52, 5.35], [.52, 5.7], [.36, 5.95]], 0xffe6b0)); add('metal', k.around(8, 0, () => [k.bar([.16, 5, .4], [.21, 5.4, .51], .02, IRON), k.bar([.21, 5.4, .51], [.21, 5.7, .51], .02, IRON), k.bar([.21, 5.7, .51], [.14, 5.96, .35], .02, IRON)]), lathe([[.42, 5.93], [.44, 6.0], [.3, 6.2], [.14, 6.32], [.14, 6.42], [.06, 6.5], [.03, 6.72], [0, 6.74]], IRON, far ? 10 : 16));
  const L = WALL[0] - WALL[1]; add('stone', box(.5, .85, L, G, 0, .42, (WALL[0] + WALL[1]) / 2)); add('plain', box(.64, .16, L, D, 0, .92, (WALL[0] + WALL[1]) / 2), box(.72, 1.15, .7, G, 0, .57, WALL[1] + .05), put(k.spire(.4, 1.15, 1.35, D, 4, .2), { at: [0, 0, WALL[1] + .05] }));
  return { parts: {}, joints: { all: { at: [0, 0, 0], rot: [0, TURN, 0], parts, extra } } };
}
