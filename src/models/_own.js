// What the replacement landmarks share. Every shape here is worked out from numbers: nothing comes from a scan or a downloaded model.
import { cap, ell, both, chain, figure } from './_figures.js';
/** A bag of parts: add('stone', shape, [shapes...]) and take .parts at the end. */
export function bag() { const parts = {}; return { parts, add: (slot, ...g) => { (parts[slot] ??= []).push(...g.flat(4).filter(Boolean)); } }; }
/** Paint for carved figures: darker in the folds, lighter on top. */
export const carved = (k, hex, deep = .42) => { const c = new k.THREE.Color(hex); return (q, open, up) => q.copy(c).multiplyScalar((deep + (1 - deep) * open) * (.94 + .12 * up)); };
/** Puts things on the outside of the wall from a to b ([x, z] each): built facing +z, x along the wall from its middle. mid = a point inside. */
export function onWall(k, a, b, mid = [0, 0]) {
  let dx = b[0] - a[0], dz = b[1] - a[1]; const L = Math.hypot(dx, dz), cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2; let nx = -dz / L, nz = dx / L; if ((cx - mid[0]) * nx + (cz - mid[1]) * nz < 0) { nx = -nx; nz = -nz; }
  const yaw = Math.atan2(nx, nz); return { L, yaw, put: g => k.put(g, { at: [cx, 0, cz], rot: [0, yaw, 0] }) };
}
/** A sash or casement window: { win, frame }, base centre at x, y, on a wall face at z = 0. */
export function pane(k, x, y, w, h, frame = 0xd9d6cc, bars = [1, 1], t = .07) {
  const F = [k.box(w + t * 2, t, .12, frame, x, y + h + t / 2, .03), k.box(w + t * 3, t * 1.2, .18, frame, x, y - t / 2, .05), ...[-1, 1].map(s => k.box(t, h, .1, frame, x + s * (w + t) / 2, y + h / 2, .03))];
  for (let i = 1; i <= bars[0]; i++) F.push(k.box(.035, h, .04, frame, x - w / 2 + w * i / (bars[0] + 1), y + h / 2, .035)); for (let i = 1; i <= bars[1]; i++) F.push(k.box(w, .035, .04, frame, x, y + h * i / (bars[1] + 1), .035));
  return { win: k.card(w, h, x, y + h / 2, .02), frame: F };
}
/** A row of battlements w long. */
export const teeth = (k, w, y, hex, d = .4, step = 1.1, h = .7) => { const n = Math.max(2, Math.round(w / step)), s = w / (n * 2 - 1); return Array.from({ length: n }, (_, i) => k.box(s, h, d, hex, -w / 2 + s * (i * 2 + .5), y + h / 2, 0)); };
/** Open ring of arch: outline w wide, h tall, band thick. */
export const archBand = (k, w, h, band, d, hex, rise = 'round') => k.plate(k.archPts(w + band * 2, h + band, rise), d, hex, [k.archPts(w, h, rise).map(([x, y]) => [x, Math.max(y, .002)])]);

