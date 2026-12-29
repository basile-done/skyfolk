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

// The clouds' ellipses, for the CSS below and the model of the drawn sky
// (SF.drawn), so the two cannot drift apart: [rx, ry (vmax), x, y (% of the
// layer, 20 % larger than the screen on each side), alpha at the centre];
// each fades out at SKY_CLOUD_FADE of its radii. a: the first cloud layer
// (every cloudy sky), b: the second (partly cloudy and cloudy).
const SKY_CLOUDS = {
  a: [[28, 10, 20, 22, 0.55], [34, 12, 62, 15, 0.5], [24, 9, 85, 40, 0.45]],
  b: [[30, 11, 40, 55, 0.35], [22, 8, 75, 70, 0.3]],
};
const SKY_CLOUD_FADE = 0.7;
// The clouds' colour [r, g, b]: warm in a hazy day sky, else white; every
// cloud layer carries it as --sf-cloud, and SF.drawn uses the same.
const skyCloudRgb = (sky) => (sky.haze && !sky.night ? [255, 246, 230] : [255, 255, 255]);
// The sun's opacity in a partly cloudy sky (1 in a clear one), inline on
// its layer; the pulse animates only its size, so this holds as drawn.
const SKY_SUN_PARTLY = 0.6;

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
  // Heading colours (title, subtitle) the card sets over the sky (#118). The
  // sky is fixed to the screen and headings scroll over all of it, so the
  // colour is judged on the sky as drawn (SF.drawn: the gradient and the
  // layers over it, the theme's tint included) at points all over the screen
  // under the top bar: light (white) or dark (black). A colour that reads
  // everywhere (contrast HEAD_FLOOR or more at every point) is taken; where
  // both do, the one chosen before (prev) stays, else the one that reads
  // better on average (each point's contrast counted up to HEAD_EASY, so a
  // colour gains nothing from being very far from part of the sky). Where
  // neither reads everywhere (a few light-theme night skies: the moon's
  // glow, fog's bands or the warm haze against the dark top), the one that
  // reads better on average; prev stays unless the other is better by more
  // than HEAD_MARGIN. So a sky that moves across the middle never makes the
  // headings flip back and forth. view: { condition, dark (the theme's dark
  // mode), vw, vh }.
  HEAD_LIGHT: { title: "#ffffff", subtitle: "#ffffff" },
  HEAD_DARK: { title: "#000000", subtitle: "#000000" },
  HEAD_FLOOR: 3,
  HEAD_EASY: 4.5,
  HEAD_MARGIN: 0.25,
  headingText(sky, view = {}, prev = null) {
    const vw = view.vw > 0 ? view.vw : 1280, vh = view.vh > 0 ? view.vh : 800;
    const at = SF.drawn(sky, { ...view, vw, vh });
    const ink = { light: [255, 255, 255], dark: [0, 0, 0] }, worst = { light: Infinity, dark: Infinity }, mean = { light: 0, dark: 0 };
    let n = 0;
    for (let y = 60, step = Math.max(12, vh / 64); y < vh; y += step) for (let i = 0; i < 16; i++) {
      const c = at(((i + 0.5) * vw) / 16, y);
      n++;
      for (const k of ["light", "dark"]) {
        const r = SF.ratio(ink[k], c);
        worst[k] = Math.min(worst[k], r);
        mean[k] += Math.min(r, SF.HEAD_EASY);
      }
    }
    for (const k of ["light", "dark"]) mean[k] /= n || 1;
    const was = prev && prev.title === SF.HEAD_DARK.title ? "dark" : prev && prev.title === SF.HEAD_LIGHT.title ? "light" : null;
    const reads = (k) => worst[k] >= SF.HEAD_FLOOR, other = (k) => (k === "dark" ? "light" : "dark");
    const better = mean.dark > mean.light ? "dark" : "light";
    let pick;
    if (was && reads(was)) pick = was;
    else if (reads("dark") !== reads("light")) pick = reads("dark") ? "dark" : "light";
    else if (was && !reads(other(was)) && mean[was] >= mean[other(was)] - SF.HEAD_MARGIN) pick = was;
    else pick = better;
    return pick === "dark" ? SF.HEAD_DARK : SF.HEAD_LIGHT;
  },
  // Contrast ratio (WCAG) of two [r, g, b] colours.
  ratio(a, b) {
    const lum = (c) => { const l = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]; };
    const x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  },
  // The sky as drawn on a vw × vh screen → at(x, y) → [r, g, b]: the colour
  // of the gradient there with what layersFor() and the tint put over it,
  // in their order: the sun, moon or low sun's glow, the clouds, the fog's
  // bands, the frost, the haze, then the tint (dark mode's dimming, or the
  // light one's veil). It mirrors the CSS below at rest (the animations at
  // their start); the drops, flakes, stars and the shimmer are left out:
  // they cover too little of the screen to change the colour behind a line
  // of text. The colours of the layers' gradients are mixed with
  // premultiplied alpha, as the browser does. The CSS's `.night …` and
  // `.frozen …` rules (dimmer clouds, frost and haze at night) name a
  // descendant of the layer, while the layer itself carries those classes,
  // so they do not apply today; this model follows what is drawn.
  drawn(sky, { condition, dark, vw = 1280, vh = 800 } = {}) {
    const family = sky.family || SF.FAMILY[condition] || "cloudy", night = sky.night, vmax = Math.max(vw, vh);
    const stops = sky.stops.map(SF.hex2rgb);
    const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    // a gradient's colour stops [[pos, r, g, b, a]] at d → [r, g, b, a]
    const ramp = (st, d) => {
      if (d <= st[0][0]) return st[0].slice(1);
      for (let i = 1; i < st.length; i++) if (d <= st[i][0]) {
        const p = st[i - 1], q = st[i], t = (d - p[0]) / (q[0] - p[0]), a = p[4] + (q[4] - p[4]) * t;
        return a > 0 ? [...[1, 2, 3].map((k) => (p[k] * p[4] + (q[k] * q[4] - p[k] * p[4]) * t) / a), a] : [0, 0, 0, 0];
      }
      return st[st.length - 1].slice(1);
    };
    const over = (base, c, op = 1) => { const a = c[3] * op; return a > 0 ? lerp(base, c, a) : base; };
    const layers = [];
    // a round light (sun, moon): a box `size` wide at (left, top), clipped
    // to its circle, its radial gradient sized to the box's corner
    const disc = (left, top, size, st, op) => {
      const cx = left + size / 2, cy = top + size / 2, R = (size / 2) * Math.SQRT2;
      layers.push((x, y, c) => { const r = Math.hypot(x - cx, y - cy); return r > size / 2 ? c : over(c, ramp(st, r / R), op); });
    };
    if (night) {
      if (family === "clear" || family === "partly") disc(vw + 8 * vmax / 100 - 34 * vmax / 100, -10 * vmax / 100, 34 * vmax / 100, [[0, 230, 236, 255, 0.55], [0.35, 200, 215, 255, 0.2], [0.7, 200, 215, 255, 0]], 1);
    } else if (sky.lowSun) {
      const g = 0.55 * (SF.TINT[family] || 0.5), cx = vw / 2, cy = 1.2 * vh, rx = 0.72 * vw, ry = 0.385 * vh;
      const st = [[0, 255, 165, 80, g], [0.4, 255, 140, 90, g * 0.5], [0.72, 255, 140, 90, 0]];
      layers.push((x, y, c) => (y < 0.5 * vh ? c : over(c, ramp(st, Math.hypot((x - cx) / rx, (y - cy) / ry)))));
    } else if (family === "clear" || family === "partly") {
      const hot = sky.band === "hot", op = family === "clear" ? 1 : SKY_SUN_PARTLY, u = vmax / 100;
      const st = hot ? [[0, 255, 250, 225, 0.9], [0.28, 255, 236, 170, 0.45], [0.7, 255, 220, 120, 0]] : [[0, 255, 236, 170, 0.75], [0.3, 255, 220, 120, 0.35], [0.7, 255, 200, 80, 0]];
      if (sky.phase === "morning") disc(-22 * u, -18 * u, 52 * u, st, op);
      else disc(vw + 20 * u - 60 * u, -25 * u, 60 * u, st, op);
    }
    // clouds: ellipses in a layer 20 % larger than the screen on each side
    const cloudRgb = skyCloudRgb(sky);
    const cloud = (ells, op) => {
      const u = vmax / 100;
      layers.push((x, y, c) => {
        let clear = 1;
        for (const [rx, ry, px, py, a] of ells) {
          const d = Math.hypot((x - (-0.2 * vw + (px / 100) * 1.4 * vw)) / (rx * u), (y - (-0.2 * vh + (py / 100) * 1.4 * vh)) / (ry * u));
          if (d < SKY_CLOUD_FADE) clear *= 1 - a * (1 - d / SKY_CLOUD_FADE);
        }
        return over(c, [...cloudRgb, 1 - clear], op);
      });
    };
    const A = SKY_CLOUDS.a, B = SKY_CLOUDS.b;
    if (family === "partly" || family === "cloudy") { cloud(A, 1); cloud(B, 1); }
    if (family === "rain" || family === "storm") cloud(A, 0.5);
    if (family === "snow") cloud(A, 0.6);
    if (family === "fog") layers.push((x, y, c) => ((((y + 0.2 * vh) % 120) + 120) % 120 >= 60 ? over(c, [255, 255, 255, 0.25], 0.8) : c));
    if (sky.frost) {
      const D = Math.hypot(vw, vh);
      const corners = [[0, 0, [0, 255, 255, 255, 0.55], 0.38], [vw, vh, [0, 255, 255, 255, 0.45], 0.38], [vw, 0, [0, 235, 248, 255, 0.3], 0.3]];
      layers.push((x, y, c) => {
        for (const [cx, cy, s0, end] of corners) c = over(c, ramp([s0, [end, s0[1], s0[2], s0[3], 0]], Math.hypot(x - cx, y - cy) / D));
        return c;
      });
    }
    if (sky.haze) {
      const h = 0.35 * sky.haze;
      layers.push((x, y, c) => over(c, ramp([[0, 255, 238, 200, h], [0.55, 255, 238, 200, 0]], (vh - y) / vh)));
    }
    const tint = dark ? [0, 0, 0, 0.35] : [255, 255, 255, 0.08];
    return (x, y) => {
      const f = Math.min(1, Math.max(0, y / vh));
      let c = f <= 0.6 ? lerp(stops[0], stops[1], f / 0.6) : lerp(stops[1], stops[2], (f - 0.6) / 0.4);
      for (const l of layers) c = l(x, y, c);
      return over(c, tint).map((v) => Math.round(v));
    };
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
      family,
      band: bandName,
    };
  },
};

