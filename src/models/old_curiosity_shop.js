// A crooked little shop: green shopfront, leaning whitewashed upper floor and a big tiled hat of a roof. Our own work, worked out from numbers.
import { bag, onWall, pane } from './_own.js';
export const meta = {
  id: 'old_curiosity_shop', name: 'The Old Curiosity Shop', kind: 'landmark',
  about: 'A crooked 16th-century shop. Dickens may never have had it in mind: it only took the name after his novel came out.',
  at: [51.514988, -0.117316], replaces: [9454],
};
export async function build(k, detail) {
  const far = !!detail, { box, put, prism, shade } = k, { parts, add } = bag(), extra = [], GREEN = 0x3b5a4b, LIME = 0xe4dfd0, foot = [[-4.9, -1.3], [2.2, -3.8], [4.2, 1.5], [3.5, 3.8], [-3.4, 1.8]], m = [.2, .2], big = (s, t = 1) => foot.map(([x, z]) => [m[0] + (x - m[0]) * s, m[1] + (z - m[1]) * s * t]);
  add('brick', prism(foot, 0, 2.75, 0x6f4c3c)); add('plain', prism(big(1.05), 2.75, 4.75, LIME)); add('paint', prism(big(1.07), 2.6, 2.95, GREEN));
  { const e = big(1.17), t = big(.36), T = []; for (let i = 0; i < 5; i++) { const j = (i + 1) % 5, a = [e[i][0], 4.65, e[i][1]], b = [e[j][0], 4.65, e[j][1]], c = [t[j][0], 7.1, t[j][1]], d = [t[i][0], 7.1, t[i][1]], n = far ? 2 : 6, L = (p, q, u) => p.map((v, x) => v + (q[x] - v) * u); for (let r = 0; r < n; r++) { const u = r / n, v = (r + 1) / n, s = u => .1 * Math.sin(u * Math.PI); const A = L(a, d, u), B = L(b, c, u), C = L(b, c, v), D = L(a, d, v); A[1] -= s(u); B[1] -= s(u); C[1] -= s(v); D[1] -= s(v); T.push([A, D, C, B]); } T.push([[...[t[i][0], 7.1, t[i][1]]], [m[0], 7.42, m[1]], [m[0], 7.42, m[1]], [t[j][0], 7.1, t[j][1]]]); }
    const g = shade(k.quads(T, 0x9a4f34), (x, y, z, c) => c.multiplyScalar(.82 + .3 * k.hash(Math.floor(x * 3 + z * 3), Math.floor(y * 4)))); g.computeVertexNormals(); const N = g.attributes.normal; let up = 0; for (let i = 0; i < N.count; i++) up += N.getY(i); if (up < 0) { const p = g.attributes.position; for (let i = 0; i < p.count; i += 3) { const v = [p.getX(i), p.getY(i), p.getZ(i)]; p.setXYZ(i, p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)); p.setXYZ(i + 1, ...v); } g.computeVertexNormals(); } add('roof', g, prism(big(1.165), 4.6, 4.66, 0x54352a)); }
  const front = (a, b, kinds, sign) => { const W = onWall(k, a, b, m), step = W.L / kinds.length; kinds.forEach((q, i) => { const x = -W.L / 2 + step * (i + .5);
    if (q === 'd') { add('paint', W.put([box(.95, 2.15, .1, GREEN, x, 1.1, .05), box(.7, .6, .03, 0x2f483c, x, .55, .11)])); add('window', W.put(k.card(.7, .95, x, 1.5, .11))); add('metal', W.put(k.ball(.035, 0xb49a55, x + .36, 1.05, .14))); }
    else { const p = pane(k, x, .8, step - .3, 1.4, GREEN, [far ? 1 : 3, far ? 0 : 2], .09); add('window', W.put(p.win)); add('paint', W.put(p.frame), W.put(box(step - .1, .7, .12, 0xcfc8b6, x, .36, .03))); } add('paint', W.put(box(.12, 2.6, .16, GREEN, x + step / 2 - .02, 1.3, .05))); });
    const up = onWall(k, big(1.05)[foot.indexOf(a)], big(1.05)[foot.indexOf(b)], m); for (const s of sign ? [-.41, -.17, .42] : [0]) { const p = pane(k, s * up.L, 3.25, .78, 1.05, GREEN, [1, far ? 0 : 2], .07); add('window', up.put(p.win)); add('paint', up.put(p.frame)); }
    if (sign) extra.push(k.decal(up.put(k.card(2.9, 1.3, .13 * up.L, 3.85, .03)), 512, 230, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#23211d'; c.textAlign = 'center'; c.font = 'italic 700 46px Georgia, serif'; c.fillText('The', w / 2, 56); c.font = '700 60px Georgia, serif'; c.fillText('Old Curiosity', w / 2, 124); c.fillText('Shop', w / 2, 194); }, { key: 'curiosity', clear: true })); };
  front(foot[3], foot[4], ['w', 'd', 'w', 'w', 'd', 'w'], 1); front(foot[4], foot[0], ['w', 'w'], 0); front(foot[2], foot[3], ['w'], 0);
  for (const [x, z] of [[2.6, -1.9], [-3.6, -.5]]) { add('brick', box(.75, 7.1, .8, 0x7a5645, x, 3.6, z)); add('plain', box(.9, .16, .95, 0x9a8a78, x, 7.1, z)); for (const d of [-.17, .17]) add('plain', k.cyl(.09, .11, .35, 0xa65b3c, 8, x + d, 7.33, z)); }
  { const W = onWall(k, foot[3], foot[4], m); add('metal', W.put([k.bar([2.9, 3.0, .1], [2.9, 3.0, .7], .015, 0x17181a), box(.2, .03, .2, 0x17181a, 2.9, 2.98, .7)])); add('glow', W.put(box(.16, .24, .16, 0xffd894, 2.9, 2.83, .7))); }
  return { parts, extra };
}
