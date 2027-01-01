// How fast this computer draws, and what to do about it. Graphics go down a step within seconds, from the opening flight on, and back up when it was only the start that was busy.
const SLOW = 24, FAST = 18, LATE = .15; // milliseconds a frame: below 42 frames a second is too slow; steady 55 and more is room to spare. LATE: one frame in seven that misses its turn is seen as a jerk, however quick the others are
/** What Auto steps through, plainest first: [graphics, share of its resolution]. Fewer pixels first, as they are missed least. */
export const STEPS = [['low', .75], ['low', 1], ['medium', .82], ['medium', 1], ['high', .8], ['high', 1]];
export class Pace {
  constructor() { this.top = STEPS.length - 1; this.reset(30); this.tried = this.stay = false; }
  reset(skip = 12) { this.L = []; this.sum = 0; this.good = 0; this.skip = skip; }
  /** A new stretch: what was too much before may not be now. */
  fresh() { this.reset(30); this.tried = this.stay = false; }
  /** One frame took ms. level: which of STEPS is on. calm: nothing is being prepared in the background. Answers -1, 0 or 1: the step to take. */
  frame(ms, level, calm) {
    if (this.skip > 0) { this.skip--; return 0; } this.L.push(ms); if (!calm) this.busy = true; if ((this.sum += ms) < 1500 || this.L.length < 12) return 0;
    const L = this.L.sort((a, b) => a - b), mid = L[L.length >> 1], most = L[Math.floor(L.length * .9)], late = L.filter(t => t > SLOW).length / L.length, good = this.good, quiet = !this.busy; this.reset(0); this.busy = false;
    if (mid > SLOW || quiet && late > LATE && (this.uneven = (this.uneven || 0) + 1) > 1) { this.uneven = 0; if (this.tried) this.stay = true; if (level < 1) return 0; this.reset(); return -1; } // the middle frame, or too many late ones twice running, so that a single hitch does not count
    if (late <= LATE) this.uneven = 0; if (quiet && !this.stay && level < this.top && most < FAST) { this.good = good + 1; if (this.good >= 5) { this.tried = true; this.reset(); return 1; } } return 0;
  }
}
