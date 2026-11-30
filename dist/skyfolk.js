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
 *           in one folder (the show files and the self-test are loaded
 *           from next to this file). The Marketplace does that and adds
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
 *   seasons:                          # optional; turn single seasons on or off by id
 *     christmas: true                 #   (every season below is on by default)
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
 * another's afterglow. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show loops for `seasonal_run` minutes, then rests for `seasonal_pause`
 * minutes, and so on while the card stays on screen. One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Shows of this release, each in its own file next to this one
 * (skyfolk-show-<id>.js, loaded only when it is due; what each one plays is
 * on its first line):
 *   anul-nou, boboteaza, christmas, dragobete, florii, ignat, martisor,
 *   mos-nicolae, opt-martie, paste, rusalii, sanziene, sf-andrei, sf-ilie,
 *   sf-maria, snowman, unu-iunie, ziua-nationala
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (see dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: christmas       # play this season whatever the date; also
 *                                     #   christmas:lead / :day / :after and a day
 *                                     #   index, e.g. christmas:lead:1
 *   preview:                          # force inputs; unset keys follow the entities
 *     condition: snowy                # any weather state (sunny, clear-night, rainy, …)
 *     phase: dusk                     # night | dawn | morning | afternoon | dusk
 *     elevation: 3                    # or raw sun elevation (°) + rising: true/false
 *     temperature: -4                 # in the weather entity's units, like humidity
 *     humidity: 80                    #   and wind_speed (they drive feels-like)
 *     wind_speed: 20
 *     band: freezing                  # or force the temperature band directly
 *     date: 2026-12-24                # date used for seasons (YYYY-MM-DD)
 * While a preview is active the strip shows a small "preview" tag.
 * Preview from the page address (tablets, phones: no console needed):
 *   ?sf_preview=paste:day:1,snowy,night,-5   (or #sf_preview=…; HA may rewrite
 *   the query) comma-separated, any order: one season spec (as
 *   seasonal_preview), a condition, a phase, a band, a number (temperature in
 *   the entity's unit), a date YYYY-MM-DD, `force` (play even with reduced
 *   motion, this page only); `sf_preview=off` alone clears. Also as separate
 *   parameters: sf_season, sf_weather, sf_phase, sf_band, sf_temp, sf_date,
 *   sf_motion=force. Wins over setPreview() and the YAML, key by key, on every
 *   card of the page; remembered for the page's lifetime (view changes drop
 *   the query), never stored: a reload without it is back to normal. The tag
 *   then shows the spec ("PREVIEW paste:day:1 · snowy · night · -5°").
 *   Ignored while sf_selftest is in the address. Unknown tokens: console.warn.
 * Methods on the card element:
 *   setPreview({...}) / clearPreview()  same keys as `preview:`, wins over the YAML
 *                                       while set; null or {} clears
 *   playSeasonal(id?)                   start a show's active window now (ends a
 *                                       pause): that season (same syntax as
 *                                       seasonal_preview), else the
 *                                       seasonal_preview one, else the one active
 *                                       on the effective date; Promise → true once
 *                                       the window has played, false if none
 *   runSelfTest()                       live check of this dashboard (also with
 *                                       ?sf_selftest=1 in the URL, &sf_season=<id>
 *                                       for one season); needs
 *                                       skyfolk-selftest.js next to
 *                                       this file (see tests/README.md)
 */

// ==== core/00-version.js ====
// ---------------------------------------------------------------- version
// The card's version, written only here. package.json carries the same
// number (a unit test checks it); the card prints it once in the console
// ("Skyfolk 0.1.2") and exposes it as SkyfolkCard.version.
const VERSION = "0.1.2";

