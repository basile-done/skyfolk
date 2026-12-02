/*
 * Skyfolk – a Home Assistant dashboard card that paints a light, CSS-only
 * animated sky behind the whole dashboard, matching the current weather, the
 * temperature (how it feels) and the time of day, and plays small pixel-art
 * shows on the dashboard cards around holidays. No video, no images, no
 * backend work: the host only serves this file and its show files; the
 * animation runs in the browser (transform / opacity only, so it is
 * GPU-composited and cheap on phones). MIT licence.
 *
 * BUILT FILE: assembled by `npm run build` from src/
 * (dev/SEASONS.md). Do not edit it by hand; edit the sources and rebuild.
 *
 * The card itself is a one-line weather strip (condition · temperature ·
 * feels-like); tapping it opens the weather entity's more-info dialog.
 *
 * Resource: type JavaScript module. Install every .js file of the release
 *           in one folder (the show files, the visual editor and the
 *           self-test are loaded from next to this file). The Marketplace does that and adds
 *           its own cache tag; for a manual install use
 *           /local/skyfolk/skyfolk.js?v=N and bump N after every update
 *           (browsers cache the files).
 * Card:
 *   type: custom:skyfolk-card
 *   entity: weather.home              # optional; default: the first weather.* entity (alphabetical)
 *   sun: sun.sun                      # optional, default sun.sun (time of day)
 *   intensity: 1                      # optional 0.3–1.5, speed/strength of the animation
 *   feels_like: true                  # optional; false = colour by the raw temperature
 *   band_strength: 1                  # optional 0.5–1.6, how far the temperature pushes the colours
 *   phase_strength: 1                 # optional 0.3–1.5, strength of the dawn/dusk tint
 *   bands:                            # optional upper bounds in °C (defaults shown)
 *     freezing: 0
 *     cold: 8
 *     cool: 16
 *     mild: 24
 *     warm: 30                        # above = hot
 *   seasonal: true                    # optional; false = no seasonal shows at all (master switch)
 *   shows:                            # optional; which shows play (the visual editor writes it)
 *     cultures: [romania]             #   calendars that tick their holidays (default: romania)
 *     holidays: { rusalii: false }    #   changes to that preselection
 *     everyday: { snowman: false }    #   changes to the everyday shows (on by default)
 *   seasons:                          # optional; turn single seasons on or off by id
 *     christmas: true                 #   (the older form; shows: wins where both name one)
 *     snowman: false
 *   seasonal_run: 1                   # optional 0.25–10, minutes a show keeps looping
 *   seasonal_pause: 3                 # optional 0.5–240, minutes of rest between those
 *
 * Sky = base(condition family) → temperature band mix → time-of-day mix.
 * Families: clear, partly, cloudy, rain, storm, snow, fog, exceptional.
 * Bands: freezing, cold, cool, mild, warm, hot (0.5 °C hysteresis).
 * Phases from sun.sun elevation/rising: night, dawn, morning, afternoon, dusk.
 *
 * The background is shown while this card is on screen and removed when the
 * user navigates away from the view, so other panels keep the normal theme.
 *
 * Seasonal shows: around some dates a short pixel-art show plays ABOVE the
 * cards (fixed overlays that taps pass through). A holiday is a small story
 * over several days in three parts: the lead-up (usually the 2 days before),
 * the day itself and the afterglow (usually the 2 days after); on any date
 * the actual day of a holiday wins over another's lead-up, and a lead-up over
 * another's afterglow. A date starts at solar midnight (the sun's lowest
 * point, from the sun entity's next_midnight), not at the clock's midnight,
 * so a night belongs to the day it began in. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show loops for `seasonal_run` minutes, then rests for `seasonal_pause`
 * minutes, and so on while the card stays on screen; while it rests, a show
 * that becomes due (a new date, snow for the snowman) or a new part, day or
 * time of day of the show due brings the next look forward (at most once a
 * minute after a show). One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Shows of this release, each in its own file next to this one
 * (skyfolk-show-<id>.js, loaded only when it is due; what each one plays is
 * on the first line of its code, "// <id>: …"):
 *   anul-nou, armindeni, boboteaza, caloianul, christmas, cucii, dragobete,
 *   fireflies, florii, ignat, junii-brasovului, lazarelul, martisor,
 *   maslenita, mos-nicolae, opt-martie, paparuda, paste, rusalii,
 *   sambra-oilor, sanziene, sf-andrei, sf-ilie, sf-maria, snowman, tanjaua,
 *   unu-iunie, ziua-nationala
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: christmas       # play this season whatever the date; also
 *                                     #   :lead / :day / :after and a day index,
 *                                     #   e.g. christmas:lead:1
 *   preview: { condition, phase, temperature, band, date, … }   # force inputs
 * From the page address: ?sf_preview=paste:day:1,snowy,night,-5 or sf_season,
 *   sf_weather, sf_phase, sf_band, sf_temp, sf_date (sf_preview=off clears).
 * Card methods: setPreview({...}) / clearPreview(), playSeasonal(id?),
 *   runSelfTest() (also ?sf_selftest=1, &sf_season=<id> for one season;
 *   needs skyfolk-selftest.js next to this file).
 */

// ==== core/00-version.js ====
// ---------------------------------------------------------------- version
// The card's version, written only here. package.json carries the same
// number (a unit test checks it); the card prints it once in the console
// ("Skyfolk 0.2.2-beta.1") and exposes it as SkyfolkCard.version.
const VERSION = "0.2.2-beta.1";

// ==== core/01-names.js ====
// ---------------------------------------------------------------- page names
// Every name the card puts on the page, or that the page shares with other
// scripts, comes from this table: the custom element and its alias, the
// card-picker entry, the console banner, the prefix of the card's warnings
// and errors, page element ids, CSS keyframe names, SVG mask ids, the
// self-test file, its global and its panel ids, the show files' prefix, and
// the visual editor's file and elements (dev/EDITOR.md).
// There are two builds of the same code (dev/DEVELOPER.md, "Dev build"):
//   release   dist/skyfolk.js, `npm run build`, card type custom:skyfolk-card
//   dev       dist-dev/skyfolk-dev.js, `npm run build:dev`, custom:skyfolk-card-dev
// The build picks the table by rewriting the CHANNEL line (and writes the
// commit into BUILD_STAMP for the dev banner); nothing else differs. Both
// builds can load on one page without sharing an element, an id or a global.
// What stays shared on purpose: the sf_* address switches (each build acts
// only on its own cards), the data-sf-perch marker that dashboards put on
// elements (read-only), Home Assistant's CSS variables on <html> (see
// SkyfolkCard._remove) and window.customCards (one entry each).
const CHANNEL = "release";
const BUILD_STAMP = "";
const CHANNELS = {
  release: {
    tag: "skyfolk-card", alias: "weather-background", rivals: [],
    title: "Skyfolk", banner: "Skyfolk", log: "skyfolk",
    description: "A living weather sky behind the whole dashboard, with small pixel-art shows on the cards around holidays.",
    layer: "skyfolk-layer", show: "skyfolk-show", decor: "skyfolk-decor",
    keyframes: "sf-", glow: "wbs-glow", capMask: "sf-cap-",
    selfTestFile: "skyfolk-selftest.js", selfTestGlobal: "skyfolkSelfTest", showFile: "skyfolk-show-",
    selfTestPanel: "sf-selftest-panel", selfTestPill: "sf-selftest-pill",
    editorTag: "skyfolk-card-editor", editorFile: "skyfolk-editor.js", editorForm: "sf-form", editorList: "sf-show-list",
  },
  dev: {
    tag: "skyfolk-card-dev", alias: null, rivals: ["skyfolk-card", "weather-background"],
    title: "Skyfolk (dev)", banner: "Skyfolk dev", log: "Skyfolk dev",
    description: "The dev build of Skyfolk, for a test dashboard only. It draws nothing on a view that also has the release card.",
    layer: "skyfolk-dev-layer", show: "skyfolk-dev-show", decor: "skyfolk-dev-decor",
    keyframes: "sf-dev-", glow: "sf-dev-glow", capMask: "sf-dev-cap-",
    selfTestFile: "skyfolk-dev-selftest.js", selfTestGlobal: "skyfolkDevSelfTest", showFile: "skyfolk-dev-show-",
    selfTestPanel: "sf-dev-selftest-panel", selfTestPill: "sf-dev-selftest-pill",
    editorTag: "skyfolk-card-dev-editor", editorFile: "skyfolk-dev-editor.js", editorForm: "sf-dev-form", editorList: "sf-dev-show-list",
    off: "Skyfolk (dev) is off: this view also has the release card",
  },
};
const NAMES = Object.freeze({ channel: CHANNEL, stamp: BUILD_STAMP, ...CHANNELS[CHANNEL] });
// The sky layers of the other builds: while one of them is on the page, this
// build leaves Home Assistant's variables on <html> to it.
const OTHER_LAYERS = Object.values(CHANNELS).map((c) => c.layer).filter((id) => id !== NAMES.layer);

// ==== core/10-sky.js ====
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
const CSS = `
#${LAYER_ID}{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;contain:strict}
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
#${LAYER_ID} .flash{background:#fff;opacity:0;animation:${KF}flash 11s linear infinite}
#${LAYER_ID} .tint{inset:0;background:var(--sf-tint,transparent)}
@keyframes ${KF}drift{from{transform:translateX(-8%)}to{transform:translateX(8%)}}
@keyframes ${KF}fall{from{transform:translateY(-30px)}to{transform:translateY(0)}}
@keyframes ${KF}snow{from{transform:translate(0,-220px)}to{transform:translate(40px,0)}}
@keyframes ${KF}pulse{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
@keyframes ${KF}twinkle{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes ${KF}shimmer{from{transform:translateX(-4%) skewX(-2deg)}to{transform:translateX(4%) skewX(2deg)}}
@keyframes ${KF}flash{0%,93%,100%{opacity:0}94%{opacity:.5}95%{opacity:0}97%{opacity:.3}98%{opacity:0}}
@media (prefers-reduced-motion:reduce){#${LAYER_ID} .l{animation:none !important}}
`;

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

// ==== core/20-art.js ====
// ---------------------------------------------------------------- pixel art
// Everything from here on runs in the browser only: no Home Assistant calls,
// no fetches; the inputs are the weather/sun states the card already receives.
//
// Sprites: one string per pixel row, one character per pixel ("." = clear),
// colours from a palette (PAL, or a season's own palette built on it).
// Sprites get a 1-pixel dark outline ("o") when painted; overlays (snow,
// sunglasses) are drawn on the outlined frame grid without one.
const PAL = {
  r: "#d63a33", d: "#8e2320", w: "#f6f6f2", s: "#f3c39c", k: "#2e2a2a", y: "#f2c443", b: "#8b5a2e", l: "#c99a63",
  a: "#6a4a2a", o: "#33201f", u: "#2d5ea8", v: "#5a8fd6", g: "#9ad0ff", n: "#ffffff", e: "#3f9a4a",
};
// fr(base, { row: "replacement", … }): a frame made from another one.
const fr = (base, rows) => base.map((row, i) => rows[i] || row);
// Building frames (dev/SEASONS.md, "Pixel art"): all pure, rows in, rows out.
// w × h of clear pixels.
const blank = (w, h) => Array.from({ length: h }, () => ".".repeat(w));
// src on top of dst at (dx, dy); "." in src is clear.
function stamp(dst, src, dx = 0, dy = 0) {
  return dst.map((row, y) => {
    const s = src[y - dy];
    if (!s) return row;
    let out = "";
    for (let x = 0; x < row.length; x++) { const ch = s[x - dx]; out += ch && ch !== "." ? ch : row[x]; }
    return out;
  });
}
// Single pixels [[x, y, ch], …] (at ox, oy) on top of rows; outside the grid ignored.
function dots(rows, list, ox = 0, oy = 0) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y + oy] && x + ox >= 0 && x + ox < g[y + oy].length) g[y + oy][x + ox] = ch;
  return g.map((r) => r.join(""));
}
const mirror = (rows) => rows.map((r) => [...r].reverse().join(""));
const padTo = (rows, w) => rows.map((r) => r + ".".repeat(Math.max(0, w - r.length)));
// Drawing on a grid changed in place: grid(w, h) of clear cells, out(g) its
// rows; px a pixel, hl a row from x0 to x1 (outside the grid ignored).
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill("."));
const out = (g) => g.map((r) => r.join(""));
const px = (g, x, y, ch) => { if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch; };
const hl = (g, x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) px(g, x, y, ch); };
// Dark glasses on a character (the hot look): per frame an overlay on its
// outlined grid (paint it with ring: false), a dark line on row y from x0 to
// x1 of the frame; at(f, i) → [y, x0, x1], or null: none on that frame.
const shadesOn = (frames, at) => frames.map((f, i) => {
  const g = grid(f[0].length + 2, f.length + 2), s = at(f, i);
  if (s) hl(g, s[1] + 1, s[2] + 1, s[0] + 1, "k");
  return out(g);
});
// Snow resting on a character: per frame an overlay on its outlined grid (one
// more pixel each side; paint it with ring: false), "n" on the top pixel of
// every column whose top pixel is in rows 0…maxRow. o: maxRow (3); thick: 2
// also whitens the outline pixel above it; rel: maxRow counts from the
// figure's own top row; skip: colours whose columns stay bare (a stick);
// on: colours instead: snow on the top two rows drawn in them (a hat).
function snowTop(frames, o = {}) {
  const maxRow = o.maxRow != null ? o.maxRow : 3, skip = o.skip || "", on = o.on;
  return frames.map((f) => {
    const H = f.length, W = f[0].length, g = Array.from({ length: H + 2 }, () => Array(W + 2).fill("."));
    if (on) {
      const top = f.findIndex((r) => [...r].some((c) => on.includes(c)));
      for (const y of top < 0 ? [] : [top, top + 1]) for (let x = 0; y < H && x < W; x++) {
        if (on.includes(f[y][x]) && (y === top || f[y - 1][x] === "." || x === 0)) g[y + 1][x + 1] = "n";
      }
    } else {
      let top = 0;
      if (o.rel) while (top < H && !/[^.]/.test(f[top])) top++;
      for (let x = 0; x < W; x++) {
        let y = 0;
        while (y < H && f[y][x] === ".") y++;
        if (y >= H || y - top > maxRow || skip.includes(f[y][x])) continue;
        g[y + 1][x + 1] = "n";
        if (o.thick > 1) g[y][x + 1] = "n";
      }
    }
    return g.map((r) => r.join(""));
  });
}
// Umbrella, 17 × 17: canopy and shaft (col 8 ends in the holder's hand). Any
// character can carry it (LOOKS.dress).
const UMBRELLA = [
  "......uuuuu......", "....uuvvvvvuu....", "..uuvvvvvvvvvuu..", ".uvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuu",
  "u.u.u.u.k.u.u.u.u", ...Array(11).fill("........k........"),
];

// Paint frames side by side into one image (once, on first use). ring adds
// the 1-pixel transparent border and dark outline. pal: the palette.
// → { url (data: PNG), w, h (one frame, px), n (frames) }
function paint(frames, k, ring = true, pal = PAL) {
  const b = ring ? 1 : 0, rows = frames[0].length, cols = frames[0][0].length, n = frames.length;
  const W = cols + 2 * b, H = rows + 2 * b;
  const c = document.createElement("canvas");
  c.width = W * n; c.height = H;
  const g = c.getContext("2d"), img = g.createImageData(W * n, H);
  const at = (f, x, y) => (frames[f][y] && frames[f][y][x]) || ".";
  for (let f = 0; f < n; f++) for (let y = -b; y < rows + b; y++) for (let x = -b; x < cols + b; x++) {
    let ch = at(f, x, y);
    if (ring && ch === "." && (at(f, x - 1, y) + at(f, x + 1, y) + at(f, x, y - 1) + at(f, x, y + 1)) !== "....") ch = "o";
    if (ch === ".") continue;
    img.data.set([...SF.hex2rgb(pal[ch] || PAL[ch]), 255], ((y + b) * W * n + f * W + x + b) * 4);
  }
  g.putImageData(img, 0, 0);
  return { url: c.toDataURL(), w: W * k, h: H * k, n };
}

// A season's art: { name: { frames, scale = 2, ring = true, pal = PAL } }.
// lazyArt(defs) → a function that paints them all once (on the first show)
// and returns { name: sprite }. The same defs go into the season's `art`
// field, so the conformance tests can check the data. art.release() drops the
// painted images (painted again on the next use); the art a season file makes
// is released when its show stops being the current one (core/85-loader.js).
const ART_MADE = []; // made since the last defineSeason: that season's art
function lazyArt(defs) {
  let done = null;
  const art = () => done || (done = Object.fromEntries(Object.entries(defs).map(([k, d]) => [k, paint(d.frames, d.scale || 2, d.ring !== false, d.pal || PAL)])));
  art.release = () => { done = null; };
  art.painted = () => !!done;
  ART_MADE.push(art);
  return art;
}
// A firefly, 5 × 2, facing right: wings, abdomen (unlit), thorax, head. Every
// show's fireflies are this one picture (core/70-toolkit.js, firefly()).
const FIREFLY_PAL = { ...PAL, m: "#7d8f2e", f: "#d9ff6a", h: "#c4e85a" }; // m: abdomen unlit, f: lamp, h: the outline lit by it
const FIREFLY = [
  ".ww..",
  "mmkkd",
];
// Its lamp, on the outlined grid (7 × 4), no outline of its own.
const FIREFLY_LAMP = [
  ".......",
  ".......",
  "hff....",
  ".hh....",
];
const SHARED_ART = {
  umbrella: { frames: [UMBRELLA] },
  firefly: { frames: [FIREFLY], pal: FIREFLY_PAL }, // 14 × 8 px
  fireflyLamp: { frames: [FIREFLY_LAMP], ring: false, pal: FIREFLY_PAL },
};
const sharedArt = lazyArt(SHARED_ART);
// Puddles (core/55-puddles.js) by stage, 0 damp mark … 3 large: body p,
// highlight h, rim q (on the card's border); ice the same with i, n, j.
// The ripple: 8 frames, the last 4 clear. Painted flat.
const PUD_PAL = {
  day: { p: "#5d86b3", h: "#d6ebfa", q: "#3c5f8c", i: "#b4cfe6", j: "#6f8fb3", n: "#ffffff" },
  low: { p: "#6a7fa8", h: "#f7cfae", q: "#40547e", i: "#dcdcea", j: "#8d9cbc", n: "#ffe9d6" },
  night: { p: "#3f6190", h: "#a9bedd", q: "#27416b", i: "#8fa9c8", j: "#4f6b93", n: "#dfe9f7" },
};
const PUD_WATER = [["q.qqq.q"], [".pphhhpp.", "qqqqqqqqq"], ["....phhhhpp....", ".ppppppphhpppp.", "qqqqqqqqqqqqqqq"],
  ["...pphhhhhhhhpppppp....", ".pppppppppphhhpppppppp.", "qqqqqqqqqqqqqqqqqqqqqqq"]];
const PUD_FRAMES = {
  water: PUD_WATER,
  ice: PUD_WATER.map((f) => f.map((r) => r.replace(/[pqh]/g, (ch) => ({ p: "i", q: "j", h: "n" })[ch]))),
  ripple: [["...h...", ".......", "......."], ["..h.h..", "...q...", "......."], [".......", ".qq.qq.", "......."], [".......", "q.....q", "......."], ...Array(4).fill(blank(7, 3))],
};
const pudDefs = (pal) => ({
  ...Object.fromEntries(["w", "i"].flatMap((k) => PUD_FRAMES[k === "w" ? "water" : "ice"].map((f, s) => [k + s, { frames: [f], ring: false, pal }]))),
  ripple: { frames: PUD_FRAMES.ripple, ring: false, pal },
});
const pudArt = { day: lazyArt(pudDefs(PUD_PAL.day)), low: lazyArt(pudDefs(PUD_PAL.low)), night: lazyArt(pudDefs(PUD_PAL.night)) };
ART_MADE.length = 0; // the core's own art is kept

// ==== core/30-calendar.js ====
// ---------------------------------------------------------------- calendar
// Dates are LOCAL calendar dates (the browser's time zone, not the home's:
// docs/DECISIONS.md, "Calendar"), handled as day numbers (days since
// 1970-01-01 of the proleptic Gregorian calendar, computed from the local
// year/month/day with Date.UTC). No milliseconds are ever added to a local
// Date, so DST changes and midnight cannot shift a day.
const DAY = {
  num: (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5), // m 1–12; overflowing d rolls over
  of: (date) => DAY.num(date.getFullYear(), date.getMonth() + 1, date.getDate()),
  ymd(n) { const u = new Date(n * 864e5); return [u.getUTCFullYear(), u.getUTCMonth() + 1, u.getUTCDate()]; },
  date(n) { const [y, m, d] = DAY.ymd(n); return new Date(y, m - 1, d, 12); }, // local noon
  iso(n) { const [y, m, d] = DAY.ymd(n); return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`; },
  weekday: (n) => (((n + 4) % 7) + 7) % 7, // 0 = Sunday (1970-01-01 was a Thursday)
};

// The day rolls over at solar midnight (the sun's lowest point), not at the
// clock's midnight: a night belongs to the day whose evening it began in.
// From sun.sun's next_midnight (the next solar midnight, an ISO time): the
// solar day running at time `at` (ms) ends at the first solar midnight after
// it, and its noon is 12 hours before that. A next_midnight already past
// (the entity updates it at the event) counts from a day later. → that date
// at local noon, or null without a usable value (then the card keeps the
// last usable value it saw, else the clock's date applies). Polar latitudes are a known gap (docs/DECISIONS.md).
function solarDate(next, at = Date.now()) {
  let m = next instanceof Date ? next.getTime() : typeof next === "string" ? Date.parse(next) : NaN;
  if (!Number.isFinite(m) || !Number.isFinite(at) || Math.abs(m - at) > 2 * 864e5) return null;
  while (m <= at) m += 864e5;
  const d = new Date(m - 432e5);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
}

// Orthodox Easter: the Julian computus (Meeus), converted to the Gregorian
// calendar (+13 days in 1900–2099). Returns a day number.
function orthodoxEaster(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const month = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
  return DAY.num(y, month, day) + Math.floor(y / 100) - Math.floor(y / 400) - 2;
}
// Western (Gregorian) Easter: the anonymous Gregorian algorithm.
function westernEaster(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  return DAY.num(y, Math.floor((h + l - 7 * m + 114) / 31), ((h + l - 7 * m + 114) % 31) + 1);
}

// Date rules for a season's `day`: rule.occ(year) → [{ start, end }] (day
// numbers, inclusive) of the occurrences that START in that year. rule.how
// records how the rule was made (["fixed", 12, 25, 12, 25]), so the build can
// write it into the core as data and the core can make it again
// (DATE[how[0]](...how.slice(1))); null for DATE.custom, which is code.
const rule = (label, occ, how = null) => Object.freeze({ label, occ, how: how && Object.freeze(how) });
const DATE = {
  // A fixed month/day, or a range to (m2, d2); a range may cross New Year
  // (DATE.fixed(12, 31, 1, 1) is 31 Dec – 1 Jan). 29 Feb becomes 1 Mar in
  // other years.
  fixed(m, d, m2 = m, d2 = d) {
    const wrap = m2 * 100 + d2 < m * 100 + d;
    return rule(`${d}.${m}${m2 !== m || d2 !== d ? `–${d2}.${m2}` : ""}`, (y) => [{ start: DAY.num(y, m, d), end: DAY.num(wrap ? y + 1 : y, m2, d2) }], ["fixed", m, d, m2, d2]);
  },
  // Orthodox Easter Sunday + offset days (Palm Sunday −7, Pentecost +49), `days` long.
  orthodoxEaster(offset = 0, days = 1) {
    return rule(`Orthodox Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = orthodoxEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["orthodoxEaster", offset, days]);
  },
  westernEaster(offset = 0, days = 1) {
    return rule(`Western Easter${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => { const s = westernEaster(y) + offset; return [{ start: s, end: s + days - 1 }]; }, ["westernEaster", offset, days]);
  },
  // The n-th weekday (0 = Sunday) of a month; n = -1 is the last one. On
  // Orthodox Easter Sunday it moves onOrthodoxEaster days (0: it stays).
  nthWeekday(m, weekday, n, days = 1, onOrthodoxEaster = 0) {
    return rule(`weekday ${weekday} #${n} of ${m}${onOrthodoxEaster ? `, Orthodox Easter ${onOrthodoxEaster > 0 ? "+" : ""}${onOrthodoxEaster}` : ""}`, (y) => {
      let s;
      if (n > 0) { const first = DAY.num(y, m, 1); s = first + ((weekday - DAY.weekday(first) + 7) % 7) + 7 * (n - 1); }
      else { const last = DAY.num(y, m + 1, 0); s = last - ((DAY.weekday(last) - weekday + 7) % 7); }
      if (onOrthodoxEaster && s === orthodoxEaster(y)) s += onOrthodoxEaster;
      return [{ start: s, end: s + days - 1 }];
    }, ["nthWeekday", m, weekday, n, days, ...(onOrthodoxEaster ? [onOrthodoxEaster] : [])]);
  },
  // Anything else: fn(year) → [[y, m, d, days = 1], …].
  custom(label, fn) {
    return rule(label, (y) => fn(y).map(([yy, m, d, days = 1]) => { const s = DAY.num(yy, m, d); return { start: s, end: s + days - 1 }; }));
  },
};