// ---------------------------------------------------------------- layers
// The storm sky's lightning: one cycle of FLASH_MS, its first flash at
// FLASH_AT of it (the keyframes below are built from both).
const FLASH_MS = 11000, FLASH_AT = 0.94;
// SKY_CLOUDS as the layer's radial gradients, tinted by --sf-cloud.
const cloudCss = (ells) => ells.map(([rx, ry, x, y, a]) => `radial-gradient(ellipse ${rx}vmax ${ry}vmax at ${x}% ${y}%,rgba(var(--sf-cloud,255,255,255),${String(a).replace(/^0\./, ".")}) 0%,rgba(var(--sf-cloud,255,255,255),0) ${SKY_CLOUD_FADE * 100}%)`).join(",\n  ");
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
  ${cloudCss(SKY_CLOUDS.a)};
  animation:${KF}drift var(--sf-drift,90s) linear infinite}
#${LAYER_ID} .cloud.b{background-image:
  ${cloudCss(SKY_CLOUDS.b)};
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
@keyframes ${KF}pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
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
    out.push(`<div class="${cls}" style="opacity:${family === "clear" ? 1 : SKY_SUN_PARTLY}"></div>`);
  }
  // clouds
  const windy = condition === "windy" || condition === "windy-variant";
  const cloudRgb = skyCloudRgb(sky).join(",");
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
  if (family === "snow") out.push(`<div class="l cloud" style="--sf-drift:80s;opacity:.6;--sf-cloud:${cloudRgb}"></div>`, '<div class="l snow"></div>', '<div class="l snow b"></div>');
  if (family === "fog") out.push('<div class="l fog"></div>');
  // temperature layers
  if (sky.frost) out.push('<div class="l frost"></div>');
  if (sky.haze) out.push(`<div class="l haze" style="--sf-haze:${(0.35 * sky.haze).toFixed(2)}"></div>`);
  if (sky.shimmer && !night && family !== "rain" && family !== "storm") out.push('<div class="l shimmer"></div>');
  return out.join("");
}
