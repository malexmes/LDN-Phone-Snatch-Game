// A swelling iron post with four curled arms; on each arm a little figure holds up a lantern. Our own work, worked out from numbers.
import { bag, carved, person, figure } from './_own.js';
export const meta = {
  id: 'trafalgar_lamp', name: 'Trafalgar Square lamp',
  about: 'Look closely: on each arm of this lamp a small figure holds a lantern above its head.',
  kind: 'street',
};
export async function build(k, detail) {
  const far = !!detail, { put, lathe, box, cyl } = k, { parts, add } = bag(), I = 0x15171a, n = far ? 8 : 18, GOLD = 0xa8894a;
  add('plain', k.oct([[.62, 0], [.62, .12], [0, .12]], 0x8e8b84)); add('paint', k.oct([[.55, .1], [.55, .3], [.42, .36], [.36, .8], [.42, .86], [.3, .95]], I), lathe([[.3, .95], [.34, 1.1], [.22, 1.35], [.16, 1.5], [.2, 1.56], [.13, 1.7], [.1, 3.3], [.15, 3.4], [.17, 3.5], [.1, 3.62], [.09, 4.1], [.16, 4.2], [.16, 4.3], [.07, 4.4], [.05, 5.3], [.1, 5.4], [0, 5.42]], I, n)); if (!far) add('gold', lathe([[.205, 1.54], [.21, 1.57], [.205, 1.6]], GOLD, n), lathe([[.172, 3.48], [.178, 3.51], [.172, 3.54]], GOLD, n));
  const lamp = (x, y, z, s = 1) => { const P = g => put(g, { at: [x, y, z], scale: s }); add('glow', P(lathe([[.1, 0], [.17, .3], [.17, .34]], 0xffe2a6, far ? 6 : 8))); add('paint', P([lathe([[.06, -.06], [.11, 0]], I, 6), lathe([[.21, .33], [.2, .37], [.09, .48], [.05, .55], [.02, .66], [0, .67]], I, far ? 6 : 8)])); };
  lamp(0, 5.45, 0, 1.15);
  const boy = figure(k, person({ L: [[-.28, 1.62, .04], [-.12, 1.94, .04]], R: [[.28, 1.62, .04], [.12, 1.94, .04]] }), far ? .16 : .06, far ? .13 : .035, carved(k, 0x22252a));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, c = Math.sin(a), s = Math.cos(a), at = (r, y) => [c * r, y, s * r]; add('paint', k.tube([at(.08, 3.5), at(.4, 3.42), at(.75, 3.5), at(.95, 3.74)], .032, I, far ? 6 : 14, far ? 4 : 6), k.tube([at(.12, 4.05), at(.42, 4.0), at(.6, 3.8), at(.48, 3.65), at(.4, 3.78)], .02, I, far ? 6 : 14, 4), cyl(.12, .07, .07, I, 8, ...at(.95, 3.78)), put(k.copy(boy), { at: at(.95, 3.81), rot: [0, a, 0], scale: .36 })); lamp(...at(.95, 4.56), .95); }
  return { parts };
}
