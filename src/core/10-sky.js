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

// The colour maths of the sky, on [r, g, b]. The headings are black over a
// day sky and white over a night, a storm and every sky of the dark theme
// (SF.shown), so every colour the sky is drawn with is held to its side of
// the middle (hold): light enough for black text, dark enough for white.
// FLOOR and CAP are luminances (WCAG): 3.6:1 and 3.7:1.
const SKY_COLOUR = (() => {
  const FLOOR = 0.13, CAP = 0.235;
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const lum = (c) => { const l = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
  const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${+a.toFixed(3)})`;
  const toward = (c, to, done) => { for (let i = 0; i < 80 && !done(lum(c)); i++) c = mix(c, to, 0.03); return c; };
  // ink: "dark" (black headings) or "light" (white ones)
  const hold = (c, ink, cap = CAP) => (ink === "dark" ? toward(c, [255, 255, 255], (l) => l >= FLOOR) : toward(c, [0, 0, 0], (l) => l <= cap));
  // The theme's say in a day sky (dark: how much, 0 in light mode): dimmed towards a deep blue in dark mode, else lightened a
  // little, which keeps white cards readable. A night is dark already.
  const dim = (c, dark) => (dark ? mix(c, [14, 22, 42], dark) : mix(c, [255, 255, 255], 0.08));
  return { mix, lum, rgb, hold, dim };
})();
// How much of the frost and the haze is left at night.
const SKY_NIGHT = { frost: 0.22, haze: 0.3 };
// The night's stars: two fields of round box-shadows, painted once. far:
// the many small ones, still (a few of them larger and soft, for depth);
// near: the few bright ones, whose layer twinkles. Places in CSS px on a
// field of SKY_STAR_W (repeated once to the right for a wider screen), more
// of them near the top and dimmer further down, from a fixed seed: the same
// sky on every page, at any pixel ratio.
const SKY_STAR_W = 1920;
// The twinkling stars keep to a band at the top: the only part redrawn.
const SKY_NEAR_H = 240;
const starShadows = (n, seed, h, near) => {
  let s = seed;
  const r = () => ((s = (s * 48271) % 2147483647) / 2147483647), out = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(r() * SKY_STAR_W), v = r() ** 1.5, y = Math.round(v * h), k = r(), size = r(), low = near ? 1 : 1 - 0.7 * v;
    const rgb = k < 0.6 ? "255,255,255" : k < 0.85 ? "196,214,255" : "255,226,196";
    const soft = near ? size > 0.65 : size > 0.9;
    const [blur, spread, a] = soft ? [2, 0.6 + r(), 0.4] : near ? [1, 0.1 + r() * 0.4, 1] : [0, -0.6 + 0.6 * size * size, 0.35 + 0.6 * r()];
    out.push(`${x}px ${y}px ${blur}px ${spread.toFixed(1)}px rgba(${rgb},${(a * low).toFixed(2)})`);
  }
  return out.join(",");
};
// The moon: its centre (% of the width, px from
// the top: under the top bar), its diameter (px, vmax, px: a clamp), the
// radius of its light (vmax) and the light's strength when full.
const SKY_MOON = { x: 74, y: 68, d: [46, 5.4, 84], glow: 19, light: 0.42 };
// The northern lights' picture (SKY_PAINTER): its share of the screen's
// height, and how much wider than the screen it is on each side.
const SKY_AURORA_BOX = 0.46, SKY_AURORA_WIDE = 0.12;
const skyAurora = (sky) => sky.night && sky.family === "clear" && sky.band === "freezing";

// ---------------------------------------------------------------- palette
// Shared verbatim with dev/preview.html (built from this file) and the mood
// boards. Colours are mixed in RGB: base → band target → phase target.
const SF = {
  // Reference skies (cool band, afternoon): [top, mid, bottom]
  BASE: {
    clear: ["#2c74c9", "#74aee8", "#cde4f8"],
    partly: ["#3a7fce", "#88b9e9", "#d6e8f7"],
    cloudy: ["#7c8da8", "#a3b1c6", "#d0d8e3"],
    rain: ["#66768f", "#8f9fb5", "#bec8d5"],
    storm: ["#0d0f15", "#191c25", "#2b2f3a"],
    snow: ["#8499bd", "#b1c1d9", "#dfe7f1"],
    fog: ["#a4b0bf", "#c2cad5", "#dde2e8"],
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
    night: { to: ["#070d1d", "#0f1d38", "#1c3352"], t: [0.93, 0.91, 0.88], fixed: true },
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
  // The moon at a time (ms) → { turn (0 new, 90 first quarter, 180 full, 270
  // last quarter: degrees it is ahead of the sun), lit (0 to 1), tilt (how
  // far its bright side, drawn on the right, is turned clockwise on screen,
  // degrees), north (its north pole, clockwise from the
  // top: its seas stand by it) }. From the date alone, computed here (the Astronomical
  // Almanac's low-precision formulas, about 0.3°: the phase within an hour).
  // The tilt is the real one seen from the home (lat, lon): the bright side
  // points at the sun, so south of the equator the moon stands the other way
  // up, and near it a crescent lies on its back, with no option for it. A
  // moon that is not up is shown as it rises or sets. No location: as at its
  // highest, seen from the north.
  moonAt(at, place) {
    const R = Math.PI / 180, sin = (d) => Math.sin(d * R), cos = (d) => Math.cos(d * R), n = at / 864e5 - 10957.5, T = n / 36525;
    const g = 357.528 + 0.9856003 * n, sunLon = 280.46 + 0.9856474 * n + 1.915 * sin(g) + 0.02 * sin(2 * g);
    const lon = 218.32 + 481267.881 * T + 6.29 * sin(135 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T) + 0.66 * sin(235.7 + 890534.22 * T)
      + 0.21 * sin(269.9 + 954397.74 * T) - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T);
    const lat = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T) - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T);
    const eps = 23.439 - 4e-7 * n;
    const eq = (l, b) => ({ ra: Math.atan2(sin(l) * cos(eps) - Math.tan(b * R) * sin(eps), cos(l)) / R, dec: Math.asin(sin(b) * cos(eps) + cos(b) * sin(eps) * sin(l)) / R });
    const S = eq(sunLon, 0), M = eq(lon, lat), turn = (((lon - sunLon) % 360) + 360) % 360;
    const lit = (1 - cos(lat) * cos(turn)) / 2;
    // the bright side's direction from the north, counterclockwise as seen
    const limb = Math.atan2(cos(S.dec) * sin(S.ra - M.ra), sin(S.dec) * cos(M.dec) - cos(S.dec) * sin(M.dec) * cos(S.ra - M.ra)) / R;
    let up = 0; // the zenith's direction, the same way
    if (place) {
      const phi = Math.max(-89.9, Math.min(89.9, place.lat)), H = ((((280.46061837 + 360.98564736629 * n + place.lon - M.ra + 180) % 360) + 360) % 360) - 180;
      const set = Math.acos(Math.max(-1, Math.min(1, -Math.tan(phi * R) * Math.tan(M.dec * R)))) / R, h = Math.max(-set, Math.min(set, H));
      up = Math.atan2(sin(h), Math.tan(phi * R) * cos(M.dec) - sin(M.dec) * cos(h)) / R;
    }
    return { turn, lit, north: Math.round(up), tilt: Math.round(((((up - limb - 90) % 360) + 540) % 360) - 180) };
  },
  MOON_FULL: { turn: 180, lit: 1, tilt: 0, north: 0 },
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
  // The phase the solar day of `date` (a Date on that day, its local noon)
  // ends in: the sun's at the solar midnight that ends it, its lowest point.
  // "night" nearly everywhere; "dusk" where no night comes that day (the far
  // north in May: the sun stays above -6°), "afternoon" where not even a dusk
  // does (it stays above 8°). From the home's location (SF.homePlace; none:
  // "night", as the clock sun has it), so it is known from the morning on.
  lastPhase(place, date) {
    const at = date instanceof Date ? date.getTime() : NaN;
    if (!place || !Number.isFinite(at)) return "night";
    const low = SF.sunAt(place.lat, place.lon, Date.parse(SF.sunAt(place.lat, place.lon, at).next_midnight));
    return SF.phase({ attributes: { elevation: low.elevation, rising: false } });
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
  // Contrast ratio (WCAG) of two #rrggbb colours (SF.ratio's, one formula).
  contrast(a, b) {
    return SF.ratio(SF.hex2rgb(a), SF.hex2rgb(b));
  },
  // Heading colours (title, subtitle) the card sets over the sky (#118).
  // Headings scroll over the whole screen, so one colour has to read all
  // over it: white over a night, a storm and every sky of the dark theme,
  // black over the light theme's days. The sky keeps to it (SF.shown).
  HEAD_LIGHT: { title: "#ffffff", subtitle: "#ffffff" },
  HEAD_DARK: { title: "#000000", subtitle: "#000000" },
  // Contrast ratio (WCAG) of two [r, g, b] colours.
  ratio(a, b) {
    const x = SKY_COLOUR.lum(a), y = SKY_COLOUR.lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  },
  // A sky (SF.sky) as shown in the theme: { ...sky, dark (how much it is dimmed), ink ("light" or
  // "dark": the headings' colour), stops and css with the theme's tint, held
  // to the side of the middle the headings need (SKY_COLOUR.hold; a night a
  // little darker still, for the moon's light, the frost and the haze over it) }.
  shown(sky, darkMode) {
    const dark = darkMode ? (sky.family === "fog" ? 0.68 : 0.5) : 0; // fog is the palest sky: dimmed more, so its banks still show
    const ink = sky.night || sky.family === "storm" || dark ? "light" : "dark";
    const stops = sky.stops.map((h) => {
      const c = SF.hex2rgb(h);
      return SF.rgb2hex(SKY_COLOUR.hold(sky.night || (sky.family === "storm" && !dark) ? c : SKY_COLOUR.dim(c, dark), ink, sky.night ? 0.12 : undefined));
    });
    return { ...sky, dark, ink, stops, css: SF.gradient(stops), head: ink === "light" ? SF.HEAD_LIGHT : SF.HEAD_DARK };
  },
  gradient(stops) { return `linear-gradient(180deg,${stops[0]} 0%,${stops[1]} 60%,${stops[2]} 100%)`; },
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
      // a storm stays nearly black: the band and the hour only tint it
      const storm = (to, k) => (family === "storm" ? SF.mix("#000000", to, k) : to);
      let x = SF.mix(c, storm(bm.to[i], 0.45), Math.min(1, bm.t[i] * o.bandStrength * (family === "storm" ? 0.35 : 1)));
      const pt = P.fixed ? P.t[i] : Math.min(1, P.t[i] * tint * o.phaseStrength);
      x = SF.mix(x, P.fixed ? P.to[i] : storm(P.to[i], 0.4), pt);
      // after dark the band still shows through, at half strength and as dark as the night
      if (P.fixed) x = SF.mix(x, SF.mix("#000000", bm.to[i], 0.28), Math.min(1, bm.t[i] * 0.5 * o.bandStrength));
      return x;
    });
    return {
      stops,
      css: SF.gradient(stops),
      frost: (B.frost || 0) * (phaseName === "night" ? SKY_NIGHT.frost : 1), haze: (B.haze || 0) * (phaseName === "night" ? SKY_NIGHT.haze : 1), shimmer: B.shimmer || 0, sleet: B.sleet || 0,
      drop: B.drop || 1, dropAlpha: B.dropAlpha || 1,
      night: phaseName === "night",
      lowSun: phaseName === "dawn" || phaseName === "dusk",
      phase: phaseName,
      family,
      band: bandName,
    };
  },
};

// The strength of the moon's light by how much of it is lit.
const skyMoonLight = (m) => SKY_MOON.light * (0.3 + 0.7 * m.lit);
// The moon's seas and one bright crater: [x, y (% of the disc, north up),
// r, g, b, a, radius of the flat middle, where it ends (%)].
const SKY_SEAS = [[36, 34, 120, 134, 164, 0.55, 11, 21], [60, 27, 120, 134, 164, 0.5, 8, 16], [70, 46, 120, 134, 164, 0.42, 7, 15], [32, 58, 120, 134, 164, 0.4, 9, 20], [56, 82, 255, 255, 255, 0.8, 2, 9]];
// The moon's picture → its element. The lit part is a shape of percentages
// (sharp at any size): the bright limb and the terminator, half an ellipse;
// a shade along the terminator softens it, a few flat spots are its seas.
function moonHtml(m) {
  const k = Math.cos((m.turn * Math.PI) / 180), pts = [], N = 16, soft = 14;
  for (let i = 0; i <= N; i++) { const a = (Math.PI * i) / N; pts.push([50 + 50 * Math.sin(a), 50 - 50 * Math.cos(a)]); }
  for (let i = N; i >= 0; i--) { const a = (Math.PI * i) / N; pts.push([50 + 50 * k * Math.sin(a), 50 - 50 * Math.cos(a)]); }
  const rx = 50 * Math.abs(k), dark = "rgba(27,36,58,.92)", clear = "rgba(27,36,58,0)";
  const shade = m.lit > 0.985 ? "" : k > 0
    ? `radial-gradient(ellipse ${(rx + soft).toFixed(1)}% ${(50 * (rx + soft) / Math.max(rx, 1)).toFixed(1)}% at 50% 50%,${dark} ${((100 * rx) / (rx + soft)).toFixed(1)}%,${clear} 100%),`
    : rx < 24 ? `linear-gradient(90deg,${dark} ${(50 - rx).toFixed(1)}%,${clear} ${(50 - rx + soft).toFixed(1)}%),`
    : `radial-gradient(ellipse ${(2 * rx).toFixed(1)}% 50% at 100% 50%,${clear} ${Math.max(0, 100 - (100 * soft) / Math.max(rx, 1)).toFixed(1)}%,${dark} 100%) 0 0/50% 100% no-repeat,`;
  const t = ((m.north - m.tilt) * Math.PI) / 180;
  const seas = SKY_SEAS.map(([x, y, r, g, b, a, r0, r1]) => {
    const dx = x - 50, dy = y - 50, X = 50 + dx * Math.cos(t) - dy * Math.sin(t), Y = 50 + dx * Math.sin(t) + dy * Math.cos(t);
    return `radial-gradient(circle at ${X.toFixed(1)}% ${Y.toFixed(1)}%,rgba(${r},${g},${b},${a}) 0 ${r0}%,rgba(${r},${g},${b},0) ${r1}%)`;
  }).join(",");
  return `<div class="l moon" style="--sf-moon:${skyMoonLight(m).toFixed(3)};transform:translate(-50%,-50%) rotate(${m.tilt}deg)"><i style="background:${shade}${seas},radial-gradient(circle at 50% 50%,#f3f4f8 0,#e6eaf3 55%,#c3cce0 71%);clip-path:polygon(${pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(",")})"></i></div>`;
}
// ---------------------------------------------------------------- layers
// The storm sky's lightning: one cycle of FLASH_MS, its first flash at
// FLASH_AT of it (the keyframes below are built from both).
const FLASH_MS = 11000, FLASH_AT = 0.94;
const CSS = `
#${LAYER_ID}{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}
#${LAYER_ID}[hidden]{display:none}
#${LAYER_ID} .l{position:absolute;inset:-20%;will-change:transform}
#${LAYER_ID} .still{inset:0;width:100%;height:100%;will-change:auto}
#${LAYER_ID} .sun{inset:auto;width:260px;height:260px;border-radius:50%;animation:${KF}pulse 16s ease-in-out infinite}
#${LAYER_ID} .moon{inset:auto;will-change:auto;left:${SKY_MOON.x}%;top:${SKY_MOON.y}px;width:clamp(${SKY_MOON.d[0]}px,${SKY_MOON.d[1]}vmax,${SKY_MOON.d[2]}px);aspect-ratio:1;border-radius:50%}
#${LAYER_ID} .moon::before{content:"";position:absolute;left:50%;top:50%;width:${2 * SKY_MOON.glow}vmax;height:${2 * SKY_MOON.glow}vmax;margin:-${SKY_MOON.glow}vmax;z-index:-1;
  background:radial-gradient(closest-side,rgba(206,220,255,var(--sf-moon)) 0%,rgba(170,192,245,calc(var(--sf-moon) * .36)) 30%,rgba(150,178,240,0) 100%)}
#${LAYER_ID} .moon::after{content:"";position:absolute;inset:0;border-radius:50%;background:#1b243a;z-index:-1}
#${LAYER_ID} .moon i{position:absolute;inset:0;border-radius:50%}
#${LAYER_ID} .stars{inset:0;will-change:auto;overflow:hidden}
#${LAYER_ID} .stars.near{bottom:auto;height:${SKY_NEAR_H}px;will-change:opacity;animation:${KF}twinkle 7s ease-in-out infinite}
#${LAYER_ID} .stars.still{will-change:auto;animation:none;opacity:.8}
#${LAYER_ID} .stars::before,#${LAYER_ID} .stars::after{content:"";position:absolute;left:-1px;top:-1px;width:2px;height:2px;border-radius:50%;box-shadow:${starShadows(600, 20261230, 1100, false)}}
#${LAYER_ID} .stars.near::before,#${LAYER_ID} .stars.near::after{box-shadow:${starShadows(46, 77003, SKY_NEAR_H - 6, true)}}
#${LAYER_ID} .stars::after{left:${SKY_STAR_W - 1}px}
#${LAYER_ID} .aurora{inset:0 auto auto -${SKY_AURORA_WIDE * 100}%;width:${100 + 200 * SKY_AURORA_WIDE}%;height:${SKY_AURORA_BOX * 100}%;animation:${KF}aurora 48s ease-in-out infinite alternate}
#${LAYER_ID} .cloud{inset:auto;left:0;animation:${KF}drift var(--sf-drift,300s) linear infinite}
#${LAYER_ID} .rain,#${LAYER_ID} .snow{inset:auto;left:0;transform-origin:0 0;animation:${KF}fall var(--sf-fall,1s) linear infinite}
#${LAYER_ID} .frost{inset:0;will-change:auto;opacity:${SKY_NIGHT.frost};background:
  radial-gradient(circle at 0 0,rgba(255,255,255,.55) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 100%,rgba(255,255,255,.45) 0%,rgba(255,255,255,0) 38%),
  radial-gradient(circle at 100% 0,rgba(235,248,255,.3) 0%,rgba(235,248,255,0) 30%)}
