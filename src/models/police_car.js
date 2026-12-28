// A patrol car for the made-up London force: our own bodywork, chequers and lights.
import { car } from './_car.js';
import { plate as regPlate } from './_car.js';
// Metropolitan-style area car: an estate (openly licensed body, see credits) in Battenburg livery, with crew, light bar and strobes.
// The livery is projected on the bodywork by the paint shader, so it follows every curve and skips glass, trim and handles.
export const meta = {
  id: 'police_car', name: 'Police car',
  about: 'The blue and yellow squares are called Battenburg markings, after the chequered cake; they are made to be seen from 500 metres.',
  kind: 'vehicle', demo: { siren: 1, speed: 0, brake: 0, roll: .3 },
};
const YEL = '#dbe616', BLU = '#0a3aa6', RED = '#c9151b';
let liv, mats = {};

function livery(k) { // one 2048 sheet: left side, right side, plan view, tail
  if (liv) return liv;
  const c = document.createElement('canvas'); c.width = c.height = 2048; const x = c.getContext('2d'), S = 2048 / 4.7;
  x.fillStyle = '#fff'; x.fillRect(0, 0, 2048, 2048); x.textAlign = 'center'; x.textBaseline = 'middle';
  const word = (t, px, py, w, h, col) => { x.save(); x.translate(px, py); x.font = `700 200px ${k.FONT}`; const m = x.measureText(t), asc = m.actualBoundingBoxAscent, des = m.actualBoundingBoxDescent; x.scale(w / m.width, h / (asc + des)); x.fillStyle = col; x.fillText(t, 0, (asc - des) / 2); x.restore(); };
  for (const s of [0, 1]) { // x along the car
    const X = z => (s ? 2.35 - z : z + 2.35) * S, Y = y => s * 448 + (1.28 - y) / 1.03 * 448, W = .36, y0 = .455, ym = .655, y1 = .855;
    const rect = (za, zb, ya, yb, col) => { x.fillStyle = col; const a = X(za), b = X(zb); x.fillRect(Math.min(a, b), Y(yb), Math.abs(b - a), Y(ya) - Y(yb)); };
    for (let i = 0; i < 11; i++) { if (i > 2 && i < 6) continue; const z = -2.06 + i * W; rect(z, z + W, ym, y1, i % 2 ? YEL : BLU); rect(z, z + W, y0, ym, i % 2 ? BLU : YEL); }
    rect(-2.06 + 3 * W, -2.06 + 6 * W, y0, y1, BLU); word('POLICE', X(-2.06 + 4.5 * W), Y((y0 + y1) / 2 - .025), .9 * S, .21 * 435, '#ffffff');
  }
  const plan = (t, cx, cz, w, h, col, front) => { const q = 768 / 1.8, r = front ? -1 : 1; x.save(); x.setTransform(0, r * q / 100, r * S / 100, 0, (cz + 2.35) * S, 896 + (cx + .9) * q); word(t, 0, 0, w * 100, h * 100, col); x.restore(); };
  plan('POLICE', 0, -1.62, 1.0, .25, BLU, true); plan('E27', 0, .92, .92, .56, '#14161a', false);
  // tail: red and yellow chevrons
  x.save(); x.beginPath(); x.rect(0, 1664, 900, 384); x.clip(); const q = 900 / 1.9, P = (a, y) => [(a + .95) * q, 1664 + (1.1 - y) / .811 * 384];
  x.fillStyle = YEL; x.fillRect(0, 1664, 900, 384); x.fillStyle = RED; for (let i = -8; i < 12; i += 2) for (const s of [-1, 1]) { const y = i * .13, H = .13; x.beginPath(); [[0, y + .95], [0, y + H + .95], [s * 1, y + H - .05], [s * 1, y - .05]].forEach((p, j) => x[j ? 'lineTo' : 'moveTo'](...P(...p))); x.fill(); }
  x.restore(); x.fillStyle = '#fff'; x.fillRect(0, P(0, .5)[1], 900, 200); word('POLICE', ...P(0, .452), .62 * q, .085 / .811 * 384, BLU);
  const t = new k.THREE.CanvasTexture(c); t.colorSpace = k.THREE.SRGBColorSpace; t.anisotropy = 8; return liv = { value: t };
}
function paintMat(k, map) {
  const id = map ? 'near' : 'far'; if (mats[id]) return mats[id];
  const T = k.THREE, m = new T.MeshPhysicalMaterial({ map: map || null, roughness: .3, metalness: 0, clearcoat: .8, clearcoatRoughness: .07, side: map ? T.DoubleSide : T.FrontSide, vertexColors: !map }), L = livery(k);
  m.name = 'police paint ' + id;
  m.onBeforeCompile = s => {
    s.uniforms.tLiv = L; s.uniforms.uNight = k.U.uNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 qP, qN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nqP = position; qN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 qP, qN; uniform sampler2D tLiv; uniform float uNight; float qPaint; vec3 qLiv;')
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 c = diffuseColor.rgb, n = normalize(qN), g = vec3(1.); float lum = max(c.b, 1e-4);
        ${map ? 'qPaint = smoothstep(.22, .42, (c.b - c.r) / lum); float ao = clamp(lum / .36, 0., 1.);' : 'qPaint = step(.5, c.r); float ao = .88;'}
        float R = step(0., n.x);
        vec2 us = vec2((mix(qP.z, -qP.z, R) + 2.35) / 4.7, 1. - (R * 448. + clamp((1.28 - qP.y) / 1.03, .01, .99) * 448.) / 2048.);
        vec2 ut = vec2((qP.z + 2.35) / 4.7, 1. - (896. + clamp((qP.x + .9) / 1.8, .01, .99) * 768.) / 2048.);
        vec2 ur = vec2((qP.x + .95) / 1.9 * 900. / 2048., 1. - (1664. + clamp((1.1 - qP.y) / .811, .01, .99) * 384.) / 2048.);
        vec3 cs = texture2D(tLiv, us).rgb, ct = texture2D(tLiv, ut).rgb, cr = texture2D(tLiv, ur).rgb;
        if (abs(n.x) > .6) g = cs; else if (n.y > .6) g = ct; else if (n.z > .45 && qP.z > 1.9 && qP.y > .33) g = cr;
        qLiv = g; vec3 white = vec3(.80, .815, .83) * g;
        diffuseColor.rgb = mix(c * .8 + .004, white * mix(.16, 1., pow(ao, .8)), qPaint);
        ${map ? 'if (!gl_FrontFacing) { diffuseColor.rgb = vec3(.022, .023, .026); qPaint = 0.; }' : ''} }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(.62, .3, qPaint);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= qPaint;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ float sat = max(qLiv.r, max(qLiv.g, qLiv.b)) - min(qLiv.r, min(qLiv.g, qLiv.b)); totalEmissiveRadiance += qLiv * qPaint * smoothstep(.2, .6, sat) * mix(.03, .06, uNight); }');
  };
  m.customProgramCacheKey = () => 'police-paint-' + id; return mats[id] = m;
}
function glassMat(k) { if (mats.glass) return mats.glass; const m = new k.THREE.MeshPhysicalMaterial({ color: 0x05080a, roughness: .04, metalness: 0, transparent: true, opacity: .74, depthWrite: false, clearcoat: 1, clearcoatRoughness: .03 }); m.name = 'police glass'; m.userData.noShadow = true; return mats.glass = k.reflective(m); }
function lampMat(k, src) { if (mats.lamp) return mats.lamp; const m = src.clone(); m.name = 'police lamps'; m.alphaTest = 0; m.roughness = .16; m.userData.noShadow = true; m.onBeforeCompile = s => { s.uniforms.uNight = k.U.uNight; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float qZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nqZ = position.z;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight; varying float qZ;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 c = diffuseColor.rgb; float amber = step(c.r * .12, c.g) * step(c.b * 2.2, c.g); totalEmissiveRadiance += c * mix(vec3(.12), vec3(2.4, 2.3, 2.1), uNight) * (1. - amber * .9) * (1. - step(0., qZ) * step(c.r * .5, c.g) * .97); }'); }; m.customProgramCacheKey = () => 'police-lamp'; return mats.lamp = m; }
function haloMat(k) { // soft blue bloom round each flash, stronger after dark
  if (mats.halo) return mats.halo; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(120,160,255,1)'); g.addColorStop(.12, 'rgba(50,95,255,.6)'); g.addColorStop(.4, 'rgba(20,50,255,.17)'); g.addColorStop(1, 'rgba(0,20,255,0)'); x.fillStyle = '#000'; x.fillRect(0, 0, 128, 128); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new k.THREE.CanvasTexture(c); t.colorSpace = k.THREE.SRGBColorSpace; const m = new k.THREE.MeshBasicMaterial({ map: t, transparent: true, blending: k.THREE.AdditiveBlending, depthWrite: false, vertexColors: true, fog: false }); m.name = 'police halo'; m.userData.noShadow = true;
  m.onBeforeCompile = s => { s.uniforms.uNight = k.U.uNight; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNight;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb *= mix(.45, 1.15, uNight);'); }; m.customProgramCacheKey = () => 'police-halo'; return mats.halo = m;
}
const plates = (k, geo) => k.decal(geo, 512, 256, (c, w, h) => { for (const b of [0, 1]) { c.save(); c.translate(0, b * 128); c.scale(1, 128 / 111); regPlate(c, 'LX25 PCB', 0, 0, w / 520, b); c.restore(); } }, { key: 'police-plates', rough: .35 });
const uvRow = (g, row) => { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, (1 - row + u.getY(i)) / 2); return g; };

// the flashing lamps: left and right half share the job. y = top of the roof bar
function flash(k, s, detail) {
  const B = 0x2f62ff, W = 0xa9c4ff, p = [], y = 1.505, cy = -.9, bz = .04, h = [];
  if (detail) p.push(k.box(.52, .078, .3, B, s * .31, y + cy, bz));
  else {
    for (let i = 0; i < 4; i++) for (const f of [-1, 1]) { p.push(k.box(.108, .046, .012, B, s * (.07 + i * .122), y + cy, bz + f * .151)); for (let j = 0; j < 3; j++) p.push(k.box(.018, .018, .004, 0xffffff, s * (.07 + i * .122) + (j - 1) * .034, y + cy, bz + f * .158)); }
    p.push(k.box(.012, .046, .2, B, s * .578, y + cy, bz), k.box(.46, .006, .16, B, s * .29, y + cy + .04, bz));
    for (const [x, yy, z] of [[.17, .60, -2.247], [.3, 1.0, 2.197]]) p.push(k.box(.13, .034, .02, B, s * x, yy + cy, z), k.box(.09, .012, .004, W, s * x, yy + cy, z + Math.sign(z) * .011));
  }
  const c = (w, hh, x, yy, z, ry, rx = 0) => h.push(k.paint(new k.THREE.PlaneGeometry(w, hh), 0xffffff, x, yy, z, rx, ry));
  c(1.5, .95, s * .3, y + cy, bz - .17, Math.PI); c(1.5, .95, s * .3, y + cy, bz + .17, 0); c(.9, .8, s * .62, y + cy, bz, s * Math.PI / 2);
  if (!detail) { c(.55, .4, s * .17, .60 + cy, -2.32, Math.PI); c(2.5, 5.6, s * 1.25, .035 + cy, 0, 0, -Math.PI / 2); const P = h.at(-1).attributes, n = P.position; for (let i = 0; i < n.count; i++) P.uv.setX(i, .5 + s * n.getX(i) / 5); }
  for (const g of h) if (g.attributes.position.getY(0) < -.8) { const a = g.attributes.color; for (let i = 0; i < a.count; i++) a.setXYZ(i, .8, .8, .8); }
  return { at: [0, .9, 0], parts: { signal: p }, extra: [{ geo: k.merge(h), mat: haloMat(k) }] };
}
function animate(J, t, s) {
  const c = ((t % .84) + .84) % .84, on = (a) => c > a && c < a + .11 || c > a + .19 && c < a + .3; // a double pulse each side, in turn
  J.blueL.scale.setScalar(s.siren && on(0) ? 1 : 1e-4); J.blueR.scale.setScalar(s.siren && on(.42) ? 1 : 1e-4); J.brake.scale.setScalar((s.brake ?? 0) > .5 ? 1 : 1e-4);
  if (J.front) { J.front.rotation.x = -(s.roll ?? 0); J.rear.rotation.x = -(s.roll ?? 0); }
}

function far(k) {
  const { box } = k, W = 0xffffff, G = 0x0c1114;
  const sec = (z, w, lo, top) => [[-w * .92, lo, z], [-w, .45, z], [-w, .84, z], [-w * .9, top, z], [0, top + .02, z], [w * .9, top, z], [w, .84, z], [w, .45, z], [w * .92, lo, z]].reverse();
  const rows = [sec(-2.3, .5, .3, .7), sec(-2.12, .76, .24, .82), sec(-1.1, .88, .22, .98), sec(.4, .88, .22, .97), sec(1.6, .87, .24, .97), sec(2.27, .72, .32, .97)], cap = i => rows[i].map(() => [0, .6, rows[i][0][2]]);
  const body = k.skin([cap(0), ...rows, cap(5)], W, { closeU: true, smooth: false }), quad = (a, b, c, d, h) => k.skin([[a, b], [d, c]], h, { smooth: false });
  const lo = [[-.76, -1.08], [.76, -1.08], [.78, 2.24], [-.78, 2.24]].map(([x, z]) => [x, .95, z]), hi = [[-.6, -.34], [.6, -.34], [.62, 1.78], [-.62, 1.78]].map(([x, z]) => [x, 1.4, z]);
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), cab = [quad(hi[3], hi[2], hi[1], hi[0], W)], win = [];
  const pane = (a, b, u0, u1, n) => { const q = (u, v) => mix(mix(lo[a], lo[b], u), mix(hi[a], hi[b], u), v).map((c, i) => c + n[i]); win.push(quad(q(u0, .06), q(u1, .06), q(u1, .9), q(u0, .9), G)); };
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; cab.push(quad(lo[j], lo[i], hi[i], hi[j], W)); }
  pane(1, 0, .05, .95, [0, .01, -.012]); pane(3, 2, .06, .94, [0, .008, .014]); for (const [u0, u1] of [[.1, .4], [.43, .68], [.71, .95]]) { pane(2, 1, 1 - u1, 1 - u0, [.014, .004, 0]); pane(0, 3, u0, u1, [-.014, .004, 0]); }
  const dark = []; for (const x of [-.75, .75]) for (const z of [-1.41, 1.37]) dark.push(k.cyl(.37, .37, .262, 0x0b0c0d, 12, x, .34, z, 0, 0, Math.PI / 2), k.cyl(.32, .32, .27, 0x17181a, 12, x, .32, z, 0, 0, Math.PI / 2), k.cyl(.2, .2, .282, 0x6b6f72, 7, x, .32, z, 0, 0, Math.PI / 2));
  const S = [-1, 1], at = (w, h, d, hex, x, y, z) => S.map(s => box(w, h, d, hex, s * x, y, z));
  return {
    parts: { matte: [...dark, box(1.16, .04, .32, 0x10131a, 0, 1.46, .04), box(.62, .16, .04, 0x2c2f32, 0, .68, -2.3), box(1.24, .15, .12, 0x101214, 0, .46, -2.26), ...at(.05, .1, 2.0, 0x15171a, .885, .26, 0), ...at(.16, .11, .1, 0x101214, .95, 1.0, -.62)], paint: box(1.15, .07, .29, 0x0c2c8e, 0, 1.505, .04), glass: win,
      glow: [...at(.28, .13, .12, 0xf4f1e6, .53, .68, -2.25), ...at(.17, .2, .06, 0x9c0f12, .62, .7, 2.255)] },
    extra: [{ geo: k.merge([body, ...cab]), mat: paintMat(k, null) }],
    joints: { blueL: flash(k, -1, 1), blueR: flash(k, 1, 1), brake: { at: [0, .9, 2.0], parts: { signal: at(.17, .12, .02, 0xb80402, .62, -.24, .29) } } }, animate,
  };
}