// ---- the resolver (pure)
// A beat = where a date falls in a season's story:
//   { season, id, part: "lead" | "day" | "after", dayIndex (0-based within
//     the part), partDays, daysToDay (lead: days until the day, else 0),
//     daysFromDay (after: days since the last day, else 0), start, end (day
//     numbers of the day part), kind: "date" | "weather", phases }
const RANK = { day: 3, lead: 2, after: 1 };
function beatIn(s, o, n) {
  const lead = s.parts.lead.days, after = s.parts.after.days;
  let part, dayIndex, partDays, toDay = 0, fromDay = 0;
  if (n >= o.start && n <= o.end) { part = "day"; dayIndex = n - o.start; partDays = o.end - o.start + 1; }
  else if (n < o.start && n >= o.start - lead) { part = "lead"; dayIndex = n - (o.start - lead); partDays = lead; toDay = o.start - n; }
  else if (n > o.end && n <= o.end + after) { part = "after"; dayIndex = n - o.end - 1; partDays = after; fromDay = n - o.end; }
  else return null;
  return { season: s, id: s.id, kind: "date", part, dayIndex, partDays, daysToDay: toDay, daysFromDay: fromDay, start: o.start, end: o.end, phases: s.parts[part].phases || null };
}
// The overlap rule (dev/SEASONS.md): is dated beat a better than b? (Any
// dated beat beats every weather moment: seasonFor asks for a moment only
// when no dated season is on.) The main day beats a lead-up, which beats an
// afterglow; between two lead-ups or two afterglows, the nearer main day.
// Neither better than the other (two main days on one date, whatever their
// lengths; two lead-ups or two afterglows as near): they take turns
// (resolveAll). No show wins by its id.
function better(a, b) {
  if (!b) return true;
  if (RANK[a.part] !== RANK[b.part]) return RANK[a.part] > RANK[b.part];
  if (a.part === "day") return false;
  return a.daysToDay + a.daysFromDay < b.daysToDay + b.daysFromDay;
}
// The occurrences of a season around day n (they start in the year before,
// the year of, or the year after n), best beat first.
function beatOn(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) { const b = beatIn(s, o, n); if (b && better(b, best)) best = b; }
  return best;
}
// Every dated season due on day n among `seasons`, as beats, by id: the
// ones no other beats (one, or several that take turns), or [] for none.
function resolveAll(n, seasons) {
  let top = [];
  for (const s of seasons) if (s.kind === "date") {
    const b = beatOn(s, n);
    if (!b) continue;
    if (!top.length || better(b, top[0])) top = [b];
    else if (!better(top[0], b)) top.push(b);
  }
  return top.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
// The turn among beats that take turns (resolveAll's list): the first whose
// id is `at` or comes after it, round to the start (at null: the first).
function turnOf(list, at = null) {
  if (!list.length) return null;
  const i = at == null ? 0 : list.findIndex((b) => b.id >= at);
  return list[i < 0 ? 0 : i];
}
// The id after `id` in a turn order (a list of ids by id), round to the start.
const nextTurn = (ids, id) => ids[(ids.indexOf(id) + 1) % ids.length];
// The occurrence of s whose day is nearest to n (for a forced part).
function nearestOcc(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null, dist = Infinity;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) {
    const k = n < o.start ? o.start - n : n > o.end ? n - o.end : 0;
    if (k < dist) { dist = k; best = o; }
  }
  return best;
}
// A forced beat (seasonal_preview / playSeasonal): part and index given, or
// the real beat if n is in the season's window, else its day (index 0).
function forcedBeat(s, n, part, index) {
  if (s.kind === "weather") return part && part !== "day" ? null : { season: s, id: s.id, kind: "weather", part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, phases: s.parts.day.phases || null };
  if (!part) { const real = beatOn(s, n); if (real) return real; part = "day"; }
  const o = nearestOcc(s, n), len = o.end - o.start + 1;
  const partDays = part === "day" ? len : s.parts[part].days;
  if (!partDays) return null;
  const i = Math.min(partDays - 1, Math.max(0, Math.floor(Number(index) || 0)));
  const day = part === "lead" ? o.start - partDays + i : part === "day" ? o.start + i : o.end + 1 + i;
  return beatIn(s, o, day);
}
// "christmas", "christmas:lead", "christmas:lead:1" → { id, part, index }
function parsePick(v) {
  const [id, part, index] = String(v).trim().split(":");
  return { id, part: part && RANK[part] ? part : part ? "?" : null, index: index == null ? 0 : Number(index) };
}
const CALENDAR = { DAY, DATE, solarDate, orthodoxEaster, westernEaster, resolveAll, turnOf, nextTurn, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };

// ==== core/40-cards.js ====
// ---------------------------------------------------------------- cards
// The card's ancestors through shadow hosts: where `scroll` can fire (it
// neither bubbles nor crosses shadow roots).
function ancestors(owner) {
  const out = [];
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1 || n.nodeType === 9) out.push(n);
  return out;
}

// ---------------------------------------------------------------- the keep-clear zone
// The weather strip and the top bar stay clear of the shows (dev/SEASONS.md,
// "The keep-clear zone"). keepClear(owner) measures the real strip where it
// is on screen → { y, bottom, under, floor, strip | null }. Normally the zone
// is the strip and everything above it: y = bottom + KEEP_GAP is the line
// nothing card-tied may reach above. A strip lower on the screen than it has
// room under it (cards above it) splits the screen the other way: the shows
// play above it, so the zone is the top bar plus the strip and everything
// below it; under (the strip's top) is the edge, floor = under - KEEP_GAP
// the line nothing card-tied may reach below (Infinity when the strip is at
// the top). KEEP holds the last measurement, so moves respect it without
// layout reads.
const HEADER_H = 56; // Home Assistant's top bar
const KEEP_GAP = 2; // px between the zone and anything card-tied
const KEEP_TOL = 3; // px the checks forgive (anti-aliasing, a squash, rounding)
const KEEP = { y: HEADER_H + KEEP_GAP, bottom: HEADER_H, under: Infinity, floor: Infinity, strip: null };
function keepClear(owner) {
  let strip = null;
  const vh = innerHeight;
  try {
    const hc = owner && owner.shadowRoot && owner.shadowRoot.querySelector("ha-card");
    const b = (hc || owner).getBoundingClientRect();
    if (b.width > 0 && b.height > 0 && b.bottom > 0 && !(b.top >= vh)) strip = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  } catch (e) { /* no owner */ }
  const low = !!strip && stripLow(strip, vh);
  KEEP.strip = strip;
  KEEP.bottom = low ? HEADER_H : Math.max(HEADER_H, strip ? strip.bottom : 0);
  KEEP.y = Math.ceil(KEEP.bottom) + KEEP_GAP;
  KEEP.under = low ? strip.top : Infinity;
  KEEP.floor = low ? Math.floor(strip.top) - KEEP_GAP : Infinity;
  return { y: KEEP.y, bottom: KEEP.bottom, under: KEEP.under, floor: KEEP.floor, strip };
}
// The shows play on the larger side of the strip: above it only when there
// is more screen between the top bar and the strip than under the strip.
function stripLow(s, vh) {
  return s.top - HEADER_H > vh - s.bottom;
}
// The one geometry check (unit tests, conformance, self-test): items
// { l, t, r, b, kind, name } → the offenders, why: "strip" (overlaps it),
// "zone" (card-tied, in the zone off the strip: above its bottom, or below
// its top when the shows play above it), "top" (above the viewport) or
// "reach" (an actor with a turning rig and no declared reach, item.noReach).
// Kinds "fixed" (to the screen) and "weather" (snow caps, puddles: on every card)
// are held only to the strip and the top of the screen.
function zoneHits(items, zone, vw = Infinity, tol = KEEP_TOL) {
  const out = [], s = zone && zone.strip, bottom = zone ? zone.bottom : HEADER_H, under = zone && zone.under != null ? zone.under : Infinity;
  for (const q of items) {
    const { l, t, r, b } = q;
    if (q.noReach) { out.push({ ...q, why: "reach" }); continue; }
    if (!(r > l && b > t) || r <= 0 || l >= vw) continue;
    if (s && Math.min(r, s.right) - Math.max(l, s.left) > tol && Math.min(b, s.bottom) - Math.max(t, s.top) > tol) out.push({ ...q, why: "strip" });
    else if (q.kind !== "fixed" && q.kind !== "weather" && (bottom - t > tol || b - under > tol)) out.push({ ...q, why: "zone" });
    else if (t < -tol) out.push({ ...q, why: "top" });
  }
  return out;
}
// A lantern glow's radial gradient fades out at GLOW_R of its box's size
// from the centre; its pulse scales the box by up to GLOW_PULSE.
const GLOW_R = 0.35, GLOW_PULSE = 1.06;
// The part of a glow's box that can be seen (the rect as measured now).
function glowRect(q) {
  const cx = (q.left + q.right) / 2, cy = (q.top + q.bottom) / 2, rx = q.width * GLOW_R, ry = q.height * GLOW_R;
  return { left: cx - rx, top: cy - ry, right: cx + rx, bottom: cy + ry, width: 2 * rx, height: 2 * ry };
}
// What a show has on screen now, for that check: visible actors (frame plus
// pinned pictures), their glows, particles and other things of the show
// overlay, decoration boxes and the glows and particles in decorations. An
// actor with a turning rig (an animated rotate() under its frame) and no
// data-sf-reach is reported (noReach). Things whose own or an ancestor's
// data-sf-fixed marks them fixed to the screen are "fixed"; the snow caps
// and the puddles (weather on every card, data-sf-weather, exempt from the
// zone) are "weather".
function showRects(rect = (e) => e.getBoundingClientRect()) {
  const out = [];
  const shown = (e, stop) => { for (let n = e; n && n !== stop && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < 0.05 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  const box = (els) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) { const q = e.classList.contains("glow") ? glowRect(rect(e)) : rect(e); if (!q.width || !q.height) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return r > l ? { l, t, r, b } : null;
  };
  const kindOf = (e, top, own) => { for (let n = e; n && n !== top; n = n.parentElement) { if ("sfFixed" in n.dataset) return "fixed"; if ("sfTied" in n.dataset) return "tied"; } return own; };
  const glows = (e, stop) => [...e.querySelectorAll(".glow")].filter((g) => shown(g, stop));
  // what paints in a subtree: pictures, glows, anything with a background
  // (a particle, a shape drawn in CSS); not an empty container
  const painted = (root, stop) => {
    const out = [];
    const walk = (e) => {
      if (!shown(e, stop) || e.getAnimations().some((x) => x.pending)) return; // not placed yet (its first frame is still to come)
      const cs = getComputedStyle(e), bg = cs.backgroundImage !== "none" || !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor);
      if (/^(img|svg|canvas)$/.test(e.localName) || e.classList.contains("glow") || bg) out.push(e);
      if (!/^(svg|img|canvas)$/.test(e.localName)) for (const c of e.children) walk(c);
    };
    walk(root);
    return out;
  };
  const st = document.getElementById(SHOW_ID);
  if (st && shown(st)) for (const a of st.children) {
    if (a.localName === "style" || !shown(a, st)) continue;
    if (!a.classList.contains("a")) { // a particle or another thing of the show
      const q = box(painted(a, st));
      if (q) out.push({ kind: kindOf(a, st, "tied"), name: a.dataset.sfActor || a.className || a.localName, ...q });
      continue;
    }
    const kind = "sfFixed" in a.dataset ? "fixed" : "sfTied" in a.dataset ? "tied" : "actor", name = a.dataset.sfActor || "";
    const q = box([a, ...[...a.querySelectorAll("img:not(.st)")].filter((i) => shown(i, a))]);
    if (q) out.push({ kind, name, ...q });
    const g = box(glows(a, a));
    if (g) out.push({ kind, name: `${name} glow`, ...g });
    if (kind !== "fixed" && !("sfReach" in a.dataset) && turningRig(a)) out.push({ kind, name, noReach: true, l: 0, t: 0, r: 0, b: 0 });
  }
  const dec = document.getElementById(DECOR_ID);
  if (dec && shown(dec)) for (const g of dec.querySelectorAll("[data-sf-decor]")) {
    if (!shown(g, dec)) continue;
    const name = g.dataset.sfDecor || "", weather = "sfWeather" in g.dataset;
    for (const d of g.querySelectorAll(".db")) {
      if (!shown(d, g)) continue;
      const media = [...d.querySelectorAll("img,svg,canvas,.pt")].filter((i) => shown(i, d));
      const q = box(media.length ? media : [d]);
      if (q) out.push({ kind: weather ? "weather" : "decor", name, ...q });
      const gl = box(glows(d, d));
      if (gl) out.push({ kind: "decor", name: `${name} glow`, ...gl });
    }
    // particles and glows a show put in the decoration's group itself (puff(…, { parent: d.g }))
    for (const e of g.children) {
      if (e.classList.contains("db") || !shown(e, g)) continue;
      const q = box(painted(e, g));
      if (q) out.push({ kind: "decor", name: `${name} ${e.className || e.localName}`, ...q });
    }
  }
  return out;
}
// Does an actor have a turning rig: an animation with rotate() on something
// under its frame (not the actor itself, which moves along its path)?
function turningRig(a) {
  try {
    return a.getAnimations({ subtree: true }).some((x) => x.effect && x.effect.target !== a && x.playState !== "finished" && x.effect.getKeyframes().some((k) => /rotate\(/.test(k.transform || "")));
  } catch (e) {
    return false;
  }
}
// Safety net: keeps translate(x, y) keyframes at or under lim. A jump's rise
// is flattened, anything else held at lim; a drop-in from above fades in.
// Unreadable keyframes (calc(), vw/vh) are left alone.
function keepBelow(kf, lim, h = 0) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y >= lim - 0.5)) return kf;
  const n = kf.length, off = offsetsOf(kf), y0 = P[0].y, y1 = P[n - 1].y;
  const base = off.map((o) => y0 + (y1 - y0) * o);
  let k = 1;
  for (let i = 0; i < n; i++) if (P[i].y < lim && P[i].y < base[i] && base[i] >= lim) k = Math.min(k, (base[i] - lim) / (base[i] - P[i].y));
  const ys = P.map((p, i) => Math.max(lim, p.y < base[i] ? base[i] - (base[i] - p.y) * k : p.y));
  const out = kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(ys[i])}px)${P[i].rest}` }));
  if (lim - y0 > h / 2 && !kf.some((f) => "opacity" in f)) out.forEach((f, i) => { f.opacity = i ? 1 : 0; });
  return out;
}
// translate(px, px) or a translation matrix (+ translateY) → { x, y, rest }.
function xyOf(tr) {
  let m = /^\s*translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px\s*\)/.exec(tr), x, y;
  if (m) { x = +m[1]; y = +m[2]; }
  else {
    m = /^\s*matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*(-?[\d.e+-]+)\s*,\s*(-?[\d.e+-]+)\s*\)/.exec(tr);
    if (!m) return null;
    x = +m[1]; y = +m[2];
  }
  let rest = tr.slice(m[0].length), t;
  while ((t = /^\s*translateY\(\s*(-?[\d.]+)px\s*\)/.exec(rest))) { y += +t[1]; rest = rest.slice(t[0].length); }
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y, rest: rest.trim() ? " " + rest.trim() : "" } : null;
}
// Keyframe offsets as WAAPI spaces them (missing ones evenly between known ones).
function offsetsOf(kf) {
  const n = kf.length, o = kf.map((k, i) => (k.offset != null ? +k.offset : i === 0 ? 0 : i === n - 1 ? 1 : null));
  for (let i = 1; i < n; i++) if (o[i] == null) {
    let j = i;
    while (o[j] == null) j++;
    for (let k = i; k < j; k++) o[k] = o[i - 1] + ((o[j] - o[i - 1]) * (k - i + 1)) / (j - i + 1);
  }
  return n === 1 ? [0] : o;
}
// Safety net, the other side: when the shows play above a lower strip,
// translate(x, y) keyframes are held at or above lim (the frame's top for
// the floor line). Unreadable keyframes are left alone.
function keepAbove(kf, lim) {
  if (!Array.isArray(kf) || !kf.length || !(lim < Infinity)) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y <= lim + 0.5)) return kf;
  return kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(Math.min(lim, P[i].y))}px)${P[i].rest}` }));
}
// How far scale() keyframes grow a thing's box past where its translate puts
// it, px, above and below (a particle scales about its centre, the default
// transform origin; another origin counts as its far edge): for the largest
// vertical scale over 1. The safety net holds the box that far further in.
function scaleGrow(kf, h, origin) {
  let s = 1;
  for (const k of Array.isArray(kf) ? kf : []) {
    let f = 1;
    for (const m of String((k && k.transform) || "").matchAll(/scale(Y?)\(\s*(-?[\d.]+)\s*(?:,\s*(-?[\d.]+)\s*)?\)/g)) f *= Math.abs(+(m[1] ? m[2] : m[3] != null ? m[3] : m[2]));
    if (Number.isFinite(f)) s = Math.max(s, f);
  }
  return ((s - 1) * h) / (origin ? 1 : 2);
}
// How far an actor's pinned things stick out above its frame, px: inline tops
// of its .fl layer and the visible part of its glows (no layout read), the
// reach of a turning rig (rigReach) or dataset.sfReach, whichever is more.
function headroom(el) {
  let top = 0;
  const walk = (n, y) => {
    for (const c of n.children || []) {
      if (c === el.fr) continue;
      const t = parseFloat(c.style && c.style.top), cy = y + (Number.isFinite(t) ? t : 0);
      if (c.classList && c.classList.contains("glow")) top = Math.min(top, glowTop(c, cy));
      else if (c.localName === "img" || c.localName === "svg" || c.localName === "canvas") top = Math.min(top, cy);
      else walk(c, cy);
    }
  };
  if (el.fl) walk(el.fl, 0);
  for (const c of el.children || []) if (c.classList && c.classList.contains("glow")) top = Math.min(top, glowTop(c, parseFloat(c.style.top) || 0));
  return Math.max(-top, rigReach(el), +(el.dataset && el.dataset.sfReach) || 0);
}
// The top of a glow's visible part, pulse included, from its inline box (top at y).
function glowTop(g, y) {
  const size = parseFloat(g.style && g.style.height) || 0;
  return y + size / 2 - size * GLOW_R * GLOW_PULSE;
}
// How far a turning rig reaches above its actor's frame, px: every picture
// under the actor's .sq layer, turned through the angles of each element
// around it that turns (ShowRun records an element's rotate() keyframes as
// .sfTurn; an inline rotate() is one fixed angle), about its
// transform-origin, as inline styles place them (no layout read). 0 when
// nothing turns.
const TURN_STEP = 5; // degrees between sampled angles of a sweep
function rigReach(el) {
  const W = parseFloat(el.style && el.style.width) || 0, H = parseFloat(el.style && el.style.height) || 0;
  if (!el.sq) return 0;
  const len = (v, size) => {
    const t = String(v == null ? "" : v).trim();
    if (!t) return null;
    const n = parseFloat(t);
    return Number.isFinite(n) ? (t.endsWith("%") ? (n / 100) * size : n) : null;
  };
  const angles = (n) => {
    const a = n.sfTurn || (n.style && /rotate\(/.test(n.style.transform || "") ? turnsOf([{ transform: n.style.transform }]) : null);
    if (!a || !a.length) return null;
    const lo = Math.min(...a), hi = Math.max(...a), out = [lo, hi, ...a];
    for (let x = lo + TURN_STEP; x < hi; x += TURN_STEP) out.push(x);
    return n === el.sq ? [...out, ...out.map((x) => -x)] : out; // the body turns either way round (mirrored)
  };
  const sizeOf = (n) => {
    if (n === el.sq || n === el.fl || n === el.fr) return [W, H];
    const w = len(n.getAttribute && n.getAttribute("width"), W) ?? len(n.style && n.style.width, W) ?? 0;
    const h = len(n.getAttribute && n.getAttribute("height"), H) ?? len(n.style && n.style.height, H) ?? 0;
    return [w, h];
  };
  // anything turning at all?
  let any = false;
  const scan = (n) => { if (angles(n)) any = true; for (const c of n.children || []) if (!any) scan(c); };
  scan(el.sq);
  if (!any) return 0;
  // the pictures: images under .sq (not in a glow), the frame window for its strip
  const pics = [];
  const collect = (n) => {
    for (const c of n.children || []) {
      if (c.classList && c.classList.contains("glow")) continue;
      if (c === el.fr || c.localName === "img" || c.localName === "svg" || c.localName === "canvas") pics.push(c);
      else collect(c);
    }
  };
  collect(el.sq);
  let top = 0;
  for (const pic of pics) {
    const [pw, ph] = sizeOf(pic);
    let pts = [[0, 0], [pw, 0], [0, ph], [pw, ph]];
    for (let n = pic; n && n !== el; n = n.parentElement || n.parentNode) {
      const [w, h] = sizeOf(n), ox = len(n.style && n.style.left, 0) || 0, oy = len(n.style && n.style.top, 0) || 0;
      const a = angles(n);
      if (a) {
        const o = String((n.style && n.style.transformOrigin) || (n === el.sq || n === el.fl || n === el.fr ? "50% 100%" : "50% 50%")).trim().split(/\s+/);
        const cx = len(o[0], w) ?? w / 2, cy = len(o[1] == null ? "50%" : o[1], h) ?? h / 2, next = [];
        for (const deg of a) {
          const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
          for (const [x, y] of pts) next.push([ox + cx + (x - cx) * c - (y - cy) * s, oy + cy + (x - cx) * s + (y - cy) * c]);
        }
        pts = next;
      } else if (n === el.fl && /scaleX\(\s*-1\s*\)/.test((n.style && n.style.transform) || "")) pts = pts.map(([x, y]) => [ox + w - x, oy + y]);
      else if (ox || oy) pts = pts.map(([x, y]) => [ox + x, oy + y]);
      if (pts.length > 4000) { // keep it cheap: the extremes in y matter, keep a spread of points
        pts.sort((p, q) => p[1] - q[1]);
        pts = pts.filter((p, i) => i % Math.ceil(pts.length / 2000) === 0 || i < 8);
      }
    }
    for (const [, y] of pts) top = Math.min(top, y);
  }
  return Math.max(0, Math.ceil(-top));
}
// The rotate() angles of keyframes, degrees (turn, rad, grad read too).
function turnsOf(kf) {
  const out = [];
  for (const k of kf || []) {
    const re = /rotate\(\s*(-?[\d.]+)(deg|turn|rad|grad)?\s*\)/g;
    let m, sum = 0, seen = false;
    while ((m = re.exec((k && k.transform) || ""))) { seen = true; sum += +m[1] * ({ turn: 360, rad: 180 / Math.PI, grad: 0.9 }[m[2]] || 1); }
    if (seen) out.push(sum);
    else if (k && typeof k.transform === "string") out.push(0);
  }
  return out;
}
// A platform (characters, decorations) needs PLATFORM_ROOM px under the line:
// a ~32–40 px character plus a hat or a hop, so the first row is not one; and,
// when the shows play above a lower strip, a top at or above the floor line.
// Fewer than two (one row of cards right under the strip): the cards wholly
// under the line stand in, if there are two (.standIn): a season's
// decorations go on them, lowered into the card where they would reach
// above the line (DECOR, DECOR.forDecor), while characters never get them
// (DECOR.forPass has none: cardPass strolls along the bottom edge, route()
// leaves them out too, gifts fall off the screen). Else none.
const PLATFORM_ROOM = 64;
function platforms(cards) {
  const clear = cards.clear, floor = clear && clear.floor != null ? clear.floor : Infinity;
  const ok = cards.filter((c) => c.top <= floor), p = ok.filter((c) => c.room >= PLATFORM_ROOM), low = ok.filter((c) => c.room >= 0);
  const standIn = p.length < 2 && low.length >= 2;
  return Object.assign(p.length >= 2 ? p : standIn ? low : [], { clear, root: cards.root, standIn });
}

// Card rectangles, measured once: {l, r (clamped), top, left, width, height,
// room (px under the line), el}, .root (the view), .clear (the zone). Walks
// the view's tree through shadow roots with a node cap; never the strip.
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
// Every Skyfolk card of either build (a second weather strip is never a card).
const SKY_TAGS = new Set(Object.values(CHANNELS).flatMap((c) => [c.tag, c.alias]).filter(Boolean));
// The hui-view an element sits in, else the nearest *-view, else the body.
function viewRoot(owner) {
  let root = null;
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) {
    const name = n.localName || "";
    if (name === "hui-view") { root = n; break; }
    if (!root && name.endsWith("-view")) root = n;
  }
  return root || document.body;
}
function perches(owner) {
  try {
    const root = viewRoot(owner);
    const clear = keepClear(owner);
    const found = [], stack = [root];
    for (let seen = 0; stack.length && seen < 6000; seen++) {
      const n = stack.pop();
      if (n === owner || SKY_TAGS.has(n.localName)) continue; // a strip: never a platform or a path
      if (n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch"))) found.push(n);
      if (n.shadowRoot) stack.push(n.shadowRoot);
      for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
    }
    const vw = innerWidth, vh = innerHeight, keys = new Set();
    let r = found.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => {
      const k = [b.left, b.top, b.width, b.height].map(Math.round).join();
      if (keys.has(k)) return false;
      keys.add(k);
      return b.width >= 80 && b.height >= 28 && b.top >= PERCH_TOP && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60;
    });
    // Keep the innermost cards: drop stacks/grids that contain another card.
    r = r.filter(({ b: a }) => !r.some(({ b }) => b !== a && b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1));
    const out = r.slice(0, 80).map(({ el, b }) => ({ l: Math.max(4, b.left), r: Math.min(vw - 4, b.right), top: b.top, left: b.left, width: b.width, height: b.height, room: Math.floor(b.top - clear.y), el }));
    out.root = root;
    out.clear = clear;
    return out;
  } catch (e) {
    return [];
  }
}
const cardsKey = (cards) => cards.map((c) => [c.left, c.top, c.width].map(Math.round).join()).join(";");

