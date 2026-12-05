// Skyfolk 0.2.6, helper file "embers": built from src/helpers/embers.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.2.6";
export const family = "embers";
export default function (K) {
"use strict";
const { $, DECOR, GLOW_PULSE, GLOW_R, NAMES, SEASONS, firstBox, frameHtml, glowHtml, onCardEl, out, puff, px, shown, windOf } = K;
{ // the helpers' own code
// embers: an ember fire on a card (emberFire) whose named states change by cross-fades (emberSet), its steady glow and slow smoke, and the ember colours (EMBER, LIT)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "An ember fire".
//
// The ember colours every fire shares: E ember orange, a low flame; F the
// ember's core, a flame's tip; A ash (also iron); H pale ash, smoke. A frame
// is lit when it holds E or F (LIT): its glow and smoke show only then.
const EMBER = { E: "#ff9a3c", F: "#ffd98a", A: "#8f8a84", H: "#c9c4bc" };
const LIT = /[EF]/;
// How far the smoke leans (px) at each wind level (windOf: 0 wet to 3 a
// storm); a lean is signed, + to the right (see emberFire's o.lean).
const EMBER_LEAN = [0, 4, 14, 20];
// Is frame f lit? (f) => boolean from the sprite's frames (rows: lit when a
// row holds a LIT pixel) or from a function of the frame; none: every frame.
const emberLit = (lit) => (typeof lit === "function" ? lit : Array.isArray(lit) ? (f) => !!lit[f] && LIT.test(lit[f].join("")) : () => true);
// A state's frame: a frame number as it is, a name of `frames` (a frame, or
// [from, n] stepped: its first frame). → the frame, or null for no such state.
function emberFrame(frames, s) {
  if (typeof s === "number") return s;
  const v = frames && frames[s];
  return v == null ? null : Array.isArray(v) ? v[0] : v;
}
// The stepped state ([from, n], n ≥ 2) that frame f is part of, or null.
function emberSteps(frames, f) {
  for (const v of Object.values(frames || {})) if (Array.isArray(v) && v[1] > 1 && f >= v[0] && f < v[0] + v[1]) return v;
  return null;
}
// The box height a fire needs: h, raised so that the glow's visible part
// (GLOW_R of its size round its centre, pulse included), its centre gy
// sprite px down, the sprite scaled by `scale` about its foot, stays inside.
const emberHeight = (sp, h, glow, gy, scale = 1) => Math.max(h, Math.ceil((sp.h - gy) * scale + glow * GLOW_R * GLOW_PULSE));
// One fire on one card: a run.decorate box o.w × o.h (the sprite's size by
// default, raised to hold the glow: emberHeight with o.glowMax or o.glow)
// with the sprite at its bottom centre, scaled about its foot by
// data.scale, and a steady glow (core .glow, data.glow px, at o.glowAt in
// sprite px) behind it shown only on lit frames. A stepped state's frames
// step at o.step (600) ms each. While a lit frame shows, slow smoke
// (emberSmoke, steam too in rain and snow) rises every 3 s from o.smokeAt,
// leaning o.lean(ctx) px (signed; EMBER_LEAN[windOf(ctx)] by default).
// o: sprite (painted), frames ({ name: frame or [from, n] }), lit (the
// sprite's rows, or (f) => boolean), state (a name or a frame; unknown:
// frame 0, and a warning in the dev build), id, zone, at, w, h, inset (6),
// sink (3), pick (default the card), grow, leave, data (more of the box's
// data), scale (1), glow (0), glowMax, glowAt, smokeAt, lean, smoke
// (false: none), more(box) (HTML after the fire: props in the box),
// drawn(box). → the decoration; data.f is the frame, d.ember the fire.
function emberFire(run, card, o) {
  const sp = o.sprite, frames = o.frames || {}, lit = emberLit(o.lit), step = o.step || 600, scale = o.scale != null ? o.scale : 1;
  const [gx, gy] = o.glowAt || [sp.w / 2, sp.h * 0.6], [sx, sy] = o.smokeAt || [sp.w / 2, sp.h * 0.4];
  const w = o.w || sp.w, h = emberHeight(sp, o.h || sp.h, o.glowMax || o.glow || 0, gy, scale);
  const loop = (img, f) => { const r = emberSteps(frames, f); if (img && r) run.loop(img, sp.w, step * r[1], r[1], r[0]); };
  const lean = o.lean || ((ctx) => EMBER_LEAN[windOf(ctx)]);
  const ember = { sp, frames, lit, w, h, loop, smokeAt: [sx, sy], lean, fading: null };
  let f0 = emberFrame(frames, o.state != null ? o.state : 0);
  if (f0 == null) {
    if (NAMES.channel === "dev") console.warn(`${NAMES.log}: emberFire ${o.id || "fire"}: no state ${JSON.stringify(o.state)}, frame 0 shown`);
    f0 = 0;
  }
  const d = run.decorate({
    id: o.id || "fire", zone: o.zone || "centre-top", at: o.at, w, h, inset: o.inset != null ? o.inset : 6, sink: o.sink != null ? o.sink : 3,
    data: { ...o.data, f: f0, scale, glow: o.glow || 0 },
    pick: o.pick || onCardEl(card.el), grow: o.grow, leave: o.leave, ember,
    draw: (box) => {
      const b = box.data;
      box.el.innerHTML = `<div class="ember-w" style="position:absolute;left:${Math.round((w - sp.w) / 2)}px;top:${h - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:scale(${b.scale})">`
        + `<div class="ember-g" style="position:absolute;inset:0;opacity:${lit(b.f) ? 1 : 0}">${glowHtml(b.glow, gx, gy)}</div>`
        + `${frameHtml(sp, b.f, 0, 0, { cls: "ember-f" })}</div>${o.more ? o.more(box) : ""}`;
      loop(box.el.querySelector(".ember-f img"), b.f);
      if (o.drawn) o.drawn(box);
    },
  });
  if (o.smoke === false) return d;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const p = lit(d.data.f) && emberSmoke(run, d);
    if (p && (run.ctx().family === "rain" || run.ctx().family === "snow")) puff(run, p.x, p.y - 4, { n: 3, spread: 10, colour: "#e4e6ea", dy: -10, ms: 1600, parent: d.g });
    run.later(3000, tick);
  };
  run.later(1500, tick);
  return d;
}
// One puff of the fire d's smoke now (pale ash, while its box is shown):
// from its smokeAt (o.at: [x, y] in sprite px instead; o.up: px above the
// box's foot instead of its y), leaning its lean (o.dx instead). o: n (2),
// spread (8), dy (-8), ms (1600). → the point { x, y } (viewport px), or
// null with no box shown.
function emberSmoke(run, d, o = {}) {
  const e = d && !d.dead && d.ember, b = e && firstBox(d);
  if (!b || DECOR.state !== "shown") return null;
  const s = d.data.scale, [sx, sy] = o.at || e.smokeAt;
  const x = b.x + e.w / 2 + (sx - e.sp.w / 2) * s, y = o.up != null ? b.y + e.h - o.up : b.y + e.h - (e.sp.h - sy) * s;
  puff(run, x, y, { n: o.n || 2, spread: o.spread || 8, colour: EMBER.H, dy: o.dy != null ? o.dy : -8, dx: o.dx != null ? o.dx : e.lean(run.ctx()), ms: o.ms || 1600, parent: d.g });
  return { x, y };
}
// The fire d to a state (a name or a frame): a cross-fade of ms (2000)
// between two stacked frames, the glow with it over glowMs (ms), never a
// cut. data.f is the new frame from the start (a redraw during the fade
// shows it); the fire is redrawn when the fade ends. A call while a fade
// runs waits for it, then goes on from there. At once while the
// decorations are not shown. → Promise (false once the run is dead; true
// when there is nothing to do).
function emberSet(run, d, state, ms = 2000, glowMs = ms) {
  const e = d && d.ember, f = e ? emberFrame(e.frames, state) : null;
  if (!e || d.dead || f == null) return Promise.resolve(true);
  if (e.fading) return e.fading.then(() => emberSet(run, d, state, ms, glowMs));
  if (d.data.f === f) return Promise.resolve(true);
  const from = d.data.f, b = firstBox(d), w = b && b.el.querySelector(".ember-w");
  d.data.f = f;
  if (!w || DECOR.state !== "shown") { DECOR.redraw(d); return Promise.resolve(!run.dead); }
  const old = w.querySelector(".ember-f"), gw = w.querySelector(".ember-g");
  w.insertAdjacentHTML("beforeend", frameHtml(e.sp, f, 0, 0, { cls: "ember-f", style: "opacity:0" }));
  const nu = w.lastElementChild, o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  e.loop(nu.querySelector("img"), f);
  run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o);
  run.fx(gw, [{ opacity: e.lit(from) ? 1 : 0 }, { opacity: e.lit(f) ? 1 : 0 }], { ...o, duration: glowMs });
  const fades = [run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished];
  if (glowMs > ms) fades.push(run.sleep(glowMs));
  const done = () => { e.fading = null; if (!d.dead && nu.isConnected) DECOR.redraw(d); return !run.dead; };
  return (e.fading = Promise.all(fades).then(done, done));
}
return { EMBER, EMBER_LEAN, LIT, emberFire, emberFrame, emberHeight, emberLit, emberSet, emberSmoke, emberSteps };
} // end of the helpers' own code
}
