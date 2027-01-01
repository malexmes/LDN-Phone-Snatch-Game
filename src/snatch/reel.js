// London Phone Snatcher: the views of London behind the title, and the tour of them (See London). Each is a slow camera move over the real city, in whatever light is chosen.
// Only where the whole city is built: a phone holds one patch at a time (src/region.js) and keeps the street behind its title.
// It only ever moves the camera. If anything here fails, index.js drops it and the street behind the title is used instead.
import { clamp, damp } from '../data.js';
import { quiet } from '../feel.js';

/** p: where the camera starts and ends, look: what it looks at (metres from Trafalgar Square, as everywhere), mm: the lens. turn: how far it looks aside behind the title, in degrees, so that the sight stands clear of the words. ride: [lat, lon, heading], the street nearby for "Ride here". */
export const VIEWS = [
  { id: 'tower', name: 'Tower Bridge', line: 'Opened in 1894. The bascules still lift for tall ships.', p: [[3990, 27, 405], [3940, 52, 452]], look: [[3600, 50, 190], [3600, 48, 184]], mm: 31, turn: 9, ride: [51.5037, -.0763, 12] },
  { id: 'westminster', name: 'Westminster', line: 'Big Ben is the bell, not the tower. It first rang in 1859.', p: [[528, 7, 706], [506, 12, 684]], look: [[244, 50, 813], [244, 50, 813]], mm: 31, turn: 11, ride: [51.50085, -.1206, 282] },
  { id: 'eye', name: 'The London Eye', line: '32 capsules, one for each London borough. There is no number 13.', p: [[676, 52, 262], [652, 66, 272]], look: [[470, 62, 610], [470, 62, 610]], mm: 29, turn: 8, ride: [51.5052, -.1163, 200] },
  { id: 'stpauls', name: 'St Paul’s', line: 'Wren’s dome stands 111 metres to the top of the cross.', p: [[2092, 40, -150], [2050, 52, -200]], look: [[2062, 66, -645], [2062, 66, -645]], mm: 42, turn: 9, ride: [51.5139, -.1019, 80] },
  { id: 'arch', name: 'Admiralty Arch', line: 'The way from Trafalgar Square to the Mall, commissioned by a king who did not live to see it finished.', p: [[-66, 4, 176], [-48, 7, 158]], look: [[10, 24, 15], [12, 24, 15]], mm: 22, turn: 12, ride: [51.50385, -.1355, 58] },
];
const SECONDS = 20, FADE = .75, WAIT = 3.5, FIRST = 9; // a view, the fade between two, and how long the dark lasts at most while a place is being built (longer for the first, when the graphics card is still preparing materials)

export class Reel {
  /** busy: is the city still putting things in place? veil: darkens (true) or clears (false) the picture. shown: a view has come up. */
  constructor({ busy, veil, shown }) { this.busy = busy; this.veil = veil; this.shown = shown; this.i = 0; this.t = 0; this.stage = 'off'; this.mx = this.my = this.ox = this.oy = 0; }
  get view() { return VIEWS[this.i]; }
  get on() { return this.stage !== 'off'; }
  begin(i = this.i) { this.i = (i + VIEWS.length) % VIEWS.length; this.t = this.dark = 0; this.stage = 'dark'; this.veil(true); this.shown(this.view); }
  /** Another view: n steps on. */
  step(n) { if (!this.on) return; this.next = (this.i + n + VIEWS.length) % VIEWS.length; if (this.stage === 'dark') return this.begin(this.next); this.stage = 'fade'; this.dark = 0; this.veil(true); }
  stop() { this.stage = 'off'; }
  /** dt: seconds. tour: no words in the way, and it stays until the player moves on. */
  update(cam, dt, tour) {
    if (!this.on) return; const real = Math.min(dt, .1);
    if (this.stage === 'fade') { if ((this.dark += real) > FADE) this.begin(this.next); } else if (this.stage === 'dark') { if ((this.dark += real) > (this.seen ? WAIT : FIRST) || this.dark > .5 && !this.busy()) { this.stage = 'show'; this.seen = true; this.t = 0; this.veil(false); } } else if (!tour && this.t > SECONDS) this.step(1);
    this.t += real; const V = this.view, u = quiet.matches ? .5 : tour ? .5 - .5 * Math.cos(Math.min(this.t, 1e4) / SECONDS * 2.6) : clamp(this.t / (SECONDS + FADE), 0, 1), at = (L, k) => L[0][k] + (L[1][k] - L[0][k]) * u, x = at(V.p, 0), y = at(V.p, 1), z = at(V.p, 2), dx = at(V.look, 0) - x, dy = at(V.look, 1) - y, dz = at(V.look, 2) - z;
    this.aside = damp(this.aside ?? V.turn, tour || cam.aspect < 1.2 ? 0 : V.turn, 2.5, real); const still = quiet.matches ? 0 : 1; this.ox = damp(this.ox, this.mx * still, 2, real); this.oy = damp(this.oy, this.my * still, 2, real);
    cam.up.set(0, 1, 0); cam.position.set(x, y, z); cam.rotation.set(Math.atan2(dy, Math.hypot(dx, dz)) - this.oy * .03, -(Math.atan2(dx, -dz) - this.aside * Math.PI / 180) - this.ox * .05, 0, 'YXZ');
    const wide = clamp(1.5 / cam.aspect, 1, 1.7), fov = 2 * Math.atan(12 / V.mm * wide) * 180 / Math.PI; if (Math.abs(cam.fov - fov) > .01) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }
}