// 3–4 legs {x0 → x1 at y}: a top card, then the nearest card with room ahead;
// turning round costs extra. start(card): optional preferred first cards.
// Cards measured with less than PLATFORM_ROOM under the line (stand-ins for
// decorations) are left out.
function route(cards, pad, vw, vh, side = 1, rnd = Math.random, start = null) {
  cards = cards.filter((c) => !(c.room < PLATFORM_ROOM));
  if (cards.length < 2) return null;
  const maxWalk = Math.max(110, Math.min(160, vw * 0.16)); // keeps a pass to ~10 s
  const leg = (c, from, d) => {
    const x0 = Math.min(c.r - pad, Math.max(c.l + pad, from));
    let x1 = d > 0 ? c.r - pad : c.l + pad;
    if (Math.abs(x1 - x0) > maxWalk) x1 = x0 + d * maxWalk;
    return { c, x0, x1, y: c.top - (c.cap ? 2 : 0) };
  };
  // Enter from the given side, on one of the three top-most cards on that side.
  const all = cards.slice().sort((a, b) => Math.round((a.top - b.top) / 8) || side * (a.l - b.l));
  const wanted = start ? all.filter(start) : [], tops = wanted.length ? wanted : all;
  const first = tops[Math.floor(rnd() * Math.min(3, tops.length))];
  const legs = [leg(first, side > 0 ? first.l : first.r, side)], used = new Set([first]), want = 3 + Math.floor(rnd() * 2);
  let d = side;
  while (legs.length < want) {
    const { x1: ex, y: ey } = legs[legs.length - 1];
    let best = null, cost = Infinity;
    for (const dd of [d, -d]) for (const c of cards) {
      if (used.has(c)) continue;
      const l = leg(c, ex + dd * 24, dd), dx = l.x0 - ex, dy = l.y - ey;
      if ((l.x1 - l.x0) * dd < 40 || Math.abs(dx) > Math.max(300, vw * 0.5) || Math.abs(dy) > Math.max(200, vh * 0.45)) continue;
      const k = Math.hypot(dx, dy) + (dd !== d ? 300 : 0);
      if (k < cost) { cost = k; best = l; }
    }
    if (!best) break;
    d = Math.sign(best.x1 - best.x0) || d;
    used.add(best.c);
    legs.push(best);
  }
  return legs.length >= 2 ? legs : null;
}

// ==== core/50-decor.js ====
// ---------------------------------------------------------------- decorations on cards
// DECOR: what sits ON the cards and stays put (one fixed overlay), the card
// measurement shared with the shows, and the scrolling rule: fade out on the
// first scroll (150 ms, no layout reads), re-measure and redraw 280 ms after
// the last; same on resize, ResizeObserver, a 4 s move check, tab return and
// dialog close (dev/DEVELOPER.md, "The scrolling rule"). Listeners exist only
// while a decoration does. DECOR.add(spec) / run.decorate(spec); the spec's
// fields: dev/SEASONS.md, "Decorations on the cards". A season's box above
// the keep-clear zone is not drawn; spec.all (snow caps): every card, no line.
// The weather's two clients, no show needed: snow caps (below) and puddles
// (core/55-puddles.js; spec.under: the lowest group, drawn last, leaving out
// spots other boxes cover). spec.weather: data-sf-weather, the weather's.
const DECOR_ID = NAMES.decor;
const DECOR_CSS = `#${DECOR_ID}{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden;contain:strict}
#${DECOR_ID} .dg,#${DECOR_ID} .db{position:absolute}
#${DECOR_ID} .dg{inset:0}
#${DECOR_ID} svg{position:absolute;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 1px rgba(90,110,140,.35))}
#${DECOR_ID} .db>img{position:absolute;left:0;top:0;display:block;transform-origin:50% 100%}
#${DECOR_ID} img{max-width:none;image-rendering:crisp-edges;image-rendering:pixelated}
#${DECOR_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
#${DECOR_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}`;

// A decoration's box on a card → { x, y, w, h }, or null (no room, above
// the line y, or reaching under the edge `under` by more than KEEP_GAP when
// the shows play above a lower strip). lower: a box reaching above the
// line is lowered to it (into the card) instead (stand-ins, platforms()).
function zoneBox(spec, c, y, under, lower = false) {
  let z = zoneBox0(spec, c);
  if (z && lower && y != null && z.y < y) z = { ...z, y };
  return z && ((y != null && z.y < y) || (under != null && z.y + z.h > under + KEEP_GAP)) ? null : z;
}
function zoneBox0(spec, c) {
  const inset = spec.inset != null ? spec.inset : 3, sink = spec.sink != null ? spec.sink : 3, h = spec.h;
  const top = Math.round(c.top) + sink - h;
  switch (spec.zone || "top") {
    case "top": return { x: Math.round(c.left + inset), y: top, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
    case "bottom": return { x: Math.round(c.left + inset), y: Math.round(c.top + (c.height || 0)) - sink, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
  }
  const w = spec.w;
  if (c.width < w + 2 * inset) return null;
  const x = spec.zone === "top-left" ? c.left + inset : spec.zone === "top-right" ? c.left + c.width - inset - w
    : Math.min(c.left + c.width - inset - w, Math.max(c.left + inset, c.left + c.width * (spec.at != null ? spec.at : 0.5) - w / 2));
  return { x: Math.round(x), y: top, w, h };
}

const DECOR = {
  on: false,
  owner: null,
  el: null,
  cards: [], // platforms() (or their stand-ins: .standIn)
  all: [], // every card (at least two, else none)
  clear: null,
  key: "",
  state: "off", // shown | faded (scrolling, a dialog, re-measuring)
  dialog: false,
  list: [], // registered decorations, drawing order
  _off: [],
  // The card instance decorations belong to now, or null.
  wantedOwner() {
    const o = SHOW.owner();
    return !o || !o._sc || document.hidden || SHOW.reduced() ? null : o;
  },
  // Called on every state update and every 4 s; cheap unless something
  // changes (run.due() asks the calendar once per new date).
  sync(grow = true) {
    const o = this.wantedOwner();
    if (this.on && o !== this.owner) this.stop(!o);
    if (!o) return;
    for (const d of this.list.slice()) if (d.run && (d.run.dead || d.run.owner !== o)) this.remove(d, false);
    else if (!d.leaving && ((d.run && !d.run.due()) || (d.keep && !safely(d.keep)))) this.retire(d);
    const caps = CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
    PUDDLES.ask(o);
    const st = PUDDLES.state(o), pud = PUDDLES.wanted(o, st), P = PUDDLES.deco;
    if (pud && !P) PUDDLES.deco = this.add(PUDDLES.spec(), grow, o);
    else if (!pud && P) this.remove(P, true);
    else if (pud && P.key !== st.key && this.on && this.state === "shown") {
      this.redraw(P); // a step down, ice, another palette, rain starting or stopping: a soft dip
      P.g.animate([{ opacity: 0.4, offset: 0 }], { duration: 600, easing: "ease-out" });
    }
  },
  // Register (and draw if shown) → spec + { boxes: Map(card el → box), dead }.
  add(spec, grow = true, owner = this.wantedOwner()) {
    const d = Object.assign(spec, { boxes: new Map(), drawn: false, dead: false, data: spec.data || {} });
    if (!owner || (this.on && owner !== this.owner)) { d.dead = true; return d; }
    d.g = document.createElement("div");
    d.g.className = "dg";
    d.g.dataset.sfDecor = spec.id || "";
    if (spec.weather) d.g.dataset.sfWeather = "";
    if (spec.under) this.list.unshift(d);
    else this.list.push(d);
    if (!this.on) this.start(owner, grow);
    else {
      this.el.insertBefore(d.g, spec.under ? this.el.querySelector(".dg") : null);
      if (this.state === "shown") this.draw(d, grow);
      if (!spec.under) this.reflow(); // the spots under it are taken
    }
    return d;
  },
  // Take a decoration away now (fade: a 400 ms fade of its group).
  remove(d, fade) {
    const i = this.list.indexOf(d);
    if (i < 0) return;
    this.list.splice(i, 1);
    d.dead = true;
    if (CAPS.deco === d) CAPS.deco = null;
    if (PUDDLES.deco === d) PUDDLES.deco = null;
    if (d.gone) safely(() => d.gone(d));
    if (!this.list.length) return this.stop(fade);
    if (fade) d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => d.g.remove(), () => d.g.remove());
    else d.g.remove();
    this.reflow(); // the spots it covered are free
  },
  // Play its leave() (default: a fade), then remove it. Resolves when done;
  // a decoration already leaving: when that leave is done (d.leaving).
  retire(d) {
    if (d.leaving) return d.leaving;
    if (d.dead) return Promise.resolve();
    return (d.leaving = (async () => {
      try {
        const p = d.leave && this.state === "shown" ? d.leave(d.g) : d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
        await Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
      } finally {
        this.remove(d, false);
      }
    })());
  },
  // Every decoration of a show run (run.kill: at once; run.finish: retire).
  ofRun(run) { return this.list.filter((d) => d.run === run); },
  start(o, grow) {
    this.on = true;
    this.owner = o;
    this.dialog = DIALOG.open;
    const el = (this.el = document.createElement("div"));
    el.id = DECOR_ID;
    el.innerHTML = `<style>${DECOR_CSS}</style>`;
    for (const d of this.list) el.appendChild(d.g);
    document.body.appendChild(el);
    const moved = () => this.moved();
    const add = (t, type) => {
      t.addEventListener(type, moved, { passive: true });
      this._off.push(() => t.removeEventListener(type, moved, { passive: true }));
    };
    ancestors(o).forEach((n) => add(n, "scroll"));
    add(window, "scroll");
    add(window, "resize");
    this._ro = new ResizeObserver(() => {
      if (this._roSkip) this._roSkip = false; // the first call just reports the observed sizes
      else { clearTimeout(this._c); this._c = setTimeout(() => this.check(), 200); }
    });
    // cards that move without resizing (only weather decor: every 12 s, 32 s while it draws nothing); a date that changes
    let tick = 0;
    const iv = setInterval(() => {
      this.sync(false);
      const w = this.list.every((d) => d.weather);
      if (!w || ++tick % (this.list.some((d) => d.boxes.size) ? 3 : 8) === 0) this.check();
    }, 4000);
    this._off.push(() => { clearInterval(iv); this._ro.disconnect(); clearTimeout(this._q); clearTimeout(this._c); });
    if (this.dialog) { this.state = "faded"; el.style.opacity = "0"; }
    else this.build(grow);
  },
  stop(fade) {
    if (!this.on) return;
    this._off.forEach((f) => f());
    this._off = [];
    const el = this.el, list = this.list;
    Object.assign(this, { on: false, owner: null, el: null, cards: [], all: [], clear: null, key: "", state: "off", list: [] });
    CAPS.deco = null;
    PUDDLES.deco = null;
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
    if (!to) for (const i of this.el.querySelectorAll(".rp img")) i.getAnimations().forEach((a) => a.pause()); // the next build redraws them
  },
  // Scroll or resize: fade out at once, re-measure when quiet. No layout reads here.
  moved() {
    if (this.state === "shown") { this.fade(0, 150); this.state = "faded"; }
    clearTimeout(this._q);
    this._q = setTimeout(() => this.settle(), 280);
  },
  settle() {
    if (!this.on || this.dialog) return;
    this.build(false);
    this.fade(1, 200);
  },
  // Card geometry may have changed without a scroll: fade out/in if it did.
  check() {
    if (!this.on || this.state !== "shown") return;
    if (cardsKey(perches(this.owner)) !== this.key) this.moved();
  },
  onDialog(open) {
    this.dialog = open;
    if (!this.on) return;
    clearTimeout(this._q);
    if (open) { if (this.state === "shown") this.fade(0, 150); this.state = "faded"; }
    else this._q = setTimeout(() => this.settle(), 200);
  },
  // A show pass shares the measurement (rebuilt if something moved, so
  // decorations and routes agree) → the platforms, for characters: never
  // the stand-ins of one row right under the strip (none then).
  forPass(owner) {
    const p = this.forDecor(owner);
    return p.standIn ? Object.assign([], { clear: p.clear, root: p.root, standIn: false }) : p;
  },
  // The same for a show's decorations: the platforms, else their stand-ins
  // (.standIn; DECOR lowers a box onto the card where it would reach above
  // the line), as DECOR.cards and a decoration's pick have them.
  forDecor(owner) {
    if (!this.on || this.state !== "shown" || owner !== this.owner) return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false, cards);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // Redraw all from a fresh measurement (grow: first-draw build-up).
  build(grow, cards = perches(this.owner)) {
    this.key = cardsKey(cards);
    this.all = cards.length >= 2 ? cards : [];
    this.cards = platforms(cards);
    this.clear = cards.clear || null;
    this.state = "shown";
    this._roSkip = true;
    this._ro.disconnect();
    if (cards.root) this._ro.observe(cards.root);
    cards.forEach((c) => this._ro.observe(c.el));
    // the lowest (spec.under) last: it needs the other boxes of this measurement
    for (const d of this.list) if (!d.under) this.draw(d, grow);
    for (const d of this.list) if (d.under) this.draw(d, grow);
  },
  // Draw one decoration on the current measurement (its old boxes go).
  draw(d, grow) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn;
    d.drawn = true;
    // A season's: the platforms, else their stand-ins (boxes lowered under
    // the line), else every card (only what fits in the room the zone leaves).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, z0 = this.clear && !d.all ? this.clear : null;
    const y = z0 ? z0.y : null, under = z0 && z0.under < Infinity ? z0.under : null, lower = !d.all && !!this.cards.standIn;
    cards.forEach((c, i) => {
      const z = zoneBox(d, c, y, under, lower);
      if (!z) return;
      const el = document.createElement("div");
      el.className = "db";
      el.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
      d.g.appendChild(el);
      const box = { el, card: c, ...z, i, first, ctx, data: d.data };
      d.draw(box);
      d.boxes.set(c.el, box);
      if (grow && first && d.grow) d.grow(box);
    });
  },
  // Redraw one decoration in place (e.g. after its data changed).
  redraw(d) {
    if (d.dead || !this.on || this.state !== "shown") return;
    const at = (x) => [...x.boxes.values()].map((b) => [b.x, b.y, b.w, b.h]).join(";"), was = at(d);
    this.draw(d, false);
    if (!d.under && was !== at(d)) this.reflow(); // its boxes moved: the puddles under them too
  },
  // Redraw the puddles under a change of what covers them: out and back in softly, no pop.
  reflow() {
    const P = PUDDLES.deco;
    if (!P || P.dead || P.soft) return;
    P.soft = true;
    const done = () => {
      P.soft = false;
      if (P.dead) return;
      this.redraw(P);
      P.g.getAnimations().forEach((a) => a.cancel());
      P.g.animate([{ opacity: 0, offset: 0 }], { duration: 500, easing: "ease-out" });
    };
    P.g.animate([{ opacity: 0 }], { duration: 300, fill: "forwards" }).finished.then(done, done);
  },
};
function safely(fn) {
  try { return fn(); } catch (e) { return undefined; }
}

// ---------------------------------------------------------------- snow caps
// Snow on every card's top edge while it snows and the season wants it.
const CAP_H = 13;
let capSeq = 0;

// Deterministic snow outline for a cap of width W: thickness (px) at x.
function capShape(W, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const bumps = [];
  for (let x = rnd() * 16; x < W; x += 12 + rnd() * 22) bumps.push([x, 1 + rnd() * 3.6, 5 + rnd() * 9]);
  return (x) => {
    let t = 4.6;
    for (const [c, a, r] of bumps) {
      const q = Math.abs(x - c) / r;
      if (q < 1) t += (a * (1 + Math.cos(Math.PI * q))) / 2;
    }
    return Math.min(CAP_H - 1, t) * (0.3 + 0.7 * Math.min(1, Math.min(x, W - x) / 12));
  };
}

const CAPS = {
  deco: null,
  wanted(o) {
    const b = seasonFor(o);
    return !!(b && b.season.caps(seasonCtx(o)));
  },
  spec() {
    return {
      id: "snow-caps", zone: "top", inset: 3, sink: 3, h: CAP_H, all: true, weather: true,
      draw(box) {
        const c = box.card, W = box.w;
        const shape = capShape(W, Math.round(c.left) * 7919 + Math.round(c.width) * 104729);
        let d = `M0 ${CAP_H}`;
        for (let px = 0; px < W; px += 3) d += `L${px} ${(CAP_H - shape(px)).toFixed(1)}`;
        d += `L${W} ${(CAP_H - shape(W)).toFixed(1)}L${W} ${CAP_H}Z`;
        const id = `${NAMES.capMask}${++capSeq}`;
        box.el.innerHTML = `<svg width="${W}" height="${CAP_H}">`
          + `<mask id="${id}" maskUnits="userSpaceOnUse"><rect x="-2" y="-2" width="${W + 4}" height="${CAP_H + 4}" fill="#fff"/><g></g></mask>`
          + `<path d="${d}" fill="#fff" stroke="rgba(120,145,180,.7)" stroke-width=".9" mask="url(#${id})"/></svg>`;
        const svg = box.el.firstChild;
        c.cap = { svg, dents: svg.querySelector("g"), shape, x: box.x, W };
      },
      grow(box) {
        box.el.firstChild.animate([{ transform: "scaleY(0)", opacity: 0 }, { transform: "scaleY(1)", opacity: 1 }], { duration: 2600, delay: box.i * 90, easing: "ease-out", fill: "backwards" });
      },
      gone() { for (const c of DECOR.all) delete c.cap; },
    };
  },
  // A footprint seen from the side: a notch in the top of the snow at x (viewport px).
  dent(c, x) {
    const k = c.cap;
    if (!k || !k.svg.isConnected || DECOR.state !== "shown") return;
    const lx = x - k.x;
    if (lx < 3 || lx > k.W - 3) return;
    k.dents.insertAdjacentHTML("beforeend", `<ellipse cx="${lx.toFixed(1)}" cy="${(CAP_H - k.shape(lx)).toFixed(1)}" rx="2.8" ry="2.6" fill="#000"/>`);
  },
};

// HA dialogs: hass-more-info (with an entity) and show-dialog open one;
// dialog-closed, more-info without entity or popstate close it (HA 2026.11
// closes more-info through history.back()).
const DIALOG = { open: false };
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    DIALOG.open = type === "show-dialog" || (type === "hass-more-info" && !!(e.detail && e.detail.entityId));
    DECOR.onDialog(DIALOG.open);
  });
}

// ==== core/55-puddles.js ====
// ---------------------------------------------------------------- puddles after rain
// The weather's second client of DECOR, no show needed (docs/DECISIONS.md,
// "Puddles after rain"). A log per weather entity of change points
// { t, r (rain weight), k (drying rate) }, fed by the owner card's state
// updates and once per page load by the entity's last 4 hours of history
// (the card's one request to Home Assistant: never waited for or repeated).
const PUD = { WINDOW: 4 * 3600000, FILL: 12, GAP: 30 * 60000, TIMEOUT: 10000, H: 8, MAX_RIPPLES: 60, WIND: 8 };
const PUD_RAIN = { rainy: 1, "snowy-rainy": 1, pouring: 2, hail: 2, "lightning-rainy": 2 };
// Levels dried per hour: 1, more when warm, hot or windy (at most 3); 1 in fog and snow.
function pudRate(sc) {
  const s = sc || {}, fam = SF.FAMILY[s.condition];
  if (fam === "fog" || fam === "snow") return 1;
  const k = (s.band === "hot" ? 2 : s.band === "warm" ? 1.5 : 1) * (s.condition === "windy" || s.condition === "windy-variant" || s.windMs >= PUD.WIND ? 1.5 : 1);
  return Math.min(3, k);
}
// The log up to now → { w (0–4), level, last (end of the last rain) }.
function pudReplay(points, now) {
  let w = 0, last = -Infinity;
  points.forEach((p, i) => {
    const end = Math.min(now, i + 1 < points.length ? points[i + 1].t : now), h = Math.max(0, end - p.t) / 3600000;
    if (p.r) { w = Math.min(4, w + PUD.FILL * p.r * h); last = end; } else w = Math.max(0, w - p.k * h);
  });
  const tail = points[points.length - 1];
  if (tail && tail.r) w = Math.max(w, 0.01); // rain that started this instant shows
  if (now - last >= PUD.WINDOW) w = 0; // nothing once the last rain is 4 hours old
  return { w, level: Math.max(0, Math.ceil(w - 1e-9)), last };
}
// A history list ([{ s, lu, lc? }], seconds) → points from start until `until` (ms); never throws.
function pudFromHistory(list, start, until, k) {
  if (!Array.isArray(list)) return [];
  const pts = [], out = [];
  for (const e of list) {
    const s = e && typeof e === "object" ? Number(e.lc != null ? e.lc : e.lu) : NaN;
    if (typeof (e && e.s) !== "string" || !Number.isFinite(s)) continue;
    const t = Math.min(until, Math.max(start, s * 1000));
    if (t < until) pts.push({ t, r: PUD_RAIN[e.s] || 0, k });
  }
  pts.sort((a, b) => a.t - b.t);
  for (const p of pts) {
    if (out.length && out[out.length - 1].t === p.t) out.pop(); // the later state at the same moment
    if (!out.length || out[out.length - 1].r !== p.r) out.push(p);
  }
  return out;
}
// A log as of now: time since the last update beyond PUD.GAP counts as dry.
function pudSeen(L, now) {
  const P = L.points, z = P[P.length - 1];
  return z && L.seen != null && now - L.seen > PUD.GAP ? [...P, { t: L.seen, r: 0, k: z.k }] : P;
}
const pudW = (stage) => PUD_FRAMES.water[stage][0].length * 2;
// A card's puddles: 1–3 slots inside the corners (12 px), one always taken,
// others at 45 %; rank 3/2/1 at 30/40/30 %, smaller in narrow slots.
// → [{ at (centre, px from the box's left), rank, slot }]
function pudLayout(width, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const W = Math.max(0, width - 24), n = Math.min(3, Math.max(1, Math.floor(W / 110))), S = W / n, sure = Math.floor(rnd() * n), out = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(), b = rnd(), c = rnd();
    if (i !== sure && a >= 0.45) continue;
    const rank = S < 50 ? 1 : Math.min(S < 70 ? 2 : 3, b < 0.3 ? 3 : b < 0.7 ? 2 : 1), w = pudW(rank);
    out.push({ at: Math.round(Math.min((i + 1) * S - w / 2, Math.max(i * S + w / 2, i * S + S * (0.25 + 0.5 * c)))), rank, slot: i });
  }
  return out;
}
// A puddle's stage at a level: 3 large … 0 damp mark, -1 none.
const pudStage = (rank, level) => Math.max(-1, rank - (4 - level));
// A forced level (preview `puddles`): true 4, false 0, a number clamped; else null.
function pudForced(v) {
  const n = v === true ? 4 : v === false ? 0 : v == null || v === "" ? NaN : Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(4, Math.max(0, n)) : null;
}
// Each card element's own layout seed (memory only).
const PUD_SEEDS = new WeakMap();
let pudSeq = 0;
function pudSeed(el) {
  if (!PUD_SEEDS.has(el)) PUD_SEEDS.set(el, (Math.imul(++pudSeq, 2654435761) ^ 0x5bd1e995) >>> 0);
  return PUD_SEEDS.get(el);
}
const pudHit = (a0, a1, b0, b1) => Math.min(a1, b1) - Math.max(a0, b0) >= 2;

