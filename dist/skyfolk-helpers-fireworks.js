// Skyfolk 0.2.6, helper file "fireworks": built from src/helpers/fireworks.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.2.6";
export const family = "fireworks";
export default function (K) {
"use strict";
const { SEASONS, dots, imgHtml, keepClear, out, puff, px, rule } = K;
{ // the helpers' own code
// fireworks: rockets, bursts and fog glows with one weather rule and one sequencer (fwRocket, fwBurst, fwGlow, fwSky, fwVolley)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Fireworks".
//
// No country's fireworks: the colours, the shapes, the counts and the rocket
// picture are the show's. The house rule for every firework is kept here and
// nowhere else (docs/DECISIONS.md, "Nothing flashes" and "Fireworks only
// where midnight fireworks are what people do"):
//   - a burst is a one-off: it opens, droops and fades, and nothing repeats;
//   - small: a radius of FW_R_MAX px at most, no element over FW_SIZE_MAX px,
//     nothing full-screen;
//   - the bloom behind a burst at FW_BLOOM_MAX opacity at most, a fog glow
//     at FW_GLOW_MAX, and neither is ever white (a show's near-white first
//     colour is swapped with its second);
//   - every opacity change takes FW_RAMP ms at least, from nothing and back
//     to nothing (the rocket, its trail, the sparks, their tails, the puff);
//   - at most FW_ALIVE rockets or bursts alive at once (a slot per rocket and
//     what it opens into);
//   - everything is fixed to the screen (data-sf-fixed: a scroll does not
//     move the sky) and kept under the weather strip (and above a lower
//     strip), the bloom, the glow, the rocket and its trail included; the
//     sequencer never opens a burst over the show's watchers.
// Every spark has a dark rim and two tail dots behind it, so a burst reads
// on a white card and on a night sky alike. The plans are pure (fwBurstPlan,
// fwGlowPlan, fwRisePlan, fwPlace) and unit-tested; the rest puts them on the
// stage through the run.

const FW_R_MAX = 62; // a burst's radius at most (px)
const FW_BLOOM_MAX = 0.3; // the bloom's opacity at most
const FW_GLOW_MAX = 0.5; // a fog glow's opacity at most
const FW_RAMP = 400; // the shortest opacity change (ms)
const FW_ALIVE = 2; // rockets or bursts alive at once
const FW_SIZE_MAX = 110; // the largest element (px)
const FW_EDGE = 70; // px a burst's centre keeps from the strip's line: its radius and a margin
const FW_RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)"; // the sprites' dark outline
const FW_GOLD = ["#ffc94a", "#f39a3a"]; // the default pair
const FW_SHAPES = ["ring", "double", "willow"];

// ---- colours: "#rrggbb" only (the gradients add an alpha to them)
const fwRgb = (c) => {
  const m = /^#([0-9a-f]{6})$/i.exec(String(c));
  if (!m) throw new Error(`fireworks: a colour is "#rrggbb", not ${JSON.stringify(c)}`);
  const v = parseInt(m[1], 16);
  return [v >> 16, (v >> 8) & 255, v & 255];
};
// Near white: every channel at least 0xc0 (a warm white, a pale cream).
const fwWhite = (c) => Math.min(...fwRgb(c)) >= 0xc0;
// The pair a burst opens in: [first, second]; the first (the bloom's, the
// fog glow's core) is never near white: swapped with the second, or gold
// when both are.
function fwColours(cs) {
  const list = (Array.isArray(cs) && cs.length ? cs : FW_GOLD).map(String);
  let [a, b = list[0]] = list;
  if (fwWhite(a)) [a, b] = fwWhite(b) ? [FW_GOLD[0], b] : [b, a];
  fwRgb(b);
  return [a.toLowerCase(), b.toLowerCase()];
}
// The i-th of the show's choices: a function (i) → value, a list (cycled),
// or one value.
const fwNth = (v, i, isList) => (typeof v === "function" ? v(i) : isList(v) ? v[i % v.length] : v);

// ---- the plans (pure): elements as { kind, w, h, css, kf, ms }
// Top-left for an element w × h centred at (x, y).
const fwAt = (w, h, x, y) => `translate(${Math.round(x - w / 2)}px,${Math.round(y - h / 2)}px)`;
// One burst at (x, y) → its elements: a faint bloom, then one ring of sparks
// (a double ring, or a hanging willow) opening over 900 ms with two tail
// dots behind each spark, drooping and fading over o.ms. o: colours ([first,
// second]), shape ("ring", "double", "willow"), r (px, at most FW_R_MAX),
// sparks (8–24 in the outer ring), droop (px, 0–48), drift (px sideways: the
// wind), ms (the fade, 1200–2400). Every value is clamped to the house rule.
function fwBurstPlan(x, y, o = {}, rnd = Math.random) {
  const [c1, c2] = fwColours(o.colours), shape = FW_SHAPES.includes(o.shape) ? o.shape : "ring", willow = shape === "willow";
  const R = Math.max(16, Math.min(FW_R_MAX, +o.r || 50)), wd = Math.max(-40, Math.min(40, +o.drift || 0));
  const dr = Math.max(0, Math.min(48, o.droop != null ? +o.droop : willow ? 42 : 20)), fade = Math.max(1200, Math.min(2400, +o.ms || (willow ? 1700 : 1300)));
  const n = Math.max(8, Math.min(24, Math.round(+o.sparks || 18))), t = 900 + fade, k1 = FW_RAMP / t, k2 = 900 / t;
  const out = [{
    kind: "bloom", w: 48, h: 48, ms: 1300, css: `border-radius:50%;background:radial-gradient(circle,${c1} 0%,${c1}00 70%)`,
    kf: [{ transform: fwAt(48, 48, x, y), opacity: 0 }, { transform: fwAt(48, 48, x, y), opacity: FW_BLOOM_MAX, offset: 0.31 }, { transform: fwAt(48, 48, x, y), opacity: 0 }],
  }];
  // A spark (size s, its peak opacity top) at f of the way out on its ray.
  const dot = (kind, s, col, rim, top, f, dx, dy, droop) => ({
    kind, w: s, h: s, ms: t, css: `background:${col}${rim ? `;${FW_RIM}` : ""}`,
    kf: [
      { transform: fwAt(s, s, x, y), opacity: 0, easing: "ease-out" },
      { transform: fwAt(s, s, x + dx * f * 0.7, y + dy * f * 0.7), opacity: top, offset: k1, easing: "ease-out" },
      { transform: fwAt(s, s, x + dx * f, y + dy * f), opacity: top, offset: k2, easing: "ease-in" },
      { transform: fwAt(s, s, x + (dx + wd) * f, y + dy * f + droop * f), opacity: 0 },
    ],
  });
  const ring = (k, r, col, tails) => {
    const turn = rnd() * 6.283;
    for (let i = 0; i < k; i++) {
      const a = turn + (i / k) * 6.283, dx = Math.cos(a) * r, dy = Math.sin(a) * r, c = col(i);
      out.push(dot("spark", 4, c, true, 1, 1, dx, dy, dr));
      out.push(dot("tail", 3, c, false, 0.8, 0.84, dx, dy, dr));
      if (tails > 1) out.push(dot("tail", 2, c, false, 0.55, 0.68, dx, dy, dr));
    }
  };
  if (shape === "double") { ring(n, R, () => c1, 2); ring(Math.max(6, Math.round(n * 0.6)), R * 0.55, () => c2, 1); }
  else ring(n, R, (i) => (i % 2 ? c2 : c1), 2);
  return out;
}
// In fog: one soft coloured disc (FW_SIZE_MAX px) that comes up slowly and
// fades, instead of sparks. o: colours.
function fwGlowPlan(x, y, o = {}) {
  const [c1, c2] = fwColours(o.colours), s = FW_SIZE_MAX;
  return [{
    kind: "glow", w: s, h: s, ms: 2600, css: `border-radius:50%;background:radial-gradient(circle,${c1}cc 0%,${c2}66 40%,${c2}00 70%)`,
    kf: [{ transform: fwAt(s, s, x, y), opacity: 0 }, { transform: fwAt(s, s, x, y), opacity: FW_GLOW_MAX, offset: 0.35 }, { transform: fwAt(s, s, x, y + 6), opacity: 0 }],
  }];
}
// A rocket rising from (x, y0) to yTop: its element (a 2 × 6 streak in
// o.colour, or the show's painted o.sprite) and how long it rises (o.ms,
// 1200–2600; random 1400–1800). It fades in as it leaves and, unless it
// fizzles, out as it arrives (the burst takes over there); o.fizzle stops at
// 45 % of the way and stays lit for the fall (fwFallPlan). → { el, ms, top }
function fwRisePlan(x, y0, yTop, o = {}, rnd = Math.random) {
  const ms = Math.max(1200, Math.min(2600, +o.ms || 1400 + rnd() * 400)), top = o.fizzle ? y0 - (y0 - yTop) * 0.45 : yTop;
  const sp = o.sprite, w = sp ? sp.w : 2, h = sp ? sp.h : 6, k = FW_RAMP / ms, at = (py) => fwAt(w, h, x, py + h / 2);
  const css = sp ? "background:none" : `background:${o.colour ? fwColours([o.colour])[0] : "#ffd56b"};${FW_RIM}`;
  const kf = [{ transform: at(y0), opacity: 0, easing: "linear" }, { transform: at(y0 - (y0 - top) * k * 0.8), opacity: 0.9, offset: k, easing: "cubic-bezier(.3,.6,.45,1)" }];
  if (o.fizzle) kf.push({ transform: at(top), opacity: 0.9 });
  else kf.push({ transform: at(top + (y0 - top) * 0.04), opacity: 0.9, offset: 1 - k, easing: "ease-out" }, { transform: at(top), opacity: 0 });
  return { el: { kind: "rocket", w, h, ms, css, html: sp ? imgHtml(sp) : "", kf }, ms, top };
}
// A fizzled rocket falling back from (x, top), fading as it falls, and its grey puff.
function fwFallPlan(x, top, o = {}, rnd = Math.random) {
  const sp = o.sprite, w = sp ? sp.w : 2, h = sp ? sp.h : 6;
  const out = [{ kind: "rocket", w, h, ms: 900, css: sp ? "background:none" : `background:#9aa3ad;${FW_RIM}`, html: sp ? imgHtml(sp) : "", kf: [{ transform: fwAt(w, h, x, top + h / 2), opacity: 0.9 }, { transform: fwAt(w, h, x + 4, top + 40 + h / 2), opacity: 0 }] }];
  for (let i = 0; i < 7; i++) {
    const dx = (rnd() - 0.5) * 22, dy = -2 - rnd() * 8;
    out.push({ kind: "puff", w: 3, h: 3, ms: 1000, css: "background:#9aa3ad", kf: [{ transform: fwAt(3, 3, x, top), opacity: 0 }, { transform: fwAt(3, 3, x + dx * 0.6, top + dy * 0.6), opacity: 0.8, offset: 0.4 }, { transform: fwAt(3, 3, x + dx, top + dy), opacity: 0 }] });
  }
  return out;
}
// One dot of a rocket's trail at (x, y): it comes and goes in 800 ms.
const fwTrailPlan = (x, y, colour = "#f39a3a") => ({ kind: "trail", w: 3, h: 3, ms: 800, css: `background:${colour}`, kf: [{ transform: fwAt(3, 3, x, y), opacity: 0 }, { transform: fwAt(3, 3, x, y + 5), opacity: 0.8, offset: 0.5 }, { transform: fwAt(3, 3, x, y + 10), opacity: 0 }] });

// ---- room under the strip, and where a burst goes
// Where bursts may open, from the keep-clear zone kc (keepClear): centres
// FW_EDGE under the line, in the upper 60 % of the screen (lower: px, under
// a cloud deck), and 150 px at least above where the rockets start (the
// bottom of the screen, or just above a lower strip). → { y0, y1, bottom }
// or null (no room: no fireworks this time).
function fwRoom(kc, vw, vh, lower = 0) {
  const bottom = kc.floor < Infinity ? kc.floor - 10 : vh + 6, y0 = kc.y + FW_EDGE + lower, y1 = Math.min(vh * 0.6 + lower, bottom - 150);
  return vw > 2 * FW_EDGE && y1 >= y0 ? { y0, y1, bottom } : null;
}
// Is a burst at (x, y) (its whole spread, the droop and the willow's fall
// included) clear of rect q ({ l, t, r, b }, viewport px), and its rocket's
// climb clear of whatever stands under it?
const fwClear = (x, y, q) => {
  const pad = 10, burst = x + FW_EDGE + pad <= q.l || x - FW_EDGE - pad >= q.r || y + FW_EDGE + 48 + pad <= q.t || y - FW_EDGE - pad >= q.b;
  return burst && !(x >= q.l - 8 && x <= q.r + 8 && q.b > y);
};
// Pure: where the next burst opens: a tenth of the width (2–8) not used by
// the last two, a height in the room, clear of every rect in avoid (the
// show's watchers); a few tries. → { x, y, t } or null.
function fwPlace(room, vw, avoid = [], last = [], rnd = Math.random) {
  const tenths = [2, 3, 4, 5, 6, 7, 8].filter((t) => !last.includes(t));
  for (let k = 0; k < 16; k++) {
    const t = tenths[Math.floor(rnd() * tenths.length) % tenths.length];
    const x = Math.min(vw - FW_EDGE, Math.max(FW_EDGE, Math.min(0.85, Math.max(0.15, (t + rnd()) / 10)) * vw)), y = room.y0 + rnd() * (room.y1 - room.y0);
    if (avoid.every((q) => fwClear(x, y, q))) return { x, y, t };
  }
  return null;
}
// One weather rule for every show: none in a storm or exceptional weather,
// soft glows in fog, rockets that fizzle in rain, bursts otherwise. With i
// (the i-th rocket of a volley, from 0): that rocket's fate, every third in
// rain fizzling. → "burst", "glow", "fizzle" or "none"
function fwSky(ctx, i) {
  const f = ctx && ctx.family;
  const sky = f === "storm" || f === "exceptional" ? "none" : f === "fog" ? "glow" : f === "rain" ? "fizzle" : "burst";
  return i == null || sky !== "fizzle" ? sky : i % 3 === 2 ? "fizzle" : "burst";
}

// ---- on the stage
// One element of a plan on the stage (fixed to the screen), removed when its
// animation ends. → Promise (true: it played out; false: cancelled).
function fwPut(run, s, id) {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.fw = s.kind;
  p.dataset.sfFixed = ""; // fixed to the screen: a scroll does not move the sky
  if (id != null) p.dataset.fwId = String(id);
  p.style.cssText = `width:${s.w}px;height:${s.h}px;${s.css}`;
  if (s.html) p.innerHTML = s.html;
  run.stage.appendChild(p);
  return run.fx(p, s.kf, { duration: s.ms, easing: "linear", fill: "both" }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
}
const fwPutAll = (run, list, id) => Promise.all(list.map((s) => fwPut(run, s, id))).then((r) => r.every(Boolean));
// A slot for one rocket or burst (at most FW_ALIVE alive): waits for one to
// end. → false once the window has ended.
async function fwSlot(run) {
  while ((run.fwAlive || 0) >= FW_ALIVE) if (!(await run.sleep(150))) return false;
  run.fwAlive = (run.fwAlive || 0) + 1;
  return true;
}
const fwFree = (run) => { run.fwAlive = Math.max(0, (run.fwAlive || 0) - 1); };
// Run fn in a slot of its own, freed when it ends.
async function fwInSlot(run, fn) {
  if (!(await fwSlot(run))) return false;
  try { return await fn(); } finally { fwFree(run); }
}
// The keep-clear line now (and the floor above a lower strip) for a thing
// reaching up px above and down px below its centre: y held between them.
function fwHold(run, y, up, down) {
  const kc = keepClear(run.owner);
  y = Math.max(y, kc.y + up + 2);
  return kc.floor < Infinity ? Math.min(y, kc.floor - down - 2) : y;
}
const fwBurstId = (run) => (run.fwIds = (run.fwIds || 0) + 1);
// The rocket rising, its trail behind it; a fizzle falls back with a grey
// puff. → true when it reached the top for a burst.
async function fwRise(run, x, y0, yTop, o = {}) {
  const plan = fwRisePlan(x, y0, fwHold(run, yTop, 8, 0), o), id = o.id != null ? o.id : fwBurstId(run), el = plan.el;
  let up = true;
  const fly = fwPut(run, el, id).then((ok) => { up = false; return ok; });
  for (let t = 0; up && t < plan.ms - 300; t += 90) {
    const k = Math.min(1, t / plan.ms), y = y0 - (y0 - plan.top) * (1 - (1 - k) * (1 - k));
    if (t >= FW_RAMP / 2) fwPut(run, fwTrailPlan(x, y + el.h, o.trail), id);
    if (!(await run.sleep(90))) break;
  }
  const ok = (await fly) && !run.dead;
  if (!ok || !o.fizzle) return ok && !o.fizzle;
  await fwPutAll(run, fwFallPlan(x, plan.top, o), id);
  return false;
}
// A rocket from (x, y0) up to yTop (held under the strip), in a slot of its
// own: a streak (o.colour), or the show's painted o.sprite, with a fading
// trail (o.trail, a colour); o.fizzle: it stops short, puffs grey and
// falls back. o.ms: how long it rises. → true if it reached the top (a
// burst may open there), false for a fizzle or when the window ended.
const fwRocket = (run, x, y0, yTop, o = {}) => fwInSlot(run, () => fwRise(run, x, y0, yTop, o));
// A burst at (x, y), its centre held so that it opens under the strip (and
// above a lower one): see fwBurstPlan for o. Without a slot of its own when
// o.inSlot (the volley's rocket holds one). → true when it played out.
function fwOpen(run, x, y, o = {}) {
  const r = Math.min(FW_R_MAX, +o.r || 50), drop = Math.min(48, o.droop != null ? +o.droop : 42);
  const plan = fwBurstPlan(Math.max(r + 4, Math.min(innerWidth - r - 4, x)), fwHold(run, y, Math.max(r, 24) + 6, r + drop + 4), o);
  return fwPutAll(run, plan, o.id != null ? o.id : fwBurstId(run));
}
const fwBurst = (run, x, y, o = {}) => fwInSlot(run, () => fwOpen(run, x, y, o));
// In fog: the soft disc at (x, y) instead of a burst (held under the strip), in a slot of its own. o: colours.
const fwFog = (run, x, y, o = {}) => fwPutAll(run, fwGlowPlan(x, fwHold(run, y, FW_SIZE_MAX / 2, FW_SIZE_MAX / 2 + 6), o), o.id != null ? o.id : fwBurstId(run));
const fwGlow = (run, x, y, o = {}) => fwInSlot(run, () => fwFog(run, x, y, o));

// ---- the sequencer
// Rockets one after another from the bottom of the screen (or just above a
// lower strip), each opening where fwPlace puts it, then a finale if the
// show wants one; at most FW_ALIVE alive, the weather's rule for each
// (fwSky). Nothing when there is no room under the strip. o: colours (a
// pair, a list of pairs taken in turn, or (i) → a pair), shape (a shape, a
// list or (i) → one; "ring"), n (rockets before the finale, 1–8; 4 or 5),
// finale ({ n (3), colours (gold), shape ("willow") }; none by default),
// avoid (() → rects { l, t, r, b } in viewport px: the watchers; asked at
// each launch), sprite (the show's rocket picture), onBurst(x, y, i) (as a
// rocket opens: a cheer), wait (ms before the first, 1200), sky (fwSky's
// answer, for the whole volley; default from ctx).
// → { sky, fired, burst, fizzled, done (false: the window ended) }
async function fwVolley(run, ctx, o = {}) {
  const sky = o.sky || fwSky(ctx), out = { sky, fired: 0, burst: 0, fizzled: 0, done: false };
  const W = innerWidth, H = innerHeight, room = sky === "none" ? null : fwRoom(keepClear(run.owner), W, H, ctx.family === "cloudy" ? H * 0.1 : 0);
  if (!room) return { ...out, done: !run.dead };
  const windy = ctx.condition === "windy" || ctx.condition === "windy-variant", drift = windy ? run.fwWind || (run.fwWind = Math.random() < 0.5 ? -30 : 30) : 0;
  const n = Math.max(1, Math.min(8, o.n != null ? Math.round(o.n) : 4 + (Math.random() < 0.5 ? 1 : 0))), fin = o.finale ? Math.max(1, Math.min(5, o.finale.n || 3)) : 0;
  const pair = (v) => typeof v[0] === "string", flying = [], last = [];
  if (!(await run.sleep(o.wait != null ? o.wait : 1200))) return out;
  for (let i = 0; i < n + fin && !run.dead; i++) {
    const isFin = i >= n;
    if (!(await fwSlot(run))) break;
    const at = fwPlace(room, W, o.avoid ? o.avoid() || [] : [], last);
    if (!at) { fwFree(run); if (!(await run.sleep(1200))) break; continue; }
    last.unshift(at.t);
    last.length = Math.min(last.length, 2);
    const fate = sky === "fizzle" ? fwSky(ctx, i) : sky, id = fwBurstId(run);
    const colours = isFin ? o.finale.colours || FW_GOLD : o.colours ? fwNth(o.colours, i, (v) => !pair(v)) : FW_GOLD;
    const shape = isFin ? o.finale.shape || "willow" : fwNth(o.shape || "ring", i, Array.isArray);
    out.fired++;
    flying.push((async () => {
      try {
        if (!(await fwRise(run, at.x, room.bottom, at.y, { fizzle: fate === "fizzle", sprite: o.sprite, id }))) {
          if (fate === "fizzle" && !run.dead) out.fizzled++;
          return;
        }
        out.burst++;
        if (o.onBurst) o.onBurst(at.x, at.y, i);
        if (fate === "glow") await fwFog(run, at.x, at.y, { colours, id });
        else await fwOpen(run, at.x, at.y, { colours, shape, id, r: (44 + Math.random() * 12) * (ctx.family === "rain" ? 0.8 : 1), sparks: W >= 1100 ? 20 : 16, droop: shape === "willow" ? 40 : 18 + Math.random() * 6, drift });
      } finally { fwFree(run); }
    })());
    if (!(await run.sleep(isFin ? 1200 : 2400 + Math.random() * 800))) break;
  }
  await Promise.all(flying);
  out.done = !run.dead;
  return out;
}
return { FW_ALIVE, FW_BLOOM_MAX, FW_EDGE, FW_GLOW_MAX, FW_GOLD, FW_RAMP, FW_RIM, FW_R_MAX, FW_SHAPES, FW_SIZE_MAX, fwAt, fwBurst, fwBurstId, fwBurstPlan, fwClear, fwColours, fwFallPlan, fwFog, fwFree, fwGlow, fwGlowPlan, fwHold, fwInSlot, fwNth, fwOpen, fwPlace, fwPut, fwPutAll, fwRgb, fwRise, fwRisePlan, fwRocket, fwRoom, fwSky, fwSlot, fwTrailPlan, fwVolley, fwWhite };
} // end of the helpers' own code
}
