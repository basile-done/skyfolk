const LAYER_ID = NAMES.layer;
const SHOW_ID = NAMES.show;
const KF = NAMES.keyframes; // keyframe names are page-wide: each build has its own

const ICONS = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant",
};

const LABELS = {
  "clear-night": "Clear night",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Lightning",
  "lightning-rainy": "Thunderstorm",
  partlycloudy: "Partly cloudy",
  pouring: "Pouring",
  rainy: "Rainy",
  snowy: "Snowy",
  "snowy-rainy": "Sleet",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy",
};

// ---------------------------------------------------------------- palette
// Shared verbatim with dev/preview.html (built from this file) and the mood
// boards. Colours are mixed in RGB: base → band target → phase target.
const SF = {
  // Reference skies (cool band, afternoon): [top, mid, bottom]
  BASE: {
    clear: ["#8fc5f3", "#d9ecfb", "#f3f7fb"],
    partly: ["#9cc6ea", "#d5e4f2", "#eef3f8"],
    cloudy: ["#a3b1c2", "#c9d2dc", "#e3e8ee"],
    rain: ["#7f8ea0", "#aab6c4", "#cfd7df"],
    storm: ["#5a5e7a", "#8a8ea6", "#b4b7c8"],
    snow: ["#b9c6d4", "#dde5ec", "#f1f4f7"],
    fog: ["#b7bec6", "#d2d7dd", "#e6e9ed"],
    exceptional: ["#d9a066", "#e8c39a", "#f3e2cc"],
  },
  // How much the dawn/dusk colour reaches through the cloud deck.
  TINT: { clear: 1, partly: 0.8, cloudy: 0.4, rain: 0.3, storm: 0.35, snow: 0.4, fog: 0.25, exceptional: 0.5 },
  // Temperature bands. sky = clear/partly; wet = cloudy/rain/snow/fog; storm.
  // to = target per stop, t = mix per stop; the rest are layer parameters.
  BAND: {
    freezing: { sky: { to: ["#a6dff0", "#d7f1f8", "#eefafd"], t: [0.55, 0.45, 0.4] }, wet: { to: ["#9fbfd0", "#c9dde8", "#e4eef4"], t: [0.45, 0.4, 0.35] }, storm: { to: ["#2f4580", "#5f6fa8", "#9aa8cc"], t: [0.45, 0.35, 0.3] }, frost: 1, drop: 1.6, dropAlpha: 0.6, sleet: 1 },
    cold: { sky: { to: ["#86b4dc", "#c6dcea", "#e8f0f6"], t: [0.35, 0.25, 0.2] }, wet: { to: ["#8ea4b5", "#b5c6d3", "#d7e0e7"], t: [0.3, 0.25, 0.2] }, storm: { to: ["#3f4c82", "#7079a6", "#a4abc6"], t: [0.3, 0.25, 0.2] }, drop: 1.25, dropAlpha: 0.8 },
    cool: { sky: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, wet: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, storm: { to: ["#ffffff", "#ffffff", "#ffffff"], t: [0, 0, 0] }, drop: 1, dropAlpha: 1 },
    mild: { sky: { to: ["#79bdf5", "#d2e8f6", "#f2efe0"], t: [0.3, 0.15, 0.3] }, wet: { to: ["#6f9f96", "#9fc8be", "#cfe3dc"], t: [0.3, 0.35, 0.35] }, storm: { to: ["#5f5a8e", "#8d86b0", "#bbb4cf"], t: [0.3, 0.3, 0.25] }, drop: 0.95, dropAlpha: 1 },
    warm: { sky: { to: ["#4f97dd", "#c9def0", "#f3e6c3"], t: [0.4, 0.25, 0.55] }, wet: { to: ["#5c8c86", "#89b0a8", "#bfd3cb"], t: [0.4, 0.4, 0.4] }, storm: { to: ["#6b4a78", "#9a7ba0", "#c3acc2"], t: [0.4, 0.35, 0.3] }, haze: 0.5, drop: 0.85, dropAlpha: 1.1 },
    hot: { sky: { to: ["#2f7fd0", "#bcd6ee", "#f6e4b4"], t: [0.5, 0.3, 0.7] }, wet: { to: ["#2a5c5e", "#5f8a89", "#9fb8b3"], t: [0.5, 0.5, 0.45] }, storm: { to: ["#56333f", "#8a5f6a", "#b69199"], t: [0.5, 0.45, 0.4] }, haze: 1, shimmer: 1, drop: 0.7, dropAlpha: 1.2 },
  },
  // Time of day. to = target per stop, t = mix per stop (scaled by TINT unless fixed).
  PHASE: {
    night: { to: ["#0b1a33", "#1d3557", "#2b4a6f"], t: [0.85, 0.8, 0.75], fixed: true },
    dawn: { to: ["#4a5b8c", "#e9b5c0", "#f7b98e"], t: [0.35, 0.3, 0.55] },
    morning: { to: ["#a9d4f5", "#dcebf7", "#f4f8fb"], t: [0.2, 0.15, 0.15] },
    afternoon: { to: ["#7fb6ea", "#d4e4f1", "#f0ebdc"], t: [0.12, 0.05, 0.12] },
    dusk: { to: ["#3b3f7a", "#c98aa0", "#f08a5d"], t: [0.45, 0.35, 0.55] },
  },
  FAMILY: {
    sunny: "clear", "clear-night": "clear",
    partlycloudy: "partly", windy: "partly", "windy-variant": "partly",
    cloudy: "cloudy",
    rainy: "rain", pouring: "rain", hail: "rain", "snowy-rainy": "rain",
    lightning: "storm", "lightning-rainy": "storm",
    snowy: "snow", fog: "fog", exceptional: "exceptional",
  },
  BANDS_DEFAULT: { freezing: 0, cold: 8, cool: 16, mild: 24, warm: 30 },
  ORDER: ["freezing", "cold", "cool", "mild", "warm", "hot"],
  PHASES: ["dawn", "morning", "afternoon", "dusk", "night"],

  hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; },
  rgb2hex(c) { return "#" + c.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join(""); },
  mix(a, b, t) { const A = SF.hex2rgb(a), B = SF.hex2rgb(b); return SF.rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); },

  band(tempC, bounds) {
    const b = Object.assign({}, SF.BANDS_DEFAULT, bounds || {});
    for (const name of ["freezing", "cold", "cool", "mild", "warm"]) if (tempC <= b[name]) return name;
    return "hot";
  },
  // Band with 0.5 °C hysteresis: keep `current` while the temperature is within
  // half a degree of the boundary.
  bandStable(tempC, bounds, current) {
    const lo = SF.band(tempC - 0.5, bounds);
    const hi = SF.band(tempC + 0.5, bounds);
    if (lo === hi) return lo;
    return current === lo || current === hi ? current : SF.band(tempC, bounds);
  },
  // sun.sun -> phase
  phase(sun) {
    if (!sun) return "afternoon";
    const a = sun.attributes || {};
    const el = Number(a.elevation);
    if (Number.isNaN(el)) return sun.state === "below_horizon" ? "night" : "afternoon";
    if (el < -6) return "night";
    if (el < 8) return a.rising ? "dawn" : "dusk";
    return a.rising ? "morning" : "afternoon";
  },
  // The sun where the home is, for a card without a usable sun entity
  // (docs/DECISIONS.md, "The sky"): from latitude and longitude (degrees,
  // north and east positive) and a time (ms) → { elevation (degrees, the
  // sun's centre without refraction: sun.sun's differs by under 0.6° at the
  // horizon and by about 0.1° at the phases' 8° and -6°), rising (from solar midnight to solar noon, as sun.sun's `rising`),
  // next_midnight (the next solar midnight, ISO) }, the attributes SF.phase,
  // SF.rising and the solar date read. The Astronomical Almanac's
  // low-precision formulas: within about 0.1° this century, enough for the
  // phases' 8° and -6°. Polar day and night follow by themselves: the
  // elevation simply never crosses a threshold.
  sunAt(lat, lon, at) {
    const R = Math.PI / 180, wrap = (x) => ((((x + 180) % 360) + 360) % 360) - 180;
    // the hour angle (0 at solar noon, ±180 at solar midnight) and the declination at time t
    const place = (t) => {
      const n = t / 864e5 - 10957.5; // days from J2000.0 (1 Jan 2000, 12:00 UTC)
      const g = (357.528 + 0.9856003 * n) * R, L = 280.46 + 0.9856474 * n;
      const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, eps = (23.439 - 4e-7 * n) * R;
      const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / R;
      return { h: wrap(280.46061837 + 360.98564736629 * n + lon - ra), dec: Math.asin(Math.sin(eps) * Math.sin(lam)) };
    };
    const p = place(at), phi = Math.max(-90, Math.min(90, lat)) * R;
    const elevation = Math.asin(Math.max(-1, Math.min(1, Math.sin(phi) * Math.sin(p.dec) + Math.cos(phi) * Math.cos(p.dec) * Math.cos(p.h * R)))) / R;
    // the next solar midnight: the hour angle turns about 360° a day; one correction step
    let dt = ((180 - p.h) / 360) * 864e5;
    dt -= (wrap(place(at + dt).h - 180) / 360) * 864e5;
    if (dt <= 0) dt += 864e5;
    return { elevation, rising: p.h < 0, next_midnight: new Date(at + dt).toISOString() };
  },
  // The home's location from Home Assistant's hass.config → { lat, lon }
  // (degrees), or null when it is not usable: latitude or longitude missing
  // or not a number, or both exactly 0 (a location never set).
  homePlace(config) {
    const num = (v) => (v == null || v === "" ? NaN : Number(v));
    const lat = num(config && config.latitude), lon = num(config && config.longitude);
    return Number.isFinite(lat) && Number.isFinite(lon) && !(lat === 0 && lon === 0) ? { lat, lon } : null;
  },
  // The clock sun, for a card with neither a usable sun entity nor a home
  // location (docs/DECISIONS.md, "The Sun integration and a weather entity
  // are requirements"): a fixed day, the same everywhere, from the browser's
  // local clock at time `at` (ms): sunrise 07:00, solar noon 13:00 (+45°),
  // sunset 19:00, solar midnight 01:00 (-45°), the elevation 45° ·
  // sin(π (t - 7) / 12), so civil twilight (-6°) falls at about 06:30 and
  // 19:30. → the attributes SF.sunAt gives ({ elevation, rising (01:00 to
  // 13:00), next_midnight (the next 01:00, ISO) }), read by SF.phase,
  // SF.rising and the solar date exactly as the entity's. The one place the
  // clock's hour is read, and only to place this sun.
  clockSunAt(at) {
    const d = new Date(at), t = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
    let mid = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 1);
    if (mid.getTime() <= at) mid = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 1);
    return { elevation: 45 * Math.sin((Math.PI * (t - 7)) / 12), rising: t >= 1 && t < 13, next_midnight: mid.toISOString() };
  },
  // Is the sun on its way up (solar midnight to solar noon)? From the phase
  // when it says so, else from sun.sun's `rising`; null when unknown. A night
  // with rising false is the evening's, with rising true the small hours'.
  // Never from the clock (see docs/DECISIONS.md, "Time of day").
  rising(phase, sun) {
    if (phase === "dawn" || phase === "morning") return true;
    if (phase === "dusk" || phase === "afternoon") return false;
    const r = sun && sun.attributes ? sun.attributes.rising : undefined;
    return typeof r === "boolean" ? r : null;
  },
  // Steadman apparent temperature (Australian BOM form). T °C, rh %, wind m/s.
  feelsLike(T, rh, windMs) {
    if (!Number.isFinite(T)) return T;
    const h = Number.isFinite(rh) ? rh : 50;
    const w = Number.isFinite(windMs) ? windMs : 0;
    const e = (h / 100) * 6.105 * Math.exp((17.27 * T) / (237.7 + T));
    return T + 0.33 * e - 0.7 * w - 4.0;
  },
  windMs(speed, unit) {
    const v = Number(speed);
    if (!Number.isFinite(v)) return NaN;
    switch ((unit || "km/h").toLowerCase()) {
      case "m/s": return v;
      case "mph": return v * 0.44704;
      case "kn": case "knots": return v * 0.514444;
      case "ft/s": return v * 0.3048;
      default: return v / 3.6; // km/h
    }
  },
  // Contrast ratio (WCAG) of two #rrggbb colours.
  contrast(a, b) {
    const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  },
  // Heading colours (title, subtitle) the card sets over the sky, or null to leave
  // the theme's own. Night: light. Dusk: headings sit all down the page, so light or
  // dark is judged by its worst contrast over every stop of the sky; the better of
  // the two when it reaches 4.5 everywhere, else the theme's own colours.
  headingText(sky) {
    const LIGHT = { title: "#ffffff", subtitle: "#ffffff" }, DARK = { title: "#000000", subtitle: "#000000" };
    if (sky.night) return { title: "#f2f5f8", subtitle: "#e3e8ee" };
    if (sky.phase !== "dusk") return null;
    const worst = (c) => Math.min(...sky.stops.map((s) => SF.contrast(c, s)));
    const light = worst(LIGHT.subtitle), dark = worst(DARK.subtitle);
    if (Math.max(light, dark) < 4.5) return null;
    return light >= dark ? LIGHT : DARK;
  },
  // -> { stops, css, layer params }
  sky(family, bandName, phaseName, opts) {
    const o = Object.assign({ bandStrength: 1, phaseStrength: 1 }, opts);
    const base = SF.BASE[family] || SF.BASE.cloudy;
    const B = SF.BAND[bandName] || SF.BAND.cool;
    const P = SF.PHASE[phaseName] || SF.PHASE.afternoon;
    const group = family === "clear" || family === "partly" ? "sky" : family === "storm" ? "storm" : "wet";
    const bm = B[group];
    const tint = P.fixed ? 1 : SF.TINT[family] || 0.5;
    const stops = base.map((c, i) => {
      let x = SF.mix(c, bm.to[i], Math.min(1, bm.t[i] * o.bandStrength));
      const pt = P.fixed ? P.t[i] : Math.min(1, P.t[i] * tint * o.phaseStrength);
      x = SF.mix(x, P.to[i], pt);
      // after dark the band still shows through, at half strength
      if (P.fixed) x = SF.mix(x, bm.to[i], Math.min(1, bm.t[i] * 0.5 * o.bandStrength));
      return x;
    });
    return {
      stops,
      css: `linear-gradient(180deg,${stops[0]} 0%,${stops[1]} 60%,${stops[2]} 100%)`,
      frost: B.frost || 0, haze: B.haze || 0, shimmer: B.shimmer || 0, sleet: B.sleet || 0,
      drop: B.drop || 1, dropAlpha: B.dropAlpha || 1,
      night: phaseName === "night",
      lowSun: phaseName === "dawn" || phaseName === "dusk",
      phase: phaseName,
    };
  },
};