// ---- figures, about 1.8 m tall, facing +z
const hd = (y, z = .01) => [ell([0, y, z], [.092, .125, .11], [0, 0, 0], .02), ell([0, y - .03, z + .1], [.02, .035, .03], [0, 0, 0], .03), ell([0, y - .085, z + .055], [.05, .04, .05])];
/** o: robe, coat, crown, hat, cloak; L and R: elbow and hand of each arm. */
export function person(o = {}) {
  const L = o.L || [[-.33, 1.14, .02], [-.2, .98, .2]], R = o.R || [[.33, 1.14, .02], [.2, .98, .2]], P = [cap([0, 1.02, 0], [0, 1.36, 0], .165, .19), cap([-.16, 1.43, 0], [.16, 1.43, 0], .085), cap([0, 1.45, 0], [0, 1.6, .01], .055, .05, .025), ...hd(1.68)];
  for (const [s, a] of [[-1, L], [1, R]]) P.push(cap([s * .22, 1.42, 0], a[0], .075, .06), cap(a[0], a[1], .06, .042), ell(a[1], [.05, .06, .05]));
  if (o.robe) P.push(cap([0, .16, 0], [0, 1.0, 0], .34, .18, .12), ...Array.from({ length: 7 }, (_, i) => { const t = i / 7 * Math.PI * 2; return cap([Math.sin(t) * .33, .06, Math.cos(t) * .33], [Math.sin(t) * .15, .95, Math.cos(t) * .15], .07, .04); }));
  else P.push(...both([cap([.1, .95, 0], [.12, .5, .03], .105, .075), cap([.12, .5, .03], [.12, .1, 0], .07, .05), ell([.12, .05, .06], [.055, .05, .13])]));
  if (o.coat) P.push(cap([0, .62, 0], [0, 1.05, 0], .25, .18, .1)); if (o.cloak) P.push(cap([0, .35, -.17], [0, 1.4, -.12], .24, .16, .1));
  if (o.crown) P.push(cap([0, 1.76, 0], [0, 1.83, 0], .085, .1, .02)); if (o.hat) P.push(cap([-.12, 1.79, 0], [.12, 1.79, 0], .05), ell([0, 1.83, 0], [.1, .07, .1])); return P;
}
/** Sitting on a seat .45 high, knees towards +z. */
export function sitter(o = {}) {
  const P = [cap([0, .58, 0], [0, 1.0, -.04], .19, .2, .1), cap([-.17, 1.06, -.04], [.17, 1.06, -.04], .09), cap([0, 1.08, -.03], [0, 1.22, 0], .056, .05, .025), ...hd(1.31, .02)];
  for (const s of [-1, 1]) { const a = (s < 0 ? o.L : o.R) || [[s * .34, .8, .05], [s * .2, .68, .3]]; P.push(cap([s * .22, 1.04, -.04], a[0], .08, .062), cap(a[0], a[1], .06, .045), ell(a[1], [.05, .05, .055]), cap([s * .11, .53, .05], [s * .15, .52, .48], .115, .085), cap([s * .15, .52, .48], [s * .16, .1, .5 + (o.kick || 0)], .078, .05), ell([s * .16, .05, .57 + (o.kick || 0)], [.055, .05, .14])); }
  if (o.robe) P.push(cap([-.12, .3, .42], [.12, .3, .42], .2, .2, .12), cap([-.16, .12, .4], [.16, .12, .4], .17, .17, .12)); if (o.crown) P.push(cap([0, 1.39, .01], [0, 1.45, .01], .085, .1, .02)); if (o.hat) P.push(cap([-.1, 1.41, 0], [.1, 1.41, 0], .05), ell([0, 1.45, 0], [.1, .06, .1])); return P;
}
/** A horse about 2.1 m to the ears, facing +z. lift: which legs are off the ground (0 to 3: front left, front right, back left, back right). */
export function horse(lift = []) {
  const P = [ell([0, 1.22, 0], [.29, .33, .72], [0, 0, 0], .15), ell([0, 1.28, .5], [.27, .36, .32], [0, 0, 0], .12), ell([0, 1.3, -.52], [.3, .35, .36], [0, 0, 0], .12), ...chain([[0, 1.36, .62], [0, 1.72, .9], [0, 2.02, 1.02]], [.24, .17, .13], 6, .08), cap([0, 2.04, 1.04], [0, 1.74, 1.42], .125, .075), ...both([cap([.06, 2.12, .98], [.075, 2.26, 1.0], .035, .012)]), ...chain([[0, 1.62, .66], [0, 1.95, .84], [0, 2.18, .97]], [.07, .08, .05], 6, .05), ...chain([[0, 1.5, -.84], [0, 1.3, -1.08], [0, .75, -1.12]], [.07, .1, .05], 6, .06)];
  [[-.17, .52], [.17, .52], [-.18, -.56], [.18, -.56]].forEach(([x, z], i) => { const up = lift.includes(i), f = i < 2; if (up && f) P.push(cap([x, 1.1, z], [x, .98, z + .5], .12, .08), cap([x, .98, z + .5], [x, .62, z + .36], .06, .045), ell([x, .56, z + .34], [.06, .07, .08])); else { const kn = f ? .02 : -.1; P.push(cap([x, 1.1, z], [x, .6, z + kn], .14, .075), cap([x, .6, z + kn], [x, .14, z + (f ? 0 : .02)], .062, .045), ell([x, .06, z + .03], [.07, .07, .09])); } }); return P;
}
/** A lion lying down with its head up, 5.6 m long, facing +z. */
export const lion = () => [ell([0, 1.1, -1.1], [.82, .92, 1.7], [0, 0, 0], .3), ...both([ell([.62, .9, -1.95], [.5, .9, .85], [0, 0, 0], .2), cap([.75, .3, -2.2], [.85, .26, -.9], .27, .24), cap([.6, 1.1, .5], [.62, .38, 1.0], .42, .32, .2), cap([.62, .33, .9], [.62, .3, 2.5], .31, .26), ell([.62, .28, 2.65], [.33, .27, .36]), ell([.4, 3.22, .95], [.17, .2, .1])]), ell([0, 1.75, .45], [.85, 1.15, .9], [.15, 0, 0], .3), ell([0, 2.45, .8], [.78, .92, .66], [0, 0, 0], .2), ell([0, 2.72, 1.3], [.48, .52, .5], [0, 0, 0], .12), ell([0, 2.5, 1.72], [.31, .27, .36], [0, 0, 0], .1), ell([0, 2.6, 2.03], [.13, .08, .09], [0, 0, 0], .05), ...both([ell([.2, 2.86, 1.68], [.13, .07, .12], [0, 0, 0], .06)]), ...chain([[0, .6, -2.7], [.7, .3, -3.0], [1.05, .25, -2.2], [1.0, .25, -1.3]], [.16, .13, .12, .2], 10, .08)];
export { cap, ell, both, chain, figure };
