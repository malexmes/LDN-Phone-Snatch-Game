// Vigilante Man: his cape and his mask. The cape hangs from the rider's shoulders, lies along the back at a standstill and streams out behind at speed; the mask is a band across the eyes with two pale lenses.
// It follows whoever is riding: the city's own rider (src/hero.js) or the one who stands in for her (double.js). Both are posed before this is asked to move.
import * as THREE from 'three';
import { INDEX } from '../hero/rig.js';

const COLS = 8, ROWS = 13, LONG = .98, TOP = .36, HEM = .74, GOLD = '#e0a21b', PLUM = '#3a1f4d', V = () => new THREE.Vector3(), clamp = THREE.MathUtils.clamp;
const l = V(), r = V(), across = V(), along = V(), out = V(), down = V(), back = V(), dir = V(), at = V(), mid = V(), hips = V(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);

/** One small picture for both: the cloth with its letters on the left, the mask with its lenses on the right. */
function picture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = GOLD; g.fillRect(0, 0, 256, 256); g.fillStyle = PLUM; g.fillRect(256, 0, 256, 256);
  g.strokeStyle = PLUM; g.lineWidth = 9; g.beginPath(); g.moveTo(5, 0); g.lineTo(5, 251); g.lineTo(251, 251); g.lineTo(251, 0); g.stroke(); // a hem
  g.beginPath(); g.arc(128, 122, 62, 0, 7); g.fillStyle = PLUM; g.fill(); g.fillStyle = GOLD; g.font = "800 66px Cabin, 'Gill Sans', sans-serif"; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('VM', 128, 126);
  g.fillStyle = '#f6efda'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(384 + s * 26, 128, 15, 62, s * .1, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export class Cape {
  /** dbl: the stand-in rider (double.js), which knows the lead too. bike: for its speed. */
  constructor(dbl, bike) {
    this.dbl = dbl; this.bike = bike; this.t = 0; this.wind = 0; this.last = 0; const map = picture(), mat = new THREE.MeshStandardMaterial({ map, roughness: .82, side: THREE.DoubleSide }); mat.name = 'cape'; mat.userData.first = true;
    const g = new THREE.BufferGeometry(), uv = [], ix = []; for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) { uv.push(i / (COLS - 1) * .5, 1 - j / (ROWS - 1)); if (i < COLS - 1 && j < ROWS - 1) { const a = j * COLS + i; ix.push(a, a + COLS, a + 1, a + 1, a + COLS, a + COLS + 1); } }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COLS * ROWS * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(COLS * ROWS * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    this.cloth = new THREE.Mesh(g, mat); this.cloth.name = 'cape'; this.cloth.frustumCulled = false; this.cloth.castShadow = this.cloth.receiveShadow = true;
    // the mask: a band right round the head, its middle between the eyes
    // the seam is at the back: the ring is laid out from the back round to the back, so that the picture runs once across it
    const p = [], u = [], k = [], N = 28; for (let i = 0; i <= N; i++) { const a = (i / N - .5) * Math.PI * 2, x = Math.sin(a), z = Math.cos(a), h = .021 + .006 * Math.max(0, z); for (const s of [1, -1]) { p.push(x * .08, s * h, z * .1 - .072); u.push(.5 + i / N * .5, s > 0 ? 1 : 0); } if (i < N) { const b = i * 2; k.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); m.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); m.setIndex(k); m.computeVertexNormals(); this.mask = new THREE.Mesh(m, mat); this.mask.name = 'mask'; this.mask.frustumCulled = false; this.cloth.visible = this.mask.visible = false;
  }
  /** Once a picture, after the rider has been posed. on: is the game being played, or the plain city? */
  update(on) {
    const D = this.dbl, H = D.hero; if (!H?.body) return; if (this.cloth.parent !== H.root) H.root.add(this.cloth, this.mask); const own = D.on && D.mesh; if (this.bag !== !on) { this.bag = !on; H.body.bones[INDEX.bag].scale.setScalar(on ? .02 : 1); } /* no rucksack under a cape */ const seen = !!(on && H.on && !H.own); this.cloth.visible = this.mask.visible = seen; if (!seen) return;
    const now = performance.now() / 1000, dt = Math.min(.05, now - this.last || .016); this.last = now; const v = Math.abs(this.bike.v || 0); this.wind += (clamp(v / 9, 0, 1) - this.wind) * Math.min(1, dt * 2.5); this.t += dt * (1.6 + this.wind * 9); const w = this.wind, t = this.t, p = H.body.p, P = D.P;
    if (own) { l.copy(P[7]); r.copy(P[11]); hips.copy(P[0]); this.mask.position.addVectors(P[28], P[29]).multiplyScalar(.5); this.mask.quaternion.copy(D.R[5]); } else { l.copy(p[INDEX.armL]); r.copy(p[INDEX.armR]); hips.copy(p[INDEX.hips]); this.mask.position.addVectors(p[INDEX.eyeL], p[INDEX.eyeR]).multiplyScalar(.5); this.mask.quaternion.copy(H.body.q[INDEX.head]); }
    mid.addVectors(l, r).multiplyScalar(.5); across.subVectors(l, r).normalize(); along.subVectors(hips, mid).normalize(); out.crossVectors(across, along).normalize(); // away from the back
    down.copy(Y).applyQuaternion(q.copy(H.root.quaternion).invert()).negate(); back.set(0, 0, -1).addScaledVector(down, .12).normalize();
    const A = this.cloth.geometry.attributes.position.array, step = LONG / (ROWS - 1); at.copy(mid).addScaledVector(out, .1).addScaledVector(along, -.05); let n = 0;
    for (let j = 0; j < ROWS; j++) {
      const f = j / (ROWS - 1), wide = TOP + (HEM - TOP) * f, wave = Math.sin(t - f * 5.2) * (.02 + .16 * w) * f; for (let i = 0; i < COLS; i++) { const x = i / (COLS - 1) - .5, fold = Math.cos(x * 13 + t * .35) * .018 * f - x * x * .3 * (1 - f * .6) + Math.sin(t * .8 - f * 4 + x * 5) * .05 * w * f; A[n++] = at.x + across.x * x * wide + out.x * fold; A[n++] = at.y + across.y * x * wide + out.y * fold; A[n++] = at.z + across.z * x * wide + out.z * fold; }
      dir.copy(along).lerp(down, clamp((f - .45) * 1.6, 0, 1) * (1 - w)).lerp(back, w * clamp(.35 + f, 0, .94)).addScaledVector(out, .1 + wave).normalize(); at.addScaledVector(dir, step);
    }
    const g = this.cloth.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  }
}
