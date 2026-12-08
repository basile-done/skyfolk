// Skyfolk 0.3.0, helper file "sea": built from src/helpers/sea.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.0";
export const family = "sea";
export default function (K) {
"use strict";
const { $, SEASONS, bob, out, px } = K;
{ // the helpers' own code
// sea: a ribbon of waves along the bottom of the screen (seaOn) and things riding it (cruise): a ship, boats, gulls
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "The sea".

// A ribbon of waves along the bottom of the viewport, fixed to the screen
// (data-sf-fixed: it ignores scrolling and stays at the bottom when the
// weather card sits lower down), fading in over 800 ms. The tile is the
// show's: S.wavesNight at dusk and night, S.wavesFog in fog, else S.waves;
// it rolls one tile every o.ms (1600). o.cls: the ribbon's class. → { el,
// H (its height), remove() (fades it out, then removes it: a Promise) }.
function seaOn(run, ctx, S, o = {}) {
  const sp = ctx.phase === "night" || ctx.phase === "dusk" ? S.wavesNight : ctx.family === "fog" ? S.wavesFog : S.waves, H = sp.h;
  const el = document.createElement("div");
  if (o.cls) el.className = o.cls;
  el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${H}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${H}px;image-rendering:pixelated"></div>`;
  run.stage.appendChild(el);
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: o.ms || 1600, iterations: Infinity });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 800, fill: "forwards" });
  return {
    el, H,
    async remove() {
      if (!run.dead) await run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 800, fill: "forwards" }).finished.catch(() => {});
      el.remove();
    },
  };
}
// el (w × h) riding the sea, fixed to the screen, in ms: x by u (0 just off
// the left … 1 just off the right, the way dir goes) with an offset o.dx px,
// its bottom o.lift px above the screen's. o.span: the width it travels by
// (w), so a smaller thing keeps its place next to a bigger one all the way;
// o.bob: px up and down (three times across, o.phase); o.still: u where it
// stays (a moored boat). Uses run.fx, never run.move (a card pass may be
// running). → Promise (true when it got across, false if cut short).
function cruise(run, el, w, h, dir, ms, o = {}) {
  const dx = o.dx || 0, lift = o.lift || 0, span = o.span || w, kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, u = o.still != null ? o.still : dir > 0 ? t : 1 - t, bob = o.bob ? o.bob * Math.sin(t * Math.PI * 6 + (o.phase || 0)) : 0;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * span + dx)}px),calc(100vh - ${Math.round(h + lift + bob)}px))` };
  });
  return run.fx(el, kf, { duration: ms, easing: "linear", fill: "forwards" }).finished.then(() => true, () => false);
}
return { cruise, seaOn };
} // end of the helpers' own code
}
