// The wide oval box with two mouths: a black foot, a red body, a roof with a rolled edge. It faces -z. Our own work, worked out from numbers.
import { bag } from './_own.js';
export const meta = {
  id: 'edward_post_box', name: 'Edward VII pillar box', kind: 'street',
  about: 'The curly cipher on the front is that of Edward VII, who reigned from 1901 to 1910, so this box is over a century old.',
};
export async function build(k, detail) {
  const far = !!detail, { box, put, lathe } = k, { parts, add } = bag(), extra = [], RED = 0xb01c20, n = far ? 20 : 44, oval = g => put(g, { scale: [1.32, 1, 1] }), Y = g => put(g, { rot: [0, Math.PI, 0] });
  add('matte', oval(lathe([[.38, 0], [.38, .16], [.35, .2], [.345, .24]], 0x141415, n))); add('paint', oval(lathe([[.345, .22], [.345, 1.3], [.36, 1.32], [.36, 1.36], [.345, 1.38], [.345, 1.44], [.4, 1.47], [.42, 1.5], [.42, 1.55], [.39, 1.58], [.3, 1.61], [0, 1.645]], RED, n)));
  if (!far) add('paint', oval(lathe([[.348, .3], [.356, .31], [.348, .32]], RED, n)), k.around(20, .4, () => box(.05, .05, .03, 0x98161a, 0, 1.525, .0)).map(g => put(g, { scale: [1.32, 1, 1] })));
  const zf = x => .345 * Math.sqrt(1 - (x / (.345 * 1.32)) ** 2), at = (x, y, w, h, d, hex, o = 0) => Y(box(w, h, d, hex, x, y, zf(x) + o)); // x across the front as you look at it
  for (const s of [-1, 1]) { add('matte', at(s * .19, 1.24, .27, .045, .05, 0x070707, -.005)); add('paint', at(s * .19, 1.285, .31, .03, .08, RED, 0), at(s * .19, 1.2, .3, .02, .05, RED, 0)); extra.push(k.decal(Y(k.card(.17, .2, s * .18, 1.05, zf(.18) + .022)), 96, 112, (c, w, h) => { c.fillStyle = '#f2efe6'; c.fillRect(0, 0, w, h); c.fillStyle = '#23272c'; c.fillRect(8, 8, w - 16, 14); for (let i = 0; i < 6; i++) c.fillRect(10, 32 + i * 12, w - 20 - (i % 3) * 10, 4); }, { key: 'oval-times' })); add('paint', at(s * .18, 1.05, .2, .23, .03, RED, 0)); }
  if (!far) { add('paint', at(0, .72, .012, .9, .03, 0x7d1013), ...[-1, 1].map(s => at(s * .33, .7, .012, .82, .03, 0x7d1013, .0))); add('gold', at(.05, .98, .03, .06, .03, 0xb99a55, .005)); }
  extra.push(k.decal(Y(k.card(.26, .3, 0, .62, zf(0) + .02)), 160, 184, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = c.fillStyle = '#d8544f'; c.textAlign = 'center'; c.font = 'italic 700 112px Georgia, serif'; c.fillText('E', w / 2 - 22, 146); c.fillText('R', w / 2 + 26, 146); c.font = '700 34px Georgia, serif'; c.fillText('VII', w / 2, 178); c.lineWidth = 5; c.beginPath(); c.moveTo(48, 44); c.lineTo(44, 14); c.lineTo(62, 30); c.lineTo(80, 8); c.lineTo(98, 30); c.lineTo(116, 14); c.lineTo(112, 44); c.closePath(); c.stroke(); }, { key: 'oval-cipher', clear: true }));
  return { parts, extra };
}
