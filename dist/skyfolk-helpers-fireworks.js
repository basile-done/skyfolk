// Skyfolk 0.3.1, helper file "fireworks": built from src/helpers/fireworks.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "fireworks";
export default function (K) {
"use strict";
const { $, SEASONS, dots, imgHtml, keepClear, line, out, puff, px, rule } = K;
{ // the helpers' own code
// fireworks: rockets, bursts and fog glows with one weather rule and one sequencer (fwRocket, fwBurst, fwGlow, fwSky, fwVolley, fwRects)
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
//     sequencer never opens a burst over the show's watchers, nor sends a
//     rocket up through them (it rises from beside them when they stand
//     under every free place), and asks for them again before a burst
//     opens, so that one who walked under it is not covered.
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
const FW_SKIES = ["burst", "glow", "fizzle", "none"];
const FW_CLIMB_MIN = 60; // px: a shorter climb is no rocket
const FW_SLANT = 0.6; // a rocket rising from beside the watchers: px sideways per px up, at most
const FW_LIFE = 2600; // ms a burst lasts at most (the willow's)
const FW_FIZZLE = 0.7; // how far up a fizzling rocket gets (of its climb)

// ---- colours: "#rrggbb" only (the gradients add an alpha to them); any
// other value throws when the call is made, before anything is on the stage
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
// A burst's palette from the show's colours: 1–3 "#rrggbb" (more are cut
// to 3). Two, or one (unless asGiven): the pair (fwColours: the first never
// near white, one colour for both). Three, or one with asGiven (a burst
// without a bloom): the sparks take them as given, in turn (white sparks
// allowed: an all-white burst), and the bloom and a fog glow's core the
// first that is not near white, or gold. → { bloom, sparks, pair }
function fwPalette(cs, asGiven) {
  const list = (Array.isArray(cs) && cs.length ? cs : FW_GOLD).slice(0, 3).map(String);
  if (list.length === 2 || (list.length === 1 && !asGiven)) { const [a, b] = fwColours(list); return { bloom: a, sparks: [a, b], pair: true }; }
  list.forEach(fwRgb);
  const lc = list.map((c) => c.toLowerCase());
  return { bloom: lc.find((c) => !fwWhite(c)) || FW_GOLD[0], sparks: lc, pair: false };
}
// The i-th of the show's choices: a function (i) → value, a list (cycled),
// or one value.
const fwNth = (v, i, isList) => (typeof v === "function" ? v(i) : isList(v) ? v[i % v.length] : v);

// ---- the plans (pure): elements as { kind, w, h, css, kf, ms }
// Top-left for an element w × h centred at (x, y).
const fwAt = (w, h, x, y) => `translate(${Math.round(x - w / 2)}px,${Math.round(y - h / 2)}px)`;
// One burst at (x, y) → its elements: a faint bloom (none when o.bloom is
// false), then one ring of sparks (a double ring, or a hanging willow)
// opening over 900 ms with two tail dots behind each spark (o.tails
// "streak": one short streak pointing back to the centre instead),
// drooping and fading over o.ms. o: colours (1–3, fwPalette: a pair, one
// colour (as given without a bloom: it may be white), or three taken in
// turn), shape ("ring", "double", "willow"), r
// (px, at most FW_R_MAX), sparks (8–24 in the outer ring), droop (px,
// 0–48), drift (px sideways: the wind), ms (the fade, 1200–2400). Every
// value is clamped to the house rule.
function fwBurstPlan(x, y, o = {}, rnd = Math.random) {
  const pal = fwPalette(o.colours, o.bloom === false), c1 = pal.bloom, cs = pal.sparks, shape = FW_SHAPES.includes(o.shape) ? o.shape : "ring", willow = shape === "willow";
  const R = Math.max(16, Math.min(FW_R_MAX, +o.r || 50)), wd = Math.max(-40, Math.min(40, +o.drift || 0));
  const dr = Math.max(0, Math.min(48, o.droop != null ? +o.droop : willow ? 42 : 20)), fade = Math.max(1200, Math.min(2400, +o.ms || (willow ? 1700 : 1300)));
  const n = Math.max(8, Math.min(24, Math.round(+o.sparks || 18))), t = 900 + fade, k1 = FW_RAMP / t, k2 = 900 / t;
  const out = o.bloom === false ? [] : [{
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
  // A streak (12 × 2) behind a spark at f of the way out, pointing back to the centre.
  const L = 12, streak = (col, a, f, dx, dy, droop) => {
    const deg = Math.round((a * 180) / Math.PI), at = (px, py, sc) => `translate(${Math.round(x + px - L)}px,${Math.round(y + py - 1)}px) rotate(${deg}deg) scaleX(${sc})`;
    return {
      kind: "tail", w: L, h: 2, ms: t, css: `transform-origin:100% 50%;background:linear-gradient(to right,${col}00,${col}dd)`,
      kf: [
        { transform: at(0, 0, 0.2), opacity: 0, easing: "ease-out" },
        { transform: at(dx * f * 0.7, dy * f * 0.7, 0.8), opacity: 0.9, offset: k1, easing: "ease-out" },
        { transform: at(dx * f, dy * f, 1), opacity: 0.9, offset: k2, easing: "ease-in" },
        { transform: at((dx + wd) * f, dy * f + droop * f, 0.4), opacity: 0 },
      ],
    };
  };
  const streaks = o.tails === "streak";
  const ring = (k, r, col, tails) => {
    const turn = rnd() * 6.283;
    for (let i = 0; i < k; i++) {
      const a = turn + (i / k) * 6.283, dx = Math.cos(a) * r, dy = Math.sin(a) * r, c = col(i);
      out.push(dot("spark", 4, c, true, 1, 1, dx, dy, dr));
      if (streaks) { out.push(streak(c, a, 0.97, dx, dy, dr)); continue; }
      out.push(dot("tail", 3, c, false, 0.8, 0.84, dx, dy, dr));
      if (tails > 1) out.push(dot("tail", 2, c, false, 0.55, 0.68, dx, dy, dr));
    }
  };
  const nth = (k) => (i) => cs[(i + k) % cs.length];
  if (shape === "double") {
    ring(n, R, pal.pair ? () => cs[0] : nth(0), 2);
    ring(Math.max(6, Math.round(n * 0.6)), R * 0.55, pal.pair ? () => cs[1] : nth(1), 1);
  } else ring(n, R, nth(0), 2);
  return out;
}
// In fog: one soft coloured disc (FW_SIZE_MAX px) that comes up slowly and
// fades, instead of sparks. o: colours (fwPalette), glows (1–3: as many
// discs, one in each colour that is not near white, a little apart and one
// after another, each fainter so that together they stay at FW_GLOW_MAX).
function fwGlowPlan(x, y, o = {}) {
  const s = FW_SIZE_MAX, n = Math.max(1, Math.min(3, Math.round(+o.glows || 1)));
  if (n > 1) {
    const pal = fwPalette(o.colours), cs = [...new Set(pal.sparks.filter((c) => !fwWhite(c)))], list = cs.length ? cs : [pal.bloom];
    const top = Math.floor((1 - Math.pow(1 - FW_GLOW_MAX, 1 / n)) * 1000) / 1000;
    return Array.from({ length: n }, (_, i) => {
      const c = list[i % list.length], cx = x + i * 8 - (n - 1) * 4;
      return {
        kind: "glow", w: s, h: s, ms: 2600, delay: i * 160, css: `border-radius:50%;background:radial-gradient(circle,${c}cc 0%,${c}66 40%,${c}00 70%)`,
        kf: [{ transform: fwAt(s, s, cx, y), opacity: 0 }, { transform: fwAt(s, s, cx, y), opacity: top, offset: 0.35 }, { transform: fwAt(s, s, cx, y + 6), opacity: 0 }],
      };
    });
  }
  const pal = fwPalette(o.colours), c1 = pal.bloom, b = pal.pair ? pal.sparks[1] : pal.sparks.find((c) => c !== c1 && !fwWhite(c)) || c1, c2 = fwWhite(b) ? c1 : b; // the ring never near white either
  return [{
    kind: "glow", w: s, h: s, ms: 2600, css: `border-radius:50%;background:radial-gradient(circle,${c1}cc 0%,${c2}66 40%,${c2}00 70%)`,
    kf: [{ transform: fwAt(s, s, x, y), opacity: 0 }, { transform: fwAt(s, s, x, y), opacity: FW_GLOW_MAX, offset: 0.35 }, { transform: fwAt(s, s, x, y + 6), opacity: 0 }],
  }];
}
// A rocket rising from (o.from, y0) to (x, yTop) (o.from: the launch x,
// default x; a rocket from beside the watchers climbs aslant): its element
// (a 2 × 6 streak in o.colour, or the show's painted o.sprite) and how long
// it rises (o.ms, 1200–2600; random 1400–1800). It fades in as it leaves
// and, unless it fizzles, out as it arrives (the burst takes over there);
// o.fizzle stops at FW_FIZZLE of the way and stays lit for the fall
// (fwFallPlan). → { el, ms, top, x (where it ends), from }
function fwRisePlan(x, y0, yTop, o = {}, rnd = Math.random) {
  const ms = Math.max(1200, Math.min(2600, +o.ms || 1400 + rnd() * 400)), from = o.from != null ? +o.from : x, f = o.fizzle ? FW_FIZZLE : 1;
  const top = y0 - (y0 - yTop) * f, xt = from + (x - from) * f, sp = o.sprite, w = sp ? sp.w : 2, h = sp ? sp.h : 6, k = FW_RAMP / ms;
  const at = (s) => fwAt(w, h, from + (xt - from) * s, y0 - (y0 - top) * s + h / 2);
  const css = sp ? "background:none" : `background:${o.colour ? fwColours([o.colour])[0] : "#ffd56b"};${FW_RIM}`;
  const kf = [{ transform: at(0), opacity: 0, easing: "linear" }, { transform: at(k * 0.8), opacity: 0.9, offset: k, easing: "cubic-bezier(.3,.6,.45,1)" }];
  if (o.fizzle) kf.push({ transform: at(1), opacity: 0.9 });
  else kf.push({ transform: at(0.96), opacity: 0.9, offset: 1 - k, easing: "ease-out" }, { transform: at(1), opacity: 0 });
  return { el: { kind: "rocket", w, h, ms, css, html: sp ? imgHtml(sp) : "", kf }, ms, top, x: xt, from };
}
// A fizzled rocket falling back from (x, top), fading as it falls, and its
// grey puff (4 px dots with the dark rim, so it reads on a card).
function fwFallPlan(x, top, o = {}, rnd = Math.random) {
  const sp = o.sprite, w = sp ? sp.w : 2, h = sp ? sp.h : 6;
  const out = [{ kind: "rocket", w, h, ms: 900, css: sp ? "background:none" : `background:#9aa3ad;${FW_RIM}`, html: sp ? imgHtml(sp) : "", kf: [{ transform: fwAt(w, h, x, top + h / 2), opacity: 0.9 }, { transform: fwAt(w, h, x + 4, top + 40 + h / 2), opacity: 0 }] }];
  for (let i = 0; i < 8; i++) {
    const dx = (rnd() - 0.5) * 26, dy = -2 - rnd() * 10;
    out.push({ kind: "puff", w: 4, h: 4, ms: 1100, css: `background:#9aa3ad;${FW_RIM}`, kf: [{ transform: fwAt(4, 4, x, top), opacity: 0 }, { transform: fwAt(4, 4, x + dx * 0.6, top + dy * 0.6), opacity: 0.85, offset: 0.4 }, { transform: fwAt(4, 4, x + dx, top + dy), opacity: 0 }] });
  }
  return out;
}
// One dot of a rocket's trail at (x, y): it comes and goes in 800 ms.
const fwTrailPlan = (x, y, colour = "#f39a3a") => ({ kind: "trail", w: 3, h: 3, ms: 800, css: `background:${colour}`, kf: [{ transform: fwAt(3, 3, x, y), opacity: 0 }, { transform: fwAt(3, 3, x, y + 5), opacity: 0.8, offset: 0.5 }, { transform: fwAt(3, 3, x, y + 10), opacity: 0 }] });

// ---- room under the strip, and where a burst goes
// Where bursts may open, from the keep-clear zone kc (keepClear): centres
// FW_EDGE under the line, in the upper 60 % of the screen (lower: px, under
// a cloud deck), and 150 px at least above where the rockets start (the
// bottom of the screen, or just above a lower strip, a rocket h px tall
// wholly above it). → { y0, y1, bottom } or null (no room: no fireworks
// this time).
function fwRoom(kc, vw, vh, lower = 0, h = 6) {
  const bottom = kc.floor < Infinity ? kc.floor - Math.max(10, h + 4) : vh + 6, y0 = kc.y + FW_EDGE + lower, y1 = Math.min(vh * 0.6 + lower, bottom - 150);
  return vw > 2 * FW_EDGE && y1 >= y0 ? { y0, y1, bottom } : null;
}
// Is a burst at (x, y) (its whole spread, the droop and the willow's fall
// included) clear of rect q ({ l, t, r, b }, viewport px)?
const fwApart = (x, y, q) => {
  const pad = 10;
  return x + FW_EDGE + pad <= q.l || x - FW_EDGE - pad >= q.r || y + FW_EDGE + 48 + pad <= q.t || y - FW_EDGE - pad >= q.b;
};
// Is a rocket's climb from (lx, y0) to (x, y) (its trail included) clear of rect q?
function fwClimbClear(lx, y0, x, y, q) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x - lx, y0 - y) / 6));
  for (let i = 0; i <= steps; i++) {
    const px = lx + ((x - lx) * i) / steps, py = y0 + ((y - y0) * i) / steps;
    if (px >= q.l - 8 && px <= q.r + 8 && py >= q.t - 8 && py <= q.b + 12) return false;
  }
  return true;
}
// Pure: where the next burst opens: a tenth of the width (2–8) not used by
// the last two, a height in the room, clear of every rect in avoid (the
// show's watchers), its rocket rising straight up from room.bottom; when
// watchers stand under it, from beside them (aslant, FW_SLANT at most), or
// else from just above their heads (a rocket let off behind them, the climb
// still FW_CLIMB_MIN or more); a few tries. → { x, y, t, from (the launch
// x), y0 (the launch y) } or null.
function fwPlace(room, vw, avoid = [], last = [], rnd = Math.random) {
  const tenths = [2, 3, 4, 5, 6, 7, 8].filter((t) => !last.includes(t)), y0 = room.bottom, side = [];
  for (const q of avoid) side.push(q.l - 16, q.r + 16);
  for (let k = 0; k < 16; k++) {
    const t = tenths[Math.floor(rnd() * tenths.length) % tenths.length];
    const x = Math.min(vw - FW_EDGE, Math.max(FW_EDGE, Math.min(0.85, Math.max(0.15, (t + rnd()) / 10)) * vw)), y = room.y0 + rnd() * (room.y1 - room.y0);
    if (!avoid.every((q) => fwApart(x, y, q))) continue;
    const ok = (lx, ly = y0) => avoid.every((q) => fwClimbClear(lx, ly, x, y, q));
    if (ok(x)) return { x, y, t, from: x, y0 };
    const lx = side.filter((v) => v >= 12 && v <= vw - 12 && Math.abs(v - x) <= FW_SLANT * (y0 - y) && ok(v)).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0];
    if (lx != null) return { x, y, t, from: lx, y0 };
    const under = avoid.filter((q) => !fwClimbClear(x, y0, x, y, q)), ly = Math.min(...under.map((q) => q.t)) - 20;
    if (ly - y >= FW_CLIMB_MIN * 2 && ok(x, ly)) return { x, y, t, from: x, y0: ly };
  }
  return null;
}
// Pure: the watchers where they will be while a burst lasts: each rect of
// now as it was at launch (before, ms earlier) moved on at its pace for
// FW_LIFE ms, the whole way swept; a list that changed: now, 60 px wider
// each side. → rects
function fwAhead(before, now, ms) {
  if (!before || before.length !== now.length) return now.map((q) => ({ ...q, l: q.l - 60, r: q.r + 60 }));
  if (!(ms > 0)) return now;
  return now.map((q, i) => {
    const p = before[i], k = FW_LIFE / ms, dx = Math.max(-400, Math.min(400, (q.l - p.l) * k)), dy = Math.max(-400, Math.min(400, (q.t - p.t) * k));
    return { l: Math.min(q.l, q.l + dx), r: Math.max(q.r, q.r + dx), t: Math.min(q.t, q.t + dy), b: Math.max(q.b, q.b + dy) };
  });
}
// The watchers' rects ({ l, t, r, b }, viewport px) for avoid: things may
// be actors (an element, or an object with .el), decorations (every box on
// view) or rects already; gone ones are left out. o.pad: px added each side
// and under (0); o.up: px added above (a raised glass, a hat; 0).
function fwRects(things, o = {}) {
  const pad = +o.pad || 0, up = +o.up || 0, out = [];
  const add = (l, t, r, b) => { if (r > l && b > t) out.push({ l: l - pad, t: t - up, r: r + pad, b: b + pad }); };
  for (const x of things || []) {
    if (!x || x.dead) continue;
    if (x.boxes instanceof Map) for (const b of x.boxes.values()) add(b.x, b.y, b.x + b.w, b.y + b.h);
    else if (typeof x.l === "number") add(x.l, x.t, x.r, x.b);
    else {
      const el = x.getBoundingClientRect ? x : x.el;
      if (!el || !el.getBoundingClientRect || el.isConnected === false) continue;
      const r = el.getBoundingClientRect();
      add(r.left, r.top, r.right, r.bottom);
    }
  }
  return out;
}
// The fate of the i-th rocket (from 0) under a sky: in a fizzling sky every third fizzles, the rest burst.
const fwFate = (sky, i) => (i == null || sky !== "fizzle" ? sky : i % 3 === 2 ? "fizzle" : "burst");
// One weather rule for every show: none in a storm or exceptional weather,
// soft glows in fog, rockets that fizzle in rain, bursts otherwise. With i
// (the i-th rocket of a volley, from 0): that rocket's fate, every third in
// rain fizzling. → "burst", "glow", "fizzle" or "none"
function fwSky(ctx, i) {
  const f = ctx && ctx.family;
  return fwFate(f === "storm" || f === "exceptional" ? "none" : f === "fog" ? "glow" : f === "rain" ? "fizzle" : "burst", i);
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
  return run.fx(p, s.kf, { duration: s.ms, delay: s.delay || 0, easing: "linear", fill: "both" }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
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
// puff. Its start is held above a lower strip (the rocket wholly over it)
// and its top under the strip's line; a climb shorter than FW_CLIMB_MIN is
// no rocket. → true when it reached the top for a burst.
async function fwRise(run, x, y0, yTop, o = {}) {
  const kc = keepClear(run.owner), h = o.sprite ? o.sprite.h : 6, top = fwHold(run, yTop, 8, 0);
  if (kc.floor < Infinity) y0 = Math.min(y0, kc.floor - h - 2);
  if (y0 - top < FW_CLIMB_MIN) return false;
  const plan = fwRisePlan(x, y0, top, o), id = o.id != null ? o.id : fwBurstId(run), el = plan.el;
  let up = true;
  const fly = fwPut(run, el, id).then((ok) => { up = false; return ok; });
  for (let t = 0; up && t < plan.ms - 300; t += 90) {
    const k = Math.min(1, t / plan.ms), s = 1 - (1 - k) * (1 - k), y = y0 - (y0 - plan.top) * s;
    if (t >= FW_RAMP / 2 && o.trail !== false) fwPut(run, fwTrailPlan(plan.from + (plan.x - plan.from) * s, y + el.h, o.trail), id);
    if (!(await run.sleep(90))) break;
  }
  const ok = (await fly) && !run.dead;
  if (!ok || !o.fizzle) return ok && !o.fizzle;
  await fwPutAll(run, fwFallPlan(plan.x, plan.top, o), id);
  return false;
}
// A rocket from (x, y0) up to yTop, in a slot of its own; the family holds
// its start above a lower strip and its top under the strip's line (no
// rocket when that leaves under FW_CLIMB_MIN px): a streak (o.colour), or
// the show's painted o.sprite, with a fading trail (o.trail, a colour; false: none);
// o.from: the launch x (default x; aslant from there); o.fizzle: it stops
// short, puffs grey and falls back. o.ms: how long it rises. → true if it
// reached the top (a burst may open there), false for a fizzle, no room,
// or when the window ended.
function fwRocket(run, x, y0, yTop, o = {}) {
  if (o.colour != null) fwRgb(o.colour);
  if (o.trail != null && o.trail !== false) fwRgb(o.trail);
  return fwInSlot(run, () => fwRise(run, x, y0, yTop, o));
}
// A burst at (x, y), its centre held so that it opens under the strip (and
// above a lower one): see fwBurstPlan for o. Without a slot of its own when
// o.inSlot (the volley's rocket holds one). → true when it played out.
function fwOpen(run, x, y, o = {}) {
  const r = Math.min(FW_R_MAX, +o.r || 50), drop = Math.min(48, o.droop != null ? +o.droop : 42);
  const plan = fwBurstPlan(Math.max(r + 4, Math.min(innerWidth - r - 4, x)), fwHold(run, y, Math.max(r, 24) + 6, r + drop + 4), o);
  return fwPutAll(run, plan, o.id != null ? o.id : fwBurstId(run));
}
function fwBurst(run, x, y, o = {}) {
  fwPalette(o.colours); // a bad colour throws now, not in a slot
  return fwInSlot(run, () => fwOpen(run, x, y, o));
}
// In fog: the soft disc (or discs, o.glows) at (x, y) instead of a burst (held under the strip), in a slot of its own. o: colours, glows.
const fwFog = (run, x, y, o = {}) => fwPutAll(run, fwGlowPlan(x, fwHold(run, y, FW_SIZE_MAX / 2, FW_SIZE_MAX / 2 + 6), o), o.id != null ? o.id : fwBurstId(run));
function fwGlow(run, x, y, o = {}) {
  fwPalette(o.colours);
  return fwInSlot(run, () => fwFog(run, x, y, o));
}

// A burst's colours checked now (a bad one throws): a pair as fwColours makes it, three as given.
const fwChecked = (cs, asGiven) => { const p = fwPalette(cs, asGiven); return p.pair ? p.sparks : cs.slice(0, 3); };

// ---- the sequencer
// Rockets one after another from the bottom of the screen (or just above a
// lower strip), each opening where fwPlace puts it (rising from beside the
// watchers when they stand under every free place), then a finale if the
// show wants one; at most FW_ALIVE alive, the weather's rule for each
// (fwSky). Nothing when there is no room under the strip. The watchers are
// asked for at each launch and again as the rocket arrives: a burst that
// would now cover one who walked under it does not open. o: colours (a
// pair, three colours, a list of those taken in turn, or (i) → one), shape (a shape, a
// list or (i) → one; "ring"), n (rockets before the finale, 1–8; 4 or 5),
// finale ({ n (3), colours (gold), shape ("willow") }; none by default),
// avoid (() → rects { l, t, r, b } in viewport px: the watchers; fwRects
// makes them), sprite (the show's rocket picture), colour (the streak's,
// without a sprite), trail (its trail's colour; false: none), tails
// ("streak": streaks instead of tail dots), bloom (false: none), glows (fog
// discs, 1–3), onBurst(x, y, i) (as a
// rocket opens: a cheer), wait (ms before the first, 1200), sky (fwSky's
// answer, for the whole volley; default from ctx). Every colour is checked
// before the first launch (a bad one throws there).
// → { sky, fired, burst, fizzled, dropped (no free place at launch, or a
// watcher under it on arrival), done (false: the window ended) }
async function fwVolley(run, ctx, o = {}) {
  const sky = FW_SKIES.includes(o.sky) ? o.sky : fwSky(ctx), out = { sky, fired: 0, burst: 0, fizzled: 0, dropped: 0, done: false };
  const n = Math.max(1, Math.min(8, o.n != null ? Math.round(o.n) : 4 + (Math.random() < 0.5 ? 1 : 0))), fin = o.finale ? Math.max(1, Math.min(5, o.finale.n || 3)) : 0;
  const pair = (v) => typeof v[0] === "string";
  // every rocket's colours and shape, checked now
  const plans = Array.from({ length: n + fin }, (_, i) => i >= n
    ? { colours: fwChecked(o.finale.colours || FW_GOLD, o.bloom === false), shape: o.finale.shape || "willow" }
    : { colours: fwChecked(o.colours ? fwNth(o.colours, i, (v) => !pair(v)) : FW_GOLD, o.bloom === false), shape: fwNth(o.shape || "ring", i, Array.isArray) });
  if (o.colour != null) fwRgb(o.colour);
  if (o.trail != null && o.trail !== false) fwRgb(o.trail);
  const W = innerWidth, H = innerHeight, h = o.sprite ? o.sprite.h : 6;
  const room = sky === "none" ? null : fwRoom(keepClear(run.owner), W, H, ctx && ctx.family === "cloudy" ? H * 0.1 : 0, h);
  if (!room) return { ...out, done: !run.dead };
  const windy = ctx && (ctx.condition === "windy" || ctx.condition === "windy-variant"), drift = windy ? run.fwWind || (run.fwWind = Math.random() < 0.5 ? -30 : 30) : 0;
  const watchers = () => (o.avoid ? o.avoid() || [] : []), flying = [], last = [];
  if (!(await run.sleep(o.wait != null ? o.wait : 1200))) return out;
  for (let i = 0; i < n + fin && !run.dead; i++) {
    const isFin = i >= n, { colours, shape } = plans[i];
    if (!(await fwSlot(run))) break;
    const seen = watchers(), at = fwPlace(room, W, seen, last);
    if (!at) { out.dropped++; fwFree(run); if (!(await run.sleep(1200))) break; continue; }
    last.unshift(at.t);
    last.length = Math.min(last.length, 2);
    const fate = fwFate(sky, i), id = fwBurstId(run), t0 = performance.now();
    out.fired++;
    flying.push((async () => {
      try {
        if (!(await fwRise(run, at.x, at.y0, at.y, { fizzle: fate === "fizzle", sprite: o.sprite, colour: o.colour, trail: o.trail, from: at.from, id }))) {
          if (fate === "fizzle" && !run.dead) out.fizzled++;
          return;
        }
        if (!fwAhead(seen, watchers(), performance.now() - t0).every((q) => fwApart(at.x, at.y, q))) { out.dropped++; return; }
        out.burst++;
        if (o.onBurst) o.onBurst(at.x, at.y, i);
        if (fate === "glow") await fwFog(run, at.x, at.y, { colours, id, glows: o.glows });
        else await fwOpen(run, at.x, at.y, { colours, shape, id, tails: o.tails, bloom: o.bloom, r: (44 + Math.random() * 12) * (sky === "fizzle" ? 0.8 : 1), sparks: W >= 1100 ? 20 : 16, droop: shape === "willow" ? 40 : 18 + Math.random() * 6, drift });
      } finally { fwFree(run); }
    })());
    if (!(await run.sleep(isFin ? 1200 : 2400 + Math.random() * 800))) break;
  }
  await Promise.all(flying);
  out.done = !run.dead;
  return out;
}
return { FW_ALIVE, FW_BLOOM_MAX, FW_CLIMB_MIN, FW_EDGE, FW_FIZZLE, FW_GLOW_MAX, FW_GOLD, FW_LIFE, FW_RAMP, FW_RIM, FW_R_MAX, FW_SHAPES, FW_SIZE_MAX, FW_SKIES, FW_SLANT, fwAhead, fwApart, fwAt, fwBurst, fwBurstId, fwBurstPlan, fwChecked, fwClimbClear, fwColours, fwFallPlan, fwFate, fwFog, fwFree, fwGlow, fwGlowPlan, fwHold, fwInSlot, fwNth, fwOpen, fwPalette, fwPlace, fwPut, fwPutAll, fwRects, fwRgb, fwRise, fwRisePlan, fwRocket, fwRoom, fwSky, fwSlot, fwTrailPlan, fwVolley, fwWhite };
} // end of the helpers' own code
}