const PUDDLES = {
  deco: null,
  asked: 0, // when the history request was sent (0: not yet)
  logs: new Map(), // entity → { points, seen (last update) }; the last two entities
  ripples: 0,
  cur: null, // the state the current draw uses
  log(id) {
    let L = this.logs.get(id);
    if (!L) this.logs.set(id, (L = { points: [], seen: null }));
    for (const k of this.logs.keys()) if (this.logs.size > 2 && k !== id) this.logs.delete(k);
    return L;
  },
  // The owner card's real weather into its entity's log (also in a hidden tab).
  note(c, now = Date.now()) {
    const id = c._entity, st = c === SHOW.owner() && c._hass && c._hass.states && id && c._hass.states[id];
    if (!st) return;
    const L = this.log(id), P = L.points, r = PUD_RAIN[st.state] || 0, k = pudRate({ ...c._sc, condition: st.state });
    let z = P[P.length - 1];
    if (z && L.seen != null && now - L.seen > PUD.GAP) P.push((z = { t: L.seen, r: 0, k: z.k })); // unseen: dry
    if (!z || r !== z.r || k !== z.k) P.push({ t: now, r, k });
    L.seen = now;
    while (P.length > 1 && P[1].t < now - PUD.WINDOW) P.shift();
  },
  // The one history request (docs/DECISIONS.md, "the host stays idle").
  ask(o, now = Date.now()) {
    if (this.asked || o._config.puddles === false) return;
    const h = o._hass, id = o._entity, ws = h && h.callWS;
    if (typeof ws !== "function" || !id || !h.states || !h.states[id]) return;
    this.asked = now;
    let late = false, p;
    try {
      p = Promise.resolve(ws.call(h, { type: "history/history_during_period", start_time: new Date(now - PUD.WINDOW).toISOString(), entity_ids: [id], include_start_time_state: true, significant_changes_only: true, minimal_response: true, no_attributes: true }));
    } catch (e) { return; }
    const timer = setTimeout(() => { late = true; }, PUD.TIMEOUT);
    p.then((res) => { clearTimeout(timer); if (!late) { this.take(res, id); DECOR.sync(); } }, () => clearTimeout(timer)).catch(() => {});
  },
  // The answer is the truth up to the moment it was asked for; the live log goes on from there.
  take(res, id) {
    const a = this.asked, o = SHOW.owner();
    const hist = pudFromHistory(res && typeof res === "object" ? res[id] : null, a - PUD.WINDOW, a, pudRate(o && o._sc));
    if (!hist.length) return;
    const L = this.log(id);
    L.points = [...hist, ...L.points.filter((p) => p.t >= a)];
    L.seen = Math.max(L.seen || 0, a);
  },
  // What to draw for the owner → { level, rain (weight), ice, pal, fog, key }.
  state(o, now = Date.now()) {
    const ov = o._overrides() || {}, sc = o._sc || {}, rain = PUD_RAIN[sc.condition] || 0, f = pudForced(ov.puddles), L = this.logs.get(o._entity);
    const level = f != null ? f : ov.condition ? (rain ? 4 : 0) : L ? pudReplay(pudSeen(L, now), now).level : 0;
    const ice = sc.band === "freezing", pal = sc.phase === "night" ? "night" : sc.phase === "dawn" || sc.phase === "dusk" ? "low" : "day", fog = SF.FAMILY[sc.condition] === "fog";
    return { level, rain, ice, pal, fog, key: [level, rain, ice, pal, fog].join() };
  },
  wanted(o, st = this.state(o)) {
    return o._config.puddles !== false && st.level > 0;
  },
  // Another decoration's box over this spot of the card top.
  covered(el, x0, x1, y0, y1) {
    return DECOR.list.some((d) => { const b = !d.under && !d.dead && d.boxes.get(el); return b && pudHit(x0, x1, b.x, b.x + b.w) && pudHit(y0, y1, b.y, b.y + b.h); });
  },
  spec() {
    return {
      id: "rain-puddles", zone: "top", inset: 12, sink: 2, h: PUD.H, all: true, weather: true, under: true,
      pick(cards, d) {
        const st = (PUDDLES.cur = PUDDLES.state(DECOR.owner)), s = DECOR.clear && DECOR.clear.strip;
        PUDDLES.ripples = 0;
        d.key = st.key;
        for (const c of DECOR.all) delete c.puddles;
        // room under the line, and never on the strip (a strip lower down, cards right under it)
        return cards.filter((c) => c.room >= PUD.H && !(s && c.top - 6 < s.bottom + KEEP_GAP && c.top + 2 > s.top && c.left + 12 < s.right && c.left + c.width - 12 > s.left));
      },
      draw(box) {
        const c = box.card, st = PUDDLES.cur, sp = pudArt[st.pal](), set = st.ice ? "i" : "w", list = [], wet = [];
        let s = pudSeed(c.el) ^ 0x2545f491, html = "";
        const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (const { at, rank } of pudLayout(c.width, pudSeed(c.el))) {
          const stage = pudStage(rank, st.level);
          if (stage < 0) continue;
          const a = sp[set + stage], x = Math.round(at - a.w / 2), y = PUD.H - a.h, X0 = box.x + x;
          if (PUDDLES.covered(c.el, X0, X0 + a.w, box.y, box.y + PUD.H)) continue;
          html += imgHtml(a, x, y, { cls: "pd", attrs: `data-stage="${stage}"${st.ice ? " data-ice" : ""}` });
          if (!st.ice && stage) wet.push({ x0: X0, x1: X0 + a.w }); // a footstep splashes here
          // drops on large and medium puddles while it rains (not on ice)
          if (st.rain && !st.ice && stage >= 2) for (const rx of stage === 3 ? [4, 12] : [4]) {
            if (PUDDLES.ripples >= PUD.MAX_RIPPLES) break;
            PUDDLES.ripples++;
            html += frameHtml(sp.ripple, 7, x + rx * 2, y - 2, { cls: "rp" });
            list.push({ ms: (1600 + rnd() * 1600) * (st.rain > 1 ? 0.6 : 1), phase: rnd() });
          }
        }
        if (wet.length) c.puddles = wet;
        box.el.innerHTML = html;
        box.el.style.opacity = st.fog ? "0.8" : "";
        box.el.querySelectorAll(".rp img").forEach((img, i) => {
          const { ms, phase } = list[i];
          img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-8 * sp.ripple.w}px)` }], { duration: ms, delay: -phase * ms, easing: "steps(8)", iterations: Infinity });
        });
      },
      grow(box) {
        box.el.animate([{ opacity: 0, offset: 0 }], { duration: 1200, delay: Math.min(1500, box.i * 60), easing: "ease-out", fill: "backwards" });
      },
      gone() { for (const c of DECOR.all) delete c.puddles; },
    };
  },
  // A footstep at x on card c: a tiny splash in a liquid puddle.
  splash(run, c, x) {
    const d = this.deco;
    if (c.puddles && d && !d.dead && this.cur && DECOR.state === "shown" && c.puddles.some((q) => x >= q.x0 && x <= q.x1)) puff(run, x, c.top, { n: 3, spread: 8, colour: PUD_PAL[this.cur.pal].p, ms: 380 });
  },
};

// ==== core/60-show.js ====
// ---------------------------------------------------------------- show runs
const SHOW_CSS = `
#${SHOW_ID}{position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden;contain:strict}
#${SHOW_ID} .a{position:absolute;left:0;top:0;will-change:transform}
#${SHOW_ID} .sq,#${SHOW_ID} .fl,#${SHOW_ID} .fr{position:absolute;inset:0;transform-origin:50% 100%}
#${SHOW_ID} .fr{overflow:hidden}
#${SHOW_ID} img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated}
#${SHOW_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
#${SHOW_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}
`;

// One active window of a season (dev/SEASONS.md, "The run"). kill() ends it
// at once; halt() only ends a card pass.
class ShowRun {
  constructor(owner, pick) {
    this.owner = owner;
    this.pick = pick || null;
    this.day = DAY.of(owner._date()); // the effective date the beat is for (see due)
    this.endsAt = Infinity;
    this.dead = this.halted = false;
    this.cur = null;
    this._a = new Set();
    this._w = new Set();
    this.stage = document.createElement("div");
    this.stage.id = SHOW_ID;
    this.stage.innerHTML = `<style>${SHOW_CSS}</style>`;
    document.body.appendChild(this.stage);
    keepClear(owner);
  }
  // A sprite: .a moves, .sq squashes, .fl mirrors, .fr shows one frame.
  // name: data-sf-actor (the self-test and conformance tests look for it).
  actor(sp, name) {
    const el = document.createElement("div");
    el.className = "a";
    if (name) el.dataset.sfActor = name;
    el.style.cssText = `width:${sp.w}px;height:${sp.h}px;transform:translate(-999px,-999px)`;
    el.innerHTML = `<div class="sq"><div class="fl"><div class="fr"><img class="st" alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}"></div></div></div>`;
    el.sq = el.firstChild;
    el.fl = el.sq.firstChild;
    el.fr = el.fl.firstChild;
    this.stage.appendChild(el);
    return el;
  }
  // Pin a sprite: a strip on the body's frame grid, or a picture at x, y.
  wear(el, sp, x, y, look) {
    const img = document.createElement("img");
    img.alt = "";
    img.dataset.look = look || "";
    img.src = sp.url;
    img.width = sp.w * sp.n;
    img.height = sp.h;
    if (x == null) { img.className = "st"; el.fr.appendChild(img); }
    else { img.style.cssText = `left:${x}px;top:${y}px`; el.fl.appendChild(img); }
    return img;
  }
  // A lantern glow centred at x, y, behind the sprite.
  glow(parent, size, x, y) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    parent.insertBefore(g, parent.firstChild);
    return g;
  }
  // A non-fixed actor's keyframes stay out of the keep-clear zone (keepBelow,
  // and keepAbove when the shows play above a lower strip); so do the show's
  // own things on its overlay (particles, notes, bubbles) moved by
  // translate(px, px), a scale() over 1 included (scaleGrow: a flash that
  // grows about its centre stays clear as a whole). Something under an actor that turns (rotate()
  // keyframes): its angles are recorded and the actor's reach
  // (data-sf-reach) raised to what the rig can reach (rigReach), so routes
  // and the safety net allow for it. Another element animated in vw/vh is
  // fixed to the screen (data-sf-fixed) for the checks.
  clear(el, kf) {
    if (!el || !el.classList || !Array.isArray(kf)) return kf;
    if (!el.classList.contains("a")) {
      const a = el.closest && el.closest(".a");
      if (a) {
        if (a.parentNode === this.stage && kf.some((k) => k && /rotate\(/.test(k.transform || ""))) {
          // a wobble (a slip, a shiver) that reaches no more than KEEP_TOL px
          // higher is no rig: its reach is not raised, so jumps keep their shape
          const before = headroom(a), old = el.sfTurn;
          el.sfTurn = turnsOf(kf);
          let reach = rigReach(a);
          if (reach <= before + KEEP_TOL) { if (old) el.sfTurn = old; else delete el.sfTurn; reach = before; }
          a.dataset.sfReach = String(Math.max(+a.dataset.sfReach || 0, reach));
        }
        return kf;
      }
      if ("sfFixed" in el.dataset) return kf;
      if (kf.some((k) => k && /v[wh]\b/.test(k.transform || ""))) { if (!("sfTied" in el.dataset)) el.dataset.sfFixed = ""; return kf; }
      if (el.parentNode !== this.stage) return kf; // a decoration's own: DECOR placed it
      const h = parseFloat(el.style.height) || +el.height || 0, g = scaleGrow(kf, h, el.style.transformOrigin);
      return keepAbove(keepBelow(kf, KEEP.y + g, h), KEEP.floor - h - g);
    }
    if ("sfFixed" in el.dataset) return kf;
    const h = parseFloat(el.style.height) || 0;
    return keepAbove(keepBelow(kf, KEEP.y + headroom(el), h), KEEP.floor - h + 2); // feet sink 2 px into a card top
  }
  // Animate transform/opacity; resolves true when finished, false if cancelled.
  move(el, kf, ms, easing = "linear") {
    return new Promise((res) => {
      if (this.dead) return res(false);
      kf = this.clear(el, kf);
      const a = el.animate(kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
      this._a.add(a);
      this.cur = a;
      a.oncancel = () => { this._a.delete(a); if (this.cur === a) this.cur = null; res(false); };
      a.onfinish = () => { Object.assign(el.style, kf[kf.length - 1]); res(true); a.cancel(); };
    });
  }
  // A one-off effect nobody waits for. A thing not placed by itself (no
  // inline transform: a particle) holds its first keyframe while it waits
  // for a delay, instead of showing at the top-left corner of the screen.
  fx(el, kf, opts) {
    if (opts && typeof opts === "object" && opts.delay > 0 && opts.fill === "forwards" && el.classList && !el.classList.contains("a") && !el.style.transform) opts = { ...opts, fill: "both" };
    const a = el.animate(this.clear(el, kf), opts);
    this._a.add(a);
    a.onfinish = a.oncancel = () => this._a.delete(a);
    return a;
  }
  loop(img, w, ms, n = 2, from = 0) {
    const a = img.animate([{ transform: `translateX(${-from * w}px)` }, { transform: `translateX(${-(from + n) * w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity });
    this._a.add(a);
    a.oncancel = () => this._a.delete(a);
    return a;
  }
  sleep(ms) {
    return new Promise((res) => {
      if (this.dead) return res(false);
      const t = setTimeout(() => { this._w.delete(done); res(!this.dead); }, ms);
      const done = () => { clearTimeout(t); res(false); };
      this._w.add(done);
    });
  }
  later(ms, fn) {
    const t = setTimeout(() => { this._w.delete(done); if (!this.dead) fn(); }, ms);
    const done = () => clearTimeout(t);
    this._w.add(done);
  }
  // A scroll, resize or dialog ends a card pass (.tied) and fades run.gifts;
  // calm(): quiet for 280 ms and no dialog, needed to start a card pass.
  watch() {
    this.quietAt = performance.now() + 280; // scrolling may already be going on

    this.gifts = new Set();
    this.giftGen = 0;
    const moved = () => {
      this.quietAt = performance.now() + 280;
      this.halt();
      this.dropGifts();
    };
    const add = (t, type, fn) => {
      t.addEventListener(type, fn, { passive: true });
      this._w.add(() => t.removeEventListener(type, fn, { passive: true }));
    };
    ancestors(this.owner).forEach((n) => add(n, "scroll", moved));
    add(window, "scroll", moved);
    add(window, "resize", moved);
    const dialog = () => { if (DIALOG.open) moved(); }; // DIALOG's own listener runs first
    for (const type of ["hass-more-info", "show-dialog", "popstate"]) add(window, type, type === "popstate" ? moved : dialog);
  }
  calm() {
    return performance.now() >= this.quietAt && !DIALOG.open;
  }
  // Wait up to max ms for calm(); false if it did not come (or the run ended).
  async settle(max) {
    const until = performance.now() + max;
    while (!this.dead && !this.calm()) {
      if (performance.now() > until || !(await this.sleep(100))) return false;
    }
    return !this.dead;
  }
  // Fade things on cards now; cancel pending drops.
  dropGifts() {
    this.giftGen++;
    for (const g of this.gifts) this.vanish(g, 150);
  }
  vanish(g, ms) {
    if (!this.gifts.delete(g)) return;
    this.fx(g.el, [{ opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => g.el.remove(), () => g.el.remove());
  }
  // End the card pass now (only while one is running, or followers hold the
  // run card-tied (.holds, followTrail): never a flyby).
  halt() {
    if (!(this.tied || this.holds > 0) || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  }
  // Is this window's show still due on the effective date (one of the shows
  // due, whoever's turn it is)? Only a move of
  // the date (solar midnight, a new preview date) to one where the show is
  // not due makes it false; a change of weather or of the seasons: switches
  // does not (the sequence in progress finishes, then the window ends:
  // SHOW.still). A forced window always is. Its decorations leave as soon as
  // it is not (DECOR.sync), and run.decorate() adds none. Cheap: the calendar
  // is asked once per new date.
  due() {
    if (this.forced || !this.pick) return true;
    const n = DAY.of(this.owner._date());
    if (n === this.day) return true;
    if (this._dueOn !== n) {
      this._dueOn = n;
      this._dueOk = !!dueOwn(this.owner, this.pick.id);
    }
    return this._dueOk;
  }
  // The season context now (weather, time of day, the beat).
  ctx() {
    return beatCtx(this.owner, this.pick);
  }
  left() {
    return Math.max(0, this.endsAt - Date.now());
  }
  // A DECOR decoration for this window (retired when it ends). None (a dead
  // one) once the show is no longer due on the date (due()).
  decorate(spec) {
    const o = DECOR.wantedOwner();
    return DECOR.add({ ...spec, run: this }, true, !this.dead && o === this.owner && this.due() ? o : null);
  }
  // Steps in turn: a number sleeps, a function is awaited; false stops.
  async beats(...steps) {
    for (const s of steps) {
      if (this.dead) return false;
      const ok = typeof s === "number" ? await this.sleep(s) : await s();
      if (ok === false || this.dead) return false;
    }
    return true;
  }
  // Something to do when the window ends normally, before kill(): fn()
  // may return a Promise, which finish() waits for (a figure fixed to the
  // screen climbing down).
  atEnd(fn) {
    (this._end || (this._end = [])).push(fn);
  }
  // The window ends normally: decorations leave (those already leaving
  // finish their leave: DECOR.retire waits for it), a firefly swarm fades out
  // (never removed lit, those already fading too) and the atEnd() steps run,
  // all at once, before kill().
  async finish() {
    const wait = DECOR.ofRun(this).map((d) => DECOR.retire(d));
    if (fireflyLit(this)) wait.push(fireflySwarmOut(this));
    for (const fn of this._end || []) wait.push(Promise.resolve(safely(fn)));
    this._end = [];
    if (wait.length) await Promise.all(wait.map((p) => Promise.resolve(p).catch(() => {})));
  }
  kill() {
    if (this.dead) return;
    this.dead = true;
    this._w.forEach((f) => f());
    this._a.forEach((a) => a.cancel());
    this.stage.remove();
    for (const d of DECOR.ofRun(this)) DECOR.remove(d, false);
  }
}

// ==== core/70-toolkit.js ====
// ---------------------------------------------------------------- season toolkit
// Reusable pieces for seasons; dev/SEASONS.md ("The toolkit") documents each
// contract and its options.

// A burst of particles at x, y (viewport px), held where its rise (up to
// PUFF_RISE px) stays out of the keep-clear zone. o.fixed: from something
// fixed to the screen (the bottom-edge stroll): the particles are too
// (data-sf-fixed), not held above a lower strip's floor. o.dx, o.dy: a
// drift every particle adds to its own (px; a splash thrown to one side,
// drops flung up), the start held further from the zone and the floor by it.
const PUFF_RISE = 16;
// A particle on the stage: data-sf-fixed when its source is fixed to the screen.
function particle(fixed) {
  const p = document.createElement("div");
  p.className = "pt";
  if (fixed) p.dataset.sfFixed = "";
  return p;
}
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420, ox = o.dx || 0, oy = o.dy || 0;
  y = Math.max(y, KEEP.y + PUFF_RISE + Math.max(0, -oy));
  if (!o.fixed) y = Math.min(y, KEEP.floor - Math.max(0, oy));
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
    if (o.colour) p.style.background = o.colour;
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * spread + ox, dy = -3 - Math.random() * 10 + oy, base = `translate(${Math.round(x - 1)}px,${Math.round(y - 2)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${dy}px) scale(.5)`, opacity: 0 }],
      { duration: ms + Math.random() * 220, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// One breath in the cold: a small white puff at x, y (viewport px). o: the
// puff's options (n, spread, ms, parent: a decoration's group).
const breath = (run, x, y, o) => puff(run, x, y, { n: 3, spread: 7, colour: "#eef3fb", ms: 650, ...o });
// A follow() tick that breathes now and then (every o.every ms, 1100, plus
// up to 600) from an actor's mouth: [dx, dy] px from its centre (towards
// the way it faces) and from its top; several mouths take turns. o.fx: what
// comes out instead of a breath (sweat). Only while the actor is shown; an
// actor fixed to the screen puts out fixed particles (o.fixed of puff).
function breather(run, mouths, o = {}) {
  const list = typeof mouths[0] === "number" ? [mouths] : mouths, fx = o.fx || breath;
  let next = 0, i = 0;
  return (pos, el) => {
    const now = performance.now();
    if (now < next || (el && !shown(el))) return;
    next = now + (o.every || 1100) + Math.random() * 600;
    const m = list[i++ % list.length];
    fx(run, pos.x + pos.d * m[0], pos.top + m[1], el && "sfFixed" in el.dataset ? { ...o.puff, fixed: true } : o.puff);
  };
}
// A drop of sweat in the heat: two small drops from the brow at x, y
// (viewport px) that fall a little and fade. o: n, parent, fixed (as puff's).
function sweat(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 2;
  y = Math.max(y, KEEP.y + 2);
  if (!o.fixed) y = Math.min(y, KEEP.floor);
  for (let i = 0; i < n; i++) {
    const p = particle(o.fixed);
    p.style.background = "#9ad0ff";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8, base = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${8 + Math.random() * 6}px)`, opacity: 0 }],
      { duration: 620 + Math.random() * 200, delay: i * 140, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Weather looks, the same for every character, in every weather (every
// family, band and time of day: docs/DECISIONS.md, "A deliberate look in
// every weather"). acc: umbrella (rain, storm) > snow on the head > shades (hot);
// hurry: storm and exceptional weather; glow: night and fog; slip: ice
// (freezing without snow); trail: snow and night; sweat: the hot band when
// it is dry (no shades on: a drop from the brow now and then); breath: the
// freezing band (a puff from the mouth, for a character that says where).
const LOOKS = {
  of(ctx) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm" || f === "exceptional",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
      sweat: ctx.band === "hot" && !wet && f !== "snow",
      breath: ctx.band === "freezing",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor (at most one accessory, only what it has). o:
  // umbrella [x, y] (its top-left; the shaft ends in the hand), strips {
  // snow, shades } (overlays on the body's frame grid), glow (size), brow
  // [dx, dy] (where sweat starts: px from the centre towards the way it
  // faces, from the top; default a little ahead of the centre, a fifth
  // down), sweat: false (the show has its own look for the heat), mouth
  // [dx, dy] (the same way: breath in the freezing band; none without it).
  dress(run, el, look, o = {}) {
    let acc = null;
    if (look.acc === "umbrella") { if (o.umbrella) { run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); acc = "umbrella"; } }
    else if (look.acc && o.strips && o.strips[look.acc]) { run.wear(el, o.strips[look.acc], null, null, look.acc); acc = look.acc; }
    const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
    if (look.glow && o.glow) run.glow(el, o.glow, w / 2, h / 2);
    if (look.sweat && acc !== "shades" && o.sweat !== false) follow(run, el, breather(run, o.brow || [Math.round(w / 6), Math.round(h / 5)], { every: 1400, fx: sweat }), 150);
    if (look.breath && o.mouth) follow(run, el, breather(run, o.mouth, { every: 1300 }), 150);
  },
};

// ---- wind, a shared look: how hard it blows on ribbons, cloth, leaves and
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

// ---- picking cards (as DECOR.forPass gives them)
// Top rows first (tops within 8 px are one row), then left to right.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// At least minW wide, top in the upper `below` of the screen.
const upperCards = (cards, minW = 90, below = 0.85) => byTop(cards, (c) => c.width >= minW && c.top < innerHeight * below);
// The chosen cards (a Set of elements) still measured, topped up to max.
function keepChoice(cards, chosen, max, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of byTop(cards)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}
// The show's own (weather) card element, or null.
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// A card for a scene need px wide; o: avoid, own, room (px free above it,
// under the keep-clear line: card.room as measured), tall, rnd.
function pickCard(cards, need, o = {}) {
  const avoid = o.avoid || [], own = o.own || null, rnd = o.rnd || Math.random;
  let ob = own && o.tall && cards.find((c) => c.el === own);
  if (own && o.tall && !ob && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); ob = { top: b.top, height: b.height, l: b.left, r: b.right }; }
  const under = (c) => ob && c.top >= ob.top && c.top - (ob.top + (ob.height || 0)) < o.tall && c.l < ob.r && c.r > ob.l;
  const fit = byTop(cards, (c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const best = fit.filter((c) => !under(c) && (!o.room || roomOf(c) >= o.room));
  const list = best.length ? best : fit;
  return list.length ? list[Math.floor(rnd() * Math.min(4, list.length))] : null;
}
// A decoration's boxes (none once gone), its first box.
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
const firstBox = (d) => boxesOf(d)[0] || null;

// Each footstep of a walk on card c (x0 → x1 in ms, one every step ms,
// facing d) until halted(): a dent in its snow cap (dent: false, none) and a
// tiny splash where it lands in a puddle.
function footsteps(run, c, x0, x1, ms, step, d, halted, dent = true) {
  if (!c || !((c.cap && dent) || c.puddles)) return;
  for (let t = step / 2; t < ms; t += step) run.later(t, () => {
    if (halted()) return;
    const x = x0 + ((x1 - x0) * t) / ms - d * 3;
    if (dent) CAPS.dent(c, x);
    PUDDLES.splash(run, c, x);
  });
}

// ---- pictures: whole pixels, pixelated (never soft)
const PIXEL_IMG = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated";
// Frame f as a box at (x, y) holding its window; o: cls, attrs, flip, foot, style.
function frameHtml(sp, f = 0, x = 0, y = 0, o = {}) {
  return `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;${o.foot ? "transform-origin:50% 100%;" : ""}${o.style || ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%${o.flip ? ";transform:scaleX(-1)" : ""}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};transform:translateX(${-f * sp.w}px)"></div></div>`;
}
function frameEl(sp, f, x, y, o) {
  const t = document.createElement("template");
  t.innerHTML = frameHtml(sp, f, x, y, o);
  return t.content.firstChild;
}
// Show frame f in a frameHtml box.
function setFrame(el, sp, f) {
  const img = el && el.querySelector("img");
  if (img) img.style.transform = `translateX(${-f * sp.w}px)`;
}
// The whole sheet as an <img> at (x, y); o: cls, attrs, style.
const imgHtml = (sp, x = 0, y = 0, o = {}) => `<img alt=""${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIXEL_IMG};left:${Math.round(x)}px;top:${Math.round(y)}px;${o.style || ""}">`;
// A frame window pinned on an actor (data-look=look). → the box.
function wearFrame(el, sp, x, y, look = "", f = 0) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` }));
  return el.fl.lastElementChild;
}
// A glow centred at (x, y) (bg: another gradient).
const glowHtml = (size, x, y, bg) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px${bg ? `;background:${bg}` : ""}"></div>`;
// A picture floating up from (x, y) and fading; o: dx, up, ms, delay, cls.
function rise(run, parent, sp, x, y, o = {}) {
  const el = frameEl(sp, 0, x - sp.w / 2, y - sp.h, { cls: o.cls });
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0,0) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,-8px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,-${o.up || 30}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
}

// ---- a strip of tiles along a card edge (water, a furrow, a hedge)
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

// Little pictures standing on cards: list [{ el, frac, frame }]; o: h,
// sprite(box), sink, drawn. Each draw notes cx, top, x0, y0 on its spot.
function cardSpots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = frameHtml(sp, s.frame || 0, left, box.h - sp.h, { foot: true, attrs: "data-spot" });
      Object.assign(s, { cx: box.x + left + sp.w / 2, top: box.card.top, x0: box.x + left, y0: box.y + box.h - sp.h });
      if (o.drawn) o.drawn(box, s);
    },
    grow: (box) => run.fx(box.el.querySelector("[data-spot]"), [{ transform: "translateY(-14px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }],
      { duration: 520, delay: box.i * 160, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Frame f for one spot (kept for redraws). → its box or null.
function spotFrame(d, s, f) {
  s.frame = f;
  const box = d && !d.dead && d.boxes.get(s.el), el = box && box.el.querySelector("[data-spot]");
  if (!el) return null;
  setFrame(el, { w: parseFloat(el.style.width) }, f);
  return el;
}

// ---- following an actor
// Where an actor is now (its running transform): { x, y (feet), left, top,
// w, h, d }, or null off the stage (-999 before it is placed).
function actorAt(el) {
  const t = el && el.isConnected ? getComputedStyle(el).transform : "none";
  if (!t || t === "none") return null;
  const m = new DOMMatrixReadOnly(t), w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, left: m.m41, top: m.m42, w, h, d: el.fl && /scaleX\(-1\)/.test(el.fl.style.transform) ? -1 : 1 };
}
// Is el on the page and shown (opacity 0.5 or more, as it is now)?
const shown = (el) => !!el && el.isConnected && +getComputedStyle(el).opacity >= 0.5;
// The keyframes of a low arc from `from` to `to` ({ x, y }), lift px above
// the straight line at its middle, in n steps; at(x, y) → one keyframe.
const arcFrames = (from, to, lift, at, n = 8) => Array.from({ length: n + 1 }, (_, i) => {
  const t = i / n;
  return at(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t - lift * 4 * t * (1 - t));
});
// The newest actor of that name on the run's stage (the one a cardPass just
// made: call it right after starting the pass), or null.
function actorNamed(run, name) {
  const all = run.stage.querySelectorAll(`[data-sf-actor="${name}"]`);
  return all[all.length - 1] || null;
}
// tick(actorAt(el), el) every `every` ms while el is on the stage and the
// window lives; it stops when el's pass is halted (hopping out; an actor
// fixed to the screen goes on). Resolves when it stops.
async function follow(run, el, tick, every = 100) {
  while (el && el.isConnected && !run.dead) {
    if (run.halted && !("sfFixed" in el.dataset)) return;
    const pos = actorAt(el);
    if (pos) tick(pos, el);
    if (!(await run.sleep(every))) return;
  }
}

// Followers [{ el, lag }] replaying a leader's trail lag ms later: place,
// facing and opacity (never more opaque than the leader was there). Card-tied
// like it, until the last is done. o: pose(f, m), tick(f, pos). → true if
// they walked it all.
const TRAIL_TICK = 60; // ms between a follower's points (each move lasts no longer)
async function followTrail(run, lead, list, o = {}) {
  if (!lead) { list.forEach((f) => f.el.remove()); return false; }
  const tied = "sfTied" in lead.dataset, t0 = performance.now(), trail = [];
  for (const f of list) {
    for (const k of ["sfTied", "sfFixed"]) if (k in lead.dataset) f.el.dataset[k] = "";
    Object.assign(f, { w: parseFloat(f.el.style.width), h: parseFloat(f.el.style.height), at: null, op: 0, a: null, q: null, last: -1e9 });
  }
  const place = (f, p) => {
    const to = `translate(${Math.round(p.x - f.w / 2)}px,${Math.round(p.y - f.h + 2)}px)`;
    if (f.a) f.a.cancel();
    f.a = run.fx(f.el, [{ transform: f.at || to, opacity: f.op }, { transform: to, opacity: p.op }], { duration: f.at ? TRAIL_TICK : 1, fill: "forwards" });
    f.at = to;
    f.op = p.op;
  };
  // card-tied until the last one is done (the leader's pass lets go when it leaves)
  if (tied) run.holds = (run.holds || 0) + 1;
  let ok = false;
  try {
    while (!run.dead && !run.halted) {
      const now = performance.now() - t0, on = lead.isConnected, q = on && actorAt(lead);
      if (q && q.x > -500) trail.push({ t: now, x: q.x, y: q.y, d: q.d, op: +getComputedStyle(lead).opacity });
      const end = trail.length ? trail[trail.length - 1].t + 150 : 0;
      let walking = false;
      for (const f of list) {
        const tt = now - f.lag;
        if (on || tt < end) walking = true;
        let i = trail.length - 1;
        while (i > 0 && trail[i].t > tt) i--;
        const p = trail[i];
        if (!p || p.t > tt || p === f.q) continue;
        const prev = f.q || p;
        f.el.fl.style.transform = p.d < 0 ? "scaleX(-1)" : "";
        if (o.pose) o.pose(f, { x: p.x, y: p.y, d: p.d, op: p.op, dx: p.x - prev.x, dy: p.y - prev.y, first: !f.q });
        place(f, p);
        f.q = p;
        if (o.tick && now - f.last > 95) { f.last = now; o.tick(f, { x: p.x, y: p.y, left: p.x - f.w / 2, top: p.y - f.h + 2, w: f.w, h: f.h, d: p.d }); }
      }
      if (!walking) { ok = true; break; }
      if (!(await run.sleep(TRAIL_TICK))) break;
    }
    return ok;
  } finally {
    if (tied) run.holds--;
    for (const f of list) {
      if (f.a) f.a.cancel();
      if (run.dead || !f.op) { f.el.remove(); continue; }
      run.fx(f.el, [{ transform: f.at, opacity: f.op }, { transform: f.at, opacity: 0 }], { duration: 200, fill: "forwards" }).finished.then(() => f.el.remove(), () => f.el.remove());
    }
  }
}

// The hop-out keyframes ending a card-tied pass: a hop up while fading out
// from the opacity it has now (call after committing and cancelling the
// running animation), so an actor not yet shown never flashes.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// A character's pass along the card tops (drop in, 3–4 legs, jump off); a
// scroll, resize or dialog ends it with a hop-out. Without two usable cards:
// a stroll along the bottom edge. → the direction it left in.
async function cardPass(run, o) {
  const vw = innerWidth, vh = innerHeight, sp = o.sprite, { w, h } = sp, look = o.look || {};
  const k = look.hurry ? LOOKS.HURRY : 1, F = { walk: 4, jump: 4, slip: 5, ...o.frames };
  const SPEED = (o.speed || 70) * k, CYCLE = (o.cycle || 480) / k; // px/s; ms per step cycle
  const side = o.side || 1;
  run.halted = false; // before dress: a follow() it starts sees this pass
  const el = run.actor(sp, o.name);
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const at = (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h + 2)}px)` });
  const arc = (x0, y0, x1, y1, lift) => arcFrames({ x: x0, y: y0 }, { x: x1, y: y1 }, lift, at);
  let walk = [], d = 1, x = 0, y = 0;
  // frame: -1 = walk cycle, else that frame
  const pose = (frame, dir) => {
    walk.forEach((a) => a.cancel());
    walk = [];
    el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    strips.forEach((img) => {
      if (frame < 0) walk.push(run.loop(img, w, CYCLE, F.walk));
      else img.style.transform = `translateX(${-frame * w}px)`;
    });
  };
  const squash = () => run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
  const land = (g) => { squash(); if (g.c.cap && o.puffs !== false) puff(run, x, y); };
  const jump = (x1, y1, lift) => {
    const dist = Math.hypot(x1 - x, y1 - y);
    pose(F.jump, Math.sign(x1 - x) || d);
    const p = run.move(el, arc(x, y, x1, y1, lift), Math.min(1400, 420 + dist * 0.7));
    x = x1; y = y1;
    return p;
  };
  // Walk to x1 on leg g: footprints in its cap, pick-ups on the way.
  const walkTo = (g, x1) => {
    pose(-1, d);
    const ms = (Math.abs(x1 - x) / SPEED) * 1000, x0 = x, step = CYCLE / 2;
    footsteps(run, g.c, x0, x1, ms, step, d, () => run.halted, o.footprints !== false);
    if (o.pickUp) for (const gf of run.gifts) {
      if (gf.card !== g.c.el || Math.abs(gf.top - g.c.top) > 2 || (gf.x - x0) * d < 0 || (x1 - gf.x) * d < 0) continue;
      run.later((Math.abs(gf.x - x0) / SPEED) * 1000, () => {
        if (run.halted || !run.gifts.has(gf)) return;
        run.fx(gf.el.sq, [{ transform: "scale(1)" }, { transform: "translateY(-10px) scale(1.4)" }], { duration: 200, fill: "forwards" });
        run.vanish(gf, 200);
      });
    }
    const p = run.move(el, [at(x, y), at(x1, y)], ms);
    x = x1;
    return p;
  };
  // Slip on ice: steps stop, arms out, slide on with a wobble, recover.
  const slip = async () => {
    pose(F.slip, d);
    run.fx(el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
    const ok = await run.move(el, [at(x, y), at(x + d * 38, y)], 650, "cubic-bezier(.2,.7,.3,1)");
    x += d * 38;
    return ok && run.sleep(200);
  };
  // Only platforms (DECOR.forPass: never stand-ins) with room for all of it
  // (a tall rig needs more) under the line.
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
  run.tied = !!legs; // only the card pass ends on scroll; the bottom-edge walk ignores it
  el.dataset[legs ? "sfTied" : "sfFixed"] = "";
  const long = legs ? legs.map((g, i) => (Math.abs(g.x1 - g.x0) >= 120 ? i : -1)).filter((i) => i >= 0) : [];
  const slipLeg = look.slip && long.length ? long[Math.floor(Math.random() * long.length)] : -1; // once per pass
  try {
    let ok;
    if (legs) {
      ({ x0: x, y } = legs[0]);
      d = side;
      pose(F.jump, d);
      ok = await run.move(el, [at(x, -8), at(x, y)], Math.min(1000, 450 + y * 0.6), "cubic-bezier(.5,0,1,1)");
      if (ok) land(legs[0]);
      for (let i = 0; ok && !run.halted; ) {
        const g = legs[i];
        d = Math.sign(g.x1 - g.x0) || d;
        if (i === slipLeg) {
          ok = (await walkTo(g, x + (g.x1 - x) * 0.35)) && !run.halted && (await slip()) && !run.halted;
          if (ok) ok = await walkTo(g, g.x1);
        } else ok = await walkTo(g, g.x1);
        if (!ok || run.halted || ++i >= legs.length) break;
        ok = await jump(legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - x) * 0.15);
        if (ok) land(legs[i]);
      }
      if (ok && !run.halted) ok = await jump(d > 0 ? vw + w : -w, y + 100, 90);
    } else {
      // Fallback: the bottom edge, in vw/vh (scrolling changes nothing).
      d = side;
      pose(-1, d);
      const bottom = (t) => { const u = d > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * w}px),calc(100vh - ${h}px))` }; };
      ok = await run.move(el, [bottom(0), bottom(1)], Math.min(16000, ((vw + 2 * w) / SPEED) * 1000));
    }
    if (run.halted && !run.dead) {
      pose(F.jump, d);
      await run.move(el, hopOut(el), 350, "ease-out");
    }
  } finally {
    walk.forEach((a) => a.cancel());
    run.tied = false;
    el.remove();
  }
  return d;
}

// ---- several characters on the cards at once
// cast(run, tied, o) → C, the stage manager of a scene with several actors,
// on cardPass's rules (a halt hops them all out at once); its calls resolve
// false once halted. o: speed, cycle, jump, stand, jumpMax, halt. See castPass.
function cast(run, tied, o = {}) {
  const live = new Set(), JUMP = o.jump != null ? o.jump : 4, STAND = o.stand;
  const C = { run, halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight, tied };
  // a = { el, sp, w, h, x, y (feet), d, … }; ao: speed, cycle, n, jumpK, who, dress.
  C.actor = (sp, name, ao = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: ao.n || 4, speed: ao.speed || o.speed || 70, cycle: ao.cycle || o.cycle || 480, jumpK: ao.jumpK || 1, who: ao.who, strips: [] };
    if (ao.dress) ao.dress(el, a);
    a.strips = el.querySelectorAll("img.st");
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  // Animate (transform/opacity); true when finished, false if halted or the window ended.
  C.move = (el, kf, ms, easing = "linear", delay = 0) => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), delay, easing, fill: "both" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      const end = an.effect.getKeyframes().pop(); // as the run kept them clear of the zone
      for (const k of ["transform", "opacity"]) if (end[k] != null) el.style[k] = end[k];
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  // A pause that a halt cuts short (the hopped-out actors go at once).
  C.wait = async (ms) => {
    const end = performance.now() + ms;
    for (;;) {
      if (C.halted || run.dead) return false;
      const left = end - performance.now();
      if (left <= 0) return true;
      if (!(await run.sleep(Math.min(left, 60)))) return false;
    }
  };
  // frame: -1 walk cycle, a frame, or { from, n, ms }; dir: the facing.
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const f = frame === -1 ? { from: 0, n: a.n, ms: a.cycle } : frame;
    a.strips.forEach((img) => {
      if (typeof f !== "object") { img.style.transform = `translateX(${-f * a.w}px)`; return; }
      const k = (i) => ({ transform: `translateX(${-i * a.w}px)` });
      img.style.transform = k(f.from).transform;
      a.walk.push(run.fx(img, [k(f.from), k(f.from + f.n)], { duration: f.ms, easing: `steps(${f.n})`, iterations: Infinity }));
    });
  };
  C.cycle = (a, from, n, ms, dir = a.d) => C.pose(a, n > 1 ? { from, n, ms } : from, dir);
  // Another sheet of the same size for the body (a hat comes off).
  C.swap = (a, sp) => { a.strips[0].src = sp.url; };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  // Walk to x1 on leg g (footprints in its snow cap).
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    if (ms < 30 && STAND != null) { C.pose(a, STAND, d); return Promise.resolve(!C.halted && !run.dead); }
    C.pose(a, -1, d);
    if (g) footsteps(run, g.c, x0, x1, ms, step, d, () => C.halted);
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms).then((ok) => { if (ok && STAND != null) C.pose(a, STAND, d); return ok; });
  };
  C.jump = (a, x1, y1, lift, frame = JUMP, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = arcFrames({ x: x0, y: y0 }, { x: x1, y: y1 }, lift, (x, y) => C.at(a, x, y));
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(o.jumpMax || 1400, 420 + dist * 0.7) * a.jumpK);
  };
  // Thrown up from where it is, lift px, to (x1, y1): up to the top (o.at
  // its x; halfway) in o.up ms easing out, o.top() there (a pose, a pause;
  // false stops), down in o.down ms (o.up) easing in. → true when landed.
  C.lob = async (a, x1, y1, lift, o = {}) => {
    const x0 = a.x, y0 = a.y, xt = o.at != null ? o.at : (x0 + x1) / 2;
    if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, xt, y0 - lift)], o.up, "ease-out")) || (o.top && !(await o.top()))) return false;
    a.x = x1;
    a.y = y1;
    return C.move(a.el, [C.at(a, xt, y0 - lift), C.at(a, x1, y1)], o.down != null ? o.down : o.up, "ease-in");
  };
  // Hold poses for ms: [[a, frame or [f, g, …] stepped every `every` ms, dir]].
  C.hold = async (list, ms, every = 420) => {
    const t0 = performance.now();
    for (let k = 0; ; k++) {
      for (const [a, f, dir] of list) C.pose(a, Array.isArray(f) ? f[k % f.length] : f, dir != null ? dir : a.d);
      const left = ms - (performance.now() - t0);
      if (left <= 0) return true;
      if (!(await C.wait(Math.min(every, left)))) return false;
    }
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
    if (STAND != null) C.pose(a, STAND);
  };
  // Drop in at x on leg g (from under the weather strip, fading in).
  C.drop = async (a, g, x, d) => {
    if (C.halted || run.dead) return false;
    C.place(a, x, g.y, d);
    C.pose(a, JUMP, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  // Without cards: walk along the bottom edge of the screen, in d, in ms.
  C.stroll = (a, d, ms) => {
    const at = (u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
    C.pose(a, -1, d);
    return C.move(a.el, [at(d > 0 ? 0 : 1), at(d > 0 ? 1 : 0)], ms);
  };
  // A halt: every move stops where it is (the scene's own, and whatever
  // else animates an actor itself: a path of the show's own), o.halt(C) (a
  // pose for the hop-out, things in the air removed), then every actor hops out.
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    const stop = (an) => { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); };
    for (const an of live) stop(an);
    live.clear();
    for (const a of C.actors) if (a.el.isConnected) a.el.getAnimations().forEach(stop);
    if (o.halt) safely(() => o.halt(C));
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {})));
  };
  // run.halt() (scroll, resize, dialog) only flags run.halted: look every 40 ms.
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene of several actors: script(C, legs, cards) on a route from o.side
// (o.cards, o.pad) or o.legs; legs null without cards. → true if it ended.
async function castPass(run, o, script) {
  const cards = o.cards || DECOR.forPass(run.owner);
  const legs = o.legs !== undefined ? o.legs : route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1);
  const C = cast(run, !!legs, o);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}

