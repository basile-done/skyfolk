// Skyfolk 0.2.3-beta.1, helper file "wind": built from src/helpers/wind.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.2.3-beta.1";
export const family = "wind";
export default function (K) {
"use strict";
const { CSS, SEASONS, out } = K;
{ // the helpers' own code
// wind: how hard the wind blows (windOf, from the condition) and things that sway with it (WIND_SWAY, sway)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Wind".
//
// A shared look: how hard it blows on ribbons, cloth, leaves and
// poles, read from the condition: 0 wet and limp (the rain family), 1 a
// breeze (any other weather), 2 windy (windy, windy-variant, in whatever
// family), 3 a storm (the storm family). Without a context: 1.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
// How far (± deg) and how fast (ms each way) a thing sways at each wind
// level: a slow nod when wet, a gentle sway, a hard one, a storm's.
const WIND_SWAY = [{ deg: 1, ms: 2600 }, { deg: 3, ms: 2000 }, { deg: 8, ms: 800 }, { deg: 12, ms: 520 }];
// el sways about its transform origin at wind level `wind` (windOf), for as
// long as it is on the page, each thing out of step with the others. o: k
// (the angle times k), origin (a CSS transform-origin to set), base (a
// transform kept before the turn, e.g. "scaleX(-1)"). → the Animation.
function sway(el, wind, o = {}) {
  const w = WIND_SWAY[Math.max(0, Math.min(WIND_SWAY.length - 1, wind == null ? 1 : Math.round(Number(wind)) || 0))], deg = w.deg * (o.k != null ? o.k : 1), base = o.base ? `${o.base} ` : "";
  if (o.origin) el.style.transformOrigin = o.origin;
  return el.animate([{ transform: `${base}rotate(${-deg}deg)` }, { transform: `${base}rotate(${deg}deg)` }],
    { duration: w.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * w.ms });
}
return { WIND_SWAY, sway, windOf };
} // end of the helpers' own code
}