// ---------------------------------------------------------------- layers
// The storm sky's lightning: one cycle of FLASH_MS, its first flash at
// FLASH_AT of it (the keyframes below are built from both).
const FLASH_MS = 11000, FLASH_AT = 0.94;
const CSS = `
#${LAYER_ID}{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}
#${LAYER_ID}[hidden]{display:none}
#${LAYER_ID} .l{position:absolute;inset:-20%;will-change:transform}
#${LAYER_ID} .sun{inset:auto;width:60vmax;height:60vmax;right:-20vmax;top:-25vmax;border-radius:50%;
  background:radial-gradient(circle,rgba(255,236,170,.75) 0%,rgba(255,220,120,.35) 30%,rgba(255,200,80,0) 70%);
  animation:${KF}pulse 14s ease-in-out infinite}
#${LAYER_ID} .sun.am{right:auto;left:-22vmax;top:-18vmax;width:52vmax;height:52vmax}
#${LAYER_ID} .sun.hot{background:radial-gradient(circle,rgba(255,250,225,.9) 0%,rgba(255,236,170,.45) 28%,rgba(255,220,120,0) 70%)}
#${LAYER_ID} .glow{inset:auto;left:-10vw;right:-10vw;bottom:-20vh;height:70vh;
  background:radial-gradient(ellipse 60% 55% at 50% 100%,rgba(255,165,80,var(--sf-glow,.55)) 0%,rgba(255,140,90,calc(var(--sf-glow,.55) * .5)) 40%,rgba(255,140,90,0) 72%);
  animation:${KF}pulse 18s ease-in-out infinite}
#${LAYER_ID} .moon{inset:auto;width:34vmax;height:34vmax;right:-8vmax;top:-10vmax;border-radius:50%;
  background:radial-gradient(circle,rgba(230,236,255,.55) 0%,rgba(200,215,255,.2) 35%,rgba(200,215,255,0) 70%);
  animation:${KF}pulse 20s ease-in-out infinite}
#${LAYER_ID} .stars{background-image:
  radial-gradient(1.5px 1.5px at 12% 18%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 33% 42%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 58% 12%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 74% 33%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 88% 8%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 45% 70%,#fff 60%,transparent 61%),
  radial-gradient(1.5px 1.5px at 20% 60%,#fff 60%,transparent 61%),
  radial-gradient(1px 1px at 65% 55%,#fff 60%,transparent 61%);
  animation:${KF}twinkle 6s ease-in-out infinite}
#${LAYER_ID} .cloud{background-image:
  radial-gradient(ellipse 28vmax 10vmax at 20% 22%,rgba(var(--sf-cloud,255,255,255),.55) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 34vmax 12vmax at 62% 15%,rgba(var(--sf-cloud,255,255,255),.5) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 24vmax 9vmax at 85% 40%,rgba(var(--sf-cloud,255,255,255),.45) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%);
  animation:${KF}drift var(--sf-drift,90s) linear infinite}
#${LAYER_ID} .cloud.b{background-image:
  radial-gradient(ellipse 30vmax 11vmax at 40% 55%,rgba(var(--sf-cloud,255,255,255),.35) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%),
  radial-gradient(ellipse 22vmax 8vmax at 75% 70%,rgba(var(--sf-cloud,255,255,255),.3) 0%,rgba(var(--sf-cloud,255,255,255),0) 70%);
  animation-duration:calc(var(--sf-drift,90s) * 1.6);animation-direction:reverse}
#${LAYER_ID} .night .cloud{filter:brightness(.45)}
#${LAYER_ID} .frozen .cloud{filter:brightness(1.08) contrast(1.05)}
#${LAYER_ID} .night.frozen .cloud{filter:brightness(.5)}
#${LAYER_ID} .rain{background-image:repeating-linear-gradient(100deg,transparent 0 14px,rgba(255,255,255,var(--sf-drop-a,.28)) 14px calc(14px + var(--sf-drop-w,1px)),transparent calc(14px + var(--sf-drop-w,1px)) 30px);
  background-size:30px 30px;animation:${KF}fall var(--sf-fall,1.1s) linear infinite}
#${LAYER_ID} .rain.b{background-image:repeating-linear-gradient(100deg,transparent 0 22px,rgba(255,255,255,calc(var(--sf-drop-a,.28) * .65)) 22px calc(22px + var(--sf-drop-w,1px)),transparent calc(22px + var(--sf-drop-w,1px)) 46px);
  background-size:46px 46px;animation-duration:calc(var(--sf-fall,1.1s) * 1.7)}
#${LAYER_ID} .snow{background-image:
  radial-gradient(3px 3px at 10% 10%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 30% 40%,#fff 50%,transparent 52%),
  radial-gradient(3px 3px at 55% 20%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 70% 65%,#fff 50%,transparent 52%),
  radial-gradient(3px 3px at 85% 35%,#fff 50%,transparent 52%),radial-gradient(2px 2px at 45% 85%,#fff 50%,transparent 52%);
  background-size:220px 220px;animation:${KF}snow 14s linear infinite}
#${LAYER_ID} .snow.b{background-size:300px 300px;animation-duration:22s;opacity:.6}
#${LAYER_ID} .snow.sleet{background-size:340px 340px;animation-duration:9s;opacity:.5}
#${LAYER_ID} .fog{background-image:repeating-linear-gradient(180deg,rgba(255,255,255,0) 0 60px,rgba(255,255,255,.25) 60px 120px);
  animation:${KF}drift 60s linear infinite;opacity:.8}
#${LAYER_ID} .frost{inset:0;background:
  radial-gradient(circle at 0 0,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 100%,rgba(255,255,255,.45) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 0,rgba(235,248,255,.3) 0%,rgba(235,248,255,0) 30%)}
#${LAYER_ID} .night .frost{opacity:.35}
#${LAYER_ID} .haze{inset:0;background:linear-gradient(0deg,rgba(255,238,200,var(--sf-haze,.35)) 0%,rgba(255,238,200,0) 55%)}
#${LAYER_ID} .night .haze{opacity:.3}
#${LAYER_ID} .shimmer{background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0) 0 18vmax,rgba(255,255,255,.07) 18vmax 24vmax);
  animation:${KF}shimmer 9s ease-in-out infinite alternate}
#${LAYER_ID} .flash{background:#fff;opacity:0;animation:${KF}flash ${FLASH_MS / 1000}s linear infinite}
#${LAYER_ID} .tint{inset:0;background:var(--sf-tint,transparent)}
@keyframes ${KF}drift{from{transform:translateX(-8%)}to{transform:translateX(8%)}}
@keyframes ${KF}fall{from{transform:translateY(-30px)}to{transform:translateY(0)}}
@keyframes ${KF}snow{from{transform:translate(0,-220px)}to{transform:translate(40px,0)}}
@keyframes ${KF}pulse{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
@keyframes ${KF}twinkle{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes ${KF}shimmer{from{transform:translateX(-4%) skewX(-2deg)}to{transform:translateX(4%) skewX(2deg)}}
@keyframes ${KF}flash{0%,${FLASH_AT * 100 - 1}%,100%{opacity:0}${FLASH_AT * 100}%{opacity:.5}${FLASH_AT * 100 + 1}%{opacity:0}${FLASH_AT * 100 + 3}%{opacity:.3}${FLASH_AT * 100 + 4}%{opacity:0}}
@media (prefers-reduced-motion:reduce){#${LAYER_ID} .l{animation:none !important}}
`;

