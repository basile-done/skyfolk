// Skyfolk 0.2.9, helper file "tiles": built from src/helpers/tiles.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.2.9";
export const family = "tiles";
export default function (K) {
"use strict";
const { $, PIXEL_IMG, SEASONS, fr, keepChoice, out, px } = K;
{ // the helpers' own code
// tiles: a strip of tiles along a card edge (tilesHtml, setTiles, setTile, cycleTiles, edgeStrip): water, a furrow, a hedge
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Drawing pictures".

// HTML of a strip w px wide and sp.h tall at (x, y): frame f of sp side by
// side from the left, the last tile cut at the strip's end. o: cls, attrs, style.
function tilesHtml(sp, f = 0, w = sp.w, x = 0, y = 0, o = {}) {
  const n = Math.max(1, Math.ceil(w / sp.w));
  let h = `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${Math.round(w)}px;height:${sp.h}px;overflow:hidden;${o.style || ""}">`;
  for (let i = 0; i < n; i++) h += `<div style="position:absolute;left:${i * sp.w}px;top:0;width:${sp.w}px;height:${sp.h}px;overflow:hidden"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};transform:translateX(${-f * sp.w}px)"></div>`;
  return `${h}</div>`;
}
// Show frame f on every tile of a tilesHtml strip.
function setTiles(el, sp, f) {
  if (el) for (const img of el.querySelectorAll("img")) img.style.transform = `translateX(${-f * sp.w}px)`;
}
// One tile of a tilesHtml strip (one of strip.children) to frame f of sp;
// f < 0 hides it. → true when it shows now and did not before (never set,
// or hidden): the caller may fade it in.
function setTile(t, sp, f) {
  const was = t.dataset.f;
  t.style.opacity = f < 0 ? 0 : 1;
  t.dataset.f = f;
  if (f >= 0) t.firstChild.style.transform = `translateX(${-f * sp.w}px)`;
  return f >= 0 && (was == null || was < 0);
}
// Step every tile of a strip through frames [from, from + n) together, ms
// a round, for as long as it is on the page. → the Animations.
function cycleTiles(el, sp, from, n, ms) {
  if (!el || n < 2) return [];
  const kf = [{ transform: `translateX(${-from * sp.w}px)` }, { transform: `translateX(${-(from + n) * sp.w}px)` }], opts = { duration: ms, easing: `steps(${n})`, iterations: Infinity };
  return [...el.querySelectorAll("img")].map((img) => img.animate(kf, opts));
}
// One decoration: a strip of tiles along the top (or bottom) edge of chosen
// cards, as wide as each card less o.inset (0) on both sides, sunk o.sink
// (3) px into it. o: h (the strip's height: the tallest look's), sprite(box)
// → the sprite (a look per weather: box.ctx), frames(box) → a frame, or
// [from, n] to step through n frames every o.ms (900) ms a round; edge
// "top" | "bottom"; pick (run.decorate's; default the first o.max (1) cards
// by top at least o.minW (0) px wide, kept across redraws); data; grow
// (default: a fade); keep, leave (run.decorate's); drawn(box, strip) after
// each draw. → the decoration.
function edgeStrip(run, id, o) {
  const chosen = new Set();
  return run.decorate({
    id, zone: o.edge === "bottom" ? "bottom" : "top", h: o.h, inset: o.inset != null ? o.inset : 0, sink: o.sink != null ? o.sink : 3, data: o.data,
    pick: o.pick || ((cards) => keepChoice(cards, chosen, o.max || 1, (c) => c.width >= (o.minW || 0))),
    draw(box) {
      const sp = o.sprite(box), fr = o.frames ? o.frames(box) : 0, [from, n] = Array.isArray(fr) ? fr : [fr, 1];
      box.el.innerHTML = tilesHtml(sp, from, box.w, 0, box.h - sp.h);
      const strip = box.el.firstChild;
      cycleTiles(strip, sp, from, n, o.ms || 900);
      if (o.drawn) o.drawn(box, strip);
    },
    grow: o.grow || ((box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: box.i * 160, easing: "ease-out", fill: "backwards" })),
    ...(o.keep ? { keep: o.keep } : {}),
    ...(o.leave ? { leave: o.leave } : {}),
  });
}
return { cycleTiles, edgeStrip, setTile, setTiles, tilesHtml };
} // end of the helpers' own code
}