// ---- a group on a route (legs { c, x0, x1, y }; dev/SEASONS.md, "A group on a route")
const legDir = (L) => Math.sign(L.x1 - L.x0) || 1;
const onLeg = (L, x) => Math.min(Math.max(L.x0, L.x1), Math.max(Math.min(L.x0, L.x1), x));
// back px behind x on leg k, onto the legs before (never before the start) → { leg, x }
function trailSpot(legs, k, x, back) {
  let g = k, L = legs[g], pos = onLeg(L, x), room = Math.abs(pos - L.x0);
  while (back > room && g > 0) { back -= room; g--; L = legs[g]; pos = L.x1; room = Math.abs(L.x1 - L.x0); }
  return { leg: g, x: pos - legDir(L) * Math.min(back, room) };
}
// L made to reach from back to ahead (only longer), pad px inside its card
function stretchLeg(L, back, ahead, pad = 26) {
  if (!L.c) return L;
  const d = legDir(L), cl = (v) => Math.min(L.c.r - pad, Math.max(L.c.l + pad, v)), b = cl(back), a = cl(ahead);
  if ((L.x0 - b) * d > 0) L.x0 = b;
  if ((a - L.x1) * d > 0) L.x1 = a;
  return L;
}
const cardLeg = (c, side = 1, pad = 26) => ({ c, x0: side > 0 ? c.l + pad : c.r - pad, x1: side > 0 ? c.r - pad : c.l + pad, y: c.top - (c.cap ? 2 : 0) });
const edgeLeg = (side = 1, pad = 24) => ({ c: null, x0: side > 0 ? -pad : innerWidth + pad, x1: side > 0 ? innerWidth + pad : -pad, y: innerHeight - 2 });
// The index of the leg on card element el (-1: none; legs null too).
const legOnCard = (legs, el) => (legs ? legs.findIndex((L) => L.c && L.c.el === el) : -1);
// A route through given cards: route() over the platforms with o.room px
// above them (or o.cards), from o.side, o.pad px in (26), at most o.max legs
// (2 or more). o.start: the first card's element, or a test (c) → bool.
// With o.want (a Set of card elements: the most legs on them) or
// o.score(legs), the best of o.tries routes (8; o.start, or else o.want,
// for the first o.startTries, 5), stopping at o.enough (o.want's size).
// → legs, or null without two cards.
function routeVia(run, o = {}) {
  const want = o.want, s = o.start;
  let cards = o.cards || DECOR.forPass(run.owner), best = null, top = -1;
  if (o.room) cards = cards.filter((c) => c.room >= o.room);
  if (cards.length < 2) return null;
  const start = typeof s === "function" ? s : s ? (c) => c.el === s : want && want.size ? (c) => want.has(c.el) : null;
  const score = o.score || (want && ((legs) => legs.filter((g) => want.has(g.c.el)).length));
  const tries = o.tries || (score ? 8 : 1), enough = o.enough != null ? o.enough : want ? want.size : 0;
  for (let k = 0; k < tries && top < enough; k++) {
    let legs = route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1, Math.random, k < (o.startTries || 5) ? start : null);
    if (!legs) continue;
    if (o.max) legs = legs.slice(0, Math.max(2, o.max));
    const n = score ? score(legs) : 0;
    if (n > top) { best = legs; top = n; }
  }
  return best;
}
// the stops in route order, none on a leg after the one that ends it
function routeStops(legs, stops) {
  const at = (s) => (s.x - legs[s.leg].x0) * legDir(legs[s.leg]), ended = new Set();
  return stops.filter((s) => legs[s.leg]).sort((p, q) => p.leg - q.leg || at(p) - at(q)).filter((s) => !ended.has(s.leg) && (!s.ends || ended.add(s.leg)));
}
// list[0] leads, the others ({ a }) follow on the route, stopping at its stops → true if all walked it
async function groupPass(C, legs, list, o = {}) {
  const run = C.run, fixed = !C.tied, line = o.formation === "line", beat = o.beat || (line ? "lead" : "all");
  if (!legs) legs = [edgeLeg(o.side, o.edge)];
  const gap = o.gap || 26, lead = list[0], stops = routeStops(legs, o.stops || []), SL = o.slip, slipped = new Set();
  const val = (v, m) => (typeof v === "function" ? v(m) : v), ok = () => !C.halted && !run.dead;
  const stand = (m, d) => { const f = val(o.stand, m); if (f != null) C.pose(m.a, f, d); };
  const act = async (s, m) => (await (o.act ? o.act(s, m) : s.action(m, s))) !== false && ok();
  const spotOf = (s, m, i) => {
    if (s.spots) return s.spots[i];
    if (o.spot) return o.spot(s, m, i);
    if (!line) return trailSpot(legs, s.leg, s.x, i * gap);
    const L = legs[s.leg], d = legDir(L), x = s.x - d * gap * i;
    return { leg: s.leg, x: (x - L.x0) * d < 0 ? L.x0 : x };
  };
  // where the leader leaves each leg
  const ends = legs.map((L, g) => stops.reduce((e, s) => (s.leg === g && !s.cue && (s.ends || (s.x - e) * legDir(L) > 0) ? s.x : e), L.x1));
  const maxMs = o.maxMs || 16000, hold = o.wait || 12000;
  let gone = false; // the leader's walk is over (followers stop waiting for it)
  const walk = (m, L, x) => (Math.abs(x - m.a.x) > 1 ? C.walk(m.a, L, x, L.c ? m.a.speed : Math.max(m.a.speed, (Math.abs(L.x1 - L.x0) * 1000) / maxMs)) : Promise.resolve(ok()));
  const stepTo = async (m, L, g, x) => {
    const a = m.a;
    if (SL && !slipped.has(m) && (SL.leg == null || SL.leg === g) && Math.abs(x - a.x) >= (SL.min || 1) && (!SL.who || SL.who(m, g))) {
      slipped.add(m);
      const d = Math.sign(x - a.x), rest = SL.rest != null ? SL.rest : 200;
      if (!(await walk(m, L, a.x + (x - a.x) * (SL.at || 0.35)))) return false;
      C.pose(a, val(SL.frame, m), d);
      if (SL.wobble !== false) run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      if (SL.fx) SL.fx(m, d);
      const x0 = a.x;
      a.x += d * Math.min(SL.by || 34, Math.abs(x - x0));
      if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], SL.ms || 650, "cubic-bezier(.2,.7,.3,1)")) || (rest && !(await C.wait(rest)))) return false;
    }
    return walk(m, L, x);
  };
  const walker = async (m, i) => {
    const a = m.a, wait = typeof o.lag === "function" ? o.lag(i, m) : i * (o.lag != null ? o.lag : (gap / lead.a.speed) * 1000);
    if (wait > 0 && !(await C.wait(wait))) return false;
    for (let g = 0; g < legs.length; g++) {
      const L = legs[g], d = legDir(L);
      if (g) { if (!(await C.jump(a, L.x0, L.y, (o.lift != null ? o.lift : 30) + Math.abs(L.x0 - a.x) * 0.15))) return false; C.land(a, L); } else if (fixed) { C.place(a, L.x0, L.y, d); a.el.style.opacity = ""; } else if (!(await C.drop(a, L, L.x0, d))) return false;
      if (o.land && (g || !fixed)) o.land(m, L);
      m.moving = true;
      if (o.legStart) o.legStart(m, g, L);
      for (const s of stops) {
        if (s.cue) { // the leader walks through; the action starts as it walks on
          if (m !== lead || s.leg !== g) continue;
          if (!(await stepTo(m, L, g, s.x))) return false;
          Promise.resolve().then(() => act(s, m)).catch(() => {});
          continue;
        }
        if ((s.beat !== "each" && s.done) || (s.who && !s.who(m, i))) continue;
        const sp = spotOf(s, m, i);
        if (sp.leg !== g) continue;
        for (const w of sp.path || [sp]) { if (o.via) o.via(m, w); if (!(await stepTo(m, L, g, w.x))) return false; }
        m.moving = false;
        if (o.arrive) o.arrive(m, s, legs[sp.leg]); else stand(m, d);
        if (s.beat === "each") { if (!(await act(s, m))) return false; } else {
          s.n++;
          const until = performance.now() + hold;
          if (m === lead) {
            while (s.beat === "all" && s.n < s.need && performance.now() < until) if (!(await C.wait(60))) return false;
            if (s.beat === "all") { if (o.ready) o.ready(s); else list.forEach((q) => stand(q, q.a.d)); }
            s.ok = await act(s, m);
            s.done = true;
          } else while (!s.done && !gone && performance.now() < until) if (!(await C.wait(60))) return false;
          if (s.done && !s.ok) return false;
        }
        if (s.end) return o.end ? o.end(s, m) : s.end === true || s.end(m, s);
        m.moving = true;
        if (s.ends) break;
      }
      if (!(await stepTo(m, L, g, ends[g])) || (o.legEnd && !(await o.legEnd(m, g, L)))) return false;
    }
    m.moving = false;
    return fixed || C.exit(a, legDir(legs[legs.length - 1]));
  };
  // a stop the leader sits out is played by each member; the leader waits only for the members a stop admits
  stops.forEach((s) => { s.n = 0; s.done = false; s.ok = true; s.beat = s.who && !s.who(lead, 0) ? "each" : beat; s.need = list.filter((q, i) => !s.who || s.who(q, i)).length; });
  return (await Promise.all(list.map((m, i) => walker(m, i).then((r) => { if (m === lead) gone = true; return r; })))).every(Boolean);
}

// The path lowered as a whole just enough that a sprite h px tall (tilted,
// with o.w) passes FLY_GAP px under the strip, the visible part of its glow
// too (o.glow: { size, y }, as flyby takes it); high: the path as given. When
// the shows play above a lower strip, the path also keeps FLY_GAP +
// FLY_TRAIL px (room for a trail) above the strip, raised if needed; where
// both cannot hold, the strip wins.
const FLY_GAP = 4, FLY_TRAIL = 20;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const under = z.under != null && z.under < Infinity ? z.under : null;
  if (o.glow) h = Math.max(h, 2 * (Math.abs((o.glow.y != null ? o.glow.y : h / 2) - h / 2) + o.glow.size * GLOW_R * GLOW_PULSE));
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw) || 1e-6));
  };
  let s = -Infinity, up = Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), half = (h * Math.cos(r) + (o.w || 0) * Math.abs(Math.sin(r))) / 2, yv = path(t).yv;
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - yv);
    if (under != null) up = Math.min(up, ((under - FLY_GAP - FLY_TRAIL - half) / vh) * 100 - yv);
  }
  if (up < s) s = up; // no room for both: keep the strip clear
  else if (!(s > 0)) s = up < 0 ? up : 0;
  if (!s) return Object.assign((t) => path(t), { cleared: 0 });
  return Object.assign((t) => { const q = path(t); return { ...q, yv: q.yv + s }; }, { cleared: s });
}

