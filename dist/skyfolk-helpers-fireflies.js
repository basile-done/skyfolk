// Skyfolk 0.2.2-beta.1, helper file "fireflies": built from src/helpers/fireflies.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.2.2-beta.1";
export const family = "fireflies";
export default function (K) {
"use strict";
const { FIREFLY, SEASONS, ShowRun, imgHtml, keepClear, out, px, sharedArt } = K;
{ // the helpers' own code
// fireflies: the shared firefly (firefly, lampGlow) and the window's swarm (fireflySwarm, fireflySwarmOut)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Fireflies".

// One picture for every show's fireflies (FIREFLY,
// core/20-art.js): a small bug with a quiet outline, a lamp of a few pixels
// and a soft halo with a faint darker shade, so it reads on a white card and
// on the night sky alike. Its lamp comes up and dies away over FIREFLY_RAMP
// ms or more each way, never quite out; it never blinks. While the lamp is
// down the bug itself is dimmer (FIREFLY_DIM), so it does not sit on a
// card's text as a dark speck.
const FIREFLY_RAMP = 2000, FIREFLY_LOW = 0.1, FIREFLY_DIM = 0.5, FIREFLY_HALO = 26, FIREFLY_MAX = 10, FIREFLY_MAX_PHONE = 6;
const FIREFLY_GLOW = "radial-gradient(circle,rgba(226,255,110,.85) 0%,rgba(200,240,80,.38) 30%,rgba(70,90,20,.22) 55%,rgba(70,90,20,0) 72%)";
const FIREFLY_AT = [4, 5]; // the abdomen's centre in the 14 × 8 px picture (facing right): the halo's
// The slow cycle of one lamp: up over 2.0–2.8 s, held 0.6–1.4 s, down over
// 2.4–3.4 s, dark for 1.5–4 s. → { keyframes (opacity), duration (ms) }
function lampCycle(rnd = Math.random) {
  const ms = (lo, hi) => lo + Math.round((hi - lo) * rnd());
  const up = ms(FIREFLY_RAMP, 2800), hold = ms(600, 1400), down = ms(2400, 3400), dark = ms(1500, 4000), all = up + hold + down + dark;
  const e = "ease-in-out";
  return { duration: all, keyframes: [
    { opacity: FIREFLY_LOW, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e },
    { opacity: FIREFLY_LOW, offset: (up + hold + down) / all }, { opacity: FIREFLY_LOW, offset: 1 },
  ] };
}
// The bug's own opacity for a lamp's keyframes: FIREFLY_DIM while it is dark, 1 while it is lit.
const bodyOf = (kf) => kf.map((k) => ({ ...k, opacity: +(FIREFLY_DIM + ((1 - FIREFLY_DIM) * (k.opacity - FIREFLY_LOW)) / (1 - FIREFLY_LOW)).toFixed(4) }));
// Start (or start again) a firefly's lamp cycle at `at` (0…1 of it; random).
function lampStart(run, el, at = Math.random()) {
  const c = lampCycle(), o = { duration: c.duration, iterations: Infinity, delay: -at * c.duration };
  el.cycle = [...el.lamp.map((l) => run.fx(l, c.keyframes, o)), run.fx(el.body, bodyOf(c.keyframes), o)];
}
// Hold the lamp where it is now (no jump) and stop its cycle (for a firefly
// that is gone too: its animations end).
function lampHold(el) {
  for (const a of el.cycle || []) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  el.cycle = [];
}
// One firefly (14 × 8 px; its halo reaches 13 px from the abdomen). o: parent
// (the stage), name ("firefly": data-sf-actor; null: none, data-firefly
// instead, for one inside a decoration), fixed (data-sf-fixed), flip (faces
// left), cycle: false (the caller drives the lamp: lampGlow). → the element;
// el.lamp: its two lamp layers (halo, lamp), el.body: the bug, el.cycle:
// their animations. The run's fireflies no longer on the page (a decoration
// redrawn) have their lamps stopped here, so their animations end.
function firefly(run, o = {}) {
  const S = sharedArt(), sp = S.firefly, parent = o.parent || run.stage, name = o.name === undefined ? "firefly" : o.name;
  const all = run.flies || (run.flies = new Set());
  for (const f of all) if (!f.isConnected) { lampHold(f); all.delete(f); }
  const el = document.createElement("div"), hx = FIREFLY_AT[0] - FIREFLY_HALO / 2, hy = FIREFLY_AT[1] - FIREFLY_HALO / 2;
  if (parent === run.stage) el.className = "a";
  if (name) el.dataset.sfActor = name;
  else el.dataset.firefly = "";
  if (o.fixed) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<div style="position:absolute;inset:0${o.flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;left:${hx}px;top:${hy}px;width:${FIREFLY_HALO}px;height:${FIREFLY_HALO}px;border-radius:50%;opacity:${FIREFLY_LOW};background:${FIREFLY_GLOW}"></div>`
    + `${imgHtml(sp, 0, 0, { style: `opacity:${FIREFLY_DIM}` })}${imgHtml(S.fireflyLamp, 0, 0, { style: `opacity:${FIREFLY_LOW}` })}</div>`;
  const w = el.firstChild;
  el.lamp = [w.children[0], w.children[2]];
  el.body = w.children[1];
  el.cycle = [];
  parent.appendChild(el);
  all.add(el);
  if (o.cycle !== false) lampStart(run, el);
  return el;
}
// One slow glow of a firefly's lamp: up from where it is (o.up 2000 ms), held
// (o.hold 1000), down to dark (o.down 2400); ramps shorter than FIREFLY_RAMP
// are raised to it. Its own cycle, if it runs, is held for the glow and
// starts again from dark after it. → Promise (true when it glowed).
function lampGlow(run, el, o = {}) {
  const up = Math.max(FIREFLY_RAMP, o.up != null ? o.up : 2000), hold = Math.max(0, o.hold != null ? o.hold : 1000), down = Math.max(FIREFLY_RAMP, o.down != null ? o.down : 2400);
  const all = up + hold + down, cycled = el.cycle && el.cycle.length > 0, e = "ease-in-out";
  lampHold(el);
  const from = Math.max(FIREFLY_LOW, Math.min(1, +el.lamp[0].style.opacity || FIREFLY_LOW));
  const kf = [{ opacity: from, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e }, { opacity: FIREFLY_LOW, offset: 1 }];
  const an = [...el.lamp.map((l) => run.fx(l, kf, { duration: all, fill: "forwards" })), run.fx(el.body, bodyOf(kf), { duration: all, fill: "forwards" })];
  return an[0].finished.then(() => {
    el.lamp.forEach((l) => { l.style.opacity = String(FIREFLY_LOW); });
    el.body.style.opacity = String(FIREFLY_DIM);
    an.forEach((a) => a.cancel());
    if (cycled && el.isConnected && !run.dead) lampStart(run, el, 0);
    return !run.dead;
  }, () => false);
}
// The band a swarm drifts in, in vh: [lo, hi] for the top of a firefly, clear
// of the weather strip by its halo's reach and a gap (z: keepClear()), or
// null when less than 8 vh is left. band: [26, 94] (vh) where the strip is at
// the top; when the shows play above a lower strip, from the top bar's line
// down to the strip.
function swarmBand(z, vh, band = [26, 94]) {
  const low = z.under != null && z.under < Infinity, px = (y) => (y / (vh || 1)) * 100;
  const lo = low ? px(z.bottom + 20) : Math.max(band[0], px(z.bottom + 20)), hi = low ? Math.min(band[1], px(z.under - 24)) : band[1];
  return hi - lo >= 8 ? [lo, hi] : null;
}
// A closed wandering loop of 12 points around a home (at most ±9 vw, ±7 vh),
// inside the band and 4–96 vw, flown at an even pace (linear timing): an
// ellipse or a figure of eight, no two points in a row the same. → [[u, v], …]
function swarmPath(band, rnd = Math.random) {
  const ax = 5 + rnd() * 4, ay = Math.min(4 + rnd() * 3, ((band[1] - band[0]) / 2) * 0.9), k = rnd() < 0.5 ? 1 : 2, ph = rnd() * 2 * Math.PI, dir = rnd() < 0.5 ? 1 : -1;
  const home = [4 + ax + rnd() * (92 - 2 * ax), band[0] + ay + rnd() * (band[1] - band[0] - 2 * ay)];
  return Array.from({ length: 12 }, (_, i) => {
    const t = (dir * 2 * Math.PI * i) / 12;
    return [home[0] + ax * Math.cos(t + ph), home[1] + ay * Math.sin(k * t + ph)];
  });
}
// Is a swarm of the run on screen, or still fading out?
const fireflyLit = (run) => (run.swarm || []).some((el) => el.isConnected) || !!(run.swarmOut && run.swarmOut.size);
// The window's swarm, fixed to the screen, brought to n fireflies (at most
// FIREFLY_MAX, FIREFLY_MAX_PHONE on a screen narrower than 600 px): new ones
// fade in one after another (700 ms apart, 2 s each); surplus ones, and those
// whose band no longer fits the strip where it is now, fade out (2 s) and are
// removed. While the swarm is up it looks again every 1.5 s when nothing
// scrolls (a resize, a strip that moved) and refills it. o: band (vh, see
// swarmBand), name ("firefly"). Kept on the run (run.swarm), so every
// sequence can call it; the window's end fades it out (an atEnd step of the
// run, which ShowRun.finish runs).
// → the elements.
function fireflySwarm(run, n, o = {}) {
  const band = swarmBand(keepClear(run.owner), innerHeight, o.band), moved = (b) => !band || Math.abs(b[0] - band[0]) > 3 || Math.abs(b[1] - band[1]) > 3;
  n = run.dead || !band ? 0 : Math.max(0, Math.min(n, innerWidth < 600 ? FIREFLY_MAX_PHONE : FIREFLY_MAX));
  run.swarmN = n;
  run.swarmO = o;
  const live = [];
  for (const el of run.swarm || []) {
    if (!el.isConnected || el.leaving) continue;
    if (moved(el.band) || live.length >= n) fireflyOut(run, el, 2000);
    else live.push(el);
  }
  for (let k = 0; live.length < n; k++) {
    const el = firefly(run, { name: o.name === undefined ? "firefly" : o.name, fixed: true, flip: Math.random() < 0.5 }), pts = swarmPath(band);
    el.band = band;
    el.style.opacity = "0";
    run.fx(el, [...pts, pts[0]].map(([u, v]) => ({ transform: `translate(${u.toFixed(2)}vw,${v.toFixed(2)}vh)` })), { duration: 20000 + Math.random() * 12000, iterations: Infinity, delay: -Math.random() * 20000 });
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, delay: k * 700, easing: "ease-in-out", fill: "both" });
    live.push(el);
  }
  run.swarm = live;
  // the window's end fades the swarm out (ShowRun.finish runs its atEnd steps), so no firefly is removed lit
  if (!run.swarmEnd) { run.swarmEnd = true; run.atEnd(() => (fireflyLit(run) ? fireflySwarmOut(run) : null)); }
  if (n && !run.swarmKeep) {
    run.swarmKeep = true;
    (async () => {
      while (await run.sleep(1500)) {
        if (!run.swarmN) break;
        if (run.calm()) fireflySwarm(run, run.swarmN, run.swarmO);
      }
      run.swarmKeep = false;
    })();
  }
  return live;
}
// Fade one firefly out over ms (from where it is now) and remove it.
function fireflyOut(run, el, ms = 2000) {
  if (el.leaving) return el.leaving;
  const from = +getComputedStyle(el).opacity, out = run.swarmOut || (run.swarmOut = new Set());
  for (const a of el.getAnimations()) if (a.effect && a.effect.target === el && a.effect.getKeyframes().every((k) => k.transform == null)) a.cancel();
  el.style.opacity = String(from);
  const p = (el.leaving = run.fx(el, [{ opacity: from }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished
    .then(() => true, () => false).then((ok) => { lampHold(el); el.remove(); out.delete(p); return ok; }));
  out.add(p);
  return p;
}
// Fade the whole swarm out (ms) and remove it; waits for fireflies already
// fading too. → Promise (at once when there is none).
function fireflySwarmOut(run, ms = 2000) {
  const all = (run.swarm || []).filter((el) => el.isConnected);
  run.swarm = [];
  run.swarmN = 0;
  return Promise.all([...all.map((el) => fireflyOut(run, el, ms)), ...(run.swarmOut || [])]).then(() => !run.dead);
}
return { FIREFLY_AT, FIREFLY_DIM, FIREFLY_GLOW, FIREFLY_HALO, FIREFLY_LOW, FIREFLY_MAX, FIREFLY_MAX_PHONE, FIREFLY_RAMP, bodyOf, firefly, fireflyLit, fireflyOut, fireflySwarm, fireflySwarmOut, lampCycle, lampGlow, lampHold, lampStart, swarmBand, swarmPath };
} // end of the helpers' own code
}
