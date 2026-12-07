// Skyfolk 0.3.0, helper file "spots": built from src/helpers/spots.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "spots";
export default function (K) {
"use strict";
const { SEASONS, frameHtml, px, setFrame } = K;
{ // the helpers' own code
// spots: little pictures standing on chosen cards (cardSpots, spotFrame)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Drawing pictures".

// Little pictures standing on cards: list [{ el, frac, frame, flip }]; o:
// h, sprite(box), sink, drawn. A spot with flip is mirrored. Each draw notes
// cx, top, x0, y0 on its spot.
function cardSpots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = frameHtml(sp, s.frame || 0, left, box.h - sp.h, { foot: true, attrs: "data-spot", flip: s.flip });
      Object.assign(s, { cx: box.x + left + sp.w / 2, top: box.card.top, x0: box.x + left, y0: box.y + box.h - sp.h });
      if (o.drawn) o.drawn(box, s);
    },
    grow: (box) => run.fx(box.el.querySelector("[data-spot]"), [{ transform: "translateY(-14px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }],
      { duration: 520, delay: box.i * 160, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Frame f for one spot (kept for redraws); flip (given): mirrored or not.
// → its box or null.
function spotFrame(d, s, f, flip) {
  s.frame = f;
  if (flip != null) s.flip = flip;
  const box = d && !d.dead && d.boxes.get(s.el), el = box && box.el.querySelector("[data-spot]");
  if (!el) return null;
  setFrame(el, { w: parseFloat(el.style.width) }, f);
  el.firstChild.style.transform = s.flip ? "scaleX(-1)" : "";
  return el;
}
return { cardSpots, spotFrame };
} // end of the helpers' own code
}
