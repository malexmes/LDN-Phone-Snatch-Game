// London Phone Snatcher: the small job on offer while a run goes on. One at a time, done in half a minute or so, and a bit more asked each time.
// index.js tells it what happened; it answers with the job when that finished it. The words and the sizes are here, the rewards in rules.js (GOAL).
import { GOAL } from './rules.js';

/** say: the job, for n. n: how many are wanted, by jobs done so far. on: what counts: an event, and how much of it (or `set`, the figure itself). */
const JOBS = [
  { id: 'chain', say: n => `Chain ${n} in a row`, n: k => 3 + k, most: 10, set: (e, o) => e === 'take' || e === 'break' ? o.chain : undefined },
  { id: 'any', say: n => `Snatch ${n} phones`, n: k => 4 + k, most: 12, add: e => e === 'take' ? 1 : 0 },
  { id: 'bank', say: n => `Cash in ${n} at once`, n: k => 4 + k, most: 12, set: (e, o) => e === 'bank' ? o.n : undefined },
  { id: 'fast', say: n => n > 1 ? `Snatch ${n} at full tilt` : 'Snatch one at full tilt', n: k => 1 + Math.ceil(k / 2), most: 5, add: (e, o) => e === 'take' && o.speed > .68 ? 1 : 0 },
  { id: 'dear', say: n => n > 1 ? `Snatch ${n} worth over £450` : 'Snatch one worth over £450', n: k => 1 + Math.floor(k / 3), most: 4, add: (e, o) => e === 'take' && o.worth > 450 ? 1 : 0 },
  { id: 'hot', say: n => `Snatch ${n} with the heat up`, n: k => 2 + Math.floor(k / 2), most: 6, add: (e, o) => e === 'take' && o.heat >= 1 ? 1 : 0 },
];

export class Goals {
  constructor(rnd) { this.rnd = rnd; this.reset(); }
  reset() { this.done = 0; this.job = null; this.rest = 4; this.last = ''; }
  /** What it is worth to finish this one. */
  get pays() { return { cash: GOAL.cash + GOAL.more * this.done, seconds: GOAL.seconds }; }
  next() { const L = JOBS.filter(j => j.id !== this.last && (this.done > 1 || j.id !== 'hot')), j = this.last ? L[Math.floor(this.rnd() * L.length) % L.length] : JOBS[1]; /* the first is the plainest: snatch a few */ this.last = j.id; this.job = j; this.n = Math.min(j.most, j.n(this.done)); this.k = 0; this.t = 0; }
  update(dt) { if (this.job) { this.t += dt; if (this.t > GOAL.patience && (!this.k || this.k < this.n - 1)) { this.job = null; this.rest = 1; } } else if ((this.rest -= dt) <= 0) this.next(); }
  /** e: 'take', 'bank' or 'break'. Gives the reward when that finished the job, else null. */
  tell(e, o) { const j = this.job; if (!j) return null; if (j.set) { const v = j.set(e, o); if (v !== undefined) this.k = Math.min(this.n, v); } else this.k = Math.min(this.n, this.k + j.add(e, o)); if (this.k < this.n) return null; const p = this.pays; this.done++; this.job = null; this.rest = GOAL.rest; return p; }
  view() { const j = this.job; return j ? { say: j.say(this.n), k: this.k, n: this.n, ...this.pays } : null; }
}
