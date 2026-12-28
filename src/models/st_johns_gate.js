// A ragstone gatehouse: two square towers, a vaulted way between them, one tall window over the arch and battlements all round. Our own work, worked out from numbers.
import { bag, pane, teeth, archBand } from './_own.js';
const TURN = Math.PI / 9, C = Math.cos(TURN), S = Math.sin(TURN), FROM = [15.75, 1.66], TO = [-6.55, 3.3];
const toMap = ([x, z]) => [TO[0] + (x - FROM[0]) * C + (z - FROM[1]) * S, TO[1] - (x - FROM[0]) * S + (z - FROM[1]) * C];
const toGate = (x, z) => [FROM[0] + (x - TO[0]) * C - (z - TO[1]) * S, FROM[1] + (x - TO[0]) * S + (z - TO[1]) * C];
export const meta = {
  id: 'st_johns_gate', name: "St John's Gate",
  about: 'Built in 1504 as the way into a priory of crusading knights. The Order of St John, of ambulance fame, is still at home here.',
  kind: 'landmark', at: [51.5220, -0.1027],
  replaces: [988, 28848],
  solid: [ // the two piers; the way between them is open
    [[10.7, -4.4], [11, -6.3], [13.9, -6.3], [13.9, -4.6], [16.9, -4.6], [17.05, 2.6], [16.75, 5.1], [14.25, 5.2], [14.2, 6.6], [11.4, 6.7], [10.9, 5.5]],
    [[22, -4.7], [25, -4.8], [25, -6.8], [28.5, -6.8], [28.5, 4.7], [22.75, 4.8], [22.4, 2.4]]].map(r => r.map(toMap)),
};
export async function build(k, detail) {
  const far = !!detail, { box, put, plate } = k, { parts, add } = bag(), ST = 0x9d9684, DK = 0x857e6d, LT = 0xb8b09c, TILE = 0x7d4436, H = 11.6;
  // on the gate's own plan: x across the front, z through the arch; the way runs from x = 17 to 22.4
  const blk = (x0, x1, z0, z1, h, hex = ST) => box(x1 - x0, h, z1 - z0, hex, (x0 + x1) / 2, h / 2, (z0 + z1) / 2), fr = (x, z, back, g) => put(g, { at: [x, 0, z], rot: [0, back ? Math.PI : 0, 0] });
  add('stone', blk(10.9, 17, -4.5, 5.1, H), blk(22.4, 28.4, -4.7, 4.75, H), blk(11.2, 14.1, 4.6, 6.6, 13.2), blk(11, 13.9, -6.3, -4, 13.2), blk(25.2, 28.4, 4, 6.3, 13.2), blk(25, 28.4, -6.8, -4, 13.2));
  for (const back of [0, 1]) { const z = back ? -4.4 : 4.6; add('stone', fr(19.7, z, back, k.wallWith(5.6, H, .9, ST, [{ x: 0, y: 0, w: 4.2, h: 5.3, rise: 'pointed' }]))); add('plain', fr(19.7, z, back, put(archBand(k, 4.2, 5.3, .32, .25, LT, 'pointed'), { at: [0, 0, .5] })), fr(19.7, z, back, [box(5.5, .2, .3, LT, 0, 6.4, .5), box(5.5, .2, .3, LT, 0, 10.4, .5)]), put(teeth(k, 5.6, 0, ST, .5, 1.2, .75), { at: [19.7, H, back ? z - .1 : z + .1] }));
    { const p = pane(k, 0, 7.0, 1.7, 2.3, LT, [2, far ? 1 : 2], .14); add('window', fr(19.7, z, back, put(p.win, { at: [0, 0, .46] }))); add('plain', fr(19.7, z, back, put(p.frame, { at: [0, 0, .46] }))); } for (const s of [-1, 1]) add('plain', fr(19.7, z, back, put(plate([[-.24, .3], [.24, .3], [.24, -.08], [0, -.35], [-.24, -.08]], .1, LT), { at: [s * 1.7, 6.95, .5] })));
    for (const [x0, x1, zz] of [[11.2, 14.1, back ? -6.3 : 6.6], [25.2, 28.4, back ? -6.8 : 6.3], [14.2, 16.9, back ? -4.5 : 5.1], [22.5, 25, back ? -4.7 : 4.75]]) { const x = (x0 + x1) / 2, w = x1 - x0; for (const y of [2.2, 5.2, 8.2]) { const p = pane(k, 0, y, Math.min(.85, w * .3), 1.25, LT, [1, far ? 0 : 1], .1); add('window', fr(x, zz, back, p.win)); add('plain', fr(x, zz, back, p.frame)); } add('plain', fr(x, zz, back, [box(w + .1, .2, .24, LT, 0, 6.4, .05), box(w + .16, .5, .3, DK, 0, .25, .08)])); } }
  for (const [x0, x1, z0, z1] of [[11.2, 14.1, 4.6, 6.6], [11, 13.9, -6.3, -4], [25.2, 28.4, 4, 6.3], [25, 28.4, -6.8, -4]]) { const x = (x0 + x1) / 2, z = (z0 + z1) / 2, w = x1 - x0 + .2, d = z1 - z0 + .2; add('plain', box(w, .22, d, LT, x, 13.2, z)); for (const s of [-1, 1]) add('stone', put(teeth(k, w, 13.3, ST, .32, 1.1), { at: [x, 0, z + s * (d / 2 - .16)] }), put(teeth(k, d - .1, 13.3, ST, .32, 1.1), { at: [x + s * (w / 2 - .16), 0, z], rot: [0, Math.PI / 2, 0] })); }
  for (const [x, w] of [[13.95, 6.1], [25.4, 6]]) add('roof', put(k.roof(w - .3, 8.2, 2.2, TILE, 'gable', H), { at: [x, 0, .2] }), put(k.roof(8, w - .4, 2.1, TILE, 'hip', H - .02), { at: [x, 0, .2], rot: [0, Math.PI / 2, 0] })); add('roof', box(5.6, .2, 8.4, 0x74787a, 19.7, H - .3, .1)); add('plain', box(5.6, .4, 8.2, DK, 19.7, 5.65, .1));
  if (!far) for (const z of [-2.4, .1, 2.6]) add('plain', put(archBand(k, 4.9, 5.35, .22, .3, LT, 'pointed'), { at: [19.7, 0, z] })); add('brick', box(1.2, 3, .9, 0x7a5a48, 14, 13.6, 1)); add('plain', box(1.35, .18, 1.05, LT, 14, 15.1, 1)); for (const d of [-.3, .3]) add('plain', k.cyl(.12, .14, .4, 0xa65b3c, 8, 14 + d, 15.35, 1));
  add('glow', box(.34, .5, .34, 0xffd894, 19.7, 4.2, .1)); add('metal', box(.42, .06, .42, 0x17181a, 19.7, 4.48, .1), k.bar([19.7, 4.5, .1], [19.7, 5.5, .1], .02, 0x17181a));
  const o = toMap([0, 0]); return { parts: {}, joints: { gate: { at: [o[0], 0, o[1]], rot: [0, TURN, 0], parts } } };
}