// ==== core/01-names.js ====
// ---------------------------------------------------------------- page names
// Every name the card puts on the page, or that the page shares with other
// scripts, comes from this table: the custom element and its alias, the
// card-picker entry, the console banner, the prefix of the card's warnings
// and errors, page element ids, CSS keyframe names, SVG mask ids, the
// self-test file, its global and its panel ids, and the show files' prefix.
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
  },
  dev: {
    tag: "skyfolk-card-dev", alias: null, rivals: ["skyfolk-card", "weather-background"],
    title: "Skyfolk (dev)", banner: "Skyfolk dev", log: "Skyfolk dev",
    description: "The dev build of Skyfolk, for a test dashboard only. It draws nothing on a view that also has the release card.",
    layer: "skyfolk-dev-layer", show: "skyfolk-dev-show", decor: "skyfolk-dev-decor",
    keyframes: "sf-dev-", glow: "sf-dev-glow", capMask: "sf-dev-cap-",
    selfTestFile: "skyfolk-dev-selftest.js", selfTestGlobal: "skyfolkDevSelfTest", showFile: "skyfolk-dev-show-",
    selfTestPanel: "sf-dev-selftest-panel", selfTestPill: "sf-dev-selftest-pill",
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
const SHARED_ART = { umbrella: { frames: [UMBRELLA] } };
const sharedArt = lazyArt(SHARED_ART);
ART_MADE.length = 0; // the core's own art is kept

// ==== core/30-calendar.js ====
// ---------------------------------------------------------------- calendar
// Dates are LOCAL calendar dates, handled as day numbers (days since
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
  // The n-th weekday (0 = Sunday) of a month; n = -1 is the last one.
  nthWeekday(m, weekday, n, days = 1) {
    return rule(`weekday ${weekday} #${n} of ${m}`, (y) => {
      let s;
      if (n > 0) { const first = DAY.num(y, m, 1); s = first + ((weekday - DAY.weekday(first) + 7) % 7) + 7 * (n - 1); }
      else { const last = DAY.num(y, m + 1, 0); s = last - ((DAY.weekday(last) - weekday + 7) % 7); }
      return [{ start: s, end: s + days - 1 }];
    }, ["nthWeekday", m, weekday, n, days]);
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
// afterglow. Two main days on one date: the occurrence with fewer main days
// keeps it, so a holiday never loses its only main day to a longer one. Then
// the nearer main day; then the id, alphabetically.
function better(a, b) {
  if (!b) return true;
  if (RANK[a.part] !== RANK[b.part]) return RANK[a.part] > RANK[b.part];
  if (a.part === "day" && a.partDays !== b.partDays) return a.partDays < b.partDays;
  const da = a.daysToDay + a.daysFromDay, db = b.daysToDay + b.daysFromDay;
  if (da !== db) return da < db;
  return a.id < b.id;
}
// The occurrences of a season around day n (they start in the year before,
// the year of, or the year after n), best beat first.
function beatOn(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null;
  for (const yy of [y - 1, y, y + 1]) for (const o of s.date.occ(yy)) { const b = beatIn(s, o, n); if (b && better(b, best)) best = b; }
  return best;
}
// The one dated season active on day n among `seasons` (or null).
function resolveDate(n, seasons) {
  let best = null;
  for (const s of seasons) if (s.kind === "date") { const b = beatOn(s, n); if (b && better(b, best)) best = b; }
  return best;
}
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
const CALENDAR = { DAY, DATE, orthodoxEaster, westernEaster, resolveDate, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };

// ==== core/40-cards.js ====
// ---------------------------------------------------------------- cards
// Every ancestor of the card, through shadow hosts, up to the document: the
// nodes a `scroll` event can be fired on (it does not bubble or cross shadow
// roots). A scroller elsewhere (a side panel) is not on this chain.
function ancestors(owner) {
  const out = [];
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1 || n.nodeType === 9) out.push(n);
  return out;
}

// ---------------------------------------------------------------- the keep-clear zone
// The weather strip (the card's own ha-card: condition, PREVIEW tag,
// temperature) and everything above it (Home Assistant's top bar) stay clear
// of the shows. One source of truth, measured from the real strip, so it
// follows its height on desktop and phone: keepClear(owner) →
//   { y, bottom, strip: { left, top, right, bottom } | null }
// bottom: the zone's lower edge (the strip's bottom, at least the top bar's
// height); y = bottom + KEEP_GAP, the line nothing card-tied may reach above.
// The zone is the full width of the screen above it. KEEP holds the last
// measurement (taken with every card measurement, at the start of a window
// and of every flyby), so moves can respect it without layout reads.
// The rules built on it (dev/SEASONS.md, "The keep-clear zone"):
//   - platforms(): only cards with PLATFORM_ROOM px under the line carry
//     characters and a season's decorations (the first row, right under the
//     strip, does not);
//   - DECOR: a decoration box that would reach above the line is not drawn;
//   - ShowRun.move / fx: a character's jump is flattened to stay under the
//     line, a drop-in from the top of the screen starts under it (fading
//     in), and anything else is held at the line (the safety net: keepBelow);
//   - flyby(): the path is lowered to pass under the strip (clearPath),
//     unless the season asks for a high pass.
const HEADER_H = 56; // Home Assistant's top bar
const KEEP_GAP = 2; // px between the zone and anything card-tied
const KEEP_TOL = 3; // px the checks forgive (anti-aliasing, a squash, rounding)
const KEEP = { y: HEADER_H + KEEP_GAP, bottom: HEADER_H, strip: null };
function keepClear(owner) {
  let strip = null;
  try {
    const hc = owner && owner.shadowRoot && owner.shadowRoot.querySelector("ha-card");
    const b = (hc || owner).getBoundingClientRect();
    if (b.width > 0 && b.height > 0 && b.bottom > 0) strip = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  } catch (e) { /* no owner */ }
  KEEP.strip = strip;
  KEEP.bottom = Math.max(HEADER_H, strip ? strip.bottom : 0);
  KEEP.y = Math.ceil(KEEP.bottom) + KEEP_GAP;
  return { y: KEEP.y, bottom: KEEP.bottom, strip };
}
// Pure geometry, the one check (unit tests, conformance, live self-test):
// items { l, t, r, b, kind, name } (kind: tied | actor | decor | fixed) →
// the offenders, each with why:
//   "strip": overlaps the strip's rectangle by more than tol px both ways;
//   "zone":  card-tied (not fixed) and reaching above the zone's bottom by
//            more than tol, while on screen horizontally;
//   "top":   on screen horizontally but above the top of the viewport.
// zone: keepClear()'s result (or { bottom, strip }).
function zoneHits(items, zone, vw = Infinity, tol = KEEP_TOL) {
  const out = [], s = zone && zone.strip, bottom = zone ? zone.bottom : HEADER_H;
  for (const q of items) {
    const { l, t, r, b } = q;
    if (!(r > l && b > t) || r <= 0 || l >= vw) continue;
    if (s && Math.min(r, s.right) - Math.max(l, s.left) > tol && Math.min(b, s.bottom) - Math.max(t, s.top) > tol) out.push({ ...q, why: "strip" });
    else if (q.kind !== "fixed" && bottom - t > tol) out.push({ ...q, why: "zone" });
    else if (t < -tol) out.push({ ...q, why: "top" });
  }
  return out;
}
// What a show has on screen now, for that check: every visible actor of the
// show overlay (its frame plus the pictures pinned to it; glows and
// particles do not count) and every visible decoration box (its pictures).
// rect: the measuring function (the tests pass one that is not counted).
function showRects(rect = (e) => e.getBoundingClientRect()) {
  const out = [];
  const shown = (e, stop) => { for (let n = e; n && n !== stop && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < 0.05 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  const box = (els) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) { const q = rect(e); if (!q.width || !q.height) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return r > l ? { l, t, r, b } : null;
  };
  const st = document.getElementById(SHOW_ID);
  if (st && shown(st)) for (const a of st.children) {
    if (!a.classList.contains("a") || !shown(a, st)) continue;
    const q = box([a, ...[...a.querySelectorAll("img:not(.st)")].filter((i) => shown(i, a))]);
    if (q) out.push({ kind: "sfFixed" in a.dataset ? "fixed" : "sfTied" in a.dataset ? "tied" : "actor", name: a.dataset.sfActor || "", ...q });
  }
  const dec = document.getElementById(DECOR_ID);
  if (dec && shown(dec)) for (const g of dec.querySelectorAll("[data-sf-decor]")) {
    if (!shown(g, dec)) continue;
    for (const d of g.querySelectorAll(".db")) {
      if (!shown(d, g)) continue;
      const media = [...d.querySelectorAll("img,svg,canvas")].filter((i) => shown(i, d));
      const q = box(media.length ? media : [d]);
      if (q) out.push({ kind: "decor", name: g.dataset.sfDecor || "", ...q });
    }
  }
  return out;
}
// The safety net for a card-tied actor's animation: keyframes that place it
// with translate(xpx, ypx) (y = the top of its frame) stay at or under lim.
// A jump (both ends under lim) keeps its shape, its rise flattened just
// enough; whatever is still above (an end above lim: a drop-in from the top
// of the screen) is held at lim, and a drop-in that started more than half
// the actor's height h above it fades in on the way down. Keyframes it cannot
// read (calc(), vw/vh, no transform) are left alone → the keyframes to use.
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
// translate(Xpx, Ypx) or a pure translation matrix, then any translateY(Npx)
// → { x, y, rest } (rest: the other functions, kept); null if not that.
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
// How far what is pinned to an actor (an umbrella, a flag, a kite on its
// string) sticks out above its frame, px: from the inline tops of the
// elements in its .fl layer, nested ones added up (no layout read; the
// frame and glows do not count), or what the season declares for a rig that
// swings or turns (el.dataset.sfReach, px above the frame), whichever is more.
function headroom(el) {
  let top = 0;
  const walk = (n, y) => {
    for (const c of n.children || []) {
      if (c === el.fr || (c.classList && c.classList.contains("glow"))) continue;
      const t = parseFloat(c.style && c.style.top), cy = y + (Number.isFinite(t) ? t : 0);
      if (c.localName === "img" || c.localName === "svg" || c.localName === "canvas") top = Math.min(top, cy);
      else walk(c, cy);
    }
  };
  if (el.fl) walk(el.fl, 0);
  return Math.max(-top, +(el.dataset && el.dataset.sfReach) || 0);
}
// A card is a platform (characters stand, walk and jump on it; a season's
// decorations go on it) only with PLATFORM_ROOM px between its top edge and
// the line: a character is ~32–40 px tall, plus a hat, an umbrella, a flag
// or a hop. The first row of cards, ~16 px under the strip, is not one, so
// the shows play on the second row and below. Fewer than two platforms:
// none (a card pass then strolls along the bottom edge of the screen; a
// decoration goes only where it fits under the line).
const PLATFORM_ROOM = 64;
function platforms(cards) {
  const p = cards.filter((c) => c.room >= PLATFORM_ROOM);
  return Object.assign(p.length >= 2 ? p : [], { clear: cards.clear, root: cards.root });
}

// Card rectangles to stand on or decorate, measured once: {l, r (clamped to
// the screen), top, left, width, height (raw), room, el}; .root is the view,
// .clear the keep-clear zone measured with them (room = px between the card's
// top and the zone's line; negative for a card beside or above it). Climbs
// from the card to its dashboard view, then walks the view's tree through
// shadow roots (hui-view → … → hui-card → card → ha-card), with a node cap.
// The weather strip itself (the owner's own ha-card) is never a card here,
// wherever the dashboard puts it.
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
// The dashboard view an element sits in: its hui-view, else the nearest
// *-view ancestor (through shadow roots), else the document body.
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
      if (n === owner) continue; // the strip: never a platform or a path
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

// 3–4 legs {x0 → x1 along the top at y}: start on a top card, then
// always the nearest card that still has room ahead in the walking direction;
// turning round costs extra, so the route mostly keeps one direction. On a
// snow cap Santa stands 2 px higher, in the snow. rnd: the random source
// (tests pass a seeded one). start(card): optional, the cards to start on
// when any of them is there (e.g. the cards with something to do on them).
function route(cards, pad, vw, vh, side = 1, rnd = Math.random, start = null) {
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
// DECOR owns everything that sits ON the cards and stays put: one fixed
// overlay (between the cards and the show), the card measurement shared with
// the shows, and the scrolling rule for card-tied things:
//   - the first scroll event of a card ancestor or the window fades the
//     overlay out (150 ms, no layout reads while scrolling); 280 ms after the
//     last one the cards are measured once and every decoration is redrawn at
//     the new positions, fading back in;
//   - the same on a resize, a card changing size (ResizeObserver), a card
//     moving without resizing (a 4 s check), the tab coming back and a dialog
//     closing; while an HA dialog is open the overlay stays hidden;
//   - all listeners exist only while some decoration does.
// Clients register decorations with DECOR.add(spec) (seasons do it through
// run.decorate(spec), which ties them to the show window). The snow caps
// (CAPS, below) are the first client. Several decorations can coexist; each
// draws into its own boxes, one box per card it wants.
//
// spec: {
//   id: "snow-caps",            // data-sf-decor on its group
//   zone: "top",                // top | bottom (strips along that edge), or a
//                               //   point on the top edge: top-left | centre-top | top-right
//   w, h,                       // box size in px (strips: h only; width = card width − 2 × inset)
//   inset: 3,                   // px in from the card's sides
//   sink: 3,                    // px the box's bottom sits below the edge (into the card)
//   at: 0.5,                    // centre-top only: where along the top (0 = left, 1 = right)
//   pick(cards, spec) → cards   // optional: which measured cards get a box (default all);
//                               //   called on every redraw, so keep it a choice by card.el
//   draw(box)                   // fill box.el; box = { el, card, x, y, w, h, i, first, ctx, data }
//   grow(box)                   // optional build-up animation, only on the first draw
//   leave(group) → Promise      // optional exit (melt…) before it is removed; default a fade
//   keep() → bool               // optional: removed (with leave) once this is false
//   gone()                      // optional: called once when it is removed
//   data: {}                    // free per-decoration state (e.g. build stage)
//   all: false                  // true: every measured card, no keep-clear line
//                               //   (weather decorations: the snow caps); default:
//                               //   the platforms, else (one row) every card
// }
// The keep-clear zone (core/40-cards.js): a season's box that would reach
// above its line is not drawn (zoneBox → null), and pick() is offered the
// platforms (cards with room under the strip), not the first row.
const DECOR_ID = NAMES.decor;
const DECOR_CSS = `#${DECOR_ID}{position:fixed;inset:0;z-index:5;pointer-events:none;overflow:hidden;contain:strict}
#${DECOR_ID} .dg,#${DECOR_ID} .db{position:absolute}
#${DECOR_ID} .dg{inset:0}
#${DECOR_ID} svg{position:absolute;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 1px rgba(90,110,140,.35))}
#${DECOR_ID} .db>img{position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated;transform-origin:50% 100%}
#${DECOR_ID} .pt{position:absolute;left:0;top:0;width:3px;height:3px;background:#fff}
#${DECOR_ID} .glow{position:absolute;border-radius:50%;animation:${NAMES.glow} 2.6s ease-in-out infinite;
  background:radial-gradient(circle,rgba(255,210,130,.55) 0%,rgba(255,185,95,.22) 40%,rgba(255,170,80,0) 70%)}
@keyframes ${NAMES.glow}{0%,100%{opacity:.75;transform:scale(.92)}50%{opacity:1;transform:scale(1.06)}}`;

// Where a decoration's box goes on a card → { x, y, w, h } or null (no room;
// or its top would be above the keep-clear line y, when given).
function zoneBox(spec, c, y) {
  const z = zoneBox0(spec, c);
  return z && y != null && z.y < y ? null : z;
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
  cards: [], // the platforms of the shared measurement (see platforms(); at least two, else none)
  all: [], // every card of the shared measurement (at least two, else none)
  clear: null, // the keep-clear zone measured with them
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
  // Called on every state update; cheap unless something changes.
  sync(grow = true) {
    const o = this.wantedOwner();
    if (this.on && o !== this.owner) this.stop(!o);
    if (!o) return;
    for (const d of this.list.slice()) if (d.run && (d.run.dead || d.run.owner !== o)) this.remove(d, false);
    else if (d.keep && !d.leaving && !safely(d.keep)) this.retire(d);
    const caps = CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
  },
  // Register a decoration; draws it at once if the cards are shown. Returns
  // the decoration (spec + { boxes: Map(card element → box), dead }).
  add(spec, grow = true, owner = this.wantedOwner()) {
    const d = Object.assign(spec, { boxes: new Map(), drawn: false, dead: false, data: spec.data || {} });
    if (!owner || (this.on && owner !== this.owner)) { d.dead = true; return d; }
    d.g = document.createElement("div");
    d.g.className = "dg";
    d.g.dataset.sfDecor = spec.id || "";
    this.list.push(d);
    if (!this.on) this.start(owner, grow);
    else { this.el.appendChild(d.g); if (this.state === "shown") this.draw(d, grow); }
    return d;
  },
  // Take a decoration away now (fade: a 400 ms fade of its group).
  remove(d, fade) {
    const i = this.list.indexOf(d);
    if (i < 0) return;
    this.list.splice(i, 1);
    d.dead = true;
    if (CAPS.deco === d) CAPS.deco = null;
    if (d.gone) safely(() => d.gone(d));
    if (!this.list.length) return this.stop(fade);
    if (fade) d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => d.g.remove(), () => d.g.remove());
    else d.g.remove();
  },
  // Play its leave() (default: a fade), then remove it. Resolves when done.
  async retire(d) {
    if (d.dead || d.leaving) return;
    d.leaving = true;
    try {
      const p = d.leave && this.state === "shown" ? d.leave(d.g) : d.g.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished;
      await Promise.race([Promise.resolve(p).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
    } finally {
      this.remove(d, false);
    }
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
    const iv = setInterval(() => this.check(), 4000); // catches cards that move without resizing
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
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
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
  // A show pass shares the measurement: re-measure now, rebuild (fading back
  // in) only if something moved, so decorations and routes agree. Returns
  // the platforms (never the first row right under the strip).
  forPass(owner) {
    if (!this.on || this.state !== "shown" || owner !== this.owner) return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false, cards);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // (Re)draw every decoration from a fresh measurement. grow plays the
  // build-up of decorations drawn for the first time.
  build(grow, cards = perches(this.owner)) {
    this.key = cardsKey(cards);
    this.all = cards.length >= 2 ? cards : [];
    this.cards = platforms(this.all);
    this.clear = cards.clear || null;
    this.state = "shown";
    this._roSkip = true;
    this._ro.disconnect();
    if (cards.root) this._ro.observe(cards.root);
    cards.forEach((c) => this._ro.observe(c.el));
    for (const d of this.list) this.draw(d, grow);
  },
  // Draw one decoration on the current measurement (its old boxes go).
  draw(d, grow) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn;
    d.drawn = true;
    // Weather decorations take every card; a season's take the platforms, or
    // every card when there are none (one row of cards: only what fits under
    // the strip is drawn).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    // The keep-clear line (core/40-cards.js): no box reaches above it. The
    // weather's own decorations (the snow caps) hug the card edge and are
    // drawn on every card.
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, y = this.clear && !d.all ? this.clear.y : null;
    cards.forEach((c, i) => {
      const z = zoneBox(d, c, y);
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
    if (!d.dead && this.on && this.state === "shown") this.draw(d, false);
  },
};
function safely(fn) {
  try { return fn(); } catch (e) { return undefined; }
}

// ---------------------------------------------------------------- snow caps
// While it snows and the playing season wants them (season.snowCaps), every
// card gets a strip of snow on its top edge. A DECOR client: same rules.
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
  // Caps on for this card instance? (the season resolved for it wants them and it snows)
  wanted(o) {
    const b = seasonFor(o);
    return !!(b && b.season.caps(seasonCtx(o)));
  },
  spec() {
    return {
      id: "snow-caps", zone: "top", inset: 3, sink: 3, h: CAP_H, all: true,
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

// Home Assistant dialogs: hass-more-info (with an entity) and show-dialog open
// one; dialog-closed, more-info without an entity, or going back close it.
// (HA 2026.11 closes the more-info dialog through history.back() and fires
// wa-hide, popstate, wa-after-hide, closed, dialog-closed on window.)
const DIALOG = { open: false };
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    DIALOG.open = type === "show-dialog" || (type === "hass-more-info" && !!(e.detail && e.detail.entityId));
    DECOR.onDialog(DIALOG.open);
  });
}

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

// One active window of a season: its overlay, timers, animations, listeners
// and decorations. kill() ends it at once; halt() only ends a character's
// card pass (positions went stale). pick: the beat being played (calendar).
class ShowRun {
  constructor(owner, pick) {
    this.owner = owner;
    this.pick = pick || null;
    this.endsAt = Infinity;
    this.dead = this.halted = false;
    this.cur = null;
    this._a = new Set();
    this._w = new Set();
    this.stage = document.createElement("div");
    this.stage.id = SHOW_ID;
    this.stage.innerHTML = `<style>${SHOW_CSS}</style>`;
    document.body.appendChild(this.stage);
    keepClear(owner); // the keep-clear zone for this window's moves (core/40-cards.js)
  }
  // A sprite element: .a moves, .sq squashes/wobbles, .fl mirrors, .fr shows
  // one frame of each strip (img.st) inside it.
  // name: data-sf-actor (what the self-test and conformance tests look for).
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
  // Pin a sprite to an actor: a strip that steps with the body (same frame
  // grid), or a fixed picture at x, y that only moves and flips with it.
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
  // A warm, gently pulsing lantern glow centred at x, y in parent, behind the sprite.
  glow(parent, size, x, y) {
    const g = document.createElement("div");
    g.className = "glow";
    g.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    parent.insertBefore(g, parent.firstChild);
    return g;
  }
  // The keep-clear rule for an actor that is not fixed to the screen: its
  // keyframes stay under the zone's line (keepBelow, core/40-cards.js), with
  // room for the pictures pinned above its frame. Other elements: as given.
  clear(el, kf) {
    if (!el || !el.classList || !el.classList.contains("a") || "sfFixed" in el.dataset) return kf;
    return keepBelow(kf, KEEP.y + headroom(el), parseFloat(el.style.height) || 0);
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
  // A one-off effect nobody waits for (squash, wobble, particles).
  fx(el, kf, opts) {
    const a = el.animate(this.clear(el, kf), opts);
    this._a.add(a);
    a.onfinish = () => this._a.delete(a);
    return a;
  }
  // n-frame cycle: the strip moves by n frames in steps(n).
  loop(img, w, ms, n = 2) {
    const a = img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-n * w}px)` }], { duration: ms, easing: `steps(${n})`, iterations: Infinity });
    this._a.add(a);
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
  // For the whole active window: scrolling of the card's ancestors or the
  // window, a resize, or an HA dialog opening ends a character's card pass
  // (while .tied) and fades things that landed on cards (run.gifts) for good.
  // calm() = quiet for 280 ms and no dialog open: only then may a card pass
  // start.
  watch() {
    this.quietAt = performance.now() + 280; // scrolling may already be going on

    this.gifts = new Set();
    this.giftGen = 0;
    const moved = () => {
      this.quietAt = performance.now() + 280;
      if (this.tied) this.halt();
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
  // Things on cards are tied to card positions: fade them all now; pending drops are cancelled.
  dropGifts() {
    this.giftGen++;
    for (const g of this.gifts) this.vanish(g, 150);
  }
  vanish(g, ms) {
    if (!this.gifts.delete(g)) return;
    this.fx(g.el, [{ opacity: 0 }], { duration: ms, fill: "forwards" }).finished.then(() => g.el.remove(), () => g.el.remove());
  }
  // End the card pass now (only while one is running: never a flyby).
  halt() {
    if (!this.tied || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
  }
  // The season context now (weather and time of day as they are at this
  // moment, plus the beat: part, dayIndex, …). play() gets one per sequence.
  ctx() {
    return beatCtx(this.owner, this.pick);
  }
  // ms left in the window (never negative).
  left() {
    return Math.max(0, this.endsAt - Date.now());
  }
  // A decoration on the cards for this window (DECOR spec, see there): it is
  // redrawn after every scroll, hidden with dialogs, retired (leave()) when
  // the window ends and removed at once by kill().
  decorate(spec) {
    const o = DECOR.wantedOwner();
    return DECOR.add({ ...spec, run: this }, true, !this.dead && o === this.owner ? o : null);
  }
  // Steps one after the other: a number sleeps that many ms, a function is
  // awaited; stops (false) when a step returns false or the run ends.
  async beats(...steps) {
    for (const s of steps) {
      if (this.dead) return false;
      const ok = typeof s === "number" ? await this.sleep(s) : await s();
      if (ok === false || this.dead) return false;
    }
    return true;
  }
  // The window ends normally: let this run's decorations leave (melt, fade).
  async finish() {
    const list = DECOR.ofRun(this);
    if (list.length) await Promise.all(list.map((d) => DECOR.retire(d)));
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
// Reusable pieces for seasons (dev/SEASONS.md documents each contract):
//   LOOKS.of(ctx) / LOOKS.dress(...)  weather looks for any character
//   cardPass(run, o)                  walk/jump/land along card tops, hop off on scroll, bottom-edge fallback
//   hopOut(el)                        the keyframes of that hop-out, from the actor's opacity now
//   flyby(run, o)                     a viewport-fixed pass along a path in vw/vh
//   dropOnCards(run, o)               things falling from a flyby onto card tops
//   puff(run, x, y, o)                a little burst of particles
// plus run.actor / wear / glow / move / fx / loop / sleep / later / beats /
// settle / calm / decorate (ShowRun) and paint / lazyArt / fr (pixel art).

// A little burst of particles at x, y (viewport px). o: { n = 7, spread = 32,
// colour (default white), parent (default the show stage), ms = 420 }.
function puff(run, x, y, o = {}) {
  const parent = o.parent || run.stage, n = o.n || 7, spread = o.spread || 32, ms = o.ms || 420;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    if (o.colour) p.style.background = o.colour;
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * spread, dy = -3 - Math.random() * 10, base = `translate(${Math.round(x - 1)}px,${Math.round(y - 2)}px)`;
    run.fx(p, [{ transform: `${base} translate(0,0) scale(1)`, opacity: 0.95 }, { transform: `${base} translate(${dx}px,${dy}px) scale(.5)`, opacity: 0 }],
      { duration: ms + Math.random() * 220, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// Weather looks, the same for every character:
//   acc: "umbrella" (rain, storm) > "snow" (snow on the head) > "shades" (hot) > null
//   hurry (storm: 1.5× speed, quicker steps), glow (night or fog: a lantern
//   glow), slip (freezing without snow: one slip per pass), trail (snow or
//   night: a flyby leaves sparkles / snow dust).
const LOOKS = {
  of(ctx) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    return {
      acc: wet ? "umbrella" : f === "snow" ? "snow" : ctx.band === "hot" ? "shades" : null,
      hurry: f === "storm",
      glow: ctx.phase === "night" || f === "fog",
      slip: ctx.band === "freezing" && f !== "snow",
      trail: f === "snow" || ctx.phase === "night",
    };
  },
  HURRY: 1.5,
  // Put the look on an actor: o.umbrella = [x, y] where the shared umbrella's
  // top-left goes (its shaft, column 8, should end in a hand); o.strips =
  // { snow, shades } sprites drawn on the actor's frame grid (they step with
  // it); o.glow = lantern glow size in px (centred on the actor). Only what
  // the character has is used; at most one accessory.
  dress(run, el, look, o = {}) {
    if (look.acc === "umbrella") { if (o.umbrella) run.wear(el, sharedArt().umbrella, o.umbrella[0], o.umbrella[1], "umbrella"); }
    else if (look.acc && o.strips && o.strips[look.acc]) run.wear(el, o.strips[look.acc], null, null, look.acc);
    if (look.glow && o.glow) run.glow(el, o.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2);
  },
};

// The hop-out that ends a card-tied pass on a scroll, resize or dialog: a
// short hop up while the actor fades out, from the opacity it has now (call
// it after the running animation is committed and cancelled), so nothing
// flashes: an actor not shown yet (a group member still to come, waiting
// faded out under the weather strip) stays hidden, and one still fading in
// on its drop-in fades out from where it is. op: the opacity to start from
// (default: the computed one now; NaN counts as 0, above 1 as 1) → the
// keyframes, for run.move or run.fx.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// A character's pass along the card tops: drop onto a top card from above,
// walk 3–4 legs (route()), jumping between cards, then jump off the screen.
// Card-tied: a scroll, resize or dialog ends it at once with a hop-out
// (run.halt via run.watch), and the next pass waits for run.settle(). With
// fewer than two usable cards it strolls along the bottom edge instead (fixed
// to the screen, ignores scrolling). Resolves to the direction it left in.
// o: {
//   sprite, name,            // painted sprite (frames: walk cycle, jump, slip), data-sf-actor
//   side: 1 | -1,            // enter from the left (1) or right
//   look,                    // LOOKS.of(ctx): hurry speeds up, slip makes one slip on a long leg
//   dress(el),               // optional: add accessories (LOOKS.dress) before it starts
//   frames: { walk: 4, jump: 4, slip: 5 },   // walk-cycle length (frames 0…n-1), jump and slip frame
//   speed: 70, cycle: 480,   // px/s and ms per walk cycle (÷ 1.5 when hurrying)
//   footprints: true,        // dents in snow caps, one per step
//   puffs: true,             // snow puff when landing on a cap
//   pickUp: false,           // pick up things on cards (run.gifts) it walks over
//   start(card),             // optional: start on one of these cards when any is there (route())
// }
async function cardPass(run, o) {
  const vw = innerWidth, vh = innerHeight, sp = o.sprite, { w, h } = sp, look = o.look || {};
  const k = look.hurry ? LOOKS.HURRY : 1, F = { walk: 4, jump: 4, slip: 5, ...o.frames };
  const SPEED = (o.speed || 70) * k, CYCLE = (o.cycle || 480) / k; // px/s; ms per step cycle
  const side = o.side || 1;
  const el = run.actor(sp, o.name);
  if (o.dress) o.dress(el);
  const strips = el.querySelectorAll("img.st");
  const at = (x, y) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h + 2)}px)` });
  const arc = (x0, y0, x1, y1, lift) => Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return at(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t));
  });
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
  // Walk to x1 on leg g, leaving a dent in its snow cap at every step and
  // picking up anything on that card as it reaches it.
  const walkTo = (g, x1) => {
    pose(-1, d);
    const ms = (Math.abs(x1 - x) / SPEED) * 1000, x0 = x, step = CYCLE / 2;
    if (g.c.cap && o.footprints !== false) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!run.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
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
  // Only cards with room for all of it under the keep-clear line (the
  // platforms have room for an ordinary character; a tall rig needs more).
  const need = h - 2 + headroom(el), cards = DECOR.forPass(run.owner).filter((c) => c.room >= need);
  const legs = cards.length >= 2 ? route(cards, Math.ceil(w / 2) + 6, vw, vh, side, Math.random, o.start) : null;
  run.halted = false;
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
      // Fallback: stroll along the bottom edge of the screen. Fixed to the
      // viewport (vw/vh units), so scrolling or resizing changes nothing.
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

// The keep-clear rule for a pass fixed to the screen (core/40-cards.js): the
// path, lowered as a whole (its shape kept) just enough that a sprite h px
// tall passes under the weather strip with FLY_GAP px to spare, measured now.
// With o.w (the sprite's width) the tilt along the path counts too (from
// o.slope(t) → dy/dx in px, else from the path itself). high: the season
// asks for a high pass: the path as given (it must then go clear of the
// strip on its own, e.g. above it). Use the result for anything else drawn
// along the same path (a smoke trail) → path(t) → { u, yv }.
const FLY_GAP = 4;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw) || 1e-6));
  };
  let s = -Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), half = (h * Math.cos(r) + (o.w || 0) * Math.abs(Math.sin(r))) / 2;
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - path(t).yv);
  }
  if (!(s > 0)) return Object.assign((t) => path(t), { cleared: 0 });
  return Object.assign((t) => { const q = path(t); return { ...q, yv: q.yv + s }; }, { cleared: s });
}

