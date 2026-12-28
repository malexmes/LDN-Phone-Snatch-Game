// The green huts where cab drivers eat: boarded panels, a row of small windows, a hatch, deep eaves and a vent on the ridge. All three are this one plan.
import { bag, pane } from './_own.js';
const GREEN = 0x1f5a42, DEEP = 0x174634, ROT = { pz: 0, nz: Math.PI, px: Math.PI / 2, nx: -Math.PI / 2 };
/** C: turn, at (middle of the hut on the map), door (pz or nz), hatch, gable, roof colour. */
export const shelter = C => async (k, detail) => {
  const far = !!detail, { box, put } = k, { parts, add } = bag(), extra = [], X = 2.78, Z = 1.12, H = 2.55, side = (s, g) => put(g, { at: s === 'px' ? [X, 0, 0] : s === 'nx' ? [-X, 0, 0] : [0, 0, s === 'pz' ? Z : -Z], rot: [0, ROT[s], 0] });
  add('plain', box(X * 2 + .16, .2, Z * 2 + .16, 0x34363a, 0, .08, 0)); add('paint', box(X * 2, H - .15, Z * 2, GREEN, 0, .15 + (H - .15) / 2, 0));
  for (const s of ['pz', 'nz', 'px', 'nx']) { const w = s[1] === 'z' ? X * 2 : Z * 2, n = s[1] === 'z' ? 7 : 3, step = w / n;
    add('paint', side(s, [box(w + .06, .1, .06, DEEP, 0, 1.3, .02), box(w + .06, .09, .06, DEEP, 0, 1.62, .02), box(w + .06, .14, .08, DEEP, 0, 2.48, .02), box(w + .06, .14, .06, DEEP, 0, .27, .02), ...Array.from({ length: n + 1 }, (_, i) => box(.09, H - .2, .06, DEEP, -w / 2 + i * step, 1.36, .025))]));
    if (!far) add('paint', side(s, Array.from({ length: Math.round(w / .16) }, (_, i) => box(.012, .95, .012, DEEP, -w / 2 + i * .16, .78, .004))));
    for (let i = 0; i < n; i++) { const x = -w / 2 + step * (i + .5); if (s === C.door && i === 3) { add('paint', side(s, [box(.7, 1.95, .05, DEEP, x, 1.17, .04), box(.56, .55, .03, GREEN, x, .8, .06)])); add('window', side(s, k.card(.46, .55, x, 1.85, .075))); add('gold', side(s, k.ball(.03, 0xc9a24a, x + .27, 1.15, .1))); continue; }
      if (i % 2 === (n === 3 ? 1 : 0)) { const p = pane(k, x, 1.7, step - .2, .68, 0xcfd6cd, [1, far ? 0 : 1], .035); add('window', side(s, p.win)); add('paint', side(s, p.frame)); } } }
  { const s = C.hatch, g = [box(1.0, .05, .34, 0x6a4a30, 0, 1.58, .2)]; add('timber', side(s, g)); add('paint', side(s, put(box(1.0, .72, .035, GREEN), { at: [0, 2.42, .36], rot: [-1.15, 0, 0] })));
    extra.push(k.decal(side(s, k.card(.5, .62, -.72, 1.0, .06)), 128, 160, (c, w, h) => { c.fillStyle = '#20231f'; c.fillRect(0, 0, w, h); c.fillStyle = '#f3efe2'; c.font = `700 24px ${k.FONT}`; c.textAlign = 'center'; ['TEAS', 'BACON', 'ROLLS', 'SOUP'].forEach((t, i) => c.fillText(t, w / 2, 36 + i * 34)); }, { key: 'shelter-board' })); }
  const top = 1.15; add('paint', box(X * 2 + .75, .1, Z * 2 + .6, DEEP, 0, H + .05, 0)); add('roof', k.roof(X * 2 + .85, Z * 2 + .7, top, C.roof, C.gable ? 'gable' : 'hip', H + .1)); if (!far) for (let i = 1; i < 5; i++) add('roof', ...[-1, 1].map(s => put(box(X * 2 * (C.gable ? 1.13 : 1.13 - i * .13), .02, .05, 0x3e3c37), { at: [0, H + .1 + top * i / 5 + .02, s * (Z + .35) * (1 - i / 5)], rot: [s * .68, 0, 0] })));
  add('paint', box(.62, .5, .5, GREEN, 0, H + top + .15, 0), ...[0, 1, 2].map(i => box(.68, .03, .56, DEEP, 0, H + top + .06 + i * .13, 0))); add('roof', put(k.spire(.42, 0, .42, C.roof, 4), { at: [0, H + top + .4, 0] })); add('metal', k.cyl(.02, .03, .4, 0x2a2c2e, 6, 0, H + top + .95, 0), k.cyl(.07, .07, .7, 0x2a2c2e, 8, 1.5, H + top - .1, .2));
  for (const s of [-1, 1]) add('metal', k.bar([-X * .95, .95, s * (Z + .2)], [-.9, .95, s * (Z + .2)], .02, 0x1c1e20)); add('glow', side(C.door, box(.16, .22, .16, 0xffdf9e, 0, 2.42, .3))); add('metal', side(C.door, box(.2, .04, .2, 0x17181a, 0, 2.56, .3)));
  return { parts: {}, joints: { hut: { at: [C.at[0], 0, C.at[1]], rot: [0, C.turn, 0], parts, extra } } };
};
