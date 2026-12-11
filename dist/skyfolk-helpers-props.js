// Skyfolk 0.3.0, helper file "props": built from src/helpers/props.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "props";
export default function (K) {
"use strict";
const { $, DECOR, SEASONS, firstBox, out, px } = K;
{ // the helpers' own code
// props: a show's own decorations kept by name (propLive, propSet, propLeg): still standing, set to another frame, a leg on the card one stands on; and a prop a figure carries put down (propDrop)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Props".

// The decoration d while it stands (made and not retired), else null.
// leaving: one on its way out (d.leaving, a show's own mark) counts as gone.
const propLive = (d, leaving = false) => (d && !d.dead && !(leaving && d.leaving) ? d : null);
// Set a standing decoration to frame f and redraw it, with a short dip of
// its opacity (300 ms back from 0.3) so the change reads as a change; dip:
// false for none (a change made many times a second). f may be an object of
// data fields instead ({ open: 2, lit: 1 }), all set at once. Nothing when
// d is gone or already shows it.
function propSet(run, d, f, dip = true) {
  const data = f !== null && typeof f === "object" ? f : { f };
  if (!propLive(d) || Object.keys(data).every((k) => d.data[k] === data[k])) return;
  Object.assign(d.data, data);
  DECOR.redraw(d);
  if (dip && d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
// A leg along the card decoration d stands on (26 px in from each end), when
// it stands on one with h px of room over it; else along the widest card
// with that room, 120 px wide at least. → { leg, box (d's box there, or
// null) } or null (no such card).
function propLeg(run, d, h) {
  const box = propLive(d) && firstBox(d), all = DECOR.forPass(run.owner).filter((k) => k.room >= h);
  const c = (box && all.find((k) => k.el === box.card.el)) || all.filter((k) => k.r - k.l >= 120).sort((m, n) => n.r - n.l - (m.r - m.l))[0];
  return c ? { leg: { c, x0: c.l + 26, x1: c.r - 26, y: c.top - (c.cap ? 2 : 0) }, box: box && box.card.el === c.el ? box : null } : null;
}
// A figure puts down what it carries: the picture pinned on actor a with
// run.wear(…, look) (data-look=look, "prop" by default) is taken off.
const propDrop = (a, look = "prop") => { const img = a.el.querySelector(`img[data-look="${look}"]`); if (img) img.remove(); };
return { propDrop, propLeg, propLive, propSet };
} // end of the helpers' own code
}
