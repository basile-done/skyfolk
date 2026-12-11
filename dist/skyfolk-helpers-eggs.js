// Skyfolk 0.3.1, helper file "eggs": built from src/helpers/eggs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "eggs";
export default function (K) {
"use strict";
const { $, ARC, ARC_SLOPE, DECOR, KEEP, LOOKS, PAL, SEASONS, blank, breath, breather, byTop, cardPass, cast, castPass, clearPath, dots, firstBox, flyby, follow, frameHtml, grid, headroom, imgHtml, line, out, paint, puff, px, setFrame, snowTop, stamp, upperCards, wearFrame } = K;
{ // the helpers' own code
// eggs: eggs on and behind the cards, hiding, the hunt, the basket and the hare (eggArt, eggSpots, eggSpotsKept, eggsOn, eggSet, eggsFall, eggVisit, eggHunt, eggSense, basketArt, basketOn, basketFill, hareArt, hareDress, harePass)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Eggs and the hare".
//
// No country's Easter: the show gives the colours, the seeker, who brings
// the eggs and when. A colour is "#rrggbb" (else it throws at the call).
// The product rules are kept here: eggs are decorations (under the
// keep-clear line, faded while scrolling, gone with the window); the
// passes are cast passes (card-tied, taps pass through, only cards with
// room); an egg in the air is removed on a halt; a glint is small and soft
// (a one-off ramps over EGG_RAMP ms or longer; the looped glint, a light
// that goes dark and comes back, over EGG_LAMP ms each way: docs/
// DECISIONS.md); a falling egg starts under the line. State lives on the
// run and in the show's spots (no top-level let); pictures are painted on
// first use and cached.

const EGG_RAMP = 400; // ms: the shortest opacity change of a glint or an egg on a card
const EGG_LAMP = 2000; // ms: a looped glint comes up over this, and dies away over this
const EGG_GLINT_MS = 3 * EGG_LAMP; // one looped glint's round (up; down; dark)
const EGG_MAX = 8; // colourways in one egg picture
const EGG_CACHE_MAX = 24;
const EGG_PAINTED = new Map(); // options → painted sprites (a few; kept for the page)
const EGG_SHOW = 8; // px of a hidden egg that peek over the card's edge (EGG_SHOW_SNOW in snow)
const EGG_SHOW_SNOW = 11;
const EGG_BY = Symbol("by"); // who drew a spot (not in JSON)

// ---- colours
function eggHex(c) {
  if (typeof c !== "string" || !/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`eggs: a colour is "#rrggbb", not ${JSON.stringify(c)}`);
  return c.toLowerCase();
}
// c mixed towards t by k (0: c, 1: t).
function eggMix(c, t, k) {
  const a = eggHex(c), b = eggHex(t), ch = (s, i) => parseInt(s.slice(1 + 2 * i, 3 + 2 * i), 16);
  return `#${[0, 1, 2].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * k).toString(16).padStart(2, "0")).join("")}`;
}

// ---- the eggs: B base, S shade, A the pattern's colour, H a highlight; w
// the inside of a shell, k a crack. Two sizes: an egg on a card, 6 × 7 art
// (16 × 18 px painted), and a small one, 4 × 5 art (12 × 14 px), for a
// hand, a bowl, a nest or a table.
const EGG_PATTERNS = {
  plain: ["..BB..", ".HBBB.", ".BBBB.", "BBBBBS", "BBBBBS", "SBBBSS", ".SSSS."],
  band: ["..BB..", ".HBBB.", ".BBBB.", "ABABAB", "BABABA", "SBBBSS", ".SSSS."],
  dots: ["..BB..", ".HBBB.", ".BABA.", "BBBBBS", "BABABS", "SBBBSS", ".SSSS."],
  zigzag: ["..BB..", ".HBBB.", ".ABAB.", "BABABA", "BBBBBS", "SAAASS", ".SSSS."],
  foil: ["..BB..", ".HHBB.", ".BHBB.", "BBHBBS", "BHBBHS", "SBBHSS", ".SSSS."],
};
const EGG_CRACK = [[2, 0, "w"], [3, 0, "."], [1, 1, "w"], [2, 1, "w"], [3, 1, "k"], [4, 1, "w"], [1, 2, "k"], [3, 2, "k"], [4, 2, "k"], [1, 3, "k"], [4, 3, "k"]];
const EGG_SHELLS = ["......", "......", "......", "......", ".B..w.", "BS.BA.", ".BS.SB"];
const EGG_SMALL_PATTERNS = {
  plain: [".BB.", "HBBB", "BBBS", "SBBS", ".SS."],
  band: [".BB.", "HBBB", "ABAB", "SBBS", ".SS."],
  dots: [".BB.", "HBAB", "BBBS", "SABS", ".SS."],
  zigzag: [".BB.", "HABB", "BABA", "SBBS", ".SS."],
  foil: [".BB.", "HHBB", "BHBS", "SBHS", ".SS."],
};
const EGG_SMALL_CRACK = [[1, 0, "w"], [2, 0, "."], [1, 1, "k"], [2, 1, "w"], [0, 2, "k"], [2, 2, "k"], [3, 2, "k"]];
const EGG_SMALL_SHELLS = ["....", "....", "....", ".Bw.", "BS.A"];
const EGG_SIZES = {
  big: { rows: EGG_PATTERNS, crack: EGG_CRACK, shells: EGG_SHELLS },
  small: { rows: EGG_SMALL_PATTERNS, crack: EGG_SMALL_CRACK, shells: EGG_SMALL_SHELLS },
};
const EGG_STATES = ["whole", "cracked", "shells"];
// The styles: their colours (a colour, or [base, pattern colour]) and patterns.
const EGG_STYLES = {
  dyed: { colours: ["#d63a33", "#2d7fc4", "#3f9a4a", "#f2c443", "#e0609a", "#8a5ac2"], pattern: "plain" },
  red: { colours: ["#c4302b"], pattern: "plain" },
  pastel: { colours: ["#f6b6c8", "#b6d8f2", "#c4e8a8", "#f6e08e", "#d6c0f0"], pattern: "band" },
  painted: { colours: [["#f6efe0", "#c4302b"], ["#2d5ea8", "#f6efe0"], ["#f2c443", "#3f9a4a"], ["#c4302b", "#f2c443"]], pattern: ["zigzag", "dots", "band", "zigzag"] },
  foil: { colours: ["#e8b83a", "#c8322e", "#2f6fc0", "#3a9a4a"], pattern: "foil" },
};
const EGG_LETTERS = "ABCDEFGHIJKLMNPQRSTUVWXYZ0123456789";
// Pure: the eggs' frames → { frames, pal, k }. o: style ("dyed" (default),
// "red", "pastel", "painted", "foil"), colours (each a colour or [base,
// pattern colour]; up to EGG_MAX), pattern ("plain", "band", "dots",
// "zigzag", "foil", or one per colourway), size ("big", default, or
// "small"). Frames: k whole eggs, then the same k cracked, then k heaps of
// shells (eggFrame).
function eggFrames(o = {}) {
  const st = EGG_STYLES[o.style] || EGG_STYLES.dyed, cols = (o.colours || st.colours).slice(0, EGG_MAX), pat = o.pattern || st.pattern, pal = { ...PAL };
  const Z = EGG_SIZES[o.size || "big"];
  if (!Z) throw new Error(`eggs: no size "${o.size}" (big or small)`);
  if (!cols.length) throw new Error("eggs: at least one colour");
  const ways = cols.map((c, i) => {
    const [base, acc] = Array.isArray(c) ? c : [c], B = eggHex(base), A = acc ? eggHex(acc) : eggMix(B, "#ffffff", 0.6);
    const p = Array.isArray(pat) ? pat[i % pat.length] : pat, rows = Z.rows[p];
    if (!rows) throw new Error(`eggs: no pattern "${p}"`);
    const L = EGG_LETTERS.slice(4 * i, 4 * i + 4), m = { B: L[0], S: L[1], A: L[2], H: L[3] };
    Object.assign(pal, { [m.B]: B, [m.S]: eggMix(B, "#000000", 0.28), [m.A]: A, [m.H]: eggMix(B, "#ffffff", 0.7) });
    const ink = (g) => g.map((r) => r.replace(/[BSAH]/g, (ch) => m[ch]));
    return { whole: ink(rows), cracked: ink(dots(rows, Z.crack)), shells: ink(Z.shells) };
  });
  return { frames: [...ways.map((w) => w.whole), ...ways.map((w) => w.cracked), ...ways.map((w) => w.shells)], pal, k: ways.length };
}
// A painted picture (cached by what it is made of).
function eggPaint(key, make) {
  if (EGG_PAINTED.has(key)) return EGG_PAINTED.get(key);
  if (EGG_PAINTED.size >= EGG_CACHE_MAX) EGG_PAINTED.clear();
  const v = make();
  EGG_PAINTED.set(key, v);
  return v;
}
// The eggs painted → a sprite ({ url, w, h, n }) with k, its colourways. o:
// as eggFrames. A show's own decoration (a shelf, a bowl, a nest, a table)
// draws them itself: frameHtml(eggArt(o), eggFrame(sp, i, state), x, y).
function eggArt(o = {}) {
  const k = { style: o.style, colours: o.colours, pattern: o.pattern, size: o.size };
  return eggPaint(`egg:${JSON.stringify(k)}`, () => { const f = eggFrames(k); return Object.assign(paint(f.frames, 2, true, f.pal), { k: f.k }); });
}
// The frame of colourway i (taken round) in a state ("whole", "cracked", "shells").
function eggFrame(sp, i = 0, state = "whole") {
  const s = Math.max(0, EGG_STATES.indexOf(state)), k = (sp && sp.k) || 1;
  return s * k + (((i % k) + k) % k);
}

// The family's own small pictures: the glint (5 × 5) and the hidden eggs'
// sliver are drawn from these.
const EGG_GLINT = ["..n..", "..n..", "nnynn", "..n..", "..n.."];
const eggOwn = () => eggPaint("own", () => ({ glint: paint([EGG_GLINT], 2, false, PAL) }));

// ---- where the eggs go
// Pure: up to n spots on these cards ({ el, width }), deterministic: one per
// card, every other card first so they spread out, then a second on cards
// 200 px wide or more (well apart from the first). avoid: card elements (no
// spot on them while any other card is free) or { el, from, to } (no spot
// on that stretch of that card, 0–1 along it: a thing in its corner; a
// spot there moves just past it). → [{ el, frac, i }].
const EGG_FRACS = [0.2, 0.78, 0.5, 0.34, 0.66, 0.12, 0.88];
function eggSpots(cards, n, avoid = []) {
  const ends = avoid.filter((a) => a && a.el != null), whole = avoid.filter((a) => !(a && a.el != null));
  const free = cards.filter((c) => !whole.includes(c.el)), pool = free.length ? free : cards, out = [];
  const use = [...pool.filter((_, i) => i % 2 === 0), ...pool.filter((_, i) => i % 2)];
  for (let round = 0; round < 2 && out.length < n; round++) {
    use.forEach((c, i) => {
      if (out.length >= n || (round && c.width < 200)) return;
      const f0 = EGG_FRACS[i % EGG_FRACS.length], f = round ? (Math.abs(f0 - 0.5) < 0.2 ? (f0 < 0.5 ? f0 + 0.4 : f0 - 0.4) : 1 - f0) : f0;
      out.push({ el: c.el, frac: eggAside(c.el, f, ends), i: out.length });
    });
  }
  return out;
}
// A spot's frac moved just past each stretch to avoid on its card.
const eggAside = (el, f, ends) => ends.reduce((f, e) => {
  const from = e.from != null ? e.from : 0, to = e.to != null ? e.to : 1;
  if (e.el !== el || f < from || f > to) return f;
  return from >= 0.15 ? from - 0.06 : Math.min(0.95, to + 0.06);
}, f);
// Pure: the date's spots for this window's cards (eggSpots, o.avoid), each
// keeping the egg, frame and found of the same number in old. o.there:
// those not there yet are now; o.egg(i): spot i's egg (i). → [{ el, frac,
// i, egg, frame, found }].
function eggSpotsKept(old, cards, n, o = {}) {
  const prev = old || [], egg = o.egg || ((i) => i);
  return eggSpots(cards, n, o.avoid).map((s) => {
    const p = prev[s.i] || {}, e = p.egg != null ? p.egg : egg(s.i);
    return { ...s, egg: e, frame: p.frame >= 0 ? p.frame : o.there ? e : -1, found: !!p.found };
  });
}
// How a seeker finds eggs now: "sight" by daylight, "glint" at dawn, at
// dusk and at night (the eggs' glint shows where they are), "near" in fog
// by day (it comes upon them). Pure.
const eggSense = (ctx) => {
  const p = ctx && ctx.phase;
  if (p === "dawn" || p === "dusk" || p === "night") return "glint";
  return ctx && ctx.family === "fog" ? "near" : "sight";
};
const eggLive = (d) => (d && !d.dead ? d : null);

// ---- eggs on the cards
// The window's eggs (once per window and o.id, "eggs") at the show's spots
// ({ el, frac, frame (-1: not there yet), found (taken: not drawn, its
// frame kept) }; what happens is written into them). o.hidden: half behind
// the card (a sliver over its edge, more in snow), glinting by eggSense on
// one clock; with o.below, tucked under its bottom edge instead (a sliver
// under it: out of the rain); else standing on it. o.sprite, o.keep. → the
// decoration (data: { spots, hidden, below, sprite }); each spot drawn gets
// cx, cy, top.
function eggsOn(run, spots, o = {}) {
  const key = `sfEggs:${o.id || "eggs"}`;
  if (run[key]) return eggLive(run[key]);
  const sp = o.sprite || eggArt();
  return eggLive(run[key] = run.decorate({
    id: o.id || "eggs", zone: o.hidden && o.below ? "bottom" : "top", h: sp.h, inset: 6, sink: o.hidden ? 0 : 3, keep: o.keep,
    data: { spots, hidden: !!o.hidden, below: !!(o.hidden && o.below), sprite: sp },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      if (this.leaving || this.dead) return; // the spots may be another's now
      const D = box.data;
      // a new pass draws every box afresh: the last pass's glints stop, those of cards not drawn now too
      if (!this.boxes || !this.boxes.size) D.spots.forEach(eggGlintOff);
      box.el.innerHTML = "";
      D.spots.forEach((s, i) => {
        if (s.el !== box.card.el) return;
        eggGlintOff(s);
        eggPut(run, box, s, i);
      });
    },
    grow: (box) => box.el.querySelectorAll(".egg").forEach((el, i) => run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 200 + (box.i + i) * 160, fill: "backwards" })),
    gone: (d) => { // only its own
      d.data.spots.forEach((s) => { if (s[EGG_BY] === d.data) { eggGlintOff(s); s.node = s[EGG_BY] = null; } });
      if (run[key] === d) run[key] = null;
    },
  }));
}
// Spot s (the i-th) drawn into its box: where it is (cx, cy, top), and its
// egg with its glint when it is there and not found. → the egg's node or null.
function eggPut(run, box, s, i) {
  const D = box.data, sp = D.sprite, h = box.h, snow = box.ctx && box.ctx.family === "snow";
  const show = D.hidden ? Math.min(h, snow ? EGG_SHOW_SNOW : EGG_SHOW) : h, left = Math.round(s.frac * Math.max(0, box.w - sp.w)), top = D.below ? 0 : h - show;
  Object.assign(s, { cx: box.x + left + sp.w / 2, cy: box.y + top + show / 2, top: box.card.top, node: null, [EGG_BY]: D });
  if (s.frame == null || s.frame < 0 || s.found) return null;
  const w = document.createElement("div");
  w.className = "egg";
  w.dataset.egg = String(i);
  w.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${sp.w}px;height:${show}px;overflow:hidden;transform-origin:50% 100%`;
  w.innerHTML = imgHtml(sp, 0, D.below ? show - h : 0, { style: `transform:translateX(${-s.frame * sp.w}px)` });
  box.el.appendChild(w);
  s.node = w;
  if (D.hidden && eggSense(box.ctx) === "glint") {
    const G = eggOwn().glint, [g, inner] = eggGlintEl(G, left + sp.w / 2 - G.w / 2, D.below ? show - 2 : Math.max(0, top - G.h + 4));
    box.el.appendChild(g);
    // one clock for every egg: a glint drawn again goes on where it was
    const a = run.fx(inner, eggGlintKf(), { duration: EGG_GLINT_MS, delay: -((performance.now() + i * 1170) % EGG_GLINT_MS), iterations: Infinity });
    s.glint = { el: g, a };
  }
  return w;
}
// A glint's picture at (x, y) in a box → [its place, the picture that glints].
function eggGlintEl(G, x, y) {
  const g = document.createElement("div"), inner = document.createElement("div");
  g.dataset.eggGlint = "";
  g.style.cssText = `position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${G.w}px;height:${G.h}px`;
  inner.style.cssText = "position:absolute;inset:0;opacity:0";
  inner.innerHTML = imgHtml(G);
  g.appendChild(inner);
  return [g, inner];
}
// The looped glint's round: up over EGG_LAMP ms, down over EGG_LAMP ms, then
// dark; a small picture (never the screen) at 0.9 at most.
const eggGlintKf = () => [
  { opacity: 0, transform: "scale(.4)" }, { opacity: 0.9, transform: "scale(1)", offset: 1 / 3 },
  { opacity: 0, transform: "scale(.4)", offset: 2 / 3 }, { opacity: 0, transform: "scale(.4)" },
];
// A spot's looped glint stops (ms: fading out over that first; else at once, its picture gone with a redraw).
function eggGlintOff(s, run, ms) {
  const g = s && s.glint;
  if (!g) return;
  s.glint = null;
  const end = () => { g.a.cancel(); g.el.remove(); };
  if (ms && run && g.el.isConnected) run.fx(g.el, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(end, end);
  else end();
}
// The egg at spot s and its glint fade out over EGG_RAMP ms (taken, or gone); its frame stays.
function eggOff(run, s) {
  const n = s.node;
  s.node = null;
  eggGlintOff(s, run, EGG_RAMP);
  if (!n) return;
  if (n.isConnected) run.fx(n, [{ opacity: 1 }, { opacity: 0 }], { duration: EGG_RAMP, fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
  else n.remove();
}
// The egg at spot s changes to frame (-1: gone): it appears with a soft
// pop, changes with a squash, goes with a fade, its glint with it. Only
// that egg is drawn: the others, their glints and an egg still falling go
// on undisturbed. o.fall: it falls in from that many px above (a bell let
// it go), never from above the keep-clear line; o.glint: one glint as it
// changes. → the spot.
function eggSet(run, d, s, frame, o = {}) {
  if (!eggLive(d) || !s) return s;
  const was = s.frame == null ? -1 : s.frame, sp = d.data.sprite, box = d.boxes && d.boxes.get(s.el);
  s.frame = frame;
  if (frame < 0 || s.found) { eggOff(run, s); return s; }
  if (was < 0 || !s.node || !s.node.isConnected) {
    if (s.node) s.node.remove();
    eggGlintOff(s);
    const n = box ? eggPut(run, box, s, d.data.spots.indexOf(s)) : null; // not on view: drawn when it next is
    if (!n) return s;
    if (o.fall) {
      const up = Math.max(0, Math.min(o.fall, s.cy - KEEP.y - sp.h));
      run.fx(n, [{ transform: `translateY(${-up}px)`, opacity: 0 }, { transform: `translateY(${-up * 0.6}px)`, opacity: 1, offset: 0.45 }, { transform: "translateY(0)", opacity: 1 }], { duration: Math.max(1000, 400 + up * 6), easing: "ease-in", fill: "backwards" })
        .finished.then(() => run.fx(n, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.8)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 260 }), () => {});
    } else run.fx(n, [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1, offset: 0.7 }, { transform: "scale(1)", opacity: 1 }], { duration: 600, easing: "ease-out", fill: "backwards" });
  } else {
    setFrame(s.node, sp, frame);
    run.fx(s.node, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.9)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  }
  if (o.glint && s.node && box) {
    const G = eggOwn().glint, [g, inner] = eggGlintEl(G, s.cx - box.x - G.w / 2, 0);
    s.node.parentNode.appendChild(g);
    run.fx(inner, [{ opacity: 0, transform: "scale(.4)" }, { opacity: 0.9, transform: "scale(1)", offset: 0.5 }, { opacity: 0, transform: "scale(.4)" }], { duration: 2 * EGG_RAMP + 200, fill: "forwards" }).finished.then(() => g.remove(), () => g.remove());
  }
  return s;
}

// ---- eggs from a flyby
// Pure: when a flyer on path (t → { u, yv }, kept under the strip) is over
// each spot still to fill, and how high → [{ s, t, from }] in passing
// order, at most o.n; only t 0.06–0.94 and 30 px under it or more.
function eggFallPlan(spots, o) {
  const { w, h, path } = o, d = o.dir || 1, vw = o.vw, vh = o.vh;
  const yAt = (t) => (path(t).yv * vh) / 100 + h / 2 - 6; // under the flyer, px
  const tAt = (X) => { const u = (X - w / 2 + w) / (vw + w); return d > 0 ? u : 1 - u; }; // flyer centre over X
  return spots.filter((s) => s.frame < 0 && !s.found && s.cx != null)
    .map((s) => { const t = tAt(s.cx); return { s, t, from: s.cy - yAt(t) }; })
    .filter((p) => p.t > 0.06 && p.t < 0.94 && p.from >= 30)
    .sort((a, b) => a.t - b.t).slice(0, o.n != null ? o.n : Infinity);
}
// Eggs let go by a flyer over the spots of d still to be filled: call it
// beside flyby with the same dir, ms and path (and its w, h, high); each
// egg falls in (eggSet with fall) as the flyer is over it. o: n, frame (a
// frame or (s) → frame; default s.egg), glint, onFall(s). Nothing while not
// calm; a scroll first leaves an egg for the next flyby. → the plan.
function eggsFall(run, d, o = {}) {
  if (!eggLive(d) || (run.calm && !run.calm())) return [];
  const dir = o.dir || 1, vw = innerWidth, vh = innerHeight, aspect = vh / vw, path0 = o.path || ARC(dir);
  const slope = o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * dir; } : ARC_SLOPE(aspect);
  const path = clearPath(run, path0, o.h, o.high, { w: o.w, slope });
  const plan = eggFallPlan(d.data.spots.filter((s) => d.boxes && d.boxes.has(s.el)), { dir, w: o.w, h: o.h, path, vw, vh, n: o.n }), gen = run.giftGen;
  for (const p of plan) run.later(p.t * o.ms, () => {
    if (gen !== run.giftGen || p.s.frame >= 0 || p.s.found) return; // a scroll came first: the places are stale
    const f = typeof o.frame === "function" ? o.frame(p.s) : o.frame != null ? o.frame : p.s.egg != null ? p.s.egg : eggFrame(d.data.sprite, p.s.i || 0);
    eggSet(run, d, p.s, f, { fall: p.from, glint: o.glint });
    if (o.onFall) o.onFall(p.s);
  });
  return plan;
}

// ---- the basket, 11 × 8 art: wicker with a handle and a ribbon, filling
// up from 0 (empty) to BASKET_FULL (heaped); in the wind the ribbon streams.
const BASKET_FULL = 5;
const BASKET_BASE = ["...RWWWW...", "..RW....W..", "...W....W..", "..LLLLLLLLL", "..LWLWLWLWL", "...LWLWLWL.", "....LLLLL..", "..........."];
const BASKET_EGGS = [[[4, 2], [5, 2]], [[6, 2], [7, 2]], [[4, 1], [5, 1]], [[6, 1], [7, 1]], [[2, 2], [9, 2]]];
// Pure → { frames, wind, pal }. o: wicker ([light, dark]), ribbon (a colour,
// or null: none), eggs (the colours heaped in it, taken in turn).
function basketFrames(o = {}) {
  const [L, W] = (o.wicker || ["#c99a63", "#8b5a2e"]).map(eggHex), R = o.ribbon === null ? null : eggHex(o.ribbon || "#d63a33");
  const eggs = (o.eggs || EGG_STYLES.dyed.colours).map((c) => eggHex(Array.isArray(c) ? c[0] : c)), pal = { ...PAL, L, W, R: R || W };
  eggs.forEach((c, i) => { pal[EGG_LETTERS[i % 10]] = c; });
  const base = R ? BASKET_BASE : BASKET_BASE.map((r) => r.replace(/R/g, ".")), k = Math.min(eggs.length, 10);
  const frames = Array.from({ length: BASKET_FULL + 1 }, (_, n) => dots(base, BASKET_EGGS.slice(0, n).flatMap((pair, j) => pair.map(([x, y], q) => [x, y, EGG_LETTERS[(2 * j + q) % k]]))));
  const wind = frames.map((f) => (R ? dots(f, [[2, 1, "."], [2, 0, "R"], [1, 0, "R"], [0, 1, "R"]]) : f));
  return { frames, wind, pal };
}
// The basket painted → { basket, basketWind } (BASKET_FULL + 1 frames each). o: as basketFrames.
function basketArt(o = {}) {
  const k = { wicker: o.wicker, ribbon: o.ribbon, eggs: o.eggs };
  return eggPaint(`basket:${JSON.stringify(k)}`, () => { const f = basketFrames(k); return { basket: paint(f.frames, 2, true, f.pal), basketWind: paint(f.wind, 2, true, f.pal) }; });
}
// A basket standing on a card (once per window and o.id, "basket"): left
// for a child, or full after the hunt. o: card (a card element; default the
// first upper card 90 px wide not in o.avoid), at (0–1 along its top, 0.5),
// fill (its frame), art options (basketArt), keep. In the wind its ribbon
// streams. → the decoration (data: { el, fill }), or null without a card.
function basketOn(run, o = {}) {
  const key = `sfBasket:${o.id || "basket"}`;
  if (run[key]) return eggLive(run[key]);
  const A = basketArt(o), all = DECOR.forDecor(run.owner), avoid = o.avoid || [];
  const c = o.card ? all.find((k) => k.el === o.card) : upperCards(all, 90).find((k) => !avoid.includes(k.el));
  if (!c) return null;
  return eggLive(run[key] = run.decorate({
    id: o.id || "basket", zone: "centre-top", at: o.at != null ? o.at : 0.5, w: A.basket.w, h: A.basket.h, inset: 8, sink: 3, keep: o.keep,
    data: { el: c.el, fill: Math.max(0, Math.min(BASKET_FULL, o.fill || 0)) },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(eggWindy(box.ctx) ? A.basketWind : A.basket, box.data.fill, 0, 0, { foot: true, attrs: "data-basket" }); },
    // it grows in from its foot, never above its box (a lowered box's top is the keep-clear line)
    grow: (box) => { box.el.style.transformOrigin = "50% 100%"; run.fx(box.el, [{ transform: "scale(.85)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 600, easing: "ease-out" }); },
  }));
}
// The basket's fill to n (a squash when it changes on view).
function basketFill(run, d, n) {
  if (!eggLive(d)) return;
  const f = Math.max(0, Math.min(BASKET_FULL, n));
  if (f === d.data.fill) return;
  d.data.fill = f;
  DECOR.redraw(d);
  const box = firstBox(d);
  if (box) run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.88)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 320 });
}
const eggWindy = (ctx) => !!ctx && (ctx.condition === "windy" || ctx.condition === "windy-variant") && ctx.family !== "rain" && ctx.family !== "storm";

// ---- the hare, 16 × 16 art, facing right: a plain brown hare (no clothes,
// nothing in its paws). F fur, J shade and hind feet, C cream belly and
// tail, M inner ear and nose. Frames (HARE_F): the hop cycle 0–3, jump 4,
// slip 5, sniff 6 (head down), rest 7 (sitting, eyes half shut), asleep 8
// (curled up).
const HARE_F = { hop: 0, jump: 4, slip: 5, sniff: 6, rest: 7, asleep: 8 };
const HARE_HEAD = ["..FF....", ".FMF.FF.", ".FMFFMF.", ".FMFFMF.", "..FFFMF.", "..FFFF..", ".FFFFFF.", "FFFFkFFF", "FFFFFFFM"];
const HARE_HEAD_WIND = ["FFF........", "FMMFFF.....", ".FFMMMFF...", "...FFFMMFF.", ".....FFFFF.", ".....FFFF..", "....FFFFFF.", "...FFFFkFFF", "...FFFFFFFM"];
const HARE_BODIES = {
  crouch: ["..CC..FFFFFFC...", ".CCCFFFFFFFFCC..", ".CCFFFFFFFFFCC..", "..FFFFFFFFFFC...", "..JFFFFFFJFFC...", ".JJJFFF..FF.....", ".JJJJJ...CC....."],
  stretch: ["..CC...FFFFFFFC.", ".CCCFFFFFFFFFCC.", "..CFFFFFFFFFFC..", "..JJFFFF...FFC..", ".JJJJ.......FC..", "JJJJ.........CC.", "................"],
  land: ["..CC..FFFFFFC...", ".CCCFFFFFFFFCC..", ".CCFFFFFFFFFCC..", "..FFFFFFFFFFC...", "..JJJFFFFFFFC...", "...JJJ...FFC....", "........CCC....."],
  slip: ["..CC..FFFFFFC...", ".CCCFFFFFFFFCC..", ".CCFFFFFFFFFCC..", "..FFFFFFFFFFC...", ".JJFFFFFFFFFFC..", "JJJ.........FC..", "JJ...........CC."],
};
const HARE_SLEEP = [
  "................", "................", "................", "................", "................", "................", "................",
  "..FFFFFFF.......", ".FMMMMMFFF.FF...", "..FFFFFFFFFFFF..", ".CCFFFFFFFFJFFF.", "CCCFFFFFFFFFFFM.", ".CCFFFFFFFFFFFF.", "..CCFFFFFFFFFF..", "..JJJJJJJ.CCC...", "................",
];
const hareFrame = (head, body, hx = 7, hy = 0) => stamp([...blank(16, 9), ...HARE_BODIES[body]], head, hx - (head[0].length - 8), hy);
function hareRows(head) {
  const rest = hareFrame(head, "crouch").map((r, y) => (y === 7 ? r.replace("k", "J") : r));
  return [
    hareFrame(head, "crouch"), hareFrame(head, "stretch", 8), hareFrame(head, "crouch"), hareFrame(head, "land"),
    hareFrame(head, "stretch", 8), hareFrame(head, "slip"), hareFrame(head, "crouch", 8, 5), rest, HARE_SLEEP,
  ];
}
// Pure → { frames, wind, pal }: the hare's nine frames, and the same with
// its ears streaming in the wind. o: fur, shade, belly, ear (colours; a
// brown hare by default).
function hareFrames(o = {}) {
  const pal = { ...PAL, F: eggHex(o.fur || "#b98d62"), J: eggHex(o.shade || "#7e5a3c"), C: eggHex(o.belly || "#f3e6d2"), M: eggHex(o.ear || "#f2a5b4") };
  return { frames: hareRows(HARE_HEAD), wind: hareRows(HARE_HEAD_WIND), pal };
}
// The hare painted → { hare, hareWind, hareSnow, hareWindSnow } (9 frames
// each; the snow ones an overlay strip to wear). o: as hareFrames.
function hareArt(o = {}) {
  const k = { fur: o.fur, shade: o.shade, belly: o.belly, ear: o.ear };
  return eggPaint(`hare:${JSON.stringify(k)}`, () => {
    const f = hareFrames(k);
    return {
      hare: paint(f.frames, 2, true, f.pal), hareWind: paint(f.wind, 2, true, f.pal),
      hareSnow: paint(snowTop(f.frames, { maxRow: 10 }), 2, false, f.pal), hareWindSnow: paint(snowTop(f.wind, { maxRow: 10 }), 2, false, f.pal),
    };
  });
}
// Where the pannier sits on the hare's painted grid (px, its top-left): on its back.
const HARE_PANNIER = [0, 8];
const HARE_MOUTH = [14, 18];
// The hare's frames for a walk or a hunt (eggVisit's and eggHunt's frames).
const HARE_WALK = { walk: 4, jump: HARE_F.jump, stand: HARE_F.hop, stoop: HARE_F.sniff, slip: HARE_F.slip };
// The hare dressed for the weather as harePass has it (ears in the wind,
// snow, breath, o.pannier from frame o.fill), for a show's own hare. →
// { sprite, look, dress(el), fill(n) }.
function hareDress(run, ctx, o = {}) {
  const A = o.art || hareArt(), windy = eggWindy(ctx), look = LOOKS.of(ctx), snow = !!ctx && ctx.family === "snow", psp = o.pannier || null;
  let pannier = null, now = o.fill != null ? o.fill : BASKET_FULL;
  const fill = (n) => { now = Math.max(0, Math.min(BASKET_FULL, n)); if (pannier) setFrame(pannier, psp, now); };
  return {
    sprite: windy ? A.hareWind : A.hare, look, fill,
    dress(el) {
      if (snow) run.wear(el, windy ? A.hareWindSnow : A.hareSnow, null, null, "snow");
      if (psp) { pannier = wearFrame(el, psp, HARE_PANNIER[0], HARE_PANNIER[1], "pannier"); fill(now); }
      if (look.breath) follow(run, el, breather(run, [HARE_MOUTH]));
    },
  };
}

// ---- walking to things on the cards
// A walker visits targets ([{ el (a card), x (viewport px) }]) in turn: it
// drops in, jumps or walks (o.hop: hops) to each, faces it, awaits at(t,
// a, C, leg) (false stops), then jumps off. A cast pass on cards with room
// for it (dress included); one at a time. On ice (o.look.slip) one slip a
// pass on a walk of 120 px or more, with frames.slip. o: sprite, name,
// side, speed, cycle, frames ({ walk, jump, stand, slip }), hop, look,
// dress(el, a), halt(C), reach, inside (it stands with all of its width on
// the card, never past an end: by default its middle keeps 4 px in). →
// { dir, done, visited } or null (no target on a card it can walk, dressed
// as it is; nothing played).
async function eggVisit(run, o, targets, at) {
  const sp = o.sprite, cards = DECOR.forPass(run.owner), byEl = new Map(cards.map((c) => [c.el, c]));
  const T = targets.map((t) => ({ t, c: byEl.get(t.el) })).filter((x) => x.c && Number.isFinite(x.t.x) && x.c.room >= sp.h - 2);
  if (cards.length < 2 || !T.length) return null;
  const F = o.frames || {}, side = o.side || 1, look = o.look || {}, leg = (c) => ({ c, x0: 0, x1: 0, y: c.top - (c.cap ? 2 : 0) });
  const gait = { hop: o.hop, slip: look.slip && F.slip != null ? F.slip : null };
  let dir = side, done = false, visited = 0, none = false;
  const ok = await castPass(run, { side, legs: T.map((x) => leg(x.c)), speed: o.speed, cycle: o.cycle, jump: F.jump, stand: F.stand, halt: o.halt }, async (C) => {
    const a = C.actor(sp, o.name, { dress: o.dress, n: F.walk || 4 }), need = a.h - 2 + headroom(a.el);
    const go = T.filter((x) => x.c.room >= need);
    if (!go.length) { none = true; return; }
    const g0 = leg(go[0].c), x0 = Math.min(g0.c.r - a.w / 2, Math.max(g0.c.l + a.w / 2, go[0].t.x - side * 70));
    if (!(await C.drop(a, g0, x0, Math.sign(go[0].t.x - x0) || side))) return;
    let cur = g0.c;
    for (const { t, c } of go) {
      const g = leg(c), d = Math.sign(t.x - a.x) || a.d, reach = o.reach != null ? o.reach : a.w / 2 + 4, end = o.inside ? a.w / 2 : 4;
      const x = Math.min(c.r - end, Math.max(c.l + end, t.x - d * reach));
      if (c !== cur) {
        if (!(await C.jump(a, x, g.y, Math.min(70, 30 + Math.abs(x - a.x) * 0.15)))) return;
        C.land(a, g);
        cur = c;
      } else if (!(await eggStep(run, C, a, g, x, gait))) return;
      C.pose(a, F.stand != null ? F.stand : 0, Math.sign(t.x - a.x) || a.d);
      if (!(await at(t, a, C, g))) return;
      visited++;
    }
    dir = a.d;
    done = await C.exit(a, a.d);
  });
  return none ? null : { dir, done: ok && done, visited };
}
// Along a leg to x: a walk, or little hops (gait.hop: their height, px); a
// slip on the way (gait.slip: its frame, once, on 120 px or more).
async function eggStep(run, C, a, g, x, gait) {
  if (gait.slip != null && Math.abs(x - a.x) >= 120) {
    const f = gait.slip, d = Math.sign(x - a.x);
    gait.slip = null;
    return (await eggGait(run, C, a, g, a.x + (x - a.x) * 0.35, gait.hop)) && (await eggSlip(run, C, a, f, d)) && eggGait(run, C, a, g, x, gait.hop);
  }
  return eggGait(run, C, a, g, x, gait.hop);
}
async function eggGait(run, C, a, g, x, hop) {
  if (!hop || Math.abs(x - a.x) < 4) return C.walk(a, g, x);
  const n = Math.max(1, Math.round(Math.abs(x - a.x) / 24)), ms = Math.max(240, (Math.abs(x - a.x) / a.speed) * 1000);
  const b = run.fx(a.el.sq, [{ transform: "translateY(0)" }, { transform: `translateY(${-Math.min(10, hop)}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: ms / n, iterations: n, easing: "ease-out" });
  const ok = await C.walk(a, g, x);
  b.cancel();
  return ok;
}
// A slip on ice, as the core's walkers have it: the steps stop, arms out,
// a slide on of 38 px with a wobble, then it recovers.
async function eggSlip(run, C, a, frame, d) {
  C.pose(a, frame, d);
  run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
  const x0 = a.x;
  a.x += d * 38;
  return (await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) && C.wait(200);
}

