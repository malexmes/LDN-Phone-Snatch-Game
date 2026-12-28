// A wedge of a pub: tall at the corner, low behind. Marble and mosaic below, brick above, a jolly friar over the door. Our own work, worked out from numbers.
import { bag, onWall, pane, carved, person, figure } from './_own.js';
export const meta = {
  id: 'blackfriar_pub', name: 'The Jolly Friar', kind: 'landmark',
  about: 'It stands on the site of a Dominican friary, whose black-robed friars gave Blackfriars its name and this pub its jolly statue.',
  at: [51.512152, -0.103665], replaces: [8936],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, prism, card } = k, { parts, add } = bag(), extra = [], BR = 0x8a5f49, ST = 0xcfc4ab, MAR = 0x5c6a5e, GOLD = 0xb9924a;
  const tall = [[5.4, 3.1], [-6.4, 8.7], [-7.4, 8.4], [-7.8, 7.1], [-1.8, -7.6], [.2, -7.2]].map(p => p), low = [[.2, -7.2], [6.2, -7.4], [6.5, -8.6], [8.7, -8.5], [8.6, -.4], [9.1, 1.7], [5.4, 3.1]], mid = [-1.6, 2.2];
  add('brick', prism(tall, 4.1, 14.4, BR)); add('plain', prism(tall, 0, 4.1, ST), prism(tall.map(([x, z]) => [mid[0] + (x - mid[0]) * 1.035, mid[1] + (z - mid[1]) * 1.035]), 14.0, 14.45, ST), prism(tall.map(([x, z]) => [mid[0] + (x - mid[0]) * 1.05, mid[1] + (z - mid[1]) * 1.05]), 4.0, 4.3, ST), prism(tall, 14.45, 15.3, BR));
  add('brick', prism(low, 0, 8.2, 0x86705a)); add('roof', prism(low, 8.2, 8.35, 0x8d949a)); add('plain', prism(tall, 15.3, 15.45, ST));
  const shop = (a, b, n, name) => { const W = onWall(k, a, b, mid), step = W.L / n; add('paint', W.put(box(W.L, .5, .16, 0x23382f, 0, .25, .06)));
    for (let i = 0; i < n; i++) { const x = -W.L / 2 + step * (i + .5), w = step * .68; for (const s of [-1, 1]) add('plain', W.put([box(.24, 2.9, .24, MAR, x + s * step * .43, 1.95, .1), box(.34, .22, .32, GOLD, x + s * step * .43, 3.4, .12)])); const p = pane(k, x, .65, w, 2.35, 0x3a2a1d, [far ? 0 : 1, 1], .08); add('window', W.put(p.win)); add('timber', W.put(p.frame)); if (!far) add('gold', W.put(k.torus(.3, .03, GOLD, x, 2.6, .07))); }
    if (name) extra.push(k.decal(W.put(card(Math.min(W.L - .4, 7.5), .5, 0, 3.75, .1)), 1024, 72, (c, w, h) => { c.fillStyle = '#23382f'; c.fillRect(0, 0, w, h); c.fillStyle = '#e2bd62'; c.font = `700 50px ${k.FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('T H E   J O L L Y   F R I A R', w / 2, h / 2 + 3); }, { key: 'friar-name', glow: .5 }));
    for (let f = 0; f < 3; f++) for (let i = 0; i < n; i++) { const x = -W.L / 2 + step * (i + .5), y = 5.3 + f * 3.05, p = pane(k, x, y, Math.min(1.25, step * .55), 1.75, 0xe0dac8, [1, 1], .09); add('window', W.put(p.win)); add('plain', W.put(p.frame), W.put(box(Math.min(1.7, step * .78), .3, .2, ST, x, y + 1.95, .06))); }
    for (let f = 0; f < 2; f++) add('plain', W.put(box(W.L + .05, .16, .14, ST, 0, 7.6 + f * 3.05, .05))); };
  shop(tall[0], tall[1], 5, 1); shop(tall[3], tall[4], 6, 1);
  { const a = [-6.4, 8.7], b = [-7.8, 7.1], W = onWall(k, a, b, mid); add('timber', W.put([box(1.15, 2.6, .12, 0x3a2418, 0, 1.3, .5), box(1.5, .2, .5, 0x3a2418, 0, 2.75, .5)])); add('plain', W.put([box(1.5, .5, .9, ST, 0, 4.25, .55)])); const p = pane(k, 0, 8.4, .8, 1.7, 0xe0dac8); add('window', W.put([p.win, card(.8, 1.7, 0, 12.2, .02)])); add('plain', W.put(p.frame));
    const friar = person({ robe: 1, cloak: 1, L: [[-.34, 1.16, .1], [-.13, 1.12, .24]], R: [[.34, 1.16, .1], [.13, 1.12, .24]] }); friar.push({ c: [0, .98, .06], r: [.27, .27, .25], rot: [0, 0, 0], k: .1 }); add('plain', W.put(put(figure(k, friar, far ? .09 : .04, far ? .07 : .022, carved(k, 0x2b2824)), { at: [0, 4.5, .6], scale: 1.35 }))); }
  for (const [x, z, y] of [[-2.2, -2.2, 17], [1.6, 3.2, 17]]) { add('brick', box(1.7, 3.0, .8, BR, x, y - 1.5, z)); add('plain', box(1.9, .2, 1, ST, x, y, z)); for (const d of [-.55, 0, .55]) add('plain', k.cyl(.12, .15, .7, 0xa65b3c, 8, x + d, y + .4, z)); }
  { const W = onWall(k, [9.1, 1.7], [5.4, 3.1], [5, -3]); add('paint', W.put([box(2.4, 2.6, .1, 0x23382f, 0, 1.3, .05)])); }
  return { parts, extra };
}