// When the sky's next lightning flash comes, read from the storm layer's
// running animation: { in: ms until it, period: ms of its cycle }, or null
// when the sky has no flash now (not a storm, reduced motion, not painted
// yet). Read only: it requests nothing, stores nothing and makes no flash;
// a show times its own beat by it (Sf. Ilie's whip).
function skyFlash() {
  const layer = document.getElementById(LAYER_ID), el = layer && layer.querySelector(".flash");
  const a = el && el.getAnimations ? el.getAnimations()[0] : null;
  if (!a || a.currentTime == null) return null;
  const period = a.effect.getComputedTiming().duration;
  if (!(period > 0)) return null;
  return { in: (((FLASH_AT * period - (a.currentTime % period)) % period) + period) % period, period };
}

function layersFor(condition, family, sky, bandName, intensity) {
  const i = intensity;
  const fast = (s) => `${(s / i).toFixed(2)}s`;
  const out = [];
  const night = sky.night;
  const hot = bandName === "hot";
  // sun / moon / low sun
  if (night) {
    if (family === "clear" || family === "partly") out.push('<div class="l stars"></div>', '<div class="l moon"></div>');
  } else if (sky.lowSun) {
    const g = (0.55 * (SF.TINT[family] || 0.5)).toFixed(2);
    out.push(`<div class="l glow" style="--sf-glow:${g}"></div>`);
  } else if (family === "clear" || family === "partly") {
    const cls = `l sun${sky.phase === "morning" ? " am" : ""}${hot ? " hot" : ""}`;
    out.push(`<div class="${cls}" style="opacity:${family === "clear" ? 1 : 0.6}"></div>`);
  }
  // clouds
  const windy = condition === "windy" || condition === "windy-variant";
  const cloudRgb = sky.haze && !night ? "255,246,230" : "255,255,255";
  if (family === "partly" || family === "cloudy") {
    const drift = windy ? fast(35) : fast(90);
    out.push(`<div class="l cloud" style="--sf-drift:${drift};--sf-cloud:${cloudRgb}"></div>`, `<div class="l cloud b" style="--sf-drift:${drift};--sf-cloud:${cloudRgb}"></div>`);
  }
  // precipitation
  if (family === "rain" || family === "storm") {
    out.push(`<div class="l cloud" style="--sf-drift:70s;opacity:.5;--sf-cloud:${cloudRgb}"></div>`);
    const base = condition === "pouring" ? 0.7 : family === "storm" ? 0.9 : 1.2;
    const fall = fast(base * sky.drop);
    const a = (0.28 * sky.dropAlpha).toFixed(2);
    const w = sky.drop > 1.3 ? "0.7px" : sky.drop < 0.8 ? "1.6px" : "1px";
    const vars = `--sf-fall:${fall};--sf-drop-a:${a};--sf-drop-w:${w}`;
    out.push(`<div class="l rain" style="${vars}"></div>`, `<div class="l rain b" style="${vars}"></div>`);
    if (family === "storm") out.push('<div class="l flash"></div>');
    if (condition === "snowy-rainy" || condition === "hail") out.push('<div class="l snow b"></div>');
    else if (sky.sleet) out.push('<div class="l snow sleet"></div>');
  }
  if (family === "snow") out.push('<div class="l cloud" style="--sf-drift:80s;opacity:.6"></div>', '<div class="l snow"></div>', '<div class="l snow b"></div>');
  if (family === "fog") out.push('<div class="l fog"></div>');
  // temperature layers
  if (sky.frost) out.push('<div class="l frost"></div>');
  if (sky.haze) out.push(`<div class="l haze" style="--sf-haze:${(0.35 * sky.haze).toFixed(2)}"></div>`);
  if (sky.shimmer && !night && family !== "rain" && family !== "storm") out.push('<div class="l shimmer"></div>');
  return out.join("");
}
