// A timber-framed house two rooms high over a stone arch, one gable in the roof, and a low wing beside the passage behind. Our own work, worked out from numbers.
import { bag, pane, archBand } from './_own.js';
const TURN = -.8639, C = Math.cos(TURN), S = Math.sin(TURN), DX = -.25, turn = ([x, z]) => [(x + DX) * C + z * S, -(x + DX) * S + z * C];
export const meta = {
  id: 'barts_gatehouse', name: 'St Bartholomew’s Gatehouse',
  about: 'This Tudor house front lay hidden behind later work until a Zeppelin bomb shook it loose in the First World War.',
  kind: 'landmark', at: [51.518526, -0.100169],
  replaces: [6452],
  solid: [[[-.7, -7.5], [3.28, -7.5], [3.28, -2.2], [-.7, -2.2]].map(turn)],   // the back wing and the stepped passage under it
};
export async function build(k, detail) {
  const far = !!detail, { box, put, plate } = k, { parts, add } = bag(), OAK = 0x2b231d, LIME = 0xd9d2c2, STONE = 0x9a917f, w = 5.1, D = 3.4, z = 1.75;
  const front = g => put(g, { at: [.45, 0, z] }), wall = k.wallWith(w, 4.5, .55, STONE, [{ x: .1, y: 0, w: 2.5, h: 3.35, rise: 'pointed' }]);
  add('stone', front([wall, put(archBand(k, 2.5, 3.35, .28, .7, 0x867d6c, 'pointed'), { at: [.1, 0, .03] })]));
  add('stone', box(.9, 4.4, D + 1.6, STONE, -1.65, 2.2, -1), box(1.05, 4.4, D + 1.6, STONE, 2.45, 2.2, -1), box(w, .3, D + 1.6, 0x5c5144, .45, 4.35, -1));
  const storey = (y, h, out, bays) => {
    add('plain', box(w, h, D, LIME, .45, y + h / 2, z - D / 2 + out)); const f = g => put(g, { at: [.45, 0, z + out] }); add('timber', f([box(w + .1, .24, .2, OAK, 0, y + .05, .03), box(w + .06, .18, .14, OAK, 0, y + h - .09, .03)]));
    for (let i = 0; i < bays; i++) { const x = -w / 2 + .1 + i * (w - .2) / (bays - 1), mid = Math.abs(x) < 1.15; if (!mid || i === 0) add('timber', f(box(.13, h, .1, OAK, x, y + h / 2, .03))); else { add('timber', f(box(.11, .95, .1, OAK, x, y + .5, .03))); } }
    const p = pane(k, 0, y + 1.0, 2.2, 1.35, OAK, [3, far ? 0 : 1], .1); add('window', f(p.win)); add('timber', f(p.frame), f([box(2.9, .14, .3, OAK, 0, y + .9, .08), box(2.9, .12, .22, OAK, 0, y + 2.45, .06)]));
    if (!far) for (const s of [-1, 1]) for (const q of [0, 1]) add('timber', f(put(box(.1, 1.1, .08, OAK), { at: [s * (1.75 + q * .02), y + (q ? 2.1 : .65), .03], rot: [0, 0, s * (q ? -.75 : .75)] })));
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) add('timber', box(.06, h, .13, OAK, .45 + s * (w / 2), y + h / 2, z + out - .2 - j * .95)); };
  storey(4.5, 2.75, .12, 11); storey(7.25, 2.7, .3, 13);
  const y = 9.95; add('roof', put(k.roof(w + .5, D + .7, 2.6, 0x5e4a3d, 'gable', y), { at: [.45, 0, z - D / 2 + .3] }));
  add('plain', put(plate([[-1.15, 0], [1.15, 0], [0, 1.65]], .12, LIME), { at: [.45, y + .05, z + .42] })); { const p = pane(k, .45, y + .3, .7, .6, OAK, [1, 0]); add('window', put(p.win, { at: [0, 0, z + .5] })); add('timber', put(p.frame, { at: [0, 0, z + .5] })); }
  for (const s of [-1, 1]) add('timber', put(box(2.15, .18, .24, OAK), { at: [.45 + s * .62, y + .92, z + .5], rot: [0, 0, -s * .96] })); for (const s of [-1, 1]) add('roof', put(box(1.95, .08, 1.7, 0x5e4a3d), { at: [.45 + s * .6, y + .98, z - .35], rot: [0, 0, -s * .96] }));
  add('brick', box(.8, 13.2 - 4, 1.1, 0x7a5a48, 3.25, 8.8, -.3), box(.95, .25, 1.25, 0x8b6b56, 3.25, 13.3, -.3)); for (const d of [-.25, .25]) add('plain', k.cyl(.13, .16, .55, 0xa65b3c, 8, 3.25, 13.65, -.3 + d));
  // the wing at the back
  add('stone', box(3.9, 2.6, 5.2, STONE, 1.3, 1.3, -4.85)); add('plain', box(3.9, 2.4, 5.2, LIME, 1.3, 3.8, -4.85)); for (let i = 0; i < 7; i++) add('timber', box(.13, 2.4, .1, OAK, -.55 + i * .616, 3.8, -7.46), box(.1, 2.4, .13, OAK, -.66, 3.8, -7.3 + i * .8)); add('timber', box(4.05, .2, 5.35, OAK, 1.3, 2.65, -4.85));
  for (const x of [.3, 2.2]) { const p = pane(k, 0, 3.4, .9, 1.1, OAK, [1, 1]); add('window', put(p.win, { at: [x, 0, -7.47], rot: [0, Math.PI, 0] })); add('timber', put(p.frame, { at: [x, 0, -7.47], rot: [0, Math.PI, 0] })); }
  add('roof', put(k.roof(5.6, 4.4, 1.9, 0x5e4a3d, 'gable', 5), { at: [1.3, 0, -4.85], rot: [0, Math.PI / 2, 0] })); add('glow', k.box(.2, .3, .2, 0xffd9a0, .45, 3.5, .6)); add('metal', box(.26, .05, .26, 0x17181a, .45, 3.68, .6), k.cyl(.012, .012, .5, 0x17181a, 5, .45, 3.95, .6));
  return { parts: {}, joints: { gate: { at: [DX * C, 0, -DX * S], rot: [0, TURN, 0], parts } } };
}
