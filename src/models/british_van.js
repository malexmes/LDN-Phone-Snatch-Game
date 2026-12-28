// A baker's van in two colours with a winged scone on the roof. The Flying Scone is made up. Our own work, worked out from numbers.
import { classic } from './_classic.js';
import { carved, ell, both, figure } from './_own.js';
export const meta = {
  id: 'british_van', name: 'The Flying Scone',
  about: 'An invented bakery with a real quarrel: in Devon the cream goes on a scone first, in Cornwall it is the jam.',
  kind: 'vehicle', demo: { roll: .3, speed: 0, brake: 1 },
};
export async function build(k, detail) {
  const far = !!detail, { box, put, card, lathe } = k, X = .9, BLUE = 0x5b9db4, CREAM = 0xeee3c8, c = classic(k, far, { number: 'JAM 1ST', back: 0, wheel: [.32, -1.42, 1.2, .84], lampY: .74, tailY: .78, lampX: .62, doors: [-.75], doorZ: -.85,
    rows: [[-2.12, .8, 0.41, .98], [-2.02, .87, 0.35, 1.08], [-1.7, .9, 0.33, 1.16], [-1.2, X, 0.32, 1.2], [1.2, X, 0.32, 1.2], [2.0, X, 0.33, 1.2], [2.1, .87, 0.37, 1.16]], cab: { lo: [.84, .86, -1.62, 2.09], hi: [.74, .79, -1.08, 2.02], y0: 1.18, y1: 1.92, panes: [[.03, .22]] } });
  c.parts.paint = [...c.parts.paint, ...c.parts.tint.map((g, i) => k.shade(g, (x, y, z, q) => q.set(i === 0 ? BLUE : CREAM)))]; delete c.parts.tint;
  const side = card(2.5, .5), art = (c2, w, h) => { c2.fillStyle = '#eee3c8'; c2.fillRect(0, 0, w, h); c2.textAlign = 'center'; c2.fillStyle = '#a81f2b'; c2.font = '700 96px Georgia, serif'; c2.fillText('THE FLYING SCONE', w / 2, 112, w - 60); c2.fillStyle = '#7a1520'; c2.font = 'italic 700 44px Georgia, serif'; c2.fillText('Baked at dawn. Argued over by lunch.', w / 2, 172, w - 120); };
  for (const s of [-1, 1]) { const t = Math.atan2(.055, .74); c.extra.push(k.decal(put(side.clone(), { at: [s * .84, 1.56, .55], rot: [0, s * Math.PI / 2, 0] }).applyMatrix4(new k.THREE.Matrix4().makeTranslation(s * .012, 0, 0)), 1024, 205, art, { key: 'scone-side' })); c.parts.paint.push(box(.014, .05, 3.9, 0xd9a441, s * .903, 1.0, .1)); }
  for (const s of [-1, 1]) c.parts.glass.push(put(card(.5, .4), { at: [s * .36, 1.55, 2.075], rot: [-.09, 0, 0] })); for (const g of c.parts.glass.slice(-2)) k.shade(g, (x, y, z, q) => q.set(0x10161a)); c.parts.matte.push(box(.012, 1.5, .012, 0x26343a, 0, 1.1, 2.1));
  const n = far ? 12 : 28, S = g => put(g, { at: [0, 1.98, .3] }); c.parts.plain = [S(lathe([[.3, 0], [.36, .06], [.37, .17], [.33, .22]], 0xc98d4a, n)), S(lathe([[.35, .29], [.38, .34], [.37, .44], [.25, .52], [0, .55]], 0xb87333, n))]; c.parts.paint.push(S(lathe([[.33, .2], [.39, .23], [.36, .27]], 0xa31a2a, n)), S(lathe([[.34, .26], [.4, .29], [.35, .32]], 0xf6efdc, n)));
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) c.parts.plain.push(S(put(k.plate([[0, -.05], [.42 - i * .06, .02], [.5 - i * .08, .1], [0, .07]].map(([x, y]) => [x * s, y]), .03, 0xfffaf0), { at: [s * .33, .3 - i * .05, i * .03], rot: [0, 0, s * (.62 - i * .22)] })));
  return c;
}