/** Close up: the saloon body from tools/cars, in our own livery, with a light bar. */
export async function build(k, detail) {
  if (detail) return far(k);
  const c = await car(k, 'car_saloon', 0, { who: 2 }), body = c.parts.car, { box } = k; delete c.parts.car; c.extra.push({ geo: k.shade(body, (x, y, z, q) => q.set(q.r > .12 ? 0xffffff : 0x111315)), mat: paintMat(k, null) });
  c.parts.matte = [c.parts.matte].flat().filter(Boolean); for (const g of c.parts.matte) g.deleteAttribute('uv'); const bar = [box(1.18, .03, .33, 0x15171a, 0, 1.461, .04), box(.07, .09, .2, 0x15171a, -.5, 1.415, .04), box(.07, .09, .2, 0x15171a, .5, 1.415, .04)], blue = [box(1.12, .06, .29, 0x0c2c8e, 0, 1.505, .04)]; c.parts.paint = [c.parts.paint, blue].flat().filter(Boolean); c.parts.matte.push(...bar); const go = c.animate;
  c.joints.blueL = flash(k, -1, 0); c.joints.blueR = flash(k, 1, 0); return { ...c, animate(J, t, s) { go(J, t, s); animate({ ...J, front: null, brake: J.brake || J.blueL }, t, s); } };
}
