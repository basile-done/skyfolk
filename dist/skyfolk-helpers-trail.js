// Skyfolk 0.3.1, helper file "trail": built from src/helpers/trail.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "trail";
export default function (K) {
"use strict";
const { $, SEASONS, actorAt, px } = K;
{ // the helpers' own code
// trail: followers replaying a leader's trail (followTrail) and a follower's pose on it (trailPose)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Following an actor".

// Followers [{ el, lag }] replaying a leader's trail lag ms later: place,
// facing and opacity (never more opaque than the leader was there). Card-tied
// like it, until the last is done. o: pose(f, m), tick(f, pos). → true if
// they walked it all.
const TRAIL_TICK = 60; // ms between a follower's points (each move lasts no longer)
async function followTrail(run, lead, list, o = {}) {
  if (!lead) { list.forEach((f) => f.el.remove()); return false; }
  const tied = "sfTied" in lead.dataset, t0 = performance.now(), trail = [];
  for (const f of list) {
    for (const k of ["sfTied", "sfFixed"]) if (k in lead.dataset) f.el.dataset[k] = "";
    Object.assign(f, { w: parseFloat(f.el.style.width), h: parseFloat(f.el.style.height), at: null, op: 0, a: null, q: null, last: -1e9 });
  }
  const place = (f, p) => {
    const to = `translate(${Math.round(p.x - f.w / 2)}px,${Math.round(p.y - f.h + 2)}px)`;
    if (f.a) f.a.cancel();
    f.a = run.fx(f.el, [{ transform: f.at || to, opacity: f.op }, { transform: to, opacity: p.op }], { duration: f.at ? TRAIL_TICK : 1, fill: "forwards" });
    f.at = to;
    f.op = p.op;
  };
  // card-tied until the last one is done (the leader's pass lets go when it leaves)
  if (tied) run.holds = (run.holds || 0) + 1;
  let ok = false;
  try {
    while (!run.dead && !run.halted) {
      const now = performance.now() - t0, on = lead.isConnected, q = on && actorAt(lead);
      if (q && q.x > -500) trail.push({ t: now, x: q.x, y: q.y, d: q.d, op: +getComputedStyle(lead).opacity });
      const end = trail.length ? trail[trail.length - 1].t + 150 : 0;
      let walking = false;
      for (const f of list) {
        const tt = now - f.lag;
        if (on || tt < end) walking = true;
        let i = trail.length - 1;
        while (i > 0 && trail[i].t > tt) i--;
        const p = trail[i];
        if (!p || p.t > tt || p === f.q) continue;
        const prev = f.q || p;
        f.el.fl.style.transform = p.d < 0 ? "scaleX(-1)" : "";
        if (o.pose) o.pose(f, { x: p.x, y: p.y, d: p.d, op: p.op, dx: p.x - prev.x, dy: p.y - prev.y, first: !f.q });
        place(f, p);
        f.q = p;
        if (o.tick && now - f.last > 95) { f.last = now; o.tick(f, { x: p.x, y: p.y, left: p.x - f.w / 2, top: p.y - f.h + 2, w: f.w, h: f.h, d: p.d }); }
      }
      if (!walking) { ok = true; break; }
      if (!(await run.sleep(TRAIL_TICK))) break;
    }
    return ok;
  } finally {
    if (tied) run.holds--;
    for (const f of list) {
      if (f.a) f.a.cancel();
      if (run.dead || !f.op) { f.el.remove(); continue; }
      run.fx(f.el, [{ transform: f.at, opacity: f.op }, { transform: f.at, opacity: 0 }], { duration: 200, fill: "forwards" }).finished.then(() => f.el.remove(), () => f.el.remove());
    }
  }
}
// A follower's pose for followTrail's o.pose: the walk cycle while it moves
// along, frame s.jump (4) while it rises or drops (a hop on or off a card),
// frame s.stand (6) when it stops. The follower carries cycle (the walk's
// ms) and keeps frame and loops (its walk's animations) on itself.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? (s.jump != null ? s.jump : 4) : Math.abs(m.dx) > 0.3 ? -1 : s.stand != null ? s.stand : 6;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}
return { TRAIL_TICK, followTrail, trailPose };
} // end of the helpers' own code
}