// The default flyby path: a gentle arc across the upper screen. t 0…1 →
// { u: 0 = just off the left edge … 1 = just off the right, yv: height in vh }.
const ARC = (d) => (t) => ({ u: d > 0 ? t : 1 - t, yv: 16 + 5 * (1 - t) - 4 * Math.sin(t * Math.PI) });
const ARC_SLOPE = (aspect) => (t) => ((-5 - 4 * Math.PI * Math.cos(t * Math.PI)) * aspect) / 100;

// A pass fixed to the screen: the sprite crosses once along path (viewport
// units, so scrolling or resizing mid-flight changes nothing), tilted with
// the path. o: {
//   sprite, name, dir: 1 | -1,      // flies right (1) or left; the sprite faces right
//   ms,                             // flight time (default 2.5–3.5 s)
//   path(t) → { u, yv },            // default ARC(dir)
//   slope(t) → dy/dx in px,         // default: ARC's for ARC, else numeric
//   frames: 1, frameMs: 300,        // an n-frame cycle while flying (gallop, flap)
//   glow: { size, x, y },           // lantern glow in the sprite's (unmirrored) coordinates
//   trail: { colour, rear },        // particles from the rear (px from the back edge, default 6)
//   drop: { sprites, n },           // things to drop onto cards (dropOnCards), only when calm
//   high: false,                    // true: fly the path as given (a high pass that keeps
//                                   //   clear of the strip by itself); default: clearPath()
// }
// Resolves true if it flew the whole way.
async function flyby(run, o) {
  const sp = o.sprite, { w, h } = sp, d = o.dir || 1, el = run.actor(sp, o.name);
  el.dataset.sfFixed = "";
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  if (o.glow) run.glow(el.fl, o.glow.size, o.glow.x, o.glow.y != null ? o.glow.y : h / 2);
  const cycle = (o.frames || 1) > 1 ? run.loop(el.querySelector("img.st"), w, o.frameMs || 300, o.frames) : null;
  const aspect = innerHeight / innerWidth; // only for the tilt
  const path0 = o.path || ARC(d);
  const slope = o.slope || (o.path ? (t) => { const e = 0.01, a = path0(Math.max(0, t - e)), b = path0(Math.min(1, t + e)); return ((b.yv - a.yv) * aspect) / ((b.u - a.u) * 100 || 1e-6) * d; } : ARC_SLOPE(aspect));
  const path = clearPath(run, path0, h, o.high, { w, slope }); // under the weather strip (the shape, so the slope, kept)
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

// 1–3 things (o.n, else random) fall from a flyby onto card tops below its
// path (measured now, shared with the decorations), bounce, sit 8 s and fade.
// Without usable cards they fall out of the bottom of the screen. Card-tied:
// run.watch fades them on scroll for good and cancels drops still to come.
// o: { sprites: [sprite…], n, name = "drop", d, w, h, path, ms } (flyby fills d…ms)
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
const TOOLKIT = { puff, LOOKS, cardPass, hopOut, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, PAL, UMBRELLA, sharedArt };

// ==== core/80-seasons.js ====
// ---------------------------------------------------------------- season registry
// Every season file calls defineSeason({...}) once (dev/SEASONS.md has the
// full contract). Fields:
//   id          "christmas" (= the file name; lowercase, digits, hyphens)
//   name        "Christmas" (for people: self-test, docs)
//   date        a DATE rule for the day(s) of a dated season, or
//   weather     the condition of a weather moment (no date; plays only when
//               no dated season is active on the date), as data:
//               { family, condition, band, phase }, each a value or a list,
//               all given must hold (the snowman: { family: "snow" }); the
//               core knows it without the show file. (A function of ctx
//               works for tests, not in a show file.)
//   parts       { lead: { days = 2, phases }, day: { phases }, after: { days = 2, phases } }
//               (a number is the same as { days }); phases: only plays in
//               these phases of the day (e.g. ["dusk", "night"])
//   defaultOn   true or false
//   snowCaps    caps on every card while it snows; default true for seasons
//               whose day is in Dec–Feb, false otherwise
//   play        async (run, ctx) → one sequence; the scheduler repeats it
//   art         { name: { frames, scale, ring, pal } } (sprite data, checked by the tests)
//   selftest    what the live self-test looks for (see the self-test file)
//   internals   anything the season's own unit tests need (not an API)
// There is no priority field (makeSeason rejects one): overlaps follow the
// overlap rule in 30-calendar.js (better).
const SEASONS = [];
const PARTS = ["lead", "day", "after"];
const WHEN_KEYS = ["family", "condition", "band", "phase"];
// The season object with its defaults filled in (not registered).
function makeSeason(spec) {
  const s = { defaultOn: true, ...spec };
  if (!/^[a-z][a-z0-9-]*$/.test(String(s.id))) throw new Error(`${NAMES.log}: bad season id ${s.id}`);
  if ("priority" in s) throw new Error(`${NAMES.log}: season ${s.id} sets priority, which no longer exists: overlaps follow the overlap rule (dev/SEASONS.md); remove the field`);
  if (!s.weather && !(s.date && typeof s.date.occ === "function")) throw new Error(`${NAMES.log}: season ${s.id} needs a date rule (DATE.…) or a weather condition`);
  s.kind = s.weather ? "weather" : "date";
  if (s.weather && typeof s.weather === "object") {
    const when = {};
    for (const [k, v] of Object.entries(s.weather)) {
      if (!WHEN_KEYS.includes(k)) throw new Error(`${NAMES.log}: season ${s.id}: weather.${k}: use ${WHEN_KEYS.join(", ")}`);
      when[k] = [].concat(v).map(String);
    }
    Object.defineProperty(s, "when", { value: when, configurable: true }); // the condition as data (factsOf)
    s.weather = (ctx) => Object.entries(when).every(([k, v]) => v.includes(ctx[k]));
  }
  const p = s.parts || {}, part = (v, def) => (typeof v === "number" ? { days: v } : { days: def, ...(v || {}) });
  s.parts = { lead: part(p.lead, 2), day: { ...(p.day || {}) }, after: part(p.after, 2) };
  if (s.kind === "weather") s.parts.lead.days = s.parts.after.days = 0;
  if (s.snowCaps === undefined) s.snowCaps = s.kind === "date" && [12, 1, 2].includes(DAY.ymd(s.date.occ(2026)[0].start)[1]);
  s.caps = (ctx) => !!s.snowCaps && ctx.family === "snow";
  return s;
}
// The calendar facts of a season: what the core knows of a show without its
// code (id, name, date rule as data, parts, default, snow caps). Plain JSON.
function factsOf(s) {
  const part = (p, days) => ({ ...(days ? { days: p.days } : {}), ...(p.phases ? { phases: [...p.phases] } : {}) });
  if (s.kind === "date" && !s.date.how) throw new Error(`${NAMES.log}: show ${s.id}: a show's date rule must be DATE.fixed, orthodoxEaster, westernEaster or nthWeekday (the core keeps it as data)`);
  if (s.kind === "weather" && !s.when) throw new Error(`${NAMES.log}: show ${s.id}: a show's weather condition must be data, e.g. weather: { family: "snow" } (the core keeps it)`);
  if (typeof s.defaultOn !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: defaultOn must be true or false`);
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: JSON.parse(JSON.stringify(s.when)) }),
    parts: { lead: part(s.parts.lead, true), day: part(s.parts.day), after: part(s.parts.after, true) },
    defaultOn: s.defaultOn, snowCaps: !!s.snowCaps,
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
  {"id":"anul-nou","name":"Anul Nou","date":["fixed",12,31,1,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"boboteaza","name":"Boboteaza","date":["fixed",1,6,1,7],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"christmas","name":"Christmas","date":["fixed",12,25,12,25],"parts":{"lead":{"days":4},"day":{},"after":{"days":3}},"defaultOn":true,"snowCaps":true},
  {"id":"dragobete","name":"Dragobete","date":["fixed",2,24,2,24],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"florii","name":"Florii","date":["orthodoxEaster",-7,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"ignat","name":"Ignat","date":["fixed",12,20,12,20],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"martisor","name":"Mărțișor","date":["fixed",3,1,3,9],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"mos-nicolae","name":"Moș Nicolae","date":["fixed",12,6,12,6],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"opt-martie","name":"8 Martie","date":["fixed",3,8,3,8],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"paste","name":"Paște","date":["orthodoxEaster",0,3],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"rusalii","name":"Rusalii","date":["orthodoxEaster",49,2],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sanziene","name":"Sânziene","date":["fixed",6,24,6,24],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":false},
  {"id":"sf-andrei","name":"Sfântul Andrei","date":["fixed",11,30,11,30],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sf-ilie","name":"Sfântul Ilie","date":["fixed",7,20,7,20],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"sf-maria","name":"Sfânta Maria","date":["fixed",8,15,8,15],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
  {"id":"snowman","name":"Snowman","weather":{"family":["snow"]},"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true},
  {"id":"unu-iunie","name":"1 Iunie","date":["fixed",6,1,6,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":false},
  {"id":"ziua-nationala","name":"1 Decembrie","date":["fixed",12,1,12,1],"parts":{"lead":{"days":2},"day":{},"after":{"days":2}},"defaultOn":true,"snowCaps":true},
];
for (const f of SHOW_FACTS) SEASONS.push(fromFacts(f));
// Is a season switched on for this card? seasons: { id: true|false } wins over defaultOn.
function seasonOn(s, cfg) {
  const m = cfg && cfg.seasons;
  if (m && typeof m === "object" && Object.prototype.hasOwnProperty.call(m, s.id)) return m[s.id] !== false;
  return s.defaultOn !== false;
}

// The beat to play for a card: the given id (playSeasonal), else the season
// from the page address (sf_preview), else its seasonal_preview, else what the calendar resolves on its effective date
// among the seasons switched on, else a weather moment whose condition holds.
// id / seasonal_preview: "christmas", "christmas:lead", "christmas:lead:1".
function seasonFor(o, id) {
  const cfg = o._config || {}, want = id || (URLP && URLP.season) || cfg.seasonal_preview, n = DAY.of(o._date());
  if (want) {
    const p = parsePick(want), s = SEASONS.find((x) => x.id === p.id);
    return s && p.part !== "?" ? forcedBeat(s, n, p.part, p.index) : null;
  }
  const on = SEASONS.filter((s) => seasonOn(s, cfg));
  const b = resolveDate(n, on);
  if (b) return b;
  const moments = on.filter((s) => s.kind === "weather").sort((a, b) => (a.id < b.id ? -1 : 1));
  if (!moments.length) return null;
  const ctx = seasonCtx(o), s = moments.find((m) => safely(() => m.weather(ctx)));
  return s ? forcedBeat(s, n) : null;
}
// May this beat play now? (its part's phases, if any)
const phaseOk = (b, ctx) => !b.phases || b.phases.includes(ctx.phase);
// The weather side of the context: the effective inputs, overrides applied.
function seasonCtx(o) {
  const sc = o._sc || {};
  return {
    date: o._date(), condition: sc.condition, family: SF.FAMILY[sc.condition] || "cloudy", band: sc.band, phase: sc.phase,
    temperature: sc.tempC, feelsLike: sc.feelsC, dark: !!sc.dark,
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
//   - before a window: the scheduler waits for the due show's file;
//   - at the end of a window: the show due at the next look and the one due
//     after the next midnight (a holiday's lead-up, day and afterglow are one
//     file), so a dashboard left open gets a newly due show without a reload;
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
function showUrl(moduleUrl, id, attempt = 0) {
  const me = new URL(moduleUrl), url = new URL(`${NAMES.showFile}${id}.js`, me);
  url.search = attempt ? `${me.search ? `${me.search}&` : "?"}sf_retry=${attempt}` : me.search;
  url.hash = "";
  return url.href;
}

// The core names show files use, handed to each as its toolkit. The build
// writes the list (dev/build.mjs, namesUsed over every show of the build).
const kit = () => ({ CAPS, CSS, DATE, DECOR, KEEP, LOOKS, PAL, SF, SHOW, cardPass, clearPath, defineSeason, dropOnCards, flyby, fr, headroom, hopOut, keepClear, lazyArt, orthodoxEaster, paint, perches, platforms, puff, route, rule, seasonFor, sharedArt, zoneBox });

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
  // next midnight. Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o)) return Promise.resolve();
    const on = SEASONS.filter((s) => seasonOn(s, o._config)), d = o._date();
    const next = DAY.of(new Date(d.getTime() + SHOW.pauseMs(o._config))), midnight = DAY.of(d) + 1;
    const due = [...new Set([resolveDate(next, on), resolveDate(midnight, on)].filter(Boolean).map((b) => b.id))];
    const cur = seasonFor(o);
    this.release(new Set([...due, ...(cur ? [cur.id] : [])]));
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
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // no fresh window within a minute of the last one ending
  timer: 0,
  run: null,
  last: 0, // when the last window ended (Date.now() ms)
  ticket: 0, // the latest play() or stop(); see play()
  owner() {
    for (const c of SkyfolkCard._live) if (c._config && c._config.seasonal !== false) return c;
    return null;
  },
  // sf_preview=…,force in the page address plays anyway (this page only).
  reduced: () => !(URLP && URLP.force) && !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches),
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
    this.timer = setTimeout(() => { this.timer = 0; this.play(); }, delay);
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
    let pick = seasonFor(owner, id);
    for (let i = 0; i < 3 && pick && !LOADER.ready(pick.season) && LOADER.wanted(owner); i++) {
      await LOADER.load(pick.id);
      if (!fresh()) return false; // stopped, or a newer play() (which arms if it does not start)
      owner = given || this.owner();
      if (!owner || !owner._config || (given && !SkyfolkCard._live.has(given))) return false;
      pick = seasonFor(owner, id);
    }
    const cfg = owner._config;
    if (pick && !LOADER.ready(pick.season)) pick = null;
    if (!pick || !phaseOk(pick, seasonCtx(owner)) || this.reduced() || document.hidden) return later();
    this.stop();
    const run = (this.run = new ShowRun(owner, pick)), end = Date.now() + this.runMs(cfg);
    const forced = !!(id || (URLP && URLP.season) || cfg.seasonal_preview);
    run.endsAt = end;
    run.watch();
    try {
      do await pick.season.play(run, run.ctx());
      while (!run.dead && Date.now() < end && (await run.sleep(2000 + Math.random() * 1000)) && Date.now() < end && (forced || this.still(run)));
    } catch (e) {
      // a show must never break the dashboard
    }
    if (!run.dead && DECOR.ofRun(run).length) await run.finish();
    run.kill();
    if (this.run !== run) return true; // stopped, or replaced by another window
    this.run = null;
    this.last = Date.now();
    this.arm(this.pauseMs(cfg));
    LOADER.ahead(owner); // preload the next shows, release the others' art
    return true;
  },
  // Between sequences of a window that was not forced: is the same season
  // still the one for now (a weather moment whose weather went, midnight)?
  // Keeps the beat up to date (a new day of the story).
  still(run) {
    const b = seasonFor(run.owner);
    if (!b || b.id !== run.pick.id || !phaseOk(b, seasonCtx(run.owner))) return false;
    run.pick = b;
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
const SELFTEST_API = 5; // 5: a show may be listed but not loaded (the self-test loads the one it checks)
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
// For reviewing on a tablet or phone (no console, no YAML at hand):
//   ?sf_preview=paste:day:1,snowy,night,-5     (or #sf_preview=…, HA may rewrite the query)
// Comma-separated tokens in any order: one season spec (seasonal_preview
// syntax), a weather condition, a phase, a band, a number (temperature in the
// entity's unit), a date YYYY-MM-DD, "force" (play under reduced motion, this
// page only); "off" alone clears. Also as separate parameters: sf_season,
// sf_weather, sf_phase, sf_band, sf_temp, sf_date, sf_motion=force. Ignored
// while sf_selftest is in the address (the self-test owns the page).
// Remembered in URLP for the page's lifetime (HA drops the query on view
// changes); never stored anywhere. It wins over setPreview() and the YAML.
let URLP = null; // { season, overrides, force, label } or null
const URLP_WARNED = new Set();
const URLP_PARAMS = { sf_season: "season", sf_weather: "condition", sf_phase: "phase", sf_band: "band", sf_temp: "temperature", sf_date: "date", sf_motion: "force" };

// Pure: the address parts → null (no parameter), or
// { selftest, off, season, overrides, force, unknown, label }. Never throws.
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
      const k = kind(t);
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
    r.label = [r.season, o.condition, o.phase, o.band, o.temperature != null ? `${o.temperature}°` : null, o.date, r.force ? "force" : null].filter((v) => v != null).join(" · ");
    return r;
  } catch (e) {
    return null;
  }
}

// Read the current address into URLP; true when the remembered preview changed.
// No parameter in the address: keep what is remembered.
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
// Pure: the weather entity the card follows. The configured id if there is
// one (even when it is missing from the states: the strip then says
// "Weather unavailable"); else the first weather.* entity in alphabetical
// order; null when there is none.
function weatherEntity(configured, states) {
  if (configured) return configured;
  let first = null;
  for (const id in states || {}) if (id.startsWith("weather.") && (first === null || id < first)) first = id;
  return first;
}

// Whether an element named in `names` sits in the same dashboard view as
// `card` (its hui-view, walked through shadow roots like perches(); the
// document body when the card is in no view). The dev build passes the
// release card's names: a dev card stays off such a view. The release build
// has no rivals.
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

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config: no entity needed (see weatherEntity()).
  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    this._config = { sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3, ...config };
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
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.seasons, c.seasonal_run, c.seasonal_pause, c.seasonal_preview, c.preview]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
  }

  // Developer override: setPreview() wins over the YAML `preview:` block, and
  // a preview from the page address (URLP, key by key) over both; null if none.
  _overrides() {
    const b = this._preview || (this._config && this._config.preview);
    const o = { ...(b && typeof b === "object" ? b : {}), ...(URLP ? URLP.overrides : {}) };
    return Object.keys(o).length ? o : null;
  }

  // The effective local date (preview `date` or today), for seasons.
  _date() {
    const v = (this._overrides() || {}).date;
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(typeof v === "string" ? v.trim() : "");
    return m ? new Date(+m[1], m[2] - 1, +m[3], 12) : new Date();
  }

  // Everything the sky depends on, from the current states. Overrides are
  // merged into the states first, so forced values take the live-data path.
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
    const feelsC = this._config.feels_like !== false
      ? SF.feelsLike(tempC, Number(a.humidity), SF.windMs(a.wind_speed, a.wind_speed_unit))
      : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, band, phase, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    if (this._off === true) return this._notice();
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    const existing = document.getElementById(LAYER_ID);
    // Repaint when the sky changed OR when the layer is missing / painted for
    // another sky (self-heal: e.g. a previous instance tore it down).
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
    // A preview from the address names what it forces (full text on hover).
    const tagText = URLP ? `PREVIEW ${URLP.label}` : "preview";
    if (tag.textContent !== tagText) { tag.textContent = tagText; tag.title = URLP ? tagText : ""; }
    tag.classList.toggle("u", !!URLP);
    DECOR.sync(); // snow caps follow the weather (cheap when nothing changes)
  }

  // Developer / testing: force any of condition, temperature, humidity,
  // wind_speed, band, phase, elevation, rising, date (see the header). Unset
  // keys follow the live entities; null or {} clears. Re-renders at once.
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
      // The dev build draws nothing on a view that also has the release card.
      // Checked now, again once the view has settled (HA attaches the cards
      // one by one), then every second while connected (the view may change).
      // A card that was drawing and is attached again (a view re-render, edit
      // mode, a card moved) carries on at once, as the release card does:
      // waiting would leave it out of the live set for 300 ms, and the old
      // attachment's teardown timer would take the sky down and rebuild it.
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
    DECOR.sync();
    if (!selfTestAuto && /[?&#]sf_selftest=/.test(location.search + location.hash)) { selfTestAuto = true; this.runSelfTest(); }
  }

  // Dev build: look for the release card in this view; stop drawing when one
  // is there (the notice replaces the strip), start again when it has gone.
  // Not while the tab is hidden (nothing is drawn then); the tab coming back
  // checks at once (the listener after the class).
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
    // Give a re-attach (e.g. view re-render) a moment before tearing down, and
    // only tear down when no other instance is on screen: HA re-creates card
    // elements on load, and the old instance's timer used to delete the layer
    // the new instance had just painted (background shown on ~50 % of loads).
    setTimeout(() => {
      if (SkyfolkCard._live.size === 0) return SkyfolkCard._remove();
      // Another instance (e.g. on the next view) carries on: the show and the
      // decorations move to it, with a fresh window.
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
    // Night skies are dark: lift the section headings and the top bar to light text.
    // (Card contents keep their own colours; cards are opaque.)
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
    // HA paints its own opaque view background (hui-view-background, z-index -1,
    // `var(--lovelace-background, var(--primary-background-color))`). Whether our
    // body-level layer ends up above or below it depends on stacking order, so
    // make the view background transparent while the card is live. Custom
    // properties inherit through shadow roots, so setting it on <html> is enough.
    document.documentElement.style.setProperty("--lovelace-background", "transparent");
    // HA 2026.11 added a second opaque backdrop behind every panel
    // (partial-panel-resolver::before, `var(--ha-panel-background, …)`).
    document.documentElement.style.setProperty("--ha-panel-background", "transparent");
    return el;
  }

  // Start a seasonal show's active window now (id from SEASONS, optionally
  // with a part and day index: "christmas:lead:1"; default: the
  // seasonal_preview one or the one active on the effective date). Resolves
  // true once the window has played (or was stopped), false if none played.
  playSeasonal(id) {
    if (this._off) return Promise.resolve(false);
    return SHOW.play(id, this);
  }

  // Run the live self-test on this page (see tests/README.md). Resolves with
  // the JSON report; options: { force: true } also plays the show with reduced
  // motion, { panel: false } shows no results panel.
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
    // The other build's sky is on the page (a dev card and a release card on
    // two views of one dashboard): the variables on <html> are its own now.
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
// Dev build: the attached cards that look for a release card on their view
// (_check), drawing or not. The tab coming back checks them at once.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// The address changed (SPA navigation, edited hash): apply a new or cleared
// URL preview to every card; an address without the parameter changes nothing.
function urlPreviewChanged() {
  if (!urlPreviewRead()) return;
  SHOW.stop();
  for (const c of SkyfolkCard._live) c._rerender();
  SHOW.rearm();
}
for (const ev of ["popstate", "hashchange", "location-changed"]) window.addEventListener(ev, urlPreviewChanged);

// The card's name, and the old name as an alias (a subclass, because a
// class can be registered only once), so dashboards written for the old
// name keep working. The dev build has no alias (NAMES).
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
  });
}
console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

// ==== card/99-test-hook.js ====
// ---------------------------------------------------------------- test hook
// For the unit tests (tests/unit, plain Node), the browser tests and the live
// self-test only: references to the internals, nothing new is computed.
// Home Assistant loads this file as a module resource and never imports it,
// so the export changes nothing there. Not an API: names may change.
// A season's own internals: __test.season(id).internals.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, layersFor,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, headroom, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, resolveDate, forcedBeat, parsePick,
  SEASONS, season: (id) => SEASONS.find((s) => s.id === id) || null, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, seasonOn, seasonFor, seasonCtx, beatCtx, phaseOk,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  SHOW, DECOR, CAPS, DIALOG, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
});