#${LAYER_ID} .haze{inset:0;will-change:auto;background:linear-gradient(0deg,rgba(255,238,200,var(--sf-haze,.35)) 0%,rgba(255,238,200,0) 55%)}
#${LAYER_ID} .shimmer{background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0) 0 12vmax,rgba(255,255,255,.07) 20vmax,rgba(255,255,255,0) 28vmax);
  animation:${KF}shimmer 9s ease-in-out infinite alternate}
#${LAYER_ID} .flash{inset:0;opacity:0;will-change:opacity;animation:${KF}flash ${FLASH_MS / 1000}s linear infinite;
  background:radial-gradient(ellipse 80% 36% at 30% 10%,rgba(226,232,255,.6),rgba(226,232,255,0)),linear-gradient(rgba(226,232,255,.22),rgba(226,232,255,.07))}
#${LAYER_ID} .flash::before{content:"";position:absolute;left:calc(30% - 100px);top:0;width:200px;height:min(60%,500px);background:#fff;clip-path:var(--sf-bolt)}
#${LAYER_ID} .flash::after{content:"";position:absolute;left:calc(30% - 150px);top:-6%;width:300px;height:min(66%,550px);background:radial-gradient(closest-side,rgba(226,232,255,.4),rgba(226,232,255,0))}
@keyframes ${KF}drift{to{transform:translateX(var(--sf-w))}}
@keyframes ${KF}fall{from{transform:skewX(var(--sf-lean)) translateY(0)}to{transform:skewX(var(--sf-lean)) translateY(var(--sf-p))}}
@keyframes ${KF}pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes ${KF}twinkle{0%,100%{opacity:.45}50%{opacity:1}}
@keyframes ${KF}aurora{from{transform:translateX(-7%);opacity:.7}50%{opacity:1}to{transform:translateX(7%);opacity:.8}}
@keyframes ${KF}shimmer{from{transform:translateX(-4%) skewX(-2deg)}to{transform:translateX(4%) skewX(2deg)}}
@keyframes ${KF}flash{0%,${FLASH_AT * 100 - 1}%,100%{opacity:0}${FLASH_AT * 100}%{opacity:1}${FLASH_AT * 100 + 1}%{opacity:0}${FLASH_AT * 100 + 3}%{opacity:.6}${FLASH_AT * 100 + 4}%{opacity:0}}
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

// What stands behind the painted clouds on a clear or partly cloudy night:
// the stars, the moon and, when it freezes, the northern lights → html.
// Everything still first, painted once into one picture with the gradient;
// what moves comes over it, and under the northern lights the stars hold
// still: one moving thing in a clear night.
function nightHtml(sky) {
  if (!sky.night || (sky.family !== "clear" && sky.family !== "partly")) return "";
  const lights = skyAurora(sky), clear = sky.family === "clear";
  return `<div class="l stars"></div><div class="l stars near${lights || !clear ? " still" : ""}"></div>${moonHtml(sky.moon || SF.MOON_FULL)}${
    clear && sky.frost ? '<div class="l frost"></div>' : ""}${clear && sky.haze ? `<div class="l haze" style="--sf-haze:${(0.35 * sky.haze).toFixed(2)}"></div>` : ""}`;
}
