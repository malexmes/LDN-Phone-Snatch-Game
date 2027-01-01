// Can anything stop the game? Plays the built game at random through every screen, patch, light and camera, and breaks things on purpose to see that it carries on. Needs no graphics card.
//   npm run build && node tools/soak.mjs [seconds of play on the wall, 60] [seed, 1] [phone]
import fs from 'node:fs'; import path from 'node:path'; import { open } from './chrome.mjs'; import { serve, ROOT } from './serve.mjs';
const dist = path.join(ROOT, 'dist'), secs = +process.argv[2] || 60, seed = +process.argv[3] || 1, phone = process.argv[4] === 'phone'; if (!fs.existsSync(path.join(dist, 'index.html'))) { console.error('no dist/: run npm run build first'); process.exit(2); }
const s = await serve(dist), g = await open('about:blank', phone ? { w: 390, h: 700, touch: true } : { w: 960, h: 540 }), p = g.p, wrong = []; p.setDefaultTimeout(180000); let crashed = false; p.on('crash', () => { crashed = true; wrong.push('the tab crashed'); });
// the loop is held as soon as the game is there: without a graphics card every picture takes seconds, so the world is stepped without drawing and drawn now and then
await p.addInitScript(() => { let v; Object.defineProperty(window, 'LDN', { configurable: true, get: () => v, set(x) { v = x; x.hold(true); } }); });
const t0 = Date.now(), say = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0) + ' s', ...a); await p.goto(`http://127.0.0.1:${s.port}/index.html`);
await p.waitForFunction(() => document.querySelector('.err') || window.LDN && document.querySelector('.load.off'), null, { timeout: 600000, polling: 500 }); const err = await p.evaluate(() => document.querySelector('.err')?.textContent); if (err) { console.log('BAD', err); process.exit(1); } say('loaded');
const real = () => g.errors.filter(e => !/injected|net::|404|parallel_shader/.test(e));

const end = Date.now() + secs * 1000; let round = 0, did = {};
while (Date.now() < end && !crashed && !wrong.length) {
  const r = await p.evaluate(async ([seed, phone]) => {
    let n = seed * 7919 + 13; const rnd = () => (n = n * 16807 % 2147483647) / 2147483647, one = L => L[Math.floor(rnd() * L.length)], S = LDN.snatch, log = [], key = (c, up) => dispatchEvent(new KeyboardEvent(up ? 'keyup' : 'keydown', { code: c, bubbles: true })); document.body.dispatchEvent;
    const press = c => { for (const t of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(t, { code: c, bubbles: true })); }, click = q => { const L = [...document.querySelectorAll(q)].filter(b => b.offsetParent); if (L.length) one(L).click(); return L.length; }, rest = ms => new Promise(r => setTimeout(r, ms));
    for (let i = 0; i < 6; i++) {
      const what = one(['title', 'tour', 'light', 'run', 'run', 'run', 'pause', 'free', 'credits', 'here', 'end', 'resize']); log.push(what);
      if (what === 'title') S.title(); else if (what === 'light') S.hud.on.time(one(['now', 'morning', 'noon', 'golden', 'dusk', 'blue', 'night']));
      else if (what === 'tour') { S.title(); S.tour(true); for (let k = 0; k < 4; k++) { press(one(['ArrowRight', 'ArrowLeft', 'KeyT', 'KeyD'])); LDN.step(rnd() * 3, 1 / 15); } if (rnd() < .5) press('Escape'); }
      else if (what === 'run') { const id = phone ? LDN.region.id : one(['westend', 'southbank', 'westend', 'southbank', 'sjw']); if (S.state !== 'title') S.title(); S.begin(id); await rest(700); for (let k = 0; k < 40 && S.state === 'brief'; k++) { LDN.step(.5); await rest(20); }
        for (let k = 0; k < 24; k++) { for (const c of ['go', 'left', 'right', 'sprint', 'brake', 'back']) LDN.K[c] = rnd() < (c === 'go' ? .9 : .2); press(one(['Space', 'KeyE', 'KeyX', 'KeyV', 'KeyB', 'KeyR', 'KeyT', 'KeyA', 'KeyS', 'KeyD', 'Space'])); if (rnd() < .1) S.taken += 3; if (rnd() < .1) S.heat.add(2); LDN.step(.5 + rnd() * 2); } for (const c in LDN.K) LDN.K[c] = false; }
      else if (what === 'pause') { LDN.A.pause(); LDN.step(.3); click('.panel nav button'); click('.panel .row button'); LDN.A.resume(); } else if (what === 'free') { S.free(); LDN.step(5); } else if (what === 'here') { S.title(); S.rideHere(); LDN.step(5); }
      else if (what === 'credits') { S.title(); S.credits(); LDN.step(.3); LDN.A.resume(); } else if (what === 'end') { if (S.busy) S.end(one(['time', 'nicked', 'quit'])); } else if (what === 'resize') dispatchEvent(new Event('resize')); LDN.step(.5);
    }
    LDN.frame(); const q = LDN.bike.pos, c = LDN.camera; return { log, sane: [q.x, q.y, q.z, ...c.position.toArray(), c.fov].every(Number.isFinite), mode: LDN.mode, state: S.state, heap: Math.round((performance.memory?.usedJSHeapSize || 0) / 1e6), shapes: LDN.renderer.info.memory.geometries, pictures: LDN.renderer.info.memory.textures };
  }, [seed * 1000 + round, phone]).catch(e => (wrong.push('round ' + round + ': ' + e.message.slice(0, 400)), null));
  round++; if (!r) break; for (const k of r.log) did[k] = (did[k] || 0) + 1; say(r.log.join(' '), '|', r.mode, r.state, `| ${r.heap} MB, ${r.shapes} shapes, ${r.pictures} pictures`); if (!r.sane) wrong.push('a place that is not a number'); wrong.push(...real());
}
// now break it: a step that throws, a view that throws, a run that will not start. The loop runs for real here
if (!wrong.length) {
  const r = await p.evaluate(async () => {
    const S = LDN.snatch, out = {}, wait = async (f, ms = 90000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await new Promise(r => setTimeout(r, 50)); return !!f(); }, upd = LDN.traffic.update; S.title(); let bad = 3, after = 0;
    LDN.traffic.update = function (...a) { if (bad-- > 0) throw new Error('injected: traffic'); after++; return upd.apply(this, a); }; LDN.hold(false); out.step = await wait(() => after > 2); LDN.traffic.update = upd;
    if (S.reel) { S.reel.update = () => { throw new Error('injected: view'); }; out.view = await wait(() => S.reel === null) && S.state === 'title'; }
    const land = LDN.A.land; LDN.A.land = async () => { throw new Error('injected: land'); }; S.begin('westend'); out.start = await wait(() => S.state === 'title'); LDN.A.land = land; LDN.hold(true); return out;
  }).catch(e => ({ failed: e.message.slice(0, 300) })); say('broken on purpose, and carried on:', JSON.stringify(r)); for (const k in r) if (r[k] !== true) wrong.push(`did not recover: ${k} ${r[k]}`); wrong.push(...real());
}
console.log(wrong.length ? 'BAD\n' + [...new Set(wrong)].join('\n') : `nothing stopped it: ${round} rounds, ${JSON.stringify(did)}`);
await Promise.race([g.close(), new Promise(r => setTimeout(r, 3000))]); s.close(); process.exit(wrong.length ? 1 : 0);
