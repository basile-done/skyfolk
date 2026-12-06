// wind: things that sway with the wind (WIND_SWAY, sway), at the core's windOf levels
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Wind".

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