// ---- the hunt
// A seeker walks to the eggs of o.eggs still to be found, nearest first;
// each one reached flies into its basket: straight by sight, a look first
// by the glint, a start in fog (eggSense). Marked (s.found, frame kept) and
// o.onFind(s, n) the moment it is taken. One seeker at a time. o: eggs,
// sprite, name, side, look, dress(el) (LOOKS.dress with o.wear), speed
// (60), cycle, frames ({ walk, jump, stand, stoop, slip }; HARE_WALK), hop,
// inside (as eggVisit), basket (basketArt's, at o.basketAt [x, y] from frame o.fill), finds (3 by
// sight, else 2), onFind, after(s, a, C) (awaited once the egg is in the
// basket, before it stands again: a rest of the show's own; false stops).
// Nothing to find or no cards: a walk past with the basket. → { dir, done,
// found }.
async function eggHunt(run, ctx, o = {}) {
  const d = eggLive(o.eggs), sense = eggSense(ctx), F = o.frames || {}, look = o.look || LOOKS.of(ctx), side = o.side || 1;
  const left = d ? d.data.spots.filter((s) => s.frame >= 0 && !s.found && s.cx != null && d.boxes && d.boxes.has(s.el)) : [];
  const targets = eggOrder(left, side, o.finds || (sense === "sight" ? 3 : 2)).map((s) => ({ el: s.el, x: s.cx, s }));
  const flying = new Set(), bsp = o.basket || null, at = o.basketAt || [0, 0];
  let basket = null, n = 0;
  const dress = (el) => {
    (o.dress || ((e) => LOOKS.dress(run, e, look, o.wear || {})))(el);
    if (bsp) { basket = wearFrame(el, bsp, at[0], at[1], "basket"); setFrame(basket, bsp, Math.min(BASKET_FULL, o.fill || 0)); }
  };
  const base = { sprite: o.sprite, name: o.name || "seeker", side, speed: (o.speed || 60) * (look.hurry ? LOOKS.HURRY : 1), cycle: o.cycle, frames: F, hop: o.hop, inside: o.inside, look, dress, halt: () => flying.forEach((g) => g.remove()) };
  const r = await eggVisit(run, base, targets, async ({ s }, a, C) => {
    if (sense === "glint" && !(await C.wait(1300))) return false;
    if (sense === "near") {
      run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.84,1.1)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 320 });
      if (!(await C.wait(600))) return false;
    }
    if (F.stoop != null) C.pose(a, F.stoop);
    if (!(await C.wait(sense === "sight" ? 400 : 600))) return false;
    s.found = true;
    n++;
    if (o.onFind) o.onFind(s, n);
    eggFly(run, d, s, a, bsp && basket ? [a.x + a.d * (at[0] + bsp.w / 2 - a.w / 2), a.y - a.h + 2 + at[1] + 4] : [a.x, a.y - a.h / 2], flying);
    if (!(await C.wait(650))) return false;
    if (basket) { setFrame(basket, bsp, Math.min(BASKET_FULL, (o.fill || 0) + n)); run.fx(basket, [{ transform: "scale(1)" }, { transform: "scale(1.2,.85)" }, { transform: "scale(1)" }], { duration: 300 }); }
    if (o.after && (await o.after(s, a, C)) === false) return false;
    C.pose(a, F.stand != null ? F.stand : 0);
    return C.wait(350);
  });
  if (r) return { dir: r.dir, done: r.done, found: n };
  // nothing to find on a card it can walk: a walk past with the basket
  const frames = Object.fromEntries(["walk", "jump", "slip"].filter((k) => F[k] != null).map((k) => [k, F[k]]));
  const dir = await cardPass(run, { sprite: o.sprite, name: base.name, side, look, speed: o.speed || 60, cycle: o.cycle, frames, dress });
  return { dir, done: !run.dead, found: 0 };
}
// The order to visit eggs in: the nearest to the side it comes from, then
// each time the nearest left (the same row preferred), at most n. Pure.
function eggOrder(eggs, side, n) {
  const left = eggs.slice(), out = [];
  let px = side > 0 ? -1e5 : 1e5, py = null;
  const far = (e) => Math.abs(e.cx - px) + (py == null ? 0 : Math.abs(e.top - py) * 1.5);
  while (out.length < n && left.length) {
    left.sort((a, b) => far(a) - far(b));
    const e = left.shift();
    out.push(e);
    px = e.cx;
    py = e.top;
  }
  return out;
}
// The egg at s pops out and flies into the basket at (bx, by), card-tied (a
// halt removes it). Its spot keeps its frame (found: the show can tell which egg).
function eggFly(run, d, s, a, [bx, by], flying) {
  const sp = d.data.sprite, f = s.frame;
  eggOff(run, s);
  const g = run.actor(sp, "egg");
  g.dataset.sfTied = "";
  g.querySelector("img").style.transform = `translateX(${-f * sp.w}px)`;
  flying.add(g);
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, X = s.cx + (bx - s.cx) * t, Y = s.cy + (by - s.cy) * t - 34 * 4 * t * (1 - t);
    return { transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(Y - sp.h / 2)}px) scale(${1 - 0.45 * t})`, opacity: t < 0.75 ? 1 : 1 - (t - 0.75) * 4 };
  });
  const end = () => { flying.delete(g); g.remove(); };
  run.fx(g, kf, { duration: 650, easing: "ease-out", fill: "forwards" }).finished.then(end, end);
  puff(run, s.cx, s.cy, { n: 5, spread: 16, colour: "#f2c443" });
}

// ---- the hare's pass
// The plain hare hops first to each egg of o.hide still to be hidden (frame
// -1; it leaves s.egg, or its colourway's whole egg; o.onHide(s, n) the
// moment it is there), at most o.n (3), then to each of o.stops ([{ el,
// frac }] or [{ el, x }]: o.onStop(stop, a, C) awaited, else a rest); with
// neither it sniffs at o.sniffs (1) places. Dressed by hareDress; a rest
// after each place in the heat, a hurry in a storm, one slip on ice. o:
// art, name, side, speed (70), pannier (from frame o.fill, one fewer each).
// → { dir, done, hidden }; without cards a walk along the bottom.
async function harePass(run, ctx, o = {}) {
  const H = hareDress(run, ctx, o), look = H.look, sp = H.sprite, side = o.side || 1, d = eggLive(o.hide);
  const fill = o.fill != null ? o.fill : BASKET_FULL;
  let hidden = 0;
  const toHide = d ? d.data.spots.filter((s) => s.frame < 0 && !s.found && s.cx != null && d.boxes && d.boxes.has(s.el)) : [];
  const forPass = DECOR.forPass(run.owner), stopAt = (st) => {
    const c = forPass.find((k) => k.el === st.el);
    return c ? { el: st.el, x: st.x != null ? st.x : c.l + (c.r - c.l) * (st.frac != null ? st.frac : 0.5), stop: st } : null;
  };
  let targets = [...eggOrder(toHide, side, o.n || 3).map((s) => ({ el: s.el, x: s.cx, s })), ...(o.stops || []).map(stopAt).filter(Boolean)];
  if (!targets.length) targets = eggSpots(byTop(forPass), o.sniffs != null ? o.sniffs : 1).map((s) => stopAt(s)).filter(Boolean).map((t) => ({ ...t, sniff: true, stop: null }));
  const hot = ctx.band === "hot";
  const base = { sprite: sp, name: o.name || "hare", side, speed: (o.speed || 70) * (look.hurry ? LOOKS.HURRY : 1), cycle: 300, frames: HARE_WALK, hop: 9, look, dress: H.dress };
  const r = await eggVisit(run, base, targets, async (t, a, C) => {
    C.pose(a, HARE_F.sniff);
    if (!(await C.wait(700))) return false;
    if (t.s) {
      eggSet(run, d, t.s, t.s.egg != null ? t.s.egg : eggFrame(d.data.sprite, t.s.i || 0));
      hidden++;
      H.fill(fill - hidden);
      if (o.onHide) o.onHide(t.s, hidden);
      if (!(await C.wait(500))) return false;
    } else if (t.stop && o.onStop) {
      C.pose(a, HARE_F.hop);
      if ((await o.onStop(t.stop, a, C)) === false) return false;
    } else {
      C.pose(a, HARE_F.rest);
      if (!(await C.wait(1200))) return false;
    }
    if (hot) { C.pose(a, HARE_F.rest); if (!(await C.wait(1500))) return false; }
    C.pose(a, HARE_F.hop);
    return true;
  });
  if (r) return { dir: r.dir, done: r.done, hidden };
  let dir = side;
  const ok = await castPass(run, { side, legs: null }, async (C) => {
    const a = C.actor(sp, base.name, { dress: H.dress, n: 4, cycle: 300 });
    await C.stroll(a, side, 7000);
    dir = a.d;
  });
  return { dir, done: ok, hidden: 0 };
}
return { BASKET_BASE, BASKET_EGGS, BASKET_FULL, EGG_BY, EGG_CACHE_MAX, EGG_CRACK, EGG_FRACS, EGG_GLINT, EGG_GLINT_MS, EGG_LAMP, EGG_LETTERS, EGG_MAX, EGG_PAINTED, EGG_PATTERNS, EGG_RAMP, EGG_SHELLS, EGG_SHOW, EGG_SHOW_SNOW, EGG_SIZES, EGG_SMALL_CRACK, EGG_SMALL_PATTERNS, EGG_SMALL_SHELLS, EGG_STATES, EGG_STYLES, HARE_BODIES, HARE_F, HARE_HEAD, HARE_HEAD_WIND, HARE_MOUTH, HARE_PANNIER, HARE_SLEEP, HARE_WALK, basketArt, basketFill, basketFrames, basketOn, eggArt, eggAside, eggFallPlan, eggFly, eggFrame, eggFrames, eggGait, eggGlintEl, eggGlintKf, eggGlintOff, eggHex, eggHunt, eggLive, eggMix, eggOff, eggOrder, eggOwn, eggPaint, eggPut, eggSense, eggSet, eggSlip, eggSpots, eggSpotsKept, eggStep, eggVisit, eggWindy, eggsFall, eggsOn, hareArt, hareDress, hareFrame, hareFrames, harePass, hareRows };
} // end of the helpers' own code
}