// The default flyby path, a gentle arc: t → { u (0 off left … 1 off right), yv }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen along path (vw/vh, so scrolling changes
// nothing), tilted with it. → true if it flew the whole way.
async function flyby(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name);
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  const cycle = (o.frames || 1) > 1 ? run.loop(el.querySelector("img.st"), w, o.frameMs || 300, o.frames, o.frameFrom) : null;
  const aspect = innerHeight / innerWidth; // only for the tilt
  const path0 = o.path || ARC(d);
  const slope = o.slope || (o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * d; } : ARC_SLOPE(aspect));
  const path = clearPath(run, path0, h, o.high, { w, slope, glow: o.glow }); // under the weather strip (the shape, so the slope, kept)
  const kf = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8, { u, yv } = path(t);
    const deg = ((Math.atan(slope(t)) * 180) / Math.PI) * d;
    return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(${yv.toFixed(2)}vh - ${h / 2}px)) rotate(${deg.toFixed(1)}deg)` };
  });
  const ms = o.ms || 2500 + Math.random() * 1000, t0 = performance.now();
  if (o.drop && run.calm()) dropOnCards(run, { ...o.drop, d, w, h, path, ms });
  let flying = true;
  const flight = run.move(el, kf, ms).then((ok) => { flying = false; return ok; });
  const rear = d > 0 ? (o.trail && o.trail.rear) || 6 : w - ((o.trail && o.trail.rear) || 6);
  while (o.trail && flying) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.97) break;
    const { u, yv } = path(t), p = document.createElement("div");
    p.className = "pt";
    p.style.background = o.trail.colour || "#ffffff";
    run.stage.appendChild(p);
    const base = `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w + rear + (Math.random() - 0.5) * 6)}px),calc(${yv.toFixed(2)}vh + ${Math.round(h / 2 - 5 + (Math.random() - 0.5) * 6)}px))`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 1 }, { transform: `${base} translate(${-d * (4 + Math.random() * 10)}px,${10 + Math.random() * 10}px) scale(.4)`, opacity: 0 }],
      { duration: 650 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    if (!(await run.sleep(55))) break;
  }
  const ok = await flight;
  if (cycle) cycle.cancel();
  el.remove(); // the window's overlay lives on: take the flyer out
  return ok;
}

// 1–3 things fall from a flyby onto card tops below its path, sit 8 s and
// fade (flyby fills o.d…ms); card-tied: a scroll fades them for good.
function dropOnCards(run, o) {
  const { d, w, h, path, ms } = o, vw = innerWidth, vh = innerHeight, gen = run.giftGen, n = o.n || 1 + Math.floor(Math.random() * 3);
  const cards = DECOR.forPass(run.owner), plan = [];
  const yAt = (t) => (path(t).yv * vh) / 100 + h / 2 - 6; // under the flyer, px
  const tAt = (X) => { const u = (X - w / 2 + w) / (vw + w); return d > 0 ? u : 1 - u; }; // flyer centre over X
  if (cards.length >= 2) {
    for (const c of cards.slice().sort(() => Math.random() - 0.5)) {
      if (plan.length >= n || c.r - c.l < 40) continue;
      const X = c.l + 14 + Math.random() * (c.r - c.l - 28), t = tAt(X);
      if (t > 0.06 && t < 0.94 && c.top > yAt(t) + 30 && !plan.some((p) => Math.abs(p.t - t) < 0.08)) plan.push({ t, X, c });
    }
  } else for (let i = 0; i < n; i++) { const t = 0.2 + Math.random() * 0.6, u = d > 0 ? t : 1 - t; plan.push({ t, X: u * vw + (u - 1) * w + w / 2, c: null }); }
  for (const { t, X, c } of plan) run.later(t * ms, () => {
    if (gen !== run.giftGen) return; // a scroll came first: positions are stale
    const sp = o.sprites[Math.floor(Math.random() * o.sprites.length)], el = run.actor(sp, o.name || "drop");
    el.dataset.sfTied = "";
    const y0 = yAt(t), land = c ? c.top - (c.cap ? 2 : 0) : vh + sp.h + 10;
    const at = (y) => ({ transform: `translate(${Math.round(X - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px)` });
    const g = { el, card: c && c.el, x: X, top: c && c.top };
    run.gifts.add(g);
    run.fx(el, [at(y0), at(land)], { duration: 350 + Math.sqrt(Math.max(1, land - y0)) * 30, easing: "cubic-bezier(.55,0,1,.45)", fill: "forwards" }).finished.then(() => {
      if (!run.gifts.has(g)) return;
      if (!c) { run.gifts.delete(g); el.remove(); return; }
      run.fx(el.sq, [{ transform: "translateY(0) scale(1.2,.8)" }, { transform: "translateY(-7px) scale(.95,1.05)", offset: 0.4 }, { transform: "translateY(0) scale(1,1)" }], { duration: 380, easing: "ease-out" });
      if (c.cap) { puff(run, X, land); CAPS.dent(c, X); }
      run.later(8000, () => run.vanish(g, 400));
    }, () => {});
  });
}

// ---- fireflies: one picture for every show's fireflies (FIREFLY,
// core/20-art.js): a small bug with a quiet outline, a lamp of a few pixels
// and a soft halo with a faint darker shade, so it reads on a white card and
// on the night sky alike. Its lamp comes up and dies away over FIREFLY_RAMP
// ms or more each way, never quite out; it never blinks. While the lamp is
// down the bug itself is dimmer (FIREFLY_DIM), so it does not sit on a
// card's text as a dark speck.
const FIREFLY_RAMP = 2000, FIREFLY_LOW = 0.1, FIREFLY_DIM = 0.5, FIREFLY_HALO = 26, FIREFLY_MAX = 10, FIREFLY_MAX_PHONE = 6;
const FIREFLY_GLOW = "radial-gradient(circle,rgba(226,255,110,.85) 0%,rgba(200,240,80,.38) 30%,rgba(70,90,20,.22) 55%,rgba(70,90,20,0) 72%)";
const FIREFLY_AT = [4, 5]; // the abdomen's centre in the 14 × 8 px picture (facing right): the halo's
// The slow cycle of one lamp: up over 2.0–2.8 s, held 0.6–1.4 s, down over
// 2.4–3.4 s, dark for 1.5–4 s. → { keyframes (opacity), duration (ms) }
function lampCycle(rnd = Math.random) {
  const ms = (lo, hi) => lo + Math.round((hi - lo) * rnd());
  const up = ms(FIREFLY_RAMP, 2800), hold = ms(600, 1400), down = ms(2400, 3400), dark = ms(1500, 4000), all = up + hold + down + dark;
  const e = "ease-in-out";
  return { duration: all, keyframes: [
    { opacity: FIREFLY_LOW, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e },
    { opacity: FIREFLY_LOW, offset: (up + hold + down) / all }, { opacity: FIREFLY_LOW, offset: 1 },
  ] };
}
// The bug's own opacity for a lamp's keyframes: FIREFLY_DIM while it is dark, 1 while it is lit.
const bodyOf = (kf) => kf.map((k) => ({ ...k, opacity: +(FIREFLY_DIM + ((1 - FIREFLY_DIM) * (k.opacity - FIREFLY_LOW)) / (1 - FIREFLY_LOW)).toFixed(4) }));
// Start (or start again) a firefly's lamp cycle at `at` (0…1 of it; random).
function lampStart(run, el, at = Math.random()) {
  const c = lampCycle(), o = { duration: c.duration, iterations: Infinity, delay: -at * c.duration };
  el.cycle = [...el.lamp.map((l) => run.fx(l, c.keyframes, o)), run.fx(el.body, bodyOf(c.keyframes), o)];
}
// Hold the lamp where it is now (no jump) and stop its cycle (for a firefly
// that is gone too: its animations end).
function lampHold(el) {
  for (const a of el.cycle || []) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  el.cycle = [];
}
// One firefly (14 × 8 px; its halo reaches 13 px from the abdomen). o: parent
// (the stage), name ("firefly": data-sf-actor; null: none, data-firefly
// instead, for one inside a decoration), fixed (data-sf-fixed), flip (faces
// left), cycle: false (the caller drives the lamp: lampGlow). → the element;
// el.lamp: its two lamp layers (halo, lamp), el.body: the bug, el.cycle:
// their animations. The run's fireflies no longer on the page (a decoration
// redrawn) have their lamps stopped here, so their animations end.
function firefly(run, o = {}) {
  const S = sharedArt(), sp = S.firefly, parent = o.parent || run.stage, name = o.name === undefined ? "firefly" : o.name;
  const all = run.flies || (run.flies = new Set());
  for (const f of all) if (!f.isConnected) { lampHold(f); all.delete(f); }
  const el = document.createElement("div"), hx = FIREFLY_AT[0] - FIREFLY_HALO / 2, hy = FIREFLY_AT[1] - FIREFLY_HALO / 2;
  if (parent === run.stage) el.className = "a";
  if (name) el.dataset.sfActor = name;
  else el.dataset.firefly = "";
  if (o.fixed) el.dataset.sfFixed = "";
  el.style.cssText = `position:absolute;left:0;top:0;width:${sp.w}px;height:${sp.h}px`;
  el.innerHTML = `<div style="position:absolute;inset:0${o.flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;left:${hx}px;top:${hy}px;width:${FIREFLY_HALO}px;height:${FIREFLY_HALO}px;border-radius:50%;opacity:${FIREFLY_LOW};background:${FIREFLY_GLOW}"></div>`
    + `${imgHtml(sp, 0, 0, { style: `opacity:${FIREFLY_DIM}` })}${imgHtml(S.fireflyLamp, 0, 0, { style: `opacity:${FIREFLY_LOW}` })}</div>`;
  const w = el.firstChild;
  el.lamp = [w.children[0], w.children[2]];
  el.body = w.children[1];
  el.cycle = [];
  parent.appendChild(el);
  all.add(el);
  if (o.cycle !== false) lampStart(run, el);
  return el;
}
// One slow glow of a firefly's lamp: up from where it is (o.up 2000 ms), held
// (o.hold 1000), down to dark (o.down 2400); ramps shorter than FIREFLY_RAMP
// are raised to it. Its own cycle, if it runs, is held for the glow and
// starts again from dark after it. → Promise (true when it glowed).
function lampGlow(run, el, o = {}) {
  const up = Math.max(FIREFLY_RAMP, o.up != null ? o.up : 2000), hold = Math.max(0, o.hold != null ? o.hold : 1000), down = Math.max(FIREFLY_RAMP, o.down != null ? o.down : 2400);
  const all = up + hold + down, cycled = el.cycle && el.cycle.length > 0, e = "ease-in-out";
  lampHold(el);
  const from = Math.max(FIREFLY_LOW, Math.min(1, +el.lamp[0].style.opacity || FIREFLY_LOW));
  const kf = [{ opacity: from, offset: 0, easing: e }, { opacity: 1, offset: up / all }, { opacity: 1, offset: (up + hold) / all, easing: e }, { opacity: FIREFLY_LOW, offset: 1 }];
  const an = [...el.lamp.map((l) => run.fx(l, kf, { duration: all, fill: "forwards" })), run.fx(el.body, bodyOf(kf), { duration: all, fill: "forwards" })];
  return an[0].finished.then(() => {
    el.lamp.forEach((l) => { l.style.opacity = String(FIREFLY_LOW); });
    el.body.style.opacity = String(FIREFLY_DIM);
    an.forEach((a) => a.cancel());
    if (cycled && el.isConnected && !run.dead) lampStart(run, el, 0);
    return !run.dead;
  }, () => false);
}
// The band a swarm drifts in, in vh: [lo, hi] for the top of a firefly, clear
// of the weather strip by its halo's reach and a gap (z: keepClear()), or
// null when less than 8 vh is left. band: [26, 94] (vh) where the strip is at
// the top; when the shows play above a lower strip, from the top bar's line
// down to the strip.
function swarmBand(z, vh, band = [26, 94]) {
  const low = z.under != null && z.under < Infinity, px = (y) => (y / (vh || 1)) * 100;
  const lo = low ? px(z.bottom + 20) : Math.max(band[0], px(z.bottom + 20)), hi = low ? Math.min(band[1], px(z.under - 24)) : band[1];
  return hi - lo >= 8 ? [lo, hi] : null;
}
// A closed wandering loop of 12 points around a home (at most ±9 vw, ±7 vh),
// inside the band and 4–96 vw, flown at an even pace (linear timing): an
// ellipse or a figure of eight, no two points in a row the same. → [[u, v], …]
function swarmPath(band, rnd = Math.random) {
  const ax = 5 + rnd() * 4, ay = Math.min(4 + rnd() * 3, ((band[1] - band[0]) / 2) * 0.9), k = rnd() < 0.5 ? 1 : 2, ph = rnd() * 2 * Math.PI, dir = rnd() < 0.5 ? 1 : -1;
  const home = [4 + ax + rnd() * (92 - 2 * ax), band[0] + ay + rnd() * (band[1] - band[0] - 2 * ay)];
  return Array.from({ length: 12 }, (_, i) => {
    const t = (dir * 2 * Math.PI * i) / 12;
    return [home[0] + ax * Math.cos(t + ph), home[1] + ay * Math.sin(k * t + ph)];
  });
}
// Is a swarm of the run on screen, or still fading out?
const fireflyLit = (run) => (run.swarm || []).some((el) => el.isConnected) || !!(run.swarmOut && run.swarmOut.size);
// The window's swarm, fixed to the screen, brought to n fireflies (at most
// FIREFLY_MAX, FIREFLY_MAX_PHONE on a screen narrower than 600 px): new ones
// fade in one after another (700 ms apart, 2 s each); surplus ones, and those
// whose band no longer fits the strip where it is now, fade out (2 s) and are
// removed. While the swarm is up it looks again every 1.5 s when nothing
// scrolls (a resize, a strip that moved) and refills it. o: band (vh, see
// swarmBand), name ("firefly"). Kept on the run (run.swarm), so every
// sequence can call it; the window's end fades it out (ShowRun.finish).
// → the elements.
function fireflySwarm(run, n, o = {}) {
  const band = swarmBand(keepClear(run.owner), innerHeight, o.band), moved = (b) => !band || Math.abs(b[0] - band[0]) > 3 || Math.abs(b[1] - band[1]) > 3;
  n = run.dead || !band ? 0 : Math.max(0, Math.min(n, innerWidth < 600 ? FIREFLY_MAX_PHONE : FIREFLY_MAX));
  run.swarmN = n;
  run.swarmO = o;
  const live = [];
  for (const el of run.swarm || []) {
    if (!el.isConnected || el.leaving) continue;
    if (moved(el.band) || live.length >= n) fireflyOut(run, el, 2000);
    else live.push(el);
  }
  for (let k = 0; live.length < n; k++) {
    const el = firefly(run, { name: o.name === undefined ? "firefly" : o.name, fixed: true, flip: Math.random() < 0.5 }), pts = swarmPath(band);
    el.band = band;
    el.style.opacity = "0";
    run.fx(el, [...pts, pts[0]].map(([u, v]) => ({ transform: `translate(${u.toFixed(2)}vw,${v.toFixed(2)}vh)` })), { duration: 20000 + Math.random() * 12000, iterations: Infinity, delay: -Math.random() * 20000 });
    run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 2000, delay: k * 700, easing: "ease-in-out", fill: "both" });
    live.push(el);
  }
  run.swarm = live;
  if (n && !run.swarmKeep) {
    run.swarmKeep = true;
    (async () => {
      while (await run.sleep(1500)) {
        if (!run.swarmN) break;
        if (run.calm()) fireflySwarm(run, run.swarmN, run.swarmO);
      }
      run.swarmKeep = false;
    })();
  }
  return live;
}
// Fade one firefly out over ms (from where it is now) and remove it.
function fireflyOut(run, el, ms = 2000) {
  if (el.leaving) return el.leaving;
  const from = +getComputedStyle(el).opacity, out = run.swarmOut || (run.swarmOut = new Set());
  for (const a of el.getAnimations()) if (a.effect && a.effect.target === el && a.effect.getKeyframes().every((k) => k.transform == null)) a.cancel();
  el.style.opacity = String(from);
  const p = (el.leaving = run.fx(el, [{ opacity: from }, { opacity: 0 }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished
    .then(() => true, () => false).then((ok) => { lampHold(el); el.remove(); out.delete(p); return ok; }));
  out.add(p);
  return p;
}
// Fade the whole swarm out (ms) and remove it; waits for fireflies already
// fading too. → Promise (at once when there is none).
function fireflySwarmOut(run, ms = 2000) {
  const all = (run.swarm || []).filter((el) => el.isConnected);
  run.swarm = [];
  run.swarmN = 0;
  return Promise.all([...all.map((el) => fireflyOut(run, el, ms)), ...(run.swarmOut || [])]).then(() => !run.dead);
}
const TOOLKIT = { byTop, upperCards, keepChoice, ownCard, pickCard, boxesOf, firstBox, frameHtml, frameEl, setFrame, imgHtml, wearFrame, glowHtml, rise, cardSpots, spotFrame, tilesHtml, setTiles, cycleTiles, edgeStrip, puff, breath, breather, LOOKS, windOf, WIND_SWAY, sway, actorAt, shown, arcFrames, actorNamed, follow, followTrail, cardPass, hopOut, cast, castPass, legDir, onLeg, trailSpot, stretchLeg, cardLeg, edgeLeg, legOnCard, routeVia, routeStops, groupPass, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, blank, stamp, dots, mirror, padTo, grid, out, px, hl, shadesOn, snowTop, PAL, UMBRELLA, sharedArt, FIREFLY, FIREFLY_LAMP, FIREFLY_PAL, FIREFLY_RAMP, FIREFLY_AT, FIREFLY_DIM, FIREFLY_MAX, lampCycle, firefly, lampGlow, lampHold, bodyOf, swarmBand, swarmPath, fireflySwarm, fireflyOut, fireflySwarmOut };

// ==== core/80-seasons.js ====
// ---------------------------------------------------------------- season registry
// Every season file calls defineSeason({...}) once (dev/SEASONS.md has the
// full contract). Fields:
//   id          "christmas" (= the file name; lowercase, digits, hyphens)
//   name        "Christmas" (for people: self-test, docs)
//   date        a DATE rule for the day(s) of a dated season, or
//   weather     the condition of a weather moment (no date; plays only when
//               no dated season is active on the date), as data:
//               { family, condition, band, phase, phaseBy }, each a value or
//               a list (phaseBy: "sun" when the phase comes from the sun
//               entity or is forced, "weather" when there is no sun entity),
//               all given must hold (the snowman: { family: "snow" }); the
//               core knows it without the show file. (A function of ctx
//               works for tests, not in a show file.)
//   parts       { lead: { days = 2, phases }, day: { phases }, after: { days = 2, phases } }
//               (a number is the same as { days }); phases: only plays in
//               these phases of the day (e.g. ["dusk", "night"]); a phase
//               that does not come that day (polar day or night) means the
//               part does not play: nothing waits for it (phaseOk)
//   cultures    a holiday's calendars, ["romania"]: a card with one of them
//               in force (shows.cultures, else DEFAULT_CULTURES) switches it
//               on unless it says otherwise; a key of CULTURES. Everyday
//               shows have none
//   defaultOn   true or false: whether an everyday show (or a holiday that
//               names no culture) is on when the card says nothing of it
//   region      where a holiday is kept, for people (the editor's tags; it
//               plays no part in the overlap rule): "nationwide", or the
//               regions by name, broadest first ("Muntenia" or ["Muntenia",
//               "Dobrogea"]); kept as a list. An everyday show has none.
//   snowCaps    caps on every card while it snows; default true for every
//               show. They follow the weather, never the calendar: a show
//               may set false only when its own scene covers the card tops
//               (docs/DECISIONS.md, "Snow caps follow the weather")
//   play        async (run, ctx) → one sequence; the scheduler repeats it
//   art         { name: { frames, scale, ring, pal } } (sprite data, checked by the tests)
//   selftest    what the live self-test looks for (see the self-test file)
//   internals   anything the season's own unit tests need (not an API)
// There is no priority field (makeSeason rejects one): overlaps follow the
// overlap rule in 30-calendar.js (better).
const SEASONS = [];
const PARTS = ["lead", "day", "after"];
const WHEN_KEYS = ["family", "condition", "band", "phase", "phaseBy"];
// A key a context may leave out, and what that means (a test's context).
const WHEN_DEFAULT = { phaseBy: "sun" };
// The card's phases of the day (SF.PHASES; here too for the build's facts sandbox).
const DAY_PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
// The season object with its defaults filled in (not registered).
function makeSeason(spec) {
  const s = { defaultOn: true, ...spec };
  if (!/^[a-z][a-z0-9-]*$/.test(String(s.id))) throw new Error(`${NAMES.log}: bad season id ${s.id}`);
  if ("priority" in s) throw new Error(`${NAMES.log}: season ${s.id} sets priority, which no longer exists: overlaps follow the overlap rule (dev/SEASONS.md); remove the field`);
  if (!s.weather && !(s.date && typeof s.date.occ === "function")) throw new Error(`${NAMES.log}: season ${s.id} needs a date rule (DATE.…) or a weather condition`);
  s.kind = s.weather ? "weather" : "date";
  if (s.cultures !== undefined) {
    if (s.kind === "weather") throw new Error(`${NAMES.log}: season ${s.id}: an everyday show belongs to no culture (cultures)`);
    if (!(Array.isArray(s.cultures) && s.cultures.length && s.cultures.every((c) => typeof c === "string" && /^[a-z][a-z0-9-]*$/.test(c)))) throw new Error(`${NAMES.log}: season ${s.id}: cultures: a list of calendar ids, e.g. ["romania"]`);
  }
  if (s.weather && typeof s.weather === "object") {
    const when = {};
    for (const [k, v] of Object.entries(s.weather)) {
      if (!WHEN_KEYS.includes(k)) throw new Error(`${NAMES.log}: season ${s.id}: weather.${k}: use ${WHEN_KEYS.join(", ")}`);
      when[k] = [].concat(v).map(String);
    }
    Object.defineProperty(s, "when", { value: when, configurable: true }); // the condition as data (factsOf)
    s.weather = (ctx) => Object.entries(when).every(([k, v]) => v.includes(ctx[k] == null && k in WHEN_DEFAULT ? WHEN_DEFAULT[k] : ctx[k]));
  }
  const p = s.parts || {}, part = (v, def) => (typeof v === "number" ? { days: v } : { days: def, ...(v || {}) });
  s.parts = { lead: part(p.lead, 2), day: { ...(p.day || {}) }, after: part(p.after, 2) };
  if (s.kind === "weather") s.parts.lead.days = s.parts.after.days = 0;
  for (const k of PARTS) {
    const ph = s.parts[k].phases;
    if (ph !== undefined && !(Array.isArray(ph) && ph.length && ph.every((x) => DAY_PHASES.includes(x)))) {
      throw new Error(`${NAMES.log}: season ${s.id}: parts.${k}.phases: a list of ${DAY_PHASES.join(", ")}`);
    }
  }
  if (s.region !== undefined) s.region = [].concat(s.region); // checked by the build (dev/build.mjs, regionOf)
  if (s.snowCaps === undefined) s.snowCaps = true;
  s.caps = (ctx) => !!s.snowCaps && ctx.family === "snow";
  return s;
}
// The calendar facts of a season: what the core knows of a show without its
// code (id, name, date rule as data, parts, default, snow caps, region).
// Plain JSON.
function factsOf(s) {
  const part = (p, days) => ({ ...(days ? { days: p.days } : {}), ...(p.phases ? { phases: [...p.phases] } : {}) });
  if (s.kind === "date" && !s.date.how) throw new Error(`${NAMES.log}: show ${s.id}: a show's date rule must be DATE.fixed, orthodoxEaster, westernEaster or nthWeekday (the core keeps it as data)`);
  if (s.kind === "weather" && !s.when) throw new Error(`${NAMES.log}: show ${s.id}: a show's weather condition must be data, e.g. weather: { family: "snow" } (the core keeps it)`);
  if (typeof s.defaultOn !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: defaultOn must be true or false`);
  if (typeof s.snowCaps !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: snowCaps must be true or false`);
  for (const c of s.cultures || []) if (!Object.prototype.hasOwnProperty.call(CULTURES, c)) throw new Error(`${NAMES.log}: show ${s.id}: unknown culture ${c} (CULTURES in core/80-seasons.js lists them)`);
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: JSON.parse(JSON.stringify(s.when)) }),
    ...(s.cultures ? { cultures: [...s.cultures] } : {}),
    parts: { lead: part(s.parts.lead, true), day: part(s.parts.day), after: part(s.parts.after, true) },
    defaultOn: s.defaultOn, snowCaps: s.snowCaps, ...(s.region ? { region: [...s.region] } : {}),
  };
}
// A season known only from its facts: dated or a weather moment (its
// condition is data, so it resolves as the show would), with no code yet
// (loaded: false). Its show file's defineSeason fills it in.
function fromFacts(f) {
  const s = makeSeason({ ...f, date: f.date ? DATE[f.date[0]](...f.date.slice(1)) : undefined });
  s.loaded = false;
  return s;
}
// A season file registers its code. A season the core knows from its facts
// is filled in, the same object (its facts must not differ: both come from
// the same build); any other is added.
function defineSeason(spec) {
  const s = makeSeason(spec), known = SEASONS.find((x) => x.id === s.id), arts = ART_MADE.splice(0);
  if (known && known.loaded) throw new Error(`${NAMES.log}: season ${s.id} defined twice`);
  s.loaded = true;
  if (known && JSON.stringify(factsOf(s)) !== JSON.stringify(factsOf(known))) throw new Error(`${NAMES.log}: show ${s.id}: its calendar facts differ from the core's: rebuild`);
  const out = known ? Object.assign(known, s) : (SEASONS.push(s), s);
  Object.defineProperty(out, "arts", { value: arts, configurable: true }); // the art its file made (not a field)
  return out;
}
// The calendar facts of every show of this build, in file order. The build
// (dev/build.mjs) writes them here from each show's own defineSeason, so the
// core knows when every show is due without loading it.
const SHOW_FACTS = [
  {"id":"anul-nou","name":"Anul Nou","date":["fixed",12,31,1,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"armindeni","name":"Armindeni","date":["fixed",5,1,5,1],"cultures":["romania"],"parts":{"lead":{"days":1},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"boboteaza","name":"Boboteaza","date":["fixed",1,6,1,7],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"caloianul","name":"Caloianul","date":["orthodoxEaster",16,3],"cultures":["romania"],"parts":{"lead":{"days":1},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["Muntenia","Dobrogea"]},
  {"id":"christmas","name":"Christmas","date":["fixed",12,25,12,25],"cultures":["romania"],"parts":{"lead":{"days":4},"day":{},"after":{"days":3}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"cucii","name":"Cucii","date":["orthodoxEaster",-48,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Muntenia"]},
  {"id":"dragobete","name":"Dragobete","date":["fixed",2,24,2,24],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"fireflies","name":"Fireflies","weather":{"condition":["clear-night","sunny","partlycloudy"],"band":["mild","warm","hot"],"phase":["night"],"phaseBy":["sun"]},"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true},
  {"id":"florii","name":"Florii","date":["orthodoxEaster",-7,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"ignat","name":"Ignat","date":["fixed",12,20,12,20],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"junii-brasovului","name":"Junii Brașovului","date":["orthodoxEaster",7,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"region":["Transilvania"]},
  {"id":"lazarelul","name":"Lăzărelul","date":["orthodoxEaster",-8,1],"cultures":["romania"],"parts":{"lead":{"days":1},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Dobrogea"]},
  {"id":"martisor","name":"Mărțișor","date":["fixed",3,1,3,9],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"maslenita","name":"Maslenița","date":["orthodoxEaster",-49,1],"cultures":["romania"],"parts":{"lead":{"days":6},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Dobrogea"]},
  {"id":"mos-nicolae","name":"Moș Nicolae","date":["fixed",12,6,12,6],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"opt-martie","name":"8 Martie","date":["fixed",3,8,3,8],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"paparuda","name":"Paparuda","date":["orthodoxEaster",18,1],"cultures":["romania"],"parts":{"lead":{"days":1},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Muntenia","Oltenia","Dobrogea"]},
  {"id":"paste","name":"Paște","date":["orthodoxEaster",0,3],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"rusalii","name":"Rusalii","date":["orthodoxEaster",49,2],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"sambra-oilor","name":"Sâmbra oilor","date":["nthWeekday",5,0,1,1,7],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["Maramureș","Țara Oașului"]},
  {"id":"sanziene","name":"Sânziene","date":["fixed",6,24,6,24],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"sf-andrei","name":"Sfântul Andrei","date":["fixed",11,30,11,30],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"sf-ilie","name":"Sfântul Ilie","date":["fixed",7,20,7,20],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"sf-maria","name":"Sfânta Maria","date":["fixed",8,15,8,15],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"snowman","name":"Snowman","weather":{"family":["snow"]},"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true},
  {"id":"tanjaua","name":"Tânjaua de pe Mara","date":["nthWeekday",5,0,2,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":1}},"defaultOn":true,"snowCaps":true,"region":["Maramureș"]},
  {"id":"unu-iunie","name":"1 Iunie","date":["fixed",6,1,6,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
  {"id":"ziua-nationala","name":"1 Decembrie","date":["fixed",12,1,12,1],"cultures":["romania"],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true,"region":["nationwide"]},
];
for (const f of SHOW_FACTS) SEASONS.push(fromFacts(f));
// ---- which shows are on (docs/DECISIONS.md, "Choosing shows"; seasonOn)
// The calendars a show can name, with their names for people.
const CULTURES = Object.freeze({ romania: "Romania" });
// In force without shows.cultures: the first calendar, for good, so no
// dashboard changes when a second one ships (dev/EDITOR.md, question 2).
const DEFAULT_CULTURES = Object.freeze(["romania"]);
const isPlainMap = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const hasOwn = (m, k) => isPlainMap(m) && Object.prototype.hasOwnProperty.call(m, k);
// An everyday show (a weather moment; season objects and calendar facts alike).
const isEveryday = (s) => (s.kind ? s.kind === "weather" : !!s.weather);
// The calendars in force for a card config.
function culturesOf(cfg) {
  const c = cfg && isPlainMap(cfg.shows) ? cfg.shows.cultures : null;
  return Array.isArray(c) ? c : DEFAULT_CULTURES;
}
// A show the card names nowhere: a holiday with cultures follows them; any
// other show its defaultOn.
const preselected = (s, cultures) => (!isEveryday(s) && s.cultures ? s.cultures.some((c) => cultures.includes(c)) : s.defaultOn !== false);
// Is a show switched on for this card? shows.holidays / shows.everyday
// first, then the old seasons: (anything but false is on), then the
// preselection. (seasonal: false is the scheduler's.)
function seasonOn(s, cfg) {
  const sh = cfg && isPlainMap(cfg.shows) ? cfg.shows : null, m = sh && sh[isEveryday(s) ? "everyday" : "holidays"];
  if (hasOwn(m, s.id) && typeof m[s.id] === "boolean") return m[s.id];
  if (hasOwn(cfg && cfg.seasons, s.id)) return cfg.seasons[s.id] !== false;
  return preselected(s, culturesOf(cfg));
}
// What is wrong with a card's shows: (a message), or null.
function showsProblem(cfg) {
  const sh = cfg && cfg.shows;
  if (sh == null) return null;
  if (!isPlainMap(sh)) return "'shows' must be a map (cultures, holidays, everyday)";
  if (sh.cultures != null && !(Array.isArray(sh.cultures) && sh.cultures.every((c) => typeof c === "string"))) return "'shows.cultures' must be a list of calendar ids, e.g. [romania]";
  for (const k of ["holidays", "everyday"]) {
    const m = sh[k];
    if (m != null && !(isPlainMap(m) && Object.values(m).every((v) => typeof v === "boolean"))) return `'shows.${k}' must map show ids to true or false`;
  }
  return null;
}

// The beats due for a card on its effective date, by id, among the seasons
// switched on: what the calendar resolves (several when they take turns),
// else a weather moment whose condition holds, else [].
function dueBeats(o) {
  const cfg = o._config || {}, n = DAY.of(o._date());
  const on = SEASONS.filter((s) => seasonOn(s, cfg));
  const list = resolveAll(n, on);
  if (list.length) return list;
  const moments = on.filter((s) => s.kind === "weather").sort((a, b) => (a.id < b.id ? -1 : 1));
  if (!moments.length) return [];
  const ctx = seasonCtx(o), s = moments.find((m) => safely(() => m.weather(ctx)));
  return s ? [forcedBeat(s, n)] : [];
}
// Shows that take turns (docs/DECISIONS.md, "Calendar"): whose turn it is,
// page-wide and in memory only (nothing stored): the first id at or after
// TURN.at, round to the start. Null (a page just opened): the turn of the
// run window the clock is in (a run and a pause long), so short visits at
// different times see each show. The scheduler moves it on after each
// window that played one of them.
const TURN = { at: null };
const firstTurn = (list, cfg) => list[Math.floor(Date.now() / (SHOW.runMs(cfg) + SHOW.pauseMs(cfg))) % list.length].id;
// The beat whose turn it is among `list` (dueBeats), for card o: from
// TURN.at on, the first that may play now (its phase gate open; ok(season):
// the scheduler's "its file is here"), else the first whose file is here,
// else the turn itself. With several, the beat carries `turns`: their ids.
function takeTurn(list, o, ok = () => true) {
  if (list.length < 2) return list[0] || null;
  const first = list.indexOf(turnOf(list, TURN.at == null ? firstTurn(list, o._config || {}) : TURN.at)), order = [...list.slice(first), ...list.slice(0, first)], ctx = seasonCtx(o);
  const b = order.find((x) => ok(x.season) && phaseOk(x, ctx)) || order.find((x) => ok(x.season)) || order[0];
  b.turns = list.map((x) => x.id);
  return b;
}
// The beat to play for a card: the given id (playSeasonal), else the season
// from the page address (sf_preview), else its seasonal_preview, else what
// is due on its effective date (dueBeats), the one whose turn it is when
// several take turns (takeTurn; ok as there).
// id / seasonal_preview: "christmas", "christmas:lead", "christmas:lead:1".
function seasonFor(o, id, ok) {
  const cfg = o._config || {}, want = id || (URLP && URLP.season) || cfg.seasonal_preview;
  if (want) {
    const p = parsePick(want), s = SEASONS.find((x) => x.id === p.id);
    return s && p.part !== "?" ? forcedBeat(s, DAY.of(o._date()), p.part, p.index) : null;
  }
  return takeTurn(dueBeats(o), o, ok);
}
// May this beat play now? A part limited to some phases of the day
// (parts.<part>.phases) plays only while the sun is in one of them. The rule
// for a phase that may never come (polar day, polar night, a day without a
// dawn or a dusk): that part does not play, and nothing waits or stalls for
// it; the show's other parts, and anything not tied to that phase, play as
// usual. The phase is read from the sun as always; there is no solar
// calculation and no stand-in phase (docs/DECISIONS.md).
const phaseOk = (b, ctx) => !b.phases || b.phases.includes(ctx.phase);
// The window's own show among those due for card o now, also when it is not
// its turn (then with `turns`, as takeTurn gives it), or null.
function dueOwn(o, id) {
  const list = dueBeats(o), b = list.find((x) => x.id === id);
  if (b && list.length > 1) b.turns = list.map((x) => x.id);
  return b || null;
}
// The beat that may play now for a card (id: as for seasonFor), or null.
function beatNow(o, id) {
  const b = seasonFor(o, id);
  return b && phaseOk(b, seasonCtx(o)) ? b : null;
}
// The weather side of the context: the effective inputs, overrides applied.
function seasonCtx(o) {
  const sc = o._sc || {};
  return {
    date: o._date(), condition: sc.condition, family: SF.FAMILY[sc.condition] || "cloudy", band: sc.band, phase: sc.phase, phaseBy: sc.phaseBy === "weather" ? "weather" : "sun",
    rising: sc.rising === undefined ? null : sc.rising, temperature: sc.tempC, feelsLike: sc.feelsC, dark: !!sc.dark,
  };
}
// What play() and decorations get: the weather context plus the beat.
function beatCtx(o, b) {
  const c = seasonCtx(o);
  if (!b) return c;
  return { ...c, season: b.id, kind: b.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay };
}

// ==== core/85-loader.js ====
// ---------------------------------------------------------------- show files
// Every show ships as its own file next to this one (skyfolk-show-<id>.js,
// NAMES.showFile), loaded with import() only when it is needed
// (docs/DECISIONS.md, "Show files"):
//   - before a window: the scheduler waits for the due show's file (for
//     shows that take turns on a day: all of their files);
//   - at the end of a window: the show due at the next look and the one due
//     after the next (solar) midnight (a holiday's lead-up, day and afterglow are one
//     file), every one of them when shows take turns, so a dashboard left
//     open gets a newly due show without a reload;
//   - everyday shows (weather moments): once, at the first look after the
//     card appears, if switched on;
//   - sf_preview, seasonal_preview, playSeasonal(id) and the self-test: the
//     show they name, first.
// Nothing is requested with reduced motion or seasonal: false. A file that
// cannot be fetched is skipped silently (one console line names it) and
// tried again at later looks, with growing gaps and a slightly different
// address each time (a browser keeps a failed import); after a few failures,
// not again until the next day or a reload. A file that is not valid code
// or throws while it loads is caught like any show error: that show stays off for the page's
// life. Every show file states the exact version it was built with; the core
// refuses another version (one console line), plays no show from it and
// keeps the sky. A show's painted sprites are released when it stops being
// the current one.
//
// The show file is a module: `export const version`, `export const id`, and
// a default function of one argument, the core's toolkit (kit() below), that
// runs the show's own code; its defineSeason fills in the season the core
// already knows from its calendar facts (core/80-seasons.js).

// Pure: a show file's URL from this module's own URL: the same folder and
// the same query string (the install's cache tag), the hash dropped, as for
// the self-test (selfTestUrl). A retry (attempt > 0) adds sf_retry=<n>.
// (file: another file of the folder, the editor's: editorUrl.)
function showUrl(moduleUrl, id, attempt = 0, file = `${NAMES.showFile}${id}.js`) {
  const me = new URL(moduleUrl), url = new URL(file, me);
  url.search = attempt ? `${me.search ? `${me.search}&` : "?"}sf_retry=${attempt}` : me.search;
  url.hash = "";
  return url.href;
}

// The core names show files use, handed to each as its toolkit. The build
// writes the list (dev/build.mjs, namesUsed over every show of the build).
const kit = () => ({ CAPS, CSS, DATE, DECOR, FIREFLY, KEEP, LOOKS, NAMES, PAL, PARTS, SF, SHOW, ShowRun, WIND_SWAY, actorAt, actorNamed, arcFrames, blank, bodyOf, boxesOf, breath, breather, byTop, cardLeg, cardPass, cardSpots, cast, castPass, clearPath, cycleTiles, defineSeason, dots, dropOnCards, edgeLeg, edgeStrip, firefly, fireflySwarm, fireflySwarmOut, firstBox, flyby, follow, followTrail, fr, frameEl, frameHtml, glowHtml, grid, groupPass, headroom, hl, hopOut, imgHtml, keepChoice, keepClear, lampGlow, lazyArt, legDir, legOnCard, mirror, onLeg, orthodoxEaster, out, ownCard, padTo, paint, particle, perches, pickCard, platforms, puff, px, rise, route, routeStops, routeVia, rule, seasonFor, setFrame, shadesOn, sharedArt, shown, snowTop, spotFrame, stamp, stretchLeg, sway, sweat, trailSpot, upperCards, wearFrame, windOf, zoneBox });

const LOADER = {
  RETRY: [60000, 5 * 60000, 15 * 60000], // the gap after the 1st, 2nd and 3rd failure; after the 4th: the next day
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  state: new Map(), // id → { p (pending Promise), fails, next (ms), day (of the last failure), off: "broken" | "version" | null }
  told: new Set(), // console lines already written
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { p: null, fails: 0, next: 0, day: null, off: null, tries: 0 });
    return this.state.get(id);
  },
  // May show files be requested for this card? Not with seasonal: false,
  // reduced motion (unless forced) or a hidden tab.
  wanted: (o) => !!(o && o._config && o._config.seasonal !== false && !SHOW.reduced() && !document.hidden),
  // Is this season's code here and usable?
  ready(s) { return !!(s && s.loaded && !this.st(s.id).off); },
  once(key, text) {
    if (this.told.has(key)) return;
    this.told.add(key);
    console.warn(`${NAMES.log}: ${text}`);
  },
  // Load one show's file → Promise<true> once its code is here, false when
  // it is not (failed, refused, waiting for a retry, or not a known show).
  load(id, now = Date.now()) {
    const s = SEASONS.find((x) => x.id === id);
    if (!s) return Promise.resolve(false);
    const st = this.st(id);
    if (st.off) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (st.p) return st.p;
    if (st.fails > this.RETRY.length) {
      if (DAY.of(new Date(now)) === st.day) return Promise.resolve(false);
      st.fails = 0; // a new day: try again
    }
    if (st.fails && now < st.next) return Promise.resolve(false);
    const file = `${NAMES.showFile}${id}.js`;
    st.p = Promise.resolve()
      .then(() => this.importer(showUrl(this.base, id, st.tries++)))
      .then((m) => this.take(s, st, m, file), (e) => {
        if (e instanceof SyntaxError) { st.off = "broken"; return false; } // fetched but not valid code: like a show that throws
        st.fails++;
        st.day = DAY.of(new Date(now));
        st.next = now + (this.RETRY[st.fails - 1] || 0);
        this.once(`missing ${file}`, `could not load ${file} (next to the card); that show is skipped and tried again later`);
        return false;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  take(s, st, m, file) {
    const want = VERSION + NAMES.stamp;
    if (!m || m.version !== want) {
      st.off = "version";
      this.once("version", `${file} is from version ${m && m.version}, this card is ${want}: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
      return false;
    }
    try {
      m.default({ ...kit(), defineSeason: (spec) => { if (!spec || spec.id !== s.id) throw new Error(`${file} defines ${spec && spec.id}`); return defineSeason(spec); } });
      if (!s.loaded) throw new Error(`${file} defined no show`);
    } catch (e) {
      st.off = "broken"; // like any show error: silent, and off for this page
      ART_MADE.length = 0; // art its file made before it threw is no other show's
      return false;
    }
    return true;
  },
  // The weather moments switched on for this card and not here yet (at the
  // first look; a failed one again at later looks, as load() allows) → a
  // Promise while some are loading, else null.
  everyday(o) {
    if (!this.wanted(o)) return null;
    const todo = SEASONS.filter((s) => s.kind === "weather" && !s.loaded && !this.st(s.id).off && seasonOn(s, o._config));
    return todo.length ? Promise.all(todo.map((s) => this.load(s.id))) : null;
  },
  // At the end of a window: the shows due at the next look and after the
  // next midnight (the effective date's: solar midnight, card _date()),
  // all of those that take turns.
  // Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o)) return Promise.resolve();
    const on = SEASONS.filter((s) => seasonOn(s, o._config));
    const next = DAY.of(o._date(Date.now() + SHOW.pauseMs(o._config))), midnight = DAY.of(o._date()) + 1;
    const due = [...new Set([...resolveAll(next, on), ...resolveAll(midnight, on)].map((b) => b.id))]; // every show taking turns
    const cur = seasonFor(o);
    this.release(new Set([...due, ...(cur ? [cur.id, ...(cur.turns || [])] : [])]));
    return Promise.all(due.map((id) => this.load(id)));
  },
  // Release the painted sprites of every show not in keep.
  release(keep) {
    for (const s of SEASONS) if (!keep.has(s.id) && s.arts) for (const a of s.arts) a.release();
  },
};

// ==== core/90-schedule.js ====
// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances:
// sequences loop for seasonal_run minutes (the one in progress finishes),
// then a pause of seasonal_pause minutes, and again. When the card appears or
// the tab comes back, a fresh window starts ~1.8 s later, but at most once a
// minute after the last window ended (quick tab flicks do not replay it).
// While idle (no window, a look pending), a change of what is due (another
// show, another part or day of its story, its phase gate opening, a new
// phase of the day for the show due), seen on the card's state updates,
// brings the next look forward the same way (nudge), so a newly due show
// starts within seconds, not after the pause; a weather change that leaves
// the same show due keeps the rhythm. A window that ends with something
// else due than what it played is followed by a fresh look the same way.
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // no fresh window within a minute of the last one ending
  timer: 0,
  at: 0, // when the pending look is due (Date.now() ms)
  seen: null, // what was due at the last look, or what the running window plays (see due); null before the first look
  run: null,
  last: 0, // when the last window ended (Date.now() ms)
  ticket: 0, // the latest play() or stop(); see play()
  owner() {
    for (const c of SkyfolkCard._live) if (c._config && c._config.seasonal !== false) return c;
    return null;
  },
  // sf_preview=…,force in the page address plays anyway (this page only),
  // and so does the editor's ▶ preview while it runs (force, set by
  // editorPreview in card/30-editor.js).
  force: false,
  reduced() { return !this.force && !(URLP && URLP.force) && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); },
  minutes: (v, def, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || def)) * 60000,
  runMs(cfg) { return this.minutes(cfg.seasonal_run, 1, 0.25, 10); },
  pauseMs(cfg) { return this.minutes(cfg.seasonal_pause, 3, 0.5, 240); },
  // Schedule the next window (default: a fresh one soon, see COOL). No-op
  // while one is pending or playing, unless a delay is given.
  arm(delay) {
    if (this.run || document.hidden || !this.owner()) return;
    if (delay == null) {
      if (this.timer) return;
      delay = Math.max(this.FIRST, this.last + this.COOL - Date.now());
    }
    clearTimeout(this.timer);
    this.at = Date.now() + delay;
    this.timer = setTimeout(() => { this.timer = 0; this.play(); }, delay);
  },
  // What is due for a card, as a key: the show the calendar (or the weather,
  // for a weather moment) resolves, its part and day, whether its phase gate
  // lets it play, and the phase of the day (a show plays each phase its own
  // way: Christmas Eve's Santa from dusk). "" when nothing is due. The raw
  // weather is not in it: a change of weather that leaves the same show due
  // changes nothing.
  due(o, b = seasonFor(o)) {
    if (!b) return "";
    const ctx = seasonCtx(o);
    return [b.id, b.part, b.dayIndex, phaseOk(b, ctx) ? "on" : "off", ctx.phase].join("|");
  },
  playable: (key) => !!key && key.split("|")[3] === "on",
  // The fresh-look delay: soon, but not within COOL of the last window.
  soon() { return Math.max(this.FIRST, this.last + this.COOL - Date.now()); },
  // The card's state was updated (set hass). If, while idle (no window
  // running, a look pending), a show that may play now is due and what is
  // due changed since the last look, the next look comes at the usual start
  // delay, still not within COOL of the last window. Nothing is fetched or
  // stored; a window that is running is left alone (see play()).
  nudge(o) {
    if (o !== this.owner() || this.run || !this.timer || this.seen == null) return;
    const now = this.due(o);
    if (now === this.seen || !this.playable(now)) return;
    this.seen = now;
    const delay = this.soon();
    if (Date.now() + delay < this.at) this.arm(delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  // The show's file is loaded first (core/85-loader.js). A newer play() or
  // stop() while it loads wins (ticket); after a load everything is looked
  // at again (the card, its config, the date, the weather may have changed).
  // A show whose file is not here is skipped like a date without a show.
  async play(id, given) {
    const ticket = ++this.ticket, fresh = () => ticket === this.ticket;
    let owner = given || this.owner();
    if (!owner || !owner._config) return false;
    // Not started: an automatic look comes back after a pause (the date, the
    // weather or the time of day may change); after a playSeasonal(id) the
    // schedule goes on (arm() keeps a look that is already pending).
    const later = () => { if (fresh()) this.arm(id ? undefined : this.pauseMs(owner._config)); return false; };
    if (!id) LOADER.everyday(owner); // preloaded, not waited for
    // (no await when the show is here: then a window starts at once)
    // Shows that take turns: all their files are loaded, the pick's waited
    // for (the others too when it fails); the turn passes over one whose
    // file is not here (it is tried again at later looks).
    let pick = seasonFor(owner, id);
    for (let i = 0; i < 3 && pick && !LOADER.ready(pick.season) && LOADER.wanted(owner); i++) {
      const others = (pick.turns || []).filter((x) => x !== pick.id).map((x) => LOADER.load(x));
      if (!(await LOADER.load(pick.id))) await Promise.all(others);
      if (!fresh()) return false; // stopped, or a newer play() (which arms if it does not start)
      owner = given || this.owner();
      if (!owner || !owner._config || (given && !SkyfolkCard._live.has(given))) return false;
      pick = seasonFor(owner, id, (s) => LOADER.ready(s));
    }
    const cfg = owner._config;
    this.seen = this.due(owner);
    if (pick && !LOADER.ready(pick.season)) pick = null;
    if (!pick || !phaseOk(pick, seasonCtx(owner)) || this.reduced() || document.hidden) return later();
    this.stop();
    const run = (this.run = new ShowRun(owner, pick)), end = Date.now() + this.runMs(cfg);
    const forced = !!(id || (URLP && URLP.season) || cfg.seasonal_preview);
    run.endsAt = end;
    run.forced = forced;
    run.watch();
    try {
      do await pick.season.play(run, run.ctx());
      while (!run.dead && Date.now() < end && (await run.sleep(2000 + Math.random() * 1000)) && Date.now() < end && (forced || this.still(run)));
    } catch (e) {
      // a show must never break the dashboard
    }
    if (!run.dead) await run.finish();
    run.kill();
    // Shows that take turns: the next window is the next one's (also after
    // a window cut short), whatever the lengths of their main days.
    const turn = !forced && run.pick.turns ? nextTurn(run.pick.turns, run.pick.id) : null;
    if (this.run !== run) { // stopped, or replaced by another window
      if (turn) TURN.at = turn;
      return true;
    }
    this.run = null;
    this.last = Date.now();
    // Something else due now than what the window played (the date rolled
    // into a holiday, a phase began): a fresh look after the cool-down, not
    // after the whole pause. The turn passing on is not such a change: the
    // next show of a shared day comes after the pause, like any next window.
    const now = this.due(owner), changed = now !== this.seen && this.playable(now);
    if (turn) {
      TURN.at = turn;
      if (!changed) this.seen = this.due(owner);
    }
    this.arm(changed ? this.soon() : this.pauseMs(cfg));
    LOADER.ahead(owner); // preload the next shows, release the others' art
    return true;
  },
  // Between sequences of a window that was not forced: is the same season
  // still due and may it play now (a weather moment whose weather went,
  // solar midnight, a phase gate)? Among shows taking turns it is enough to
  // be one of them, whoever's turn it is (one whose file is missing, a turn
  // left from another day). Keeps the beat up to date (a new day of the
  // story), and what the window plays (seen).
  still(run) {
    const b = dueOwn(run.owner, run.pick.id);
    if (!b || !phaseOk(b, seasonCtx(run.owner))) return false;
    run.pick = b;
    run.day = DAY.of(run.owner._date());
    this.seen = this.due(run.owner, b);
    return true;
  },
  stop() {
    this.ticket++; // a play() waiting for a show file gives up
    clearTimeout(this.timer);
    this.timer = 0;
    if (this.run) this.run.kill();
    this.run = null;
  },
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { SHOW.stop(); DECOR.stop(); }
  else { SHOW.arm(); DECOR.sync(false); }
});

// ==== card/10-selftest-loader.js ====
// ---------------------------------------------------------------- live self-test loader
// The checks live in skyfolk-selftest.js next to this file and are loaded
// only on demand: ?sf_selftest=1 (or =force) in the dashboard URL, or
// card.runSelfTest(). It gets the internals through __test (below), and the
// page names it looks for through __test.names. The Promise is also kept as
// window.skyfolkSelfTest. (The dev build: skyfolk-dev-selftest.js and
// window.skyfolkDevSelfTest, from NAMES.)
const SELFTEST_API = 6; // 6: CALENDAR.resolveAll (shows that take turns); 5: a show may be listed but not loaded
let selfTestAuto = false;

// Pure: the self-test's URL from this module's own URL (import.meta.url):
// the same folder, and the same query string, so whatever cache tag the
// install added (?v=… from the Marketplace or a manual resource, or any
// other parameter) is carried over and both files are fetched fresh
// together. The hash is dropped. Works for /local/…, /local/community/…,
// /hacsfiles/… and the test server alike.
function selfTestUrl(moduleUrl, file = NAMES.selfTestFile) {
  const me = new URL(moduleUrl), url = new URL(file, me);
  url.search = me.search;
  url.hash = "";
  return url.href;
}

function selfTest(card, options) {
  return (window[NAMES.selfTestGlobal] = import(selfTestUrl(import.meta.url)).then((m) => m.run(card, __test, options || {})));
}

// ==== card/15-url-preview.js ====
// ---------------------------------------------------------------- preview from the page address
// ?sf_preview=… or #sf_preview=… (dev/DEVELOPER.md, "Preview from the page
// address"). Remembered in URLP for the page's lifetime (HA drops the query
// on view changes), never stored; ignored with sf_selftest.
let URLP = null; // { season, overrides, force, label } or null
const URLP_WARNED = new Set();
const URLP_PARAMS = { sf_season: "season", sf_weather: "condition", sf_phase: "phase", sf_band: "band", sf_temp: "temperature", sf_date: "date", sf_motion: "force", sf_puddles: "puddles" };

// Pure: the address parts → null or { selftest, off, season, overrides,
// force, unknown, label }. Never throws.
function parseUrlPreview(search, hash, seasonIds) {
  try {
    const ids = seasonIds || SEASONS.map((s) => s.id);
    const q = (s) => new URLSearchParams(String(s || "").replace(/^[?#]/, "").replace(/^[^?=&]*\?/, ""));
    const params = new Map([...q(search), ...q(hash)]); // the hash wins over the query, key by key
    if (params.has("sf_selftest")) return { selftest: true, off: false, season: null, overrides: {}, force: false, unknown: [], label: "" };
    if (!params.has("sf_preview") && !Object.keys(URLP_PARAMS).some((k) => params.has(k))) return null;
    const r = { selftest: false, off: false, season: null, overrides: {}, force: false, unknown: [], label: "" };
    const kind = (t) => {
      if (t === "force") return ["force", true];
      if (/^puddles(:[0-4])?$/.test(t)) return ["puddles", t.length > 7 ? +t.slice(8) : 4];
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t)) {
        const [y, m, d] = t.split("-").map(Number), dt = new Date(y, m - 1, d, 12);
        return dt.getMonth() === m - 1 && dt.getDate() === d ? ["date", `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`] : null;
      }
      if (/^[-+]?(\d+(\.\d*)?|\.\d+)°?$/.test(t)) return ["temperature", Number(t.replace("°", ""))];
      if (SF.FAMILY[t]) return ["condition", t];
      if (SF.PHASE[t]) return ["phase", t];
      if (SF.BAND[t]) return ["band", t];
      const p = parsePick(t), n = t.split(":");
      if (ids.includes(p.id) && p.part !== "?" && n.length <= 3 && Number.isInteger(p.index) && p.index >= 0 && (n.length < 3 || n[2] !== "")) return ["season", t];
      return null;
    };
    const seen = new Set();
    const take = (t, want, label) => {
      const k = want === "puddles" && /^[0-4]$/.test(t) ? ["puddles", +t] : kind(t);
      if (!k || (want && k[0] !== want) || seen.has(k[0])) return r.unknown.push(label);
      seen.add(k[0]);
      if (k[0] === "season") r.season = k[1];
      else if (k[0] === "force") r.force = true;
      else r.overrides[k[0]] = k[1];
    };
    const tokens = params.has("sf_preview") ? params.get("sf_preview").split(",").map((t) => t.trim().toLowerCase()).filter(Boolean) : [];
    if (tokens.length === 1 && tokens[0] === "off" && ![...params.keys()].some((k) => URLP_PARAMS[k])) return { ...r, off: true };
    for (const t of tokens) take(t, null, t);
    for (const [k, want] of Object.entries(URLP_PARAMS)) if (params.has(k)) take(params.get(k).trim().toLowerCase(), want, `${k}=${params.get(k)}`);
    const o = r.overrides;
    r.label = [r.season, o.condition, o.phase, o.band, o.temperature != null ? `${o.temperature}°` : null, o.date, o.puddles != null ? `puddles ${o.puddles}` : null, r.force ? "force" : null].filter((v) => v != null).join(" · ");
    return r;
  } catch (e) {
    return null;
  }
}

// Read the address into URLP (none: keep it); true when it changed.
function urlPreviewRead() {
  const r = typeof location === "object" && location ? parseUrlPreview(location.search, location.hash) : null;
  if (!r) return false;
  if (r.unknown.length && !URLP_WARNED.has(r.unknown.join(","))) {
    URLP_WARNED.add(r.unknown.join(","));
    console.warn(`${NAMES.log}: sf_preview ignored: ${r.unknown.join(", ")}`);
  }
  const next = r.selftest || r.off || !r.label ? null : { season: r.season, overrides: r.overrides, force: r.force, label: r.label };
  if (JSON.stringify(next) === JSON.stringify(URLP)) return false;
  URLP = next;
  return true;
}
urlPreviewRead();

// ==== card/20-card.js ====
// ---------------------------------------------------------------- card
// The configured entity (even if missing), else the first weather.* by id.
function weatherEntity(configured, states) {
  if (configured) return configured;
  let first = null;
  for (const id in states || {}) if (id.startsWith("weather.") && (first === null || id < first)) first = id;
  return first;
}

// Dev build: is a release card (`names`) in this card's view?
function rivalOnView(card, names = NAMES.rivals) {
  if (!names.length) return false;
  const want = new Set(names), stack = [viewRoot(card)];
  for (let seen = 0; stack.length && seen < 20000; seen++) {
    const n = stack.pop();
    if (n !== card && want.has(n.localName)) return true;
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
  }
  return false;
}

// The options' defaults (setConfig; the editor leaves them out).
const CONFIG_DEFAULTS = Object.freeze({ sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3 });

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config: no entity needed (see weatherEntity()).
  static getStubConfig() {
    return {};
  }

  // The visual editor's shell (card/30-editor.js).
  static getConfigElement() {
    return document.createElement(NAMES.editorTag);
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    const bad = showsProblem(config);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = { ...CONFIG_DEFAULTS, ...config };
    this._key = null;
    this._band = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          ha-card{display:flex;align-items:center;gap:10px;padding:8px 14px;height:100%;box-sizing:border-box;cursor:pointer;
            background:rgba(255,255,255,.55);backdrop-filter:blur(6px);color:var(--primary-text-color)}
          :host-context(html[data-theme=dark]) ha-card,.dark ha-card{background:rgba(30,30,30,.55)}
          ha-icon{--mdc-icon-size:26px;color:var(--state-icon-color,var(--primary-text-color))}
          .t{font-size:15px;font-weight:500}
          .s{font-size:13px;color:var(--secondary-text-color);margin-left:auto;white-space:nowrap}
          .f{opacity:.8}
          .p{font-size:10px;text-transform:uppercase;letter-spacing:.06em;padding:1px 5px;border-radius:4px;border:1px solid currentColor;opacity:.6}
          .p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
          .p.u{text-transform:none}
          .p[hidden]{display:none}
        </style>
        <ha-card><ha-icon></ha-icon><span class="t"></span><span class="p" hidden>preview</span><span class="s"></span></ha-card>`;
      this.shadowRoot.querySelector("ha-card").addEventListener("click", () => {
        // No weather entity: nothing to open (an entity-less event would close dialogs).
        if (this._entity) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: this._entity } }));
      });
    }
    // Seasonal / preview options changed: stop or reschedule shows, re-render a forced sky.
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.shows, c.seasons, c.seasonal_run, c.seasonal_pause, c.seasonal_preview, c.preview, c.puddles]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
  }

  // Preview overrides: URLP > setPreview() > YAML `preview:`; null if none.
  _overrides() {
    const b = this._preview || (this._config && this._config.preview);
    const o = { ...(b && typeof b === "object" ? b : {}), ...(URLP ? URLP.overrides : {}) };
    return Object.keys(o).length ? o : null;
  }

  // The effective local date for seasons: the preview `date`, else the date
  // of the solar day running now (or at time `at`, ms): it changes at solar
  // midnight, from the sun entity's next_midnight (solarDate). While the
  // entity has no usable value (unavailable while Home Assistant restarts),
  // the last usable one this card saw is used (in memory only; solarDate
  // rolls it forward up to two days), so the date does not jump back to the
  // clock's for a moment; the clock's date only when there never was one.
  _date(at) {
    const v = (this._overrides() || {}).date;
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(typeof v === "string" ? v.trim() : "");
    if (m) return new Date(+m[1], m[2] - 1, +m[3], 12);
    const now = at == null ? Date.now() : at, states = this._hass && this._hass.states, id = this._config && this._config.sun, sun = states && id && states[id];
    const next = sun && sun.attributes && sun.attributes.next_midnight, d = solarDate(next, now);
    if (d) { this._mid = { id, next }; return d; }
    return (this._mid && this._mid.id === id && solarDate(this._mid.next, now)) || new Date(now);
  }

  // Everything the sky depends on; overrides go into the states first.
  _scene(hass) {
    const o = this._overrides() || {};
    const entity = (this._entity = weatherEntity(this._config.entity, hass.states));
    let w = entity ? hass.states[entity] : undefined;
    let sun = hass.states[this._config.sun];
    if (o.condition || o.temperature != null || o.humidity != null || o.wind_speed != null) {
      const at = { ...(w && w.attributes) };
      for (const k of ["temperature", "humidity", "wind_speed"]) if (o[k] != null && o[k] !== "") at[k] = Number(o[k]);
      w = { ...w, state: o.condition || (w ? w.state : "unavailable"), attributes: at };
    }
    if (o.elevation != null || o.rising != null) {
      const at = { ...(sun && sun.attributes) };
      if (o.elevation != null) at.elevation = Number(o.elevation);
      if (o.rising != null) at.rising = !!o.rising;
      sun = { state: at.elevation < 0 ? "below_horizon" : "above_horizon", attributes: at };
    }
    const condition = w ? w.state : "unavailable";
    const a = (w && w.attributes) || {};
    const temp = Number(a.temperature);
    const unitF = (a.temperature_unit || "°C").indexOf("F") >= 0;
    const tempC = Number.isFinite(temp) ? (unitF ? ((temp - 32) * 5) / 9 : temp) : NaN;
    const windMs = SF.windMs(a.wind_speed, a.wind_speed_unit);
    const feelsC = this._config.feels_like !== false ? SF.feelsLike(tempC, Number(a.humidity), windMs) : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    // Where the phase came from: the sun (its entity, or a forced phase), or a guess from the weather.
    const phaseBy = SF.PHASE[o.phase] || sun ? "sun" : "weather";
    // A forced phase takes the sun's `rising` only when that is forced too.
    const rising = SF.rising(phase, SF.PHASE[o.phase] && o.rising == null ? null : sun);
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, windMs, band, phase, phaseBy, rising, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    if (this._off === true) return this._notice();
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    const existing = document.getElementById(LAYER_ID);
    // Repaint also when the layer is missing or stale (self-heal).
    if (this._key !== key || !existing || existing.dataset.key !== key) {
      this._key = key;
      this._paint(key);
    }
    // strip
    const icon = this.shadowRoot.querySelector("ha-icon");
    const t = this.shadowRoot.querySelector(".t");
    const s = this.shadowRoot.querySelector(".s");
    icon.setAttribute("icon", ICONS[sc.condition] || "mdi:weather-cloudy-alert");
    t.textContent = LABELS[sc.condition] || (sc.w ? sc.condition : sc.entity ? "Weather unavailable" : "No weather entity");
    if (Number.isFinite(sc.temp)) {
      const unit = (sc.w.attributes.temperature_unit || "°C");
      let text = `${Math.round(sc.temp * 10) / 10} ${unit}`;
      if (this._config.feels_like !== false && Number.isFinite(sc.feelsC)) {
        const feelsShown = sc.unitF ? (sc.feelsC * 9) / 5 + 32 : sc.feelsC;
        if (Math.abs(feelsShown - sc.temp) >= 2) text += ` · feels ${Math.round(feelsShown)}°`;
      }
      s.textContent = text;
    } else s.textContent = "";
    this.shadowRoot.querySelector("ha-card").classList.toggle("dark", sc.dark);
    const tag = this.shadowRoot.querySelector(".p");
    tag.hidden = !sc.preview;
    const tagText = URLP ? `PREVIEW ${URLP.label}` : "preview";
    if (tag.textContent !== tagText) { tag.textContent = tagText; tag.title = URLP ? tagText : ""; }
    tag.classList.toggle("u", !!URLP);
    PUDDLES.note(this); // the rain the puddles remember (the owner card's real weather)
    DECOR.sync(); // snow caps and puddles follow the weather (cheap when nothing changes)
    if (this._connected) SHOW.nudge(this); // an idle card looks again soon when the date, weather or phase changed
  }

  // Developer: force inputs (the header's `preview:` keys); null or {} clears.
  setPreview(overrides) {
    this._preview = overrides && typeof overrides === "object" && Object.keys(overrides).length ? { ...overrides } : null;
    this._rerender();
  }

  clearPreview() {
    this.setPreview(null);
  }

  _rerender() {
    if (!this._config) return;
    this.hass = this._hass || { states: {} };
    if (this._connected) SHOW.rearm(); // the date may have changed
  }

  connectedCallback() {
    urlPreviewChanged(); // HA may have navigated to an address with a new sf_preview
    this._connected = true;
    if (NAMES.rivals.length) {
      // Dev build: nothing on a view with the release card. Checked now, after
      // 300 ms (HA attaches cards one by one), then every second. A re-attached
      // drawing card carries on at once, or the old teardown timer would
      // take the sky down.
      this._off = rivalOnView(this) ? true : this._off === false ? false : "wait";
      clearTimeout(this._checkT);
      clearInterval(this._watch);
      SkyfolkCard._watched.add(this);
      this._checkT = setTimeout(() => this._check(), 300);
      this._watch = setInterval(() => this._check(), 1000);
      if (this._off === true && this._hass) this._notice();
      if (this._off) return;
    }
    this._start();
  }

  // The card draws: it joins the live set (sky layer, shows, decorations).
  _start() {
    SkyfolkCard._live.add(this);
    if (this._key) this._paint(this._key);
    SHOW.arm();
    PUDDLES.note(this);
    DECOR.sync();
    if (!selfTestAuto && /[?&#]sf_selftest=/.test(location.search + location.hash)) { selfTestAuto = true; this.runSelfTest(); }
  }

  // Dev build: stop drawing while a release card is in the view, start again
  // when it has gone (not while the tab is hidden).
  _check() {
    if (!this._connected || document.hidden) return;
    if (rivalOnView(this)) {
      if (this._off === true) return;
      const drawing = this._off === false;
      this._off = true;
      if (drawing) {
        SkyfolkCard._live.delete(this);
        if (SHOW.run && SHOW.run.owner === this) SHOW.stop();
        if (SkyfolkCard._live.size === 0) SkyfolkCard._remove();
        else { SHOW.arm(); DECOR.sync(); }
      }
      if (this._hass) this._notice();
    } else if (this._off !== false) {
      this._off = false;
      this._key = null;
      this._start();
      if (this._hass) this.hass = this._hass; // the strip back, and the sky painted
    }
  }

  // The strip of a dev card that is off (see _check).
  _notice() {
    const r = this.shadowRoot;
    if (!r) return;
    r.querySelector("ha-icon").setAttribute("icon", "mdi:weather-cloudy-alert");
    r.querySelector(".t").textContent = NAMES.off;
    r.querySelector(".s").textContent = "";
    r.querySelector(".p").hidden = true;
  }

  disconnectedCallback() {
    this._connected = false;
    clearTimeout(this._checkT);
    clearInterval(this._watch);
    SkyfolkCard._watched.delete(this);
    SkyfolkCard._live.delete(this);
    // A card pass was measured in this card's view: end it.
    if (SHOW.run && SHOW.run.owner === this) SHOW.run.halt();
    // Tear down only after 300 ms and when no other instance is live: HA
    // re-creates cards on load, and the old timer deleted the new layer.
    setTimeout(() => {
      if (SkyfolkCard._live.size === 0) return SkyfolkCard._remove();
      // Another instance carries on with a fresh window.
      if (SHOW.run && !SHOW.run.owner.isConnected) { SHOW.stop(); SHOW.arm(); }
      DECOR.sync();
    }, 300);
  }

  _paint(key) {
    if (!this._connected || this._off) return;
    const [condition, phase, darkStr, band] = key.split("|");
    const dark = darkStr === "true";
    const layer = SkyfolkCard._layer();
    const family = SF.FAMILY[condition] || "cloudy";
    const cfg = this._config;
    const sky = SF.sky(family, band, phase, {
      bandStrength: Math.min(1.6, Math.max(0.5, Number(cfg.band_strength) || 1)),
      phaseStrength: Math.min(1.5, Math.max(0.3, Number(cfg.phase_strength) || 1)),
    });
    const intensity = Math.min(1.5, Math.max(0.3, Number(cfg.intensity) || 1));
    layer.dataset.key = key;
    layer.style.background = sky.css;
    layer.className = `${sky.night ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
    // A soft tint keeps white cards readable on light skies and lifts dark mode slightly.
    const tint = dark ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.08)";
    layer.innerHTML = layersFor(condition, family, sky, band, intensity) + `<div class="l tint" style="--sf-tint:${tint}"></div>`;
    // Night skies: light headings and top bar text.
    SkyfolkCard._textVars(sky.night);
  }

  static _textVars(light) {
    const s = document.documentElement.style;
    const vars = {
      "--ha-heading-card-title-color": "#f2f5f8",
      "--ha-heading-card-subtitle-color": "#d5dbe2",
      "--app-header-text-color": "#f2f5f8",
      // the top bar is solid white by default; make it a translucent dark band at night
      "--app-header-background-color": "rgba(10,16,26,.35)",
    };
    for (const [k, v] of Object.entries(vars)) light ? s.setProperty(k, v) : s.removeProperty(k);
  }

  static _layer() {
    let el = document.getElementById(LAYER_ID);
    if (!el) {
      const style = document.createElement("style");
      style.id = LAYER_ID + "-style";
      style.textContent = CSS;
      document.head.appendChild(style);
      el = document.createElement("div");
      el.id = LAYER_ID;
      document.body.appendChild(el);
    }
    // HA's opaque view background (hui-view-background) would hide the layer
    // depending on stacking order: make it transparent (inherits from <html>).
    document.documentElement.style.setProperty("--lovelace-background", "transparent");
    // HA 2026.11: a second backdrop (partial-panel-resolver::before).
    document.documentElement.style.setProperty("--ha-panel-background", "transparent");
    return el;
  }

  // Play a show's window now (see the header) → true once played, false if none.
  playSeasonal(id) {
    if (this._off) return Promise.resolve(false);
    return SHOW.play(id, this);
  }

  // The live self-test (tests/README.md) → the JSON report.
  runSelfTest(options) {
    return selfTest(this, options);
  }

  static _remove() {
    SHOW.stop();
    DECOR.stop();
    const el = document.getElementById(LAYER_ID);
    if (el) el.remove();
    const st = document.getElementById(LAYER_ID + "-style");
    if (st) st.remove();
    // The other build's sky is on the page: the <html> variables are its own.
    if (OTHER_LAYERS.some((id) => document.getElementById(id))) return;
    document.documentElement.style.removeProperty("--lovelace-background");
    document.documentElement.style.removeProperty("--ha-panel-background");
    SkyfolkCard._textVars(false);
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: "full", rows: 1, min_rows: 1, max_rows: 2 };
  }
}

// Connected instances; the shared layer is removed only when this is empty.
SkyfolkCard._live = new Set();
// Dev build: the cards running _check; the tab coming back checks them.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// The address changed: apply a new or cleared URL preview to every card.
function urlPreviewChanged() {
  if (!urlPreviewRead()) return;
  SHOW.stop();
  for (const c of SkyfolkCard._live) c._rerender();
  SHOW.rearm();
}
for (const ev of ["popstate", "hashchange", "location-changed"]) window.addEventListener(ev, urlPreviewChanged);

// The old name as an alias (a subclass: a class registers only once).
class SkyfolkLegacyAlias extends SkyfolkCard {}
if (!customElements.get(NAMES.tag)) customElements.define(NAMES.tag, SkyfolkCard);
if (NAMES.alias && !customElements.get(NAMES.alias)) customElements.define(NAMES.alias, SkyfolkLegacyAlias);

// The card picker (only the new name is listed).
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c && c.type === NAMES.tag)) {
  window.customCards.push({
    type: NAMES.tag,
    name: NAMES.title,
    description: NAMES.description,
    preview: false,
    documentationURL: "https://github.com/basile-done/skyfolk#configuration",
  });
}
console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

// ==== card/30-editor.js ====
// ---------------------------------------------------------------- visual editor: the shell
// Imports the editor file next to the card when first shown, once per page
// (dev/EDITOR.md, "Loading the editor file").
const editorUrl = (moduleUrl, attempt = 0) => showUrl(moduleUrl, null, attempt, NAMES.editorFile);
// The core names the editor uses (written by the build, as kit).
const editorKit = () => ({ CONFIG_DEFAULTS, CULTURES, DAY, DAY_PHASES, DEFAULT_CULTURES, EDITOR, NAMES, SEASONS, SHOW_FACTS, SkyfolkCard, blank, culturesOf, editorPreview, fr, grid, isEveryday, isPlainMap, out, preselected, px, resolveAll, seasonOn, shown, showsProblem, weatherEntity });

const EDITOR = {
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  p: null, // the pending or loaded editor ({ mount, pure })
  tries: 0,
  shells: new Set(), // the shells on the page now
  load() {
    if (this.p) return this.p;
    const want = VERSION + NAMES.stamp, get = () => this.importer(editorUrl(this.base, this.tries++));
    const p = (this.p = Promise.resolve().then(get)
      .then((m) => (m && m.version === want ? m : get()))
      .then((m) => {
        if (!m || m.version !== want) throw Object.assign(new Error(`${NAMES.editorFile} is from version ${m && m.version}, this card is ${want}`), { sfVersion: true });
        return m.default({ ...editorKit() });
      }));
    p.catch(() => { if (this.p === p) this.p = null; });
    return p;
  },
  failed: (e) => (e && e.sfVersion
    ? "The editor is from another version: reload the page (a manual install: bump ?v= in the resource first)."
    : `The editor could not be loaded (${NAMES.editorFile} should sit next to the card). The card itself is not affected; use the code editor.`),
};

class SkyfolkEditorShell extends HTMLElement {
  setConfig(config) {
    this._config = config;
    if (this._ed) this._ed.setConfig(config);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._ed) this._ed.hass = hass;
  }

  get hass() {
    return this._hass;
  }

  set lovelace(lovelace) {
    this._lovelace = lovelace;
    if (this._ed) this._ed.lovelace = lovelace;
  }

  get lovelace() {
    return this._lovelace;
  }

  connectedCallback() {
    EDITOR.shells.add(this);
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._ed || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:120px}</style>";
    EDITOR.load().then((api) => {
      this._loading = false;
      if (this._ed) return;
      this._ed = api.mount(this);
      if (this._hass) this._ed.hass = this._hass;
      if (this._lovelace) this._ed.lovelace = this._lovelace;
      if (this._config) this._ed.setConfig(this._config);
    }).catch((e) => { // a failed load, or an editor that throws while it mounts
      this._loading = false;
      this._ed = null;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<p style="margin:8px 0;color:var(--primary-text-color)">${EDITOR.failed(e)}</p>`;
    });
  }

  disconnectedCallback() {
    EDITOR.shells.delete(this);
  }
}
if (!customElements.get(NAMES.editorTag)) customElements.define(NAMES.editorTag, SkyfolkEditorShell);

// A preview picked in the editor ("mos-nicolae:day"), in memory: played as
// playSeasonal(pick) once no dialog or editor is open; tried again until it
// has played, for at most two minutes, or until a cancel (null).
const EDITOR_PICK = { pick: null, until: 0, timer: 0, next: 0, WAIT: 120000, AGAIN: 10000 };
function editorPreview(pick) {
  const P = EDITOR_PICK, id = pick ? String(pick) : null;
  clearInterval(P.timer);
  SHOW.force = false;
  Object.assign(P, { pick: id, timer: 0, next: 0, until: Date.now() + P.WAIT });
  if (!id) return;
  P.timer = setInterval(() => {
    if (Date.now() > P.until) return editorPreview(null);
    if (Date.now() < P.next || DIALOG.open || EDITOR.shells.size || document.hidden || !SHOW.owner()) return;
    P.next = Infinity; // one try at a time
    SHOW.force = true; // the viewer asked for it: plays even with reduced motion
    SHOW.play(id).then((ok) => {
      if (P.pick !== id) return;
      if (ok) editorPreview(null);
      else { SHOW.force = false; P.next = Date.now() + P.AGAIN; }
    }, () => { if (P.pick === id) { SHOW.force = false; P.next = Date.now() + P.AGAIN; } });
  }, 400);
}

// ==== card/99-test-hook.js ====
// ---------------------------------------------------------------- test hook
// For the tests and the self-test only (HA never imports it). Not an API.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, keepAbove, scaleGrow, headroom, rigReach, turnsOf, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, solarDate, resolveAll, forcedBeat, parsePick,
  SEASONS, season: (id) => SEASONS.find((s) => s.id === id) || null, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, seasonOn, seasonFor, dueBeats, takeTurn, TURN, dueOwn, seasonCtx, beatCtx, phaseOk, beatNow, DAY_PHASES,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  PUDDLES, PUD, PUD_RAIN, PUD_FRAMES, PUD_PAL, pudArt, pudRate, pudReplay, pudSeen, pudFromHistory, pudLayout, pudStage, pudForced, footsteps,
  SHOW, DECOR, CAPS, DIALOG, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
  CONFIG_DEFAULTS, CULTURES, DEFAULT_CULTURES, culturesOf, preselected, showsProblem, isEveryday,
  EDITOR, editorUrl, editorKit, editorPreview, EDITOR_PICK, SkyfolkEditorShell,
});
