// embers: an ember fire on a card (emberFire) whose named states change by cross-fades (emberSet), its steady glow and slow smoke, and the ember colours (EMBER, LIT)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "An ember fire".
//
// The ember colours every fire shares: E ember orange, a low flame; F the
// ember's core, a flame's tip; A ash (also iron); H pale ash, smoke. A frame
// is lit when it holds E or F (LIT): its glow and smoke show only then.
const EMBER = { E: "#ff9a3c", F: "#ffd98a", A: "#8f8a84", H: "#c9c4bc" };
const LIT = /[EF]/;
// How far the smoke leans (px) at each wind level (0 wet to 3 a storm, as
// the wind family reads it): a show passes it as o.lean (see SEASONS.md).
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
// One fire on one card: a run.decorate box o.w × o.h (the sprite's size by
// default) with the sprite at its bottom centre, scaled about its foot by
// data.scale, and a steady glow (core .glow, data.glow px, at o.glowAt in
// sprite px) behind it shown only on lit frames. A stepped state's frames
// step at o.step (600) ms each. While a lit frame shows, slow smoke (pale
// ash, steam too in rain and snow) rises every 3 s from o.smokeAt, leaning
// o.lean(ctx) px. o: sprite (painted), frames ({ name: frame or [from, n] }),
// lit (the sprite's rows, or (f) => boolean), state (a name or a frame), id,
// zone, at, w, h, inset (6), sink (3), pick (default the card), grow, leave,
// data (more of the box's data), scale (1), glow (0), glowAt, smokeAt,
// lean, smoke (false: none), more(box) (HTML after the fire: props in the
// box), drawn(box). → the decoration; data.f is the frame, d.ember the fire.
function emberFire(run, card, o) {
  const sp = o.sprite, frames = o.frames || {}, lit = emberLit(o.lit), step = o.step || 600;
  const w = o.w || sp.w, h = o.h || sp.h, [gx, gy] = o.glowAt || [sp.w / 2, sp.h * 0.6], [sx, sy] = o.smokeAt || [sp.w / 2, sp.h * 0.4];
  const loop = (img, f) => { const r = emberSteps(frames, f); if (img && r) run.loop(img, sp.w, step * r[1], r[1], r[0]); };
  const ember = { sp, frames, lit, w, h, loop };
  const d = run.decorate({
    id: o.id || "fire", zone: o.zone || "centre-top", at: o.at, w, h, inset: o.inset != null ? o.inset : 6, sink: o.sink != null ? o.sink : 3,
    data: { ...o.data, f: emberFrame(frames, o.state != null ? o.state : 0), scale: o.scale != null ? o.scale : 1, glow: o.glow || 0 },
    pick: o.pick || ((cards) => cards.filter((c) => c.el === card.el)), grow: o.grow, leave: o.leave, ember,
    draw: (box) => {
      const b = box.data;
      box.el.innerHTML = `<div class="ember-w" style="position:absolute;left:${(w - sp.w) / 2}px;top:${h - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:scale(${b.scale})">`
        + `<div class="ember-g" style="position:absolute;inset:0;opacity:${lit(b.f) ? 1 : 0}">${glowHtml(b.glow, gx, gy)}</div>`
        + `${frameHtml(sp, b.f, 0, 0, { cls: "ember-f" })}</div>${o.more ? o.more(box) : ""}`;
      loop(box.el.querySelector(".ember-f img"), b.f);
      if (o.drawn) o.drawn(box);
    },
  });
  if (o.smoke === false) return d;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const b = firstBox(d), ctx = run.ctx();
    if (b && DECOR.state === "shown" && lit(d.data.f)) {
      const s = d.data.scale, x = b.x + w / 2 + (sx - sp.w / 2) * s, y = b.y + h - (sp.h - sy) * s;
      puff(run, x, y, { n: 2, spread: 8, colour: EMBER.H, dy: -8, dx: o.lean ? o.lean(ctx) : 0, ms: 1600, parent: d.g });
      if (ctx.family === "rain" || ctx.family === "snow") puff(run, x, y - 4, { n: 3, spread: 10, colour: "#e4e6ea", dy: -10, ms: 1600, parent: d.g });
    }
    run.later(3000, tick);
  };
  run.later(1500, tick);
  return d;
}
// The fire d to a state (a name or a frame): a cross-fade of ms (2000) between
// two stacked frames, the glow with it, never a cut; then data.f is set and
// the fire redrawn. At once while the decorations are not shown. → Promise
// (false once the run is dead; true when there is nothing to do).
function emberSet(run, d, state, ms = 2000) {
  const e = d && d.ember, f = e ? emberFrame(e.frames, state) : null;
  if (!e || d.dead || f == null || d.data.f === f) return Promise.resolve(true);
  const b = firstBox(d), w = b && b.el.querySelector(".ember-w");
  const done = () => { if (!d.dead) { d.data.f = f; DECOR.redraw(d); } return !run.dead; };
  if (!w || DECOR.state !== "shown") return Promise.resolve(done());
  const old = w.querySelector(".ember-f"), gw = w.querySelector(".ember-g");
  w.insertAdjacentHTML("beforeend", frameHtml(e.sp, f, 0, 0, { style: "opacity:0" }));
  const nu = w.lastElementChild, o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  e.loop(nu.querySelector("img"), f);
  run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o);
  run.fx(gw, [{ opacity: +getComputedStyle(gw).opacity }, { opacity: e.lit(f) ? 1 : 0 }], o);
  return run.fx(nu, [{ opacity: 0 }, { opacity: 1 }], o).finished.then(done, done);
}
