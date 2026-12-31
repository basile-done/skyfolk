/*
 * Skyfolk – a Home Assistant dashboard card that paints a light, animated
 * sky behind the whole dashboard, matching the current weather, the
 * temperature (how it feels) and the time of day, and plays small pixel-art
 * shows on the dashboard cards around holidays. No video, no picture files,
 * no backend work: the host only serves this file and its show files; the sky
 * is painted once in the browser and then only moved (transform / opacity
 * only, so it is GPU-composited and cheap on phones). MIT licence.
 *
 * BUILT FILE: assembled by `npm run build` from src/
 * (dev/SEASONS.md). Do not edit it by hand; edit the sources and rebuild.
 *
 * The card itself is a one-line weather strip (condition · temperature ·
 * feels-like); tapping it opens the weather entity's more-info dialog.
 *
 * Resource: type JavaScript module. Install every .js file of the release
 *           in one folder (the calendar files, the show files, the visual
 *           editor and the self-test are loaded from next to this file). The Marketplace does that and adds
 *           its own cache tag; for a manual install use
 *           /local/skyfolk/skyfolk.js?v=N and bump N after every update
 *           (browsers cache the files).
 * Card:
 *   type: custom:skyfolk-card
 *   entity: weather.home              # optional; default: the first weather.* entity (alphabetical)
 *   sun: sun.sun                      # optional, default sun.sun (time of day)
 *   intensity: 100                    # optional, percent 30–150, speed/strength of the animation
 *   feels_like: true                  # optional; false = colour by the raw temperature
 *   band_strength: 100                # optional, percent 50–160, how far the temperature pushes the colours
 *   phase_strength: 100               # optional, percent 30–150, strength of the dawn/dusk tint
 *   bands:                            # optional upper bounds in °C (defaults shown)
 *     freezing: 0
 *     cold: 8
 *     cool: 16
 *     mild: 24
 *     warm: 30                        # above = hot
 *   seasonal: true                    # optional; false = no seasonal shows at all (master switch)
 *   shows:                            # optional; which shows play (the visual editor writes it)
 *     cultures: [romania]             #   groups followed: romania, romania/national, romania/regional (default: the home country's calendar, or none)
 *     holidays: { rusalii-ro: false } #   single holidays off or on by hand
 *     everyday: { snowman: false }    #   changes to the everyday shows (on by default)
 *   seasons:                          # optional; turn single seasons on or off by id
 *     craciun-ro: true                #   (the older form; shows: wins where both name one)
 *     snowman: false
 *   breaks: false                     # optional; true = rest between windows (default: continuous play)
 *   play_minutes: 1                   # optional 1–99 (whole), with breaks: minutes a show keeps looping
 *   break_minutes: 3                  # optional 1–99 (whole), with breaks: minutes of rest between those
 *   versions: { intensity: 2 }        # written by the editor for a setting above version 1; by hand with the sky's three strengths
 *
 * Sky = base(condition family) → temperature band mix → time-of-day mix.
 * Families: clear, partly, cloudy, rain, storm, snow, fog, exceptional.
 * Bands: freezing, cold, cool, mild, warm, hot (0.5 °C hysteresis).
 * Phases from sun.sun elevation/rising (or the sun computed from the home's location): night, dawn, morning, afternoon, dusk.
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
 * point, from the sun entity's next_midnight, or the computed sun's), not at the clock's midnight,
 * so a night belongs to the day it began in. On dates without a holiday a weather "moment" may play
 * instead (a snowman while it snows). About 2 s after the card appears the
 * show plays, in windows of a minute one after another; with `breaks: true`
 * it loops for `play_minutes`, then rests for `break_minutes`, and so on
 * while the card stays on screen; while nothing plays, a show that becomes
 * due (a new date, snow for the snowman) or a new part, day or time of day of
 * the show due brings the next look forward (with breaks, at most once a
 * minute after a show). One show at a time per
 * page; none when the tab is hidden or the device asks for reduced motion.
 * Shows of this release, each in its own file next to this one
 * (skyfolk-show-<id>.js, loaded only when it is due; what each one plays is
 * on the first line of its code, "// <id>: …"):
 *   a-festa-pt, advent-de, anul-nou-ro, april-fools-day-us, arbor-day-us,
 *   armindeni-ro, barbaratag-de, bele-poklade-rs, bevrijdingsdag-nl,
 *   biikebrennen-de, bloemencorso-bollenstreek-nl, bloemencorso-zundert-nl,
 *   boboteaza-ro, bogojavljenje-rs, bonfires-on-the-levee-us, boys-day-us,
 *   bozic-rs, braderie-de-lille-fr, braemar-gathering-gb, brunnenfest-de,
 *   calennig-gb, caloianul-ro, caretos-pt, carnaval-de-dunkerque-fr,
 *   carnaval-nl, chandeleur-fr, christmas-gb, christmas-us, craciun-ro,
 *   cucii-ro, dan-primirja-rs, dauwtrappen-nl, dia-da-espiga-pt,
 *   dia-di-rincon-nl, dierendag-nl, diwali-us, djurdjevdan-rs, dragobete-ro,
 *   driekoningen-nl, duzijanca-rs, dyngus-day-us, easter-gb, easter-us,
 *   edinburgh-fringe-gb, een-april-brielle-nl, eid-al-fitr-us, epiphanie-fr,
 *   epiphany-us, erntedank-de, erster-mai-de, espirito-santo-pt, farolitos-us,
 *   fastnacht-day-us, fastnacht-de, festa-da-coca-pt, festa-dos-rapazes-pt,
 *   festzug-muenchen-de, fet-kaf-fr, fete-de-la-musique-fr,
 *   fete-des-lumieres-fr, fireflies, flamme-du-canigou-fr, florii-ro,
 *   fogaceiras-pt, friedensfest-de, fronleichnam-de, funkenfeuer-de,
 *   gayant-fr, geissbock-de, georgiritt-de, groningens-ontzet-nl,
 *   groundhog-day-us, guadalupe-us, halloween-gb, halloween-us, hanukkah-us,
 *   hogmanay-gb, horn-dance-gb, ignat-ro, ijsheiligen-nl, independence-day-us,
 *   ivanjdan-rs, johannistag-de, jour-de-l-an-fr, juneteenth-us,
 *   junii-brasovului-ro, karneval-de, kerst-nl, keti-koti-nl, kirchweih-de,
 *   koningsdag-nl, korindjanje-rs, kwanzaa-us, labor-day-carnival-us,
 *   lambertusfest-de, lazarelul-ro, lazarice-rs, lei-day-us,
 *   leidens-ontzet-nl, leonhardifahrt-de, lilanje-rs, luilak-nl,
 *   lunar-new-year-us, madeiro-pt, maias-pt, maine-maple-sunday-us, maios-pt,
 *   mardi-gras-us, mariae-himmelfahrt-de, martensmann-de, martinisingen-de,
 *   martinstag-de, martisor-ro, maslenita-ro, matarii-i-nia-fr, materice-rs,
 *   may-day-gb, meierblis-nl, memorial-day-us, mi-careme-fr, mid-autumn-us,
 *   midwinterhoorn-nl, mladenci-rs, mos-nicolae-ro, mothers-day-us,
 *   mummers-us, natal-pt, new-year-us, nicolinas-pt, nikolaus-de,
 *   nikoljdan-rs, noche-de-san-juan-us, noel-fr, noel-provencal-fr,
 *   notting-hill-carnival-gb, nova-godina-rs, obby-oss-gb, olentzero-fr,
 *   omelette-de-bessieres-fr, opt-martie-ro, osmi-mart-rs, osterbrunnen-de,
 *   ostern-de, osterraederlauf-de, oud-en-nieuw-nl, ouwe-sunderklaas-nl,
 *   paasvuren-nl, paczki-day-us, palmsonntag-de, pancake-day-gb,
 *   pao-por-deus-pt, paparuda-ro, paques-fr, pascha-us, pascoa-pt, pasen-nl,
 *   passagem-de-ano-pt, passover-us, paste-ro, patriots-day-us, pfingsten-de,
 *   pfingstritt-de, pinksterbruidjes-nl, pioneer-day-us, poisson-d-avril-fr,
 *   pork-and-sauerkraut-us, premier-mai-fr, procka-rs, prvi-maj-rs, purim-us,
 *   quatorze-juillet-fr, ramazanski-bajram-novi-pazar-rs, reis-pt,
 *   rosh-hashanah-us, rummelpottlaufen-de, rusalii-ro, saint-jean-fr,
 *   saint-martin-fr, saint-medard-fr, saint-nicolas-fr, sainte-catherine-fr,
 *   sambra-oilor-ro, santo-amaro-pt, santo-antonio-pt, sanziene-ro,
 *   sao-joao-pt, sao-martinho-pt, sao-pedro-pt, schieweschlawe-fr,
 *   schwoermontag-de, senhora-da-agonia-pt, sf-andrei-ro, sf-ilie-ro,
 *   sf-maria-ro, siebenschlaefer-de, silvester-de, sint-piter-nl,
 *   sinterklaas-nl, slaviq-us, snowman, sommertagszug-de, sretenje-rs,
 *   srpska-nova-godina-rs, st-josephs-day-us, st-lucia-day-us,
 *   st-nicholas-day-us, st-patricks-day-us, st-urhos-day-us, sternsinger-de,
 *   stir-up-sunday-gb, strao-nl, sukkot-us, sveti-sava-rs, sveti-trifun-rs,
 *   tanjaua-ro, thanksgiving-us, three-kings-day-us, touloulou-fr,
 *   toussaint-fr, tucanijada-rs, unu-iunie-ro, unu-mai-ro, up-helly-aa-gb,
 *   valentines-day-us, vaskrs-rs, vatertag-de, vaval-fr, vierdaagse-nl,
 *   vingt-deux-me-fr, vinte-e-cinco-de-abril-pt, vloggeln-nl,
 *   vodeni-ponedeljak-rs, vogelhochzeit-de, vrbica-rs, wassail-gb,
 *   weihnachten-de, wolfauslassen-de, ziua-nationala-ro
 * Things placed on cards (characters, decorations such as snow caps, things
 * that landed there) fade out while the page scrolls or a dialog is open and
 * come back re-measured once scrolling stops; a character on the cards hops
 * off and comes back for a new pass. Things fixed to the screen (flybys)
 * ignore scrolling. Shows look for `ha-card` elements in the view; any
 * element with a `data-sf-perch` attribute counts as a card too. Without two
 * usable cards characters walk along the bottom of the screen.
 *
 * ---- Developer / testing options (dev/DEVELOPER.md, dev/SEASONS.md) ----
 *   seasonal_preview: craciun-ro      # play this season whatever the date; also
 *                                     #   :lead / :day / :after and a day index,
 *                                     #   e.g. craciun-ro:lead:1
 *   preview: { condition, phase, temperature, band, date, … }   # force inputs
 * From the page address: ?sf_preview=paste-ro:day:1,snowy,night,-5 or sf_season,
 *   sf_weather, sf_phase, sf_band, sf_temp, sf_date (sf_preview=off clears).
 * Card methods: setPreview({...}) / clearPreview(), playSeasonal(id?),
 *   runSelfTest() (also ?sf_selftest=1, &sf_season=<id> for one season;
 *   needs skyfolk-selftest.js next to this file).
 * Show ids: a holiday's is its name plus its country's code (craciun-ro,
 *   koningsdag-nl). The Romanian holidays' ids before 0.3.0 (christmas,
 *   paste, rusalii, …) still work everywhere an id is given, as their new ones.
 */

// ==== core/00-version.js ====
// ---------------------------------------------------------------- version
// The card's version, written only here. package.json carries the same
// number (a unit test checks it); the card prints it once in the console
// ("Skyfolk 0.3.5") and exposes it as SkyfolkCard.version.
const VERSION = "0.3.5";

// ==== core/01-names.js ====
// ---------------------------------------------------------------- page names
// Every name the card puts on the page, or that the page shares with other
// scripts, comes from this table: the custom element and its alias, the
// card-picker entry, the console banner, the prefix of the card's warnings
// and errors, page element ids, CSS keyframe names, SVG mask ids, the
// self-test file, its global and its panel ids, the show, helper, about and
// calendar files' prefixes, the visual editor's file and elements (dev/EDITOR.md), and the
// "what's on today" card's element, picker entry and file, the ready-made
// dashboard's type, element and entry (card/50-dashboard.js), and the mark
// on the editor's preview frame (framedPage).
// There are two builds of the same code (dev/DEVELOPER.md, "Dev build"):
//   release   dist/skyfolk.js, `npm run build`, card type custom:skyfolk-card
//   dev       dist-dev/skyfolk-dev.js, `npm run build:dev`, custom:skyfolk-card-dev
// The build picks the table by rewriting the CHANNEL line (and writes the
// commit into BUILD_STAMP for the dev banner); nothing else differs. Both
// builds can load on one page without sharing an element, an id or a global.
// What stays shared on purpose: the sf_* address switches (each build acts
// only on its own cards), the data-sf-perch marker that dashboards put on
// elements (read-only), Home Assistant's CSS variables on <html> (see
// SkyfolkCard._remove) window.customCards and
// window.customStrategies (one entry each per card and dashboard).
const CHANNEL = "release";
const BUILD_STAMP = "";
const CHANNELS = {
  release: {
    tag: "skyfolk-card", alias: "weather-background", rivals: [],
    title: "Skyfolk", banner: "Skyfolk", log: "skyfolk",
    description: "A living weather sky behind the whole dashboard, with small pixel-art shows on the cards around holidays.",
    layer: "skyfolk-layer", show: "skyfolk-show", decor: "skyfolk-decor",
    keyframes: "sf-", glow: "wbs-glow", capMask: "sf-cap-",
    selfTestFile: "skyfolk-selftest.js", selfTestGlobal: "skyfolkSelfTest", showFile: "skyfolk-show-", helperFile: "skyfolk-helpers-", aboutFile: "skyfolk-about-", calendarFile: "skyfolk-calendar-",
    selfTestPanel: "sf-selftest-panel", selfTestPill: "sf-selftest-pill",
    editorTag: "skyfolk-card-editor", editorFile: "skyfolk-editor.js", editorForm: "sf-form", editorList: "sf-show-list",
    todayTag: "skyfolk-today-card", todayEditorTag: "skyfolk-today-card-editor", todayFile: "skyfolk-today.js", todayTitle: "Skyfolk: what's on today",
    todayDescription: "Tap it to read what the Skyfolk card plays on the dashboard today, phase by phase.",
    dashboard: "skyfolk", dashboardTag: "ll-strategy-dashboard-skyfolk",
    dashboardDescription: "Your rooms under a living weather sky, with the shows around holidays. Kept up to date with your home.",
    frame: "data-skyfolk-frame",
  },
  dev: {
    tag: "skyfolk-card-dev", alias: null, rivals: ["skyfolk-card", "weather-background"],
    title: "Skyfolk (dev)", banner: "Skyfolk dev", log: "Skyfolk dev",
    description: "The dev build of Skyfolk, for a test dashboard only. It draws nothing on a view that also has the release card.",
    layer: "skyfolk-dev-layer", show: "skyfolk-dev-show", decor: "skyfolk-dev-decor",
    keyframes: "sf-dev-", glow: "sf-dev-glow", capMask: "sf-dev-cap-",
    selfTestFile: "skyfolk-dev-selftest.js", selfTestGlobal: "skyfolkDevSelfTest", showFile: "skyfolk-dev-show-", helperFile: "skyfolk-dev-helpers-", aboutFile: "skyfolk-dev-about-", calendarFile: "skyfolk-dev-calendar-",
    selfTestPanel: "sf-dev-selftest-panel", selfTestPill: "sf-dev-selftest-pill",
    editorTag: "skyfolk-card-dev-editor", editorFile: "skyfolk-dev-editor.js", editorForm: "sf-dev-form", editorList: "sf-dev-show-list",
    todayTag: "skyfolk-today-card-dev", todayEditorTag: "skyfolk-today-card-dev-editor", todayFile: "skyfolk-dev-today.js", todayTitle: "Skyfolk (dev): what's on today",
    todayDescription: "The dev build's \"what's on today\" card, for a test dashboard only.",
    dashboard: "skyfolk-dev", dashboardTag: "ll-strategy-dashboard-skyfolk-dev",
    dashboardDescription: "The dev build's ready-made dashboard, for testing only.",
    off: "Skyfolk (dev) is off: this view also has the release card",
    frame: "data-skyfolk-dev-frame",
  },
};
const NAMES = Object.freeze({ channel: CHANNEL, stamp: BUILD_STAMP, ...CHANNELS[CHANNEL] });
// The editor's preview frame (editor/45-frame.js, docs/DECISIONS.md "Visual
// editor"): a model dashboard of its own whose <html> carries NAMES.frame.
// On such a page no window starts by itself and no show file is loaded
// ahead (core/90-schedule.js); the card plays only what the editor hands
// it (SkyfolkCard.framePlay), and adds no picker entry and no console line.
const framedPage = () => !!(document.documentElement && document.documentElement.hasAttribute && document.documentElement.hasAttribute(NAMES.frame));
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

// ==== core/11-sky-painter.js ====
// ------------------------------------------------------------ the painted sky
// The sky's clouds, sun and fog, painted in the browser from nothing but the
// sky's own colours (docs/DECISIONS.md, "The sky"): one small still
// picture for all that does not move, and a few cloud rows and falls that are
// painted once and then only slid. No picture is loaded, nothing is repainted
// until the sky or the screen changes.
const SKY_PAINTER = (() => {
  const { mix, rgb } = SKY_COLOUR, WHITE = [255, 255, 255], BLACK = [0, 0, 0];
  // The clouds' light (cl), body (cb) and shade (cs), with the rain, mist,
  // flake and lightning colours, all from the sky's three stops as shown.
  // Held to the side of the middle the headings need (SKY_COLOUR.hold).
  function tones(sky, stops, pour = false) {
    const fam = sky.family, night = sky.night, s = stops;
    let t;
    if (fam === "storm") t = { cl: mix(mix(s[2], [150, 158, 180], 0.55), WHITE, 0.08), cb: mix(s[1], [84, 90, 108], 0.5), cs: mix(s[0], BLACK, 0.25), rain: [200, 210, 232], mist: mix(s[2], [120, 128, 150], 0.5), flake: WHITE };
    else if (night) {
      const moon = [178, 192, 228], fair = fam === "partly" || fam === "clear";
      t = { cl: mix(s[2], moon, fair ? 0.7 : 0.42), cb: mix(s[1], [88, 102, 140], fair ? 0.6 : 0.4), cs: mix(s[0], [30, 40, 70], fair ? 0.5 : 0.3), rain: [196, 210, 238], mist: mix(s[2], moon, 0.42), flake: [226, 234, 250] };
    } else {
      const fair = { cl: mix(s[2], WHITE, 0.8), cb: mix(mix(WHITE, s[0], 0.2), s[1], 0.15), cs: mix(mix(s[0], [128, 124, 156], 0.55), WHITE, 0.3) };
      const day = {
        clear: fair, partly: fair, exceptional: fair,
        cloudy: { cl: mix(s[2], WHITE, 0.75), cb: mix(s[1], s[2], 0.35), cs: mix(s[0], [70, 78, 104], 0.3) },
        rain: pour ? { cl: mix(s[2], WHITE, 0.1), cb: mix(s[0], s[1], 0.5), cs: mix(s[0], [50, 58, 80], 0.45) } : { cl: mix(s[2], WHITE, 0.45), cb: mix(s[0], s[1], 0.75), cs: mix(s[0], [50, 58, 80], 0.3) },
        snow: { cl: mix(s[2], WHITE, 0.6), cb: mix(s[0], s[1], 0.35), cs: mix(s[0], [86, 98, 132], 0.4) },
        fog: { cl: mix(s[2], WHITE, 0.6), cb: s[1], cs: mix(s[0], BLACK, 0.1) },
      };
      t = { rain: mix(s[2], WHITE, 0.8), mist: mix(s[2], WHITE, 0.7), flake: WHITE, ...day[fam] };
    }
    for (const k of ["cl", "cb", "cs", "mist"]) t[k] = SKY_COLOUR.hold(night ? t[k] : SKY_COLOUR.dim(t[k], sky.dark), sky.ink);
    return t;
  }

  const N = 256;
  const rng = (s) => () => (s = (s * 48271) % 2147483647) / 2147483647;
  let NOISE = null; // one tileable texture of fractal noise, 0..1, kept for the page's life (256 KB)
  const noise = () => {
    if (NOISE) return NOISE;
    const r = rng(9241), out = new Float32Array(N * N);
    let amp = 0.5;
    for (let f = 4; f <= 128; f *= 2, amp *= 0.55) {
      const g = Float32Array.from({ length: f * f }, r), k = f / N;
      for (let y = 0; y < N; y++) {
        const v = y * k, y0 = v | 0, y1 = (y0 + 1) % f; let t = v - y0; t = t * t * (3 - 2 * t);
        for (let x = 0; x < N; x++) {
          const u = x * k, x0 = u | 0, x1 = (x0 + 1) % f; let s = u - x0; s = s * s * (3 - 2 * s);
          const a = g[y0 * f + x0], b = g[y0 * f + x1], c = g[y1 * f + x0], d = g[y1 * f + x1];
          out[y * N + x] += amp * (a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t);
        }
      }
    }
    let lo = 1e9, hi = -1e9;
    for (let i = 0; i < out.length; i++) { lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]); }
    for (let i = 0; i < out.length; i++) out[i] = (out[i] - lo) / (hi - lo);
    return (NOISE = out);
  };
  const at = (T, u, v) => { // bilinear, wrapping
    const x = Math.floor(u), y = Math.floor(v), s = u - x, t = v - y, x0 = x & 255, x1 = (x + 1) & 255, y0 = (y & 255) << 8, y1 = ((y + 1) & 255) << 8;
    const a = T[y0 + x0], b = T[y0 + x1], c = T[y1 + x0], d = T[y1 + x1];
    return a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t;
  };
  const step = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
  const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const TILE = 1440; // one tile of cloud picture, in design px
  const FALL = 400, SNOWFALL = 600; // the height of a tile of rain, of snow, px
  // A bank of cloud as density: soft heaps minus warped fractal noise, so
  // the edges fray into wisps; lit from above, dimmed by the cloud the
  // light has crossed. One picture pixel = o.res design px. Wraps sideways.
  // o: h, heaps [[x (0 to 1), base y, half width, height, weight]],
  // cut (how much noise it takes to show), size (of the billows), str (how
  // combed sideways), lean (shear downwind), dens (how fast light is lost),
  // lx (sideways light), spread (how far light leaks sideways), keep (how
  // much of a cloud's shade reaches the row of pixels below it), relief, lift, col { cl, cb, cs }, a, fray, fade [from, to]
  function cloud(seed, o) {
    const T = noise(), RES = o.res || 2, w = TILE / RES, h = Math.ceil(o.h / RES), E = new Float32Array(w * h).fill(-1), K = 256 / w, z = o.size ?? 1, str = o.str ?? 1, lean = o.lean || 0;
    const f1 = Math.max(1, Math.round(2 / z)), f2 = Math.max(2, Math.round(5 / z)), f3 = Math.max(4, Math.round(13 / z)), off = (seed * 61) % 256, jr = RES / 2;
    for (const [cx, by, hw, ht, wt = 1] of o.heaps) {
      const X = (cx * TILE) / RES, B = by / RES, A = hw / RES, U = ht / RES, sl = Math.abs(lean) * U * 1.5;
      for (let j = Math.max(0, Math.floor(B - U * 1.85)); j < Math.min(h, B + U * 0.85); j++) for (let i = Math.floor(X - A * 1.85 - sl); i < X + A * 1.85 + sl; i++) {
        const u = (i - X - (B - j) * lean) / A, v = (B - j) / (j < B ? U : U * 0.45), q = j * w + (((i % w) + w) % w);
        let e = 1 - Math.sqrt(u * u + v * v); e = e < -0.6 ? -0.6 + (e + 0.6) * 2.6 : e * wt; // far outside, the heap ends for good: no noise brings it back
        if (e > E[q]) E[q] = e;
      }
    }
    const D = new Float32Array(w * h), cut = o.cut ?? 0.5, fr = o.fray ?? 1;
    for (let j = 0; j < h; j++) {
      const y = j * jr * str;
      for (let i = 0; i < w; i++) {
        const q = j * w + i, e = E[q];
        if (e < -0.84) continue;
        const x = i * K, wx = at(T, x * f1 + off, y * 0.55 + off) - 0.5, wy = at(T, x * f1 + off + 90, y * 0.55 + 50) - 0.5;
        const a = at(T, x * f1 + wx * 26 + off, (y * 0.62) / z + wy * 26 + off), b = at(T, x * f2 + wx * 40 + 13, (y * 1.5) / z + wy * 30 + 71), c = at(T, x * f3 + wx * 30 + 57, (y * 3.9) / z + 19);
        D[q] = e * 1.05 + (a - 0.5) * 1.25 + (b - 0.5) * 0.75 * fr + (c - 0.5) * 0.34 * fr - cut + 0.32;
      }
    }
    const c = canvas(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), P = im.data, { cl, cb, cs } = o.col, dens = (o.dens ?? 0.09) * (RES / 2), lx = o.lx ?? 0.4, soft = o.soft ?? 0.42, sp = o.spread ?? 0.1, keep = o.keep ?? 0.985;
    let S = new Float32Array(w), S2 = new Float32Array(w);
    const fade = o.fade || [1e6, 2e6], relief = o.relief ?? 0.8, lift = o.lift ?? 0, up3 = Math.max(1, Math.round(6 / RES)) * w;
    for (let j = 0; j < h; j++) {
      const f = (1 - step(fade[0] / RES, fade[1] / RES, j)) * step(0, 20 / RES, j); // nothing may touch the picture's top or bottom edge
      for (let i = 0; i < w; i++) {
        const q = j * w + i, d = D[q] > 0 ? D[q] : 0, i1 = (i + w - 1) % w, i2 = (i + 1) % w;
        // the light left here: what came through above, a little from each side
        const s = (S[i] * (1 - 2 * sp - lx * 0.4) + S[i1] * sp + S[i2] * (sp + lx * 0.4)) * keep + d; S2[i] = s;
        if (d <= 0) continue;
        const up = q >= up3 ? D[q - up3] : 0, rel = (d - (up > 0 ? up : 0)) * relief;
        const L = Math.exp(-s * dens) * 0.95 + rel * 0.55 + lift;
        const a = step(0, soft, d) * o.a * f, p = q * 4, s1 = step(0.05, 0.5, L), t2 = step(0.42, 0.95, L);
        for (let k = 0; k < 3; k++) { const m = cs[k] + (cb[k] - cs[k]) * s1; P[p + k] = m + (cl[k] - m) * t2; }
        P[p + 3] = 255 * a;
      }
      [S, S2] = [S2, S];
    }
    g.putImageData(im, 0, 0);
    c.res = RES; c.h = o.h;
    return c;
  }
  // Thin cloud straight from the noise: cirrus, mist, a mottled ceiling.
  // o: h, sx, sy (how stretched), warp, lo, hi (the noise that shows),
  // col [from, to], a, fade [in, out] px
  function veil(seed, o) {
    const T = noise(), RES = o.res || 2, w = TILE / RES, h = Math.ceil(o.h / RES), c = canvas(w, h), jr = RES / 2;
    const g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data, [A, B] = o.col, kx = 256 / w, f1 = Math.max(1, Math.round(o.sx)), f3 = f1 * 3, off = seed * 37.7, [fi, fo] = o.fade;
    for (let j = 0; j < h; j++) {
      const e = step(0, fi / RES, j) * (1 - step((o.h - fo) / RES, h, j)), jj = j * jr;
      for (let i = 0; i < w; i++) {
        const wx = at(T, i * kx + off, jj * 0.4 + off) - 0.5, y = jj * o.sy + off + wx * (o.warp ?? 14) + Math.sin((i / w) * 6.2832 + seed) * (o.wave ?? 6);
        const n = at(T, i * kx * f1, y) * 0.62 + at(T, i * kx * f3 + 90, y * 2.3 + 31) * 0.38;
        const a = step(o.lo, o.hi, n) * e * o.a; if (a < 0.004) continue;
        const p = (j * w + i) * 4, t = step(o.lo, 1, n);
        for (let k = 0; k < 3; k++) D[p + k] = A[k] + (B[k] - A[k]) * t;
        D[p + 3] = 255 * a;
      }
    }
    g.putImageData(im, 0, 0);
    c.res = RES; c.h = o.h;
    return c;
  }
  // heaps for one row of clouds: n across the tile, bases, half widths and heights in ranges
  function heaps(seed, n, y, hw, ht, extra = 0.5) {
    const r = rng(seed), L = [], R = (a) => a[0] + (a[1] - a[0]) * r();
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 + (r() - 0.5) * 0.5) / n, by = R(y), A = R(hw), U = R(ht);
      L.push([x, by, A, U]);
      if (r() < extra) L.push([x + ((r() - 0.5) * A * 1.1) / TILE, by - U * 0.3, A * (0.5 + 0.3 * r()), U * (0.55 + 0.3 * r()), 0.95]);
    }
    return L;
  }
  // Can a canvas be read back? A browser that guards against fingerprinting
  // answers with made-up pixels, which would fall as noise: then no rain or snow.
  let READ = null;
  const readable = () => {
    if (READ === null) { const d = canvas(4, 4).getContext("2d").getImageData(0, 0, 4, 4).data; READ = d.every((v) => v === 0); }
    return READ;
  };
  // Falling streaks or flakes as one small tile that repeats both ways (a
  // PNG data URL used as a CSS background: the layer is then only slid)
  function fallTile(seed, o) {
    const r = rng(seed), q = o.ratio || 1, c = canvas(o.tw * q, o.P * q), g = c.getContext("2d");
    g.scale(q, q);
    for (let i = 0, n = Math.round((o.n * o.tw * o.P) / 640000); i < n; i++) {
      const x = r() * o.tw, k = r(), a = o.a[0] + (o.a[1] - o.a[0]) * k, w = o.w[(r() * o.w.length) | 0], y = r() * o.P;
      if (o.flake) {
        const d = w + (k > 0.8 ? o.big || 0 : 0), R = d / 2;
        for (const dx of [0, -o.tw, o.tw]) for (const dy of [0, -o.P, o.P]) {
          if (x + dx + R < 0 || x + dx - R > o.tw || y + dy + R < 0 || y + dy - R > o.P) continue;
          const G = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R);
          G.addColorStop(0, rgb(o.col, a)); G.addColorStop(o.soft ?? 0.35, rgb(o.col, a)); G.addColorStop(1, rgb(o.col, 0));
          g.fillStyle = G; g.fillRect(x + dx - R, y + dy - R, d, d);
        }
      } else {
        const L = o.len[0] + (o.len[1] - o.len[0]) * k;
        for (const dy of [0, -o.P]) {
          const G = g.createLinearGradient(0, y + dy, 0, y + dy + L);
          G.addColorStop(0, rgb(o.col, 0)); G.addColorStop(0.85, rgb(o.col, a)); G.addColorStop(1, rgb(o.col, a * 0.6));
          g.fillStyle = G; g.fillRect(Math.round(x * q) / q, y + dy, w, L);
        }
      }
    }
    return { url: c.toDataURL(), bytes: c.width * c.height * 4, tw: o.tw, P: o.P };
  }
  // A lightning bolt as one polygon (% of its box): a jagged main stroke that thins out, with side branches
  function bolt(seed) {
    const r = rng(seed), L = [], Rr = [];
    let x = 50, wd = 1.3, y = 0;
    while (y <= 100) {
      L.push([x - wd, y]); Rr.push([x + wd, y]);
      if (y > 18 && y < 80 && r() < 0.3) {
        const s = r() < 0.5 ? -1 : 1, bx = x + s * (10 + 16 * r()), by = y + 9 + 12 * r(), mx = (x + bx) / 2 + s * 4 * r(), my = (y + by) / 2 - 2;
        (s < 0 ? L : Rr).push([mx, my - 0.5], [bx, by], [mx - s * 0.5, my + 0.9], [x + s * wd, y + 0.8]);
      }
      const st = 3 + r() * 6; y += st; x += (r() - 0.5) * st * 3.4; x = Math.max(14, Math.min(86, x)); wd = Math.max(0.28, wd * 0.93);
    }
    return `polygon(${[...L, ...Rr.reverse()].map(([a, b]) => `${a.toFixed(1)}% ${b.toFixed(1)}%`).join(",")})`;
  }

  // ------------------------------------------------------------ the scene
  const SUN_Y = 132; // the sun's height, px from the top: clear of the top bar
  // The northern lights (clear, freezing nights): a decoration, not a
  // forecast. Three curtains, back to front, in one small picture: each
  // brightest along its wavy hem, gone just below it, and fading upwards from
  // green to violet through rays of uneven light. hem: [height (0 to 1 of the
  // picture), then waves of (size, turns across it, start)]; tall: how far up
  // it reaches; a: its strength.
  const CURTAINS = [
    { hem: [0.5, 0.09, 1.3, 1.1, 0.03, 3.1, 0.4], tall: 0.5, a: 0.34, low: [70, 170, 180], high: [124, 88, 186] },
    { hem: [0.68, 0.08, 1.1, 3.4, 0.03, 3.7, 1.2], tall: 0.46, a: 0.5, low: [66, 222, 150], high: [84, 110, 196] },
    { hem: [0.84, 0.07, 1.6, 0.2, 0.02, 4.3, 2], tall: 0.36, a: 0.38, low: [120, 240, 170], high: [60, 170, 170] },
  ];
  function aurora(vw, vh) {
    const T = noise(), w = Math.ceil((vw * (1 + 2 * SKY_AURORA_WIDE)) / 4), h = Math.ceil((vh * SKY_AURORA_BOX) / 4), c = canvas(w, h), g = c.getContext("2d"), im = g.createImageData(w, h), D = im.data;
    CURTAINS.forEach(({ hem, tall, a, low, high }, n) => {
      for (let i = 0; i < w; i++) {
        const u = i / w; let y0 = hem[0];
        for (let q = 1; q < hem.length; q += 3) y0 += hem[q] * Math.sin(2 * Math.PI * hem[q + 1] * u + hem[q + 2]);
        const ray = step(0.25, 0.8, at(T, u * 150 + n * 80, 20 + n * 60) * 0.65 + at(T, u * 620 + n * 40, 90 + n * 30) * 0.35), up = tall * (0.55 + 0.75 * ray);
        for (let j = 0; j < h; j++) {
          const v = j / h, d = (y0 - v) / up, e = (v < y0 ? Math.max(0, 1 - d) ** 1.8 : 1 - step(0, 0.09, v - y0)) * step(0, 0.12, v) * a * (0.25 + 0.75 * ray);
          if (e < 0.004) continue;
          const p = (j * w + i) * 4, b = D[p + 3] / 255, o = e + b * (1 - e), t = step(0.05, 0.75, d);
          for (let m = 0; m < 3; m++) D[p + m] = ((low[m] + (high[m] - low[m]) * t) * e + D[p + m] * b * (1 - e)) / o;
          D[p + 3] = 255 * o;
        }
      }
    });
    g.putImageData(im, 0, 0);
    c.className = "l aurora";
    return c;
  }
  // The elements of a sky as shown (SF.shown) on a vw × vh screen, back to
  // front; for a clear night only the northern lights,
  // when it freezes (its stars and moon: nightHtml).
  // o: { sky, condition, intensity (the speed of all that moves), vw, vh }.
  // The design is drawn for a screen about 800 px tall; k makes it smaller
  // on a short one, so the moving rows keep their share of it.
  function paint({ sky, condition, intensity = 1, vw, vh }) {
    const fam = sky.family, night = sky.night, dark = sky.ink === "light", fair = fam === "clear" || fam === "partly";
    if (night && fam === "clear") return skyAurora(sky) ? [aurora(vw, vh)] : [];
    const windy = fam === "partly" && (condition === "windy" || condition === "windy-variant"), pour = fam === "rain" && condition === "pouring";
    const s = sky.stops.map(SF.hex2rgb), tn = tones(sky, s, pour), dim = (c) => (night ? c : SKY_COLOUR.dim(c, sky.dark));
    const k = Math.min(1.15, Math.max(0.68, vh / 780)), tw = TILE * k, out = [];
    const el = (tag, cls, css) => { const e = typeof tag === "string" ? document.createElement(tag) : tag; e.className = `l ${cls}`; e.style.cssText = css; return e; };

    // the still picture: one canvas for the whole screen, RES px a pixel;
    // opaque, with the sky's gradient in it, except where the stars and the
    // moon stand behind the clouds
    const RES = vw * vh > 2.2e6 ? 3 : 2, st = canvas(vw / RES, vh / RES), behind = night && fair, g = st.getContext("2d", { alpha: behind });
    out.push(el(st, "still", ""));
    g.scale(1 / RES, 1 / RES);
    const wash = (stops) => { const G = g.createLinearGradient(0, 0, 0, vh); for (const [p, c, a] of stops) G.addColorStop(p, rgb(c, a)); g.fillStyle = G; g.fillRect(0, 0, vw, vh); };
    const glow = (x, y, R, stops, sy = 1) => { const G = g.createRadialGradient(0, 0, 0, 0, 0, R); for (const [p, c, a] of stops) G.addColorStop(p, rgb(c, a)); g.save(); g.translate(x, y); g.scale(1, sy); g.fillStyle = G; g.fillRect(-R, -R, 2 * R, 2 * R); g.restore(); };
    if (!behind) wash([[0, s[0], 1], [0.6, s[1], 1], [1, s[2], 1]]);
    // a row of one cloud picture: top y, scale, x shift, strength, mirrored
    const row = (pic, y, sc = 1, x = 0, a = 1, flip = false) => {
      const w = tw * sc, h = pic.h * k * sc; g.globalAlpha = a;
      for (let X = -((((x % w) + w) % w)); X < vw; X += w) {
        if (flip) { g.save(); g.translate(X + w, y); g.scale(-1, 1); g.drawImage(pic, 0, 0, w, h); g.restore(); } else g.drawImage(pic, X, y, w, h);
      }
      g.globalAlpha = 1;
    };
    // a drifting row: the picture repeated in one canvas, slid exactly one tile a loop
    const drift = (pic, y, dur, { sc = 1, at = 0.3, a = 1, from = "top" } = {}) => {
      const w = tw * sc, n = Math.ceil(vw / w) + 1, c = canvas(pic.width * n, pic.height), cg = c.getContext("2d"), d = dur / intensity;
      for (let i = 0; i < n; i++) cg.drawImage(pic, i * pic.width, 0);
      out.push(el(c, "cloud", `${from}:${Math.round(y)}px;width:${w * n}px;height:${pic.h * k * sc}px;--sf-w:${-w}px;--sf-drift:${d.toFixed(1)}s;animation-delay:${(-at * d).toFixed(1)}s;opacity:${a}`));
    };
    // rain or snow: a small tile repeated over a leaning layer, slid one tile a loop
    const fall = (cls, tile, lean, dur) => {
      if (!readable()) return;
      // as tall as the layer is, whatever its height becomes until the next painting (a browser's bar: _resized)
      const W = vw + Math.tan((Math.abs(lean) * Math.PI) / 180) * (vh * 1.15 + tile.P);
      out.push(el("div", cls, `top:${-tile.P}px;width:${Math.ceil(W)}px;height:calc(100% + ${tile.P}px);background:url(${tile.url}) 0 0/${tile.tw}px ${tile.P}px;--sf-lean:${lean}deg;--sf-p:${tile.P}px;--sf-fall:${(dur / intensity).toFixed(2)}s`));
    };
    // the haze low in the sky
    const horizon = (a, h = 0.45) => wash([[0, s[2], 0], [1 - h, s[2], 0], [1, mix(s[2], dark ? s[2] : WHITE, 0.3), a]]);
    // the low sun of dawn and dusk, under the horizon; how much of it comes
    // through the clouds is the family's TINT
    const lowSun = () => {
      if (!sky.lowSun) return;
      const a = 0.62 * (SF.TINT[fam] || 0.5) * (dark ? 0.45 : 1), c = dim([255, 176, 104]), e = dim([255, 146, 104]);
      glow(vw * SX, vh * 1.08, Math.max(vw * 0.95, vh * 0.5), [[0, c, a], [0.35, e, a * 0.55], [1, e, 0]], 0.72);
    };
    // the sun, and fog's pale disc: under the top bar, on the moon's side; before noon on the other
    const SX = sky.phase === "morning" || sky.phase === "dawn" ? 1 - SKY_MOON.x / 100 : SKY_MOON.x / 100, sx = vw * SX, sy = SUN_Y;

    if (fair) {
      const cir = veil(3, { h: 260, sx: 1, sy: 1.9, warp: 20, lo: 0.52, hi: 0.95, col: [tn.cl, tn.cl], a: night ? 0.3 : dark ? 0.45 : 0.7, fade: [10, 120] });
      if (!night && !sky.lowSun) {
        // the sun: a wide warm glow, a halo and a white-hot disc; wider and whiter on a hot day
        const hot = sky.band === "hot" ? 1.25 : 1, q = dark ? 0.55 : 1, warm = dim(mix([255, 244, 214], s[2], 0.35)), R = Math.max(vw, vh) * (fam === "clear" ? 0.62 : 0.5) * hot;
        glow(sx, sy, R, [[0, warm, 0.75 * q], [0.12, warm, 0.42 * q], [0.4, warm, 0.14 * q], [1, warm, 0]]);
        // in the dark theme an amber disc, as bright as white headings allow
        const amber = (c) => (dark ? SKY_COLOUR.hold([255, 226, 172], "light", 0.29) : dim(c));
        glow(sx, sy, 74 * hot, [[0, amber([255, 252, 236]), 1], [0.36, amber([255, 250, 226]), 0.95], [0.5, amber([255, 240, 190]), 0.5], [1, amber([255, 236, 180]), 0]]);
        glow(sx, sy, 30 * hot, [[0, amber(WHITE), 1], [0.82, amber([255, 254, 246]), 1], [1, amber([255, 252, 236]), 0]]);
      }
      lowSun();
      if (fam === "clear") {
        horizon(0.5);
        row(cir, 6 * k, 1, 200);
        row(cir, vh * 0.42, 0.7, 520, 0.5, true);
        row(cir, vh * 0.72, 0.5, 90, 0.35);
        if (!sky.lowSun) {
          // the one thing that moves: the sun's corona, breathing
          const c = (r, gr, b, a) => rgb(dim([r, gr, b]), a * (dark ? 0.5 : 1));
          out.push(el("div", "sun", `left:${Math.round(sx - 130)}px;top:${sy - 130}px;background:radial-gradient(closest-side,${c(255, 250, 224, 0.55)} 22%,${c(255, 244, 204, 0.26)} 44%,${c(255, 240, 196, 0.08)} 72%,${c(255, 240, 196, 0)})`));
        }
      } else if (!windy) {
        if (!night) horizon(0.5);
        const near = cloud(5, { h: 300, heaps: [[0.1, 150, 130, 95], [0.38, 235, 190, 120], [0.62, 120, 90, 60], [0.86, 220, 160, 120]], size: 0.8, dens: 0.07, col: tn, a: 0.98 });
        const mid = cloud(23, { h: 240, heaps: [[0.02, 80, 60, 34], [0.24, 150, 96, 44], [0.5, 60, 70, 34], [0.72, 190, 80, 36], [0.95, 90, 60, 30]], size: 0.6, dens: 0.06, col: tn, a: 0.9 });
        const far = cloud(29, { h: 260, heaps: heaps(2903, 7, [70, 225], [55, 125], [26, 62], 0.7), size: 0.62, dens: 0.065, col: tn, a: 0.9 });
        row(cir, 4 * k, 1, 300);
        // the far sky, still: smaller and hazier towards the horizon
        row(far, vh * 0.36, 1, 420, 0.85); row(far, vh * 0.58, 0.66, 900, 0.65, true); row(far, vh * 0.77, vh < 620 ? 0.55 : 0.42, 130, vh < 620 ? 0.35 : 0.45);
        horizon(0.35, 0.3);
        drift(mid, 10 * k, 620, { at: 0.12, a: 0.96 }); drift(near, 34 * k, 380, { at: 0.42 });
      } else {
        // windy: the clouds are combed out and lean downwind; thin scud runs under them
        if (!night) horizon(0.5);
        const lo = cloud(41, { h: 260, heaps: [[0.12, 170, 210, 62], [0.5, 120, 150, 44], [0.8, 205, 230, 70]], size: 0.8, str: 2.2, lean: 1.1, dens: 0.07, fray: 1.25, cut: 0.52, col: tn, a: 0.96 });
        const hi = cloud(47, { h: 200, heaps: [[0.06, 70, 120, 30], [0.3, 140, 150, 34], [0.57, 80, 110, 26], [0.83, 150, 140, 34]], size: 0.6, str: 2.6, lean: 1.4, dens: 0.06, fray: 1.3, cut: 0.55, col: tn, a: 0.85 });
        const scud = veil(17, { h: 200, sx: 1, sy: 5.5, warp: 30, wave: 14, lo: 0.6, hi: 0.92, col: [tn.cl, tn.cl], a: night ? 0.3 : 0.6, fade: [50, 90] });
        row(cir, 0, 1, 0, 0.8);
        row(hi, vh * 0.4, 0.75, 380, 0.8, true); row(lo, vh * 0.52, 0.5, 200, 0.7); row(hi, vh * 0.7, 0.45, 90, 0.55); row(lo, vh * 0.82, 0.3, 500, 0.45, true);
        horizon(0.35, 0.3);
        drift(hi, 6 * k, 170, { at: 0.2, a: 0.95 }); drift(lo, 60 * k, 110, { at: 0.55 }); drift(scud, 110 * k, 46, { at: 0.1 });
      }
    } else if (fam === "fog") {
      const m = tn.mist, pale = night ? [226, 232, 248] : mix([255, 250, 232], s[2], 0.25), disc = dark ? SKY_COLOUR.hold(pale, "light", 0.29) : pale, y = sy, q = dark ? 0.6 : 1;
      glow(sx, y, Math.max(vw, vh) * 0.55, [[0, disc, 0.6 * q], [0.15, disc, 0.34 * q], [0.45, disc, 0.12 * q], [1, disc, 0]]);
      glow(sx, y, 62, [[0, disc, 0.5], [0.4, disc, 0.4], [1, disc, 0]]);
      glow(sx, y, 25, [[0, disc, night ? 0.75 : 0.95], [0.7, disc, night ? 0.7 : 0.9], [1, disc, 0]]);
      lowSun();
      wash([[0, m, 0.1 * q], [0.45, m, 0.36 * q], [1, m, 0.4 * q]]);
      const hold = (c) => SKY_COLOUR.hold(c, sky.ink), lite = hold(mix(m, WHITE, dark ? 0.12 : 0.6)), shade = hold(mix(m, s[0], 0.75));
      // banks of fog, one behind the other: each a soft roll of cloud, lit
      // along its top and melting into the veil below it
      const col = { cl: lite, cb: hold(mix(m, s[1], dark ? 0.5 : 0.6)), cs: hold(mix(s[0], m, dark ? 0.1 : 0)) };
      const bank = cloud(61, { h: 380, heaps: heaps(6101, 4, [190, 250], [230, 330], [90, 140], 0.6), size: 1.5, cut: 0.42, dens: 0.036, relief: 0.4, lift: 0.05, lx: 0.3, spread: 0.24, fray: 0.55, soft: 0.8, col, a: night ? 0.75 : 0.9, fade: [215, 372] });
      const mist = veil(61, { h: 300, res: 3, sx: 1, sy: 0.55, warp: 26, wave: 16, lo: 0.34, hi: 0.86, col: [lite, lite], a: dark ? 0.3 : 0.52, fade: [110, 130] });
      const thin = veil(67, { h: 300, res: 3, sx: 1, sy: 0.5, warp: 30, wave: 20, lo: 0.4, hi: 0.9, col: [shade, shade], a: 0.16, fade: [120, 130] });
      row(thin, vh * 0.1, 1.3, 300);
      const melt = (top, a) => wash([[0, m, 0], [top, m, 0], [Math.min(1, top + 0.2), m, a], [1, m, a]]);
      row(bank, vh * 0.3, 0.55, 260, 0.5, true); melt(0.42, 0.3 * q);
      row(bank, vh * 0.42, 0.8, 900, 0.7); melt(0.58, 0.3 * q);
      row(bank, vh * 0.58, 1.15, 420, 0.85, true); melt(0.8, 0.35 * q);
      drift(mist, 96 * k, 420, { at: 0.3, a: 0.9 }); drift(bank, -130 * k, 520, { at: 0.7, a: 0.95, from: "bottom" });
    } else if (fam === "exceptional") {
      lowSun(); // no weather of its own: the gradient, the low sun and the temperature
    } else {
      // overcast: rows of large heaps, largest overhead, each row's lit tops
      // standing against the shaded base of the row above it
      const P = {
        cloudy: { seed: 71, dens: 0.05, cut: 0.44, lift: 0.04, ceil: 0.55, haze: 0.5, dur: 420 },
        rain: { seed: 83, dens: 0.062, cut: 0.4, lift: 0, ceil: 0.75, haze: 0.42, dur: 300 },
        storm: { seed: 83, dens: 0.075, cut: 0.38, lift: -0.02, ceil: 0.9, haze: 0.3, dur: 240 },
        snow: { seed: 71, dens: 0.062, cut: 0.47, lift: 0, ceil: 0.6, haze: 0.3, dur: 460 },
      }[fam];
      if (pour) { P.ceil = 0.95; P.dens = 0.08; P.haze = 0.34; } // a heavier, darker deck
      const big = cloud(P.seed, { h: 420, heaps: heaps(P.seed, 4, [266, 336], [190, 260], [120, 165], 0.8), size: 1.15, cut: P.cut, dens: P.dens, relief: 0.5, lift: P.lift, lx: 0.3, spread: 0.28, keep: 0.965, fray: 0.9, col: tn, a: 1, fade: [392, 420] });
      const mid = cloud(P.seed + 6, { h: 360, heaps: heaps(P.seed + 6, 5, [228, 300], [150, 210], [100, 140], 0.7), size: 0.95, cut: P.cut, dens: P.dens, relief: 0.5, lift: P.lift + 0.03, lx: 0.3, spread: 0.28, keep: 0.965, fray: 0.9, col: tn, a: 1, fade: [342, 360] });
      // the ceiling the rows hang from, and the light left at the horizon
      wash([[0, tn.cs, P.ceil * 0.75], [0.5, tn.cb, P.ceil * 0.45], [1, tn.cb, 0]]);
      if (fam === "storm" || fam === "rain") glow(vw * 0.5, vh * 1.06, vw * 1.1 + vh * 0.2, [[0, tn.cl, fam === "storm" ? 0.5 : 0.55], [0.45, tn.cl, 0.2], [1, tn.cl, 0]]);
      // on a wide screen everything is larger, so a tile is not seen twice in the near rows
      const kw = Math.min(1.3, Math.max(1, vw / 950));
      row(mid, -150 * k * kw, 1.5 * kw, 600, P.ceil * 0.3, true); // very large and faint: the ceiling's own mottling
      const rows = [[1, 0.24, 90, 0.3, big, false], [0.93, 0.26, 640, 0.38, mid, false], [0.86, 0.3, 310, 0.45, mid, true], [0.76, 0.38, 120, 0.55, big, false], [0.67, 0.48, 520, 0.68, mid, false], [0.53, 0.6, 260, 0.8, big, true], [0.4, 0.74, 700, 0.9, mid, true], [0.19, 0.98, 420, 1, big, false]];
      for (const [y, sc0, x, a, pic, flip] of rows) {
        const sc = sc0 * kw, yy = vh * y - (pic === big ? 110 : 100) * k * sc;
        // far rows are doubled from the other picture, so they close into a deck and no row repeats itself
        if (sc0 < 0.7) row(pic === big ? mid : big, yy - 34 * k * sc, sc * 0.86, x + 0.37 * tw, a * 0.85, !flip);
        row(pic, yy, sc, x, a, flip);
      }
      wash([[0, s[2], 0], [0.35, s[2], 0], [1, s[2], P.haze]]);
      lowSun();
      drift(big, -134 * k * kw, P.dur, { at: 0.35, sc: kw });
      if (fam === "rain" || fam === "storm") {
        // colder drops are finer and slower, warmer ones larger and faster (the band's drop)
        const heavy = pour || fam === "storm", na = (night ? 0.7 : 1) * (pour ? 1.3 : 1) * sky.dropAlpha, dr = sky.drop, fat = dr > 1.3 ? 0.7 : dr < 0.8 ? 1.5 : 1;
        fall("rain", fallTile(3, { tw: 380, P: FALL, n: heavy ? 150 : 84, len: [26, 52], w: [fat], a: [0.12 * na, 0.3 * na], col: tn.rain }), heavy ? -13 : -9, (heavy ? 0.44 : 0.57) * dr);
        fall("rain b", fallTile(4, { tw: 520, P: FALL, ratio: 1.5, n: heavy ? 52 : 26, len: [64, 128], w: [fat, fat, 1.4 * fat], a: [0.24 * na, 0.5 * na], col: tn.rain }), heavy ? -14.5 : -10.5, (heavy ? 0.31 : 0.4) * dr);
        // sleet: wet flakes among the drops; hail: small hard grains, falling fast
        if (condition === "hail") fall("snow hail", fallTile(9, { flake: 1, tw: 520, P: FALL, ratio: 1.5, n: 90, w: [2.5, 3, 4], a: [0.6, 0.95], soft: 0.8, col: tn.flake }), -8, 0.6);
        else if (condition === "snowy-rainy" || sky.sleet) fall("snow sleet", fallTile(9, { flake: 1, tw: 520, P: FALL, ratio: 1.5, n: condition === "snowy-rainy" ? 90 : 50, w: [3, 4, 5], a: night ? [0.35, 0.7] : [0.55, 0.9], soft: 0.4, col: tn.flake }), -9, 3.4);
      }
      if (fam === "snow") {
        fall("snow", fallTile(7, { flake: 1, tw: 380, P: SNOWFALL, ratio: 1.5, n: 170, w: [2.5, 3, 3.5, 4, 5], a: night ? [0.4, 0.8] : [0.7, 1], soft: 0.5, col: tn.flake }), -7, 10);
        fall("snow b", fallTile(8, { flake: 1, tw: 520, P: SNOWFALL, n: 34, w: [7, 8, 10, 12], big: 7, a: night ? [0.35, 0.7] : [0.6, 0.95], soft: 0.2, col: tn.flake }), -11, 6);
      }
      if (fam === "storm") out.push(el("div", "flash", `--sf-bolt:${bolt(12)}`));
    }
    // the temperature: frost creeping in from the corners, haze low in the
    // heat; in the still picture, under what moves
    if (sky.frost) {
      const D = Math.hypot(vw, vh), f = sky.frost * (dark && !night ? 0.45 : 1);
      for (const [x, y, c, a, r] of [[0, 0, WHITE, 0.55, 0.38], [vw, vh, WHITE, 0.45, 0.38], [vw, 0, [235, 248, 255], 0.3, 0.3]]) glow(x, y, D * r, [[0, dim(c), a * f], [1, dim(c), 0]]);
    }
    if (sky.haze) { const c = dim([255, 238, 200]), a = 0.35 * sky.haze * (dark && !night ? 0.5 : 1); wash([[0, c, 0], [0.45, c, 0], [1, c, a]]); }
    if (sky.shimmer && !night && fam !== "rain" && fam !== "storm") out.push(el("div", "shimmer", dark ? "opacity:.4" : ""));
    return out;
  }
  return { paint, tones };
})();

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
// The three pens of grid g: [P(x, y, ch) a pixel, H(x0, x1, y, ch) a row, V(x, y0, y1, ch) a column].
const pen = (g) => [(x, y, ch) => px(g, x, y, ch), (x0, x1, y, ch) => hl(g, x0, x1, y, ch), (x, y0, y1, ch) => { for (let y = y0; y <= y1; y++) px(g, x, y, ch); }];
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
// A straight line of pixels on grid g from (x0, y0) to (x1, y1), both ends included.
function line(g, x0, y0, x1, y1, ch) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
  for (let i = 0; i <= n; i++) px(g, Math.round(x0 + ((x1 - x0) * i) / n), Math.round(y0 + ((y1 - y0) * i) / n), ch);
}
// Frames recoloured for one figure of a cast (the same body in other
// clothes): each capital letter becomes map[letter], or "." (left out)
// where the map has none. keep: a string of small letters recoloured the
// same way but kept as they are where the map has none ("s": a skin the
// map may change), or true: every capital the map does not name is kept.
// Used at a show's top level too (its art), so it is the core's, not a family's.
function tint(frames, map, keep = "") {
  const re = keep === true || !keep ? /[A-Z]/g : new RegExp(`[A-Z${keep}]`, "g");
  return frames.map((f) => f.map((row) => row.replace(re, (ch) => map[ch] || (keep === true || (keep && keep.includes(ch)) ? ch : "."))));
}
// Snowdrops for a flower bed on a card (Dragobete, Mărțișor): the cells of
// a cluster 11 × 12, each 6 × 12 with its foot on the bottom row, in the
// show's palette: stem, the letter of the stems and leaves; e (the dark
// leaf) and n (the white petals) as they are. A snowdrop hangs from its
// arched stem: a green cap, a white bell three pixels wide and four tall
// against the stem (no gap for the outline to fill), a green tip between
// the outer petals. → { SHOOT, LEAF, BUD, DROP (open), cell (rows, 12 or
// fewer → a cell, the rows at its foot: another flower), pair (a, b → the
// cluster, b 5 px right of a), snowy (a cluster → it with a mound of snow
// round the stems, the bottom two rows) }. Rows for a show's art, at its top level.
function snowdrops(stem) {
  const k = (rows) => rows.map((r) => r.replace(/x/g, stem)), cell = (rows) => [...blank(6, 12 - rows.length), ...padTo(rows, 6)];
  return {
    SHOOT: cell(k([".....", ".....", ".....", ".....", ".....", ".....", "..x..", ".xx..", ".ex.."])),
    LEAF: cell(k([".....", ".....", ".....", "..x..", "..x..", ".xx..", ".xex.", "..x..", ".exe."])),
    BUD: padTo(k([".xxx.", ".e.x.", ".n.x.", ".nnx.", ".n.x.", "...x.", "...x.", "...x.", "..ex.", "...xx", "..xxe", "..exe"]), 6),
    DROP: padTo(k([".xxx.", ".e.x.", "nnnx.", "nnnx.", "nnnx.", "nxnx.", "...x.", "...x.", "..ex.", ".x.xx", ".xxxe", ".exe."]), 6),
    cell,
    pair: (a, b) => stamp(stamp(blank(11, 12), a, 0, 0), b, 5, 0),
    snowy: (f) => fr(f, { 10: f[10].replace(/^(.)(.*)(.)$/, (m, a, mid, b) => a + mid.replace(/\./g, "n") + b), 11: f[11].replace(/\./g, "n") }),
  };
}
// A face's eyes on a frame: the lowest row holding skin, eye, skin, eye,
// skin ("sksks") → [y, first eye x, last eye x]; one: a row holding "sks"
// (a face in profile, one eye) counts too, [y, x, x]. None: null.
function eyesOf(f, one = false) {
  for (let y = f.length - 1; y >= 0; y--) {
    const i = f[y].indexOf("sksks");
    if (i >= 0) return [y, i + 1, i + 3];
    const j = one ? f[y].indexOf("sks") : -1;
    if (j >= 0) return [y, j + 1, j + 1];
  }
  return null;
}
// shadesOn's at for faces found by eyesOf: the dark line one pixel past each
// outer eye; none on the frames in skip (a bow, a face hidden).
const shadesAt = (skip = [], one = false) => (f, i) => { if (skip.includes(i)) return null; const e = eyesOf(f, one); return e && [e[0], e[1] - 1, e[2] + 1]; };
// A small mark pinned on a figure's coat (a buttonhole flower, a badge): per
// frame an overlay on its outlined grid (paint it with ring: false). The
// mark's rows go `down` (2) rows under the collar (the first row that
// o.row(r) says, default the first holding the coat colour), its right edge
// one pixel inside the coat's front (right) edge on that row and the next
// (o.out: that many pixels further out). No coat on a frame: none.
function pinOn(frames, coat, mark, o = {}) {
  const down = o.down != null ? o.down : 2, row = o.row || ((r) => r.includes(coat));
  return frames.map((f) => {
    const g = blank(f[0].length + 2, f.length + 2), y = f.findIndex(row);
    if (y < 0) return g;
    const xr = Math.min(f[y + down].lastIndexOf(coat), f[y + down + 1].lastIndexOf(coat));
    return xr < 0 ? g : stamp(g, mark, xr + (o.out || 0) - mark[0].length + 1, y + down + 1);
  });
}
// The basil pot of the June saints (manjerico), 9 × 14: 0 bare, 1 with its
// folded paper flag on a stick, 2 the flag and the dome stroked flat on the
// left. Colours of the show's palette: B basil, m its dapple, T clay, t its
// shade, f the paper, H the verse on it, a the stick. more(P, H): pixels
// added to the flagged frames (pen's pixel and row: a paper carnation).
function basilPot(more) {
  return [0, 1, 2].map((k) => {
    const g = grid(9, 14), [P, H] = pen(g);
    [5, 7, 9, 9, 9, 7, 5].forEach((w, i) => { const a = (9 - w) / 2; for (let x = a; x < a + w; x++) if (!(k === 2 && x < 4 && i === 0)) P(x, 3 + i, (x + i) % 3 ? "B" : "m"); });
    H(1, 7, 10, "T"); for (let y = 11; y <= 13; y++) { H(2, 5, y, "T"); P(6, y, "t"); }
    if (k) { P(6, 2, "a"); H(6, 8, 0, "f"); H(6, 8, 1, "f"); P(7, 1, "H"); if (more) more(P, H); }
    return out(g);
  });
}
// A clay jug (jarro), 6 × 8, its handle on the right: T clay, t its shade,
// f the glaze's light.
const CLAY_JUG = ["TTTT..", ".TTt..", "TTTTTT", "TfTTtT", "TfTTtT", "TTTTT.", ".TTt..", ".ttt.."];
// Umbrella, 17 × 17: canopy and shaft (col 8). Any character can carry it
// (LOOKS.dress); the hand on the shaft is the holder's own (heldUmbrella).
const UMBRELLA = [
  "......uuuuu......", "....uuvvvvvuu....", "..uuvvvvvvvvvuu..", ".uvvvvvvvvvvvvvu.", "uuuuuuuuuuuuuuuuu",
  "u.u.u.u.k.u.u.u.u", ...Array(11).fill("........k........"),
];
// The same umbrella folding shut on its shaft: half open, drawn in, furled
// (LOOKS.inside, as its holder steps indoors; backwards as they go out). A
// show with an umbrella in its own colours gives its sprite a `fold` of these
// frames in the same colours.
const UMBRELLA_FOLD = [
  [".......uuu.......", ".....uuvvvuu.....", "....uvvvvvvvu....", "...uvvvvvvvvvu...", "...uvvvvvvvvvu...", "...uvvvvvvvvvu...", "...uu.u.k.u.uu...", ...Array(10).fill("........k........")],
  ["........u........", ".......uvu.......", "......uvvvu......", "......uvvvu......", ".....uvvvvvu.....", ".....uvvvvvu.....", ".....uvvvvvu.....", ".....uvuvuvu.....", ".....u..k..u.....", ...Array(8).fill("........k........")],
  ["........k........", "........u........", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uvu.......", ".......uuu.......", ...Array(7).fill("........k........")],
];

// Paint frames side by side into one image (once, on first use). ring adds
// the 1-pixel transparent border and dark outline. pal: the palette.
// → { url (data: PNG), w, h (one frame, px), n (frames), from }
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
  return { url: c.toDataURL(), w: W * k, h: H * k, n, from: { frames, k, ring, pal } }; // from: what it was painted from (heldUmbrella reads a body's colours)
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
// show's fireflies are this one picture (helpers/fireflies.js, firefly()).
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
  umbrellaFold: { frames: UMBRELLA_FOLD },
  firefly: { frames: [FIREFLY], pal: FIREFLY_PAL }, // 14 × 8 px
  fireflyLamp: { frames: [FIREFLY_LAMP], ring: false, pal: FIREFLY_PAL },
};
const sharedArt = lazyArt(SHARED_ART);
// Puddles (core/55-puddles.js) by stage, 0 damp mark … 3 large: body p,
// highlight h, rim q; ice the same with i, n, j. Row 0 is the rim, on the
// card's border; the water lies below it, narrower with depth, as in a dip
// of the card's top; a highlight never on its outline (on a white card a hole).
// The ripple: 8 frames, the last 4 clear, on the water (never on the rim). Painted flat.
const PUD_PAL = {
  day: { p: "#5d86b3", h: "#d6ebfa", q: "#3c5f8c", i: "#9dbfdc", j: "#5f80a8", n: "#e4f1fb" },
  low: { p: "#6a7fa8", h: "#f7cfae", q: "#40547e", i: "#b3b6d2", j: "#7c8bb0", n: "#ffe9d6" },
  night: { p: "#3f6190", h: "#a9bedd", q: "#27416b", i: "#8fa9c8", j: "#4f6b93", n: "#dfe9f7" },
};
const PUD_WATER = [["q.qqq.q"], ["qqqqqqqqq", ".ppphhpp.", "...pppp.."], ["qqqqqqqqqqqqqqq", ".pppphhhhppppp.", "...ppppppppp..."],
  ["qqqqqqqqqqqqqqqqqqqqqqq", ".ppppphhhhhhpppphhpppp.", "...ppppppphhppppppppp..", "......ppppppppppp......"]];
const PUD_FRAMES = {
  water: PUD_WATER,
  ice: PUD_WATER.map((f) => f.map((r) => r.replace(/[pqh]/g, (ch) => ({ p: "i", q: "j", h: "n" })[ch]))),
  ripple: [[".......", "...h...", "......."], [".......", "..h.h..", "...q..."], [".......", ".qq.qq.", "......."], [".......", "q.....q", "......."], ...Array(4).fill(blank(7, 3))],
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
// last usable value it saw, else the clock's date applies). Without a sun
// entity the card hands in the solar midnight it computes (SF.sunAt). Polar
// latitudes are a known gap (docs/DECISIONS.md).
function solarDate(next, at = Date.now()) {
  let m = next instanceof Date ? next.getTime() : typeof next === "string" ? Date.parse(next) : NaN;
  if (!Number.isFinite(m) || !Number.isFinite(at) || Math.abs(m - at) > 2 * 864e5) return null;
  while (m <= at) m += 864e5;
  const d = new Date(m - 432e5);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
}

// The hour after solar noon (the sun's highest point), read from the sun
// entity as solarDate reads solar midnight: its next_noon, else 12 hours
// before its next_midnight; a value already past counts from a day later.
// → true from the last solar noon before time `at` (ms) for an hour, false
// otherwise, null without a usable value. Never from the clock's hour.
const NOON_HOUR = 36e5;
function afterNoon(nextNoon, nextMidnight, at = Date.now()) {
  const ms = (v) => (v instanceof Date ? v.getTime() : typeof v === "string" ? Date.parse(v) : NaN);
  let m = ms(nextNoon);
  if (!Number.isFinite(m)) m = ms(nextMidnight) - 432e5;
  if (!Number.isFinite(m) || !Number.isFinite(at) || Math.abs(m - at) > 2 * 864e5) return null;
  while (m <= at) m += 864e5;
  while (m - 864e5 > at) m -= 864e5;
  return at - (m - 864e5) < NOON_HOUR;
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

// ---- other calendars (docs/DECISIONS.md, "Calendar": the Hebrew, Chinese
// and Islamic dates). Day numbers as everywhere; R.D. (Dershowitz and
// Reingold's fixed dates, day 1 = 1 January of year 1) is RD_UNIX days
// before day 0.
const RD_UNIX = 719163;
// The Hebrew calendar, by arithmetic (the molad and the postponements of
// the new year; Dershowitz and Reingold, "Calendrical Calculations"): no
// table, no Intl. Months from Nisan = 1: Tishrei 7, Heshvan 8, Kislev 9,
// Tevet 10, Shevat 11, Adar 12 (Adar I in a leap year), Adar II 13.
const hebrewLeap = (h) => (7 * h + 1) % 19 < 7;
function hebrewElapsed(h) {
  const months = Math.floor((235 * h - 234) / 19), days = 29 * months + Math.floor((12084 + 13753 * months) / 25920);
  return (3 * (days + 1)) % 7 < 3 ? days + 1 : days;
}
// 1 Tishrei of Hebrew year h, as a day number.
function hebrewNewYear(h) {
  const a = hebrewElapsed(h - 1), b = hebrewElapsed(h), c = hebrewElapsed(h + 1);
  return -1373427 - RD_UNIX + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0);
}
function hebrewMonthDays(m, h) {
  const len = hebrewNewYear(h + 1) - hebrewNewYear(h); // 353–355 or 383–385
  return [2, 4, 6, 10, 13].includes(m) || (m === 12 && !hebrewLeap(h)) || (m === 8 && len % 10 !== 5) || (m === 9 && len % 10 === 3) ? 29 : 30;
}
// Day m/d of Hebrew year h → its day number. Month 13 in a common year is
// Adar (12), so 14 Adar II is Purim in every year; a day past the month's
// end runs on into the next month.
function hebrewDay(h, m, d) {
  if (m === 13 && !hebrewLeap(h)) m = 12;
  let n = hebrewNewYear(h) + d - 1;
  if (m < 7) for (let i = 7; i <= (hebrewLeap(h) ? 13 : 12); i++) n += hebrewMonthDays(i, h);
  for (let i = m < 7 ? 1 : 7; i < m; i++) n += hebrewMonthDays(i, h);
  return n;
}
// The browser's own calendars (Intl), for the Chinese and the Islamic
// dates outside their tables: a formatter of calendar `cal` (UTC), or null
// when the browser does not have it (Intl then falls back to the Gregorian
// calendar without a word, so that is checked). INTL_CAL.of may be replaced
// by the tests.
const INTL_CAL = {
  made: new Map(),
  of(cal) {
    if (!this.made.has(cal)) {
      let f = null;
      try {
        f = new Intl.DateTimeFormat(`en-u-ca-${cal}`, { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" });
        if (f.resolvedOptions().calendar !== cal) f = null;
      } catch (e) { f = null; }
      this.made.set(cal, f);
    }
    return this.made.get(cal);
  },
};
// Day n in a calendar's formatter → { year, month (text: "1", a Chinese
// leap month "1bis"), day }.
function intlDate(f, n) {
  const p = {};
  for (const x of f.formatToParts(new Date(n * 864e5 + 432e5))) p[x.type] = x.value;
  return { year: parseInt(p.relatedYear || p.year, 10), month: String(p.month), day: parseInt(p.day, 10) };
}
// The Chinese New Year (the first day of the first month) of 1990–2100:
// one character per year, base 36, the days after 21 January. The Hong
// Kong Observatory's calendar; Node's ICU agrees except in 2027 and 2030,
// where its new moon falls a few minutes on the other side of midnight in
// Beijing (tests/unit/date-rules.test.mjs).
const CNY_FROM = 1990;
const CNY_DAYS = "6pe2kath7qf3mb1j8sh5od2kati7qf4mb1k8rg5nd2lati7pe3mb1k9rg5oc2lbti7pe3mc0j8rf5od2lath6pf3mc1j8rg5od3k9sh6pf4mb0j";
// The Mid-Autumn Festival (the 15th day of the eighth month, never the leap
// one) of the same years, written the same way: the days after 7 September.
// The Hong Kong Observatory's calendar too.
const MAF_DAYS = "qf4nd2k9sh5oe4lbti7qf5nc1k8rh6oe3mati8qf5oc1k9rh6pd3lasi8rf4nc0j9sh6pe2lati8qg4mc1j9sh5od3latj7qf4mb1k9sh6nd2mb";
// Diwali's main night (Lakshmi Puja, the new moon between Ashvin and
// Kartik) by the rule Indian almanacs use, for New Delhi, 1990–2100,
// written the same way: the days after 15 October. How the days were worked
// out and what they were held to: docs/DECISIONS.md, "Calendar".
const DIWALI_DAYS = "3latj8qf4nbukash6pd2lbtj8rf4ncuk9sh5oe2lbui7qf3ncvk9sh5oe3lbuj7pf5ncvk8rg6oe3mati7pf4ncvk9rg6pd3lasi7qf4ncuj8sh";
// Year y in a table (one character a year from CNY_FROM: the days after
// month/day) → a day number, or null outside it.
const tableDay = (table, y, m, d) => (y >= CNY_FROM && y < CNY_FROM + table.length ? DAY.num(y, m, d) + parseInt(table[y - CNY_FROM], 36) : null);
const CHINESE_SEEN = new Map(); // "year/month/day" → day number (or null), from Intl
// The first day from `from` to `to` (day numbers of year y) that is
// month/day in the browser's chinese calendar (a leap month is not that
// month), or null: none, or no such calendar.
function intlChinese(y, month, day, from, to) {
  const k = `${y}/${month}/${day}`;
  if (!CHINESE_SEEN.has(k)) {
    const f = INTL_CAL.of("chinese");
    let found = null;
    if (f) for (let n = from; n <= to && found == null; n++) { const p = intlDate(f, n); if (p.month === String(month) && p.day === day) found = n; }
    CHINESE_SEEN.set(k, found);
  }
  return CHINESE_SEEN.get(k);
}
// The Chinese New Year, and the Mid-Autumn Festival, of year y → a day
// number: the table, else the browser's chinese calendar, else null.
const chineseNewYear = (y) => tableDay(CNY_DAYS, y, 1, 21) ?? intlChinese(y, 1, 1, DAY.num(y, 1, 19), DAY.num(y, 2, 22));
const midAutumn = (y) => tableDay(MAF_DAYS, y, 9, 7) ?? intlChinese(y, 8, 15, DAY.num(y, 9, 5), DAY.num(y, 10, 11));
// Diwali of year y → a day number, or null outside the table (no browser
// carries the Hindu lunisolar calendar).
const diwali = (y) => tableDay(DIWALI_DAYS, y, 10, 15);
// The days of year y whose Umm al-Qura date (the browser's
// islamic-umalqura calendar) is month/day, found near the arithmetic
// Islamic calendar's date (within a few days of it), or [] without that
// calendar. seen: a cache, year → days.
function ummAlQura(y, month, day, seen) {
  if (seen.has(y)) return seen.get(y);
  const f = INTL_CAL.of("islamic-umalqura"), out = [];
  if (f) {
    const civil = (h) => day + 29 * (month - 1) + Math.floor((6 * month - 1) / 11) + (h - 1) * 354 + Math.floor((3 + 11 * h) / 30) + 227014 - RD_UNIX;
    const h0 = Math.floor((DAY.num(y, 1, 1) - civil(1)) / 354.367) + 1;
    for (let h = h0 - 1; h <= h0 + 2; h++) {
      const e = civil(h);
      for (let n = e - 3; n <= e + 3; n++) {
        if (DAY.ymd(n)[0] !== y) continue;
        const p = intlDate(f, n);
        if (p.year === h && p.month === String(month) && p.day === day) { out.push(n); break; }
      }
    }
  }
  seen.set(y, out);
  return out;
}
// An Islamic rule's table ({ "2027": "2027-03-09", "2033": ["2033-01-02",
// "2033-12-23"] }) → { from, to, days: Map(year → [day numbers]) }; a key
// that is not a year, or a date not in its key's year, throws.
function islamicTable(table) {
  const days = new Map();
  for (const [k, v] of Object.entries(table || {})) {
    const y = Number(k);
    if (!/^\d{4}$/.test(k)) throw new Error(`DATE.islamic: the table's key ${k} is not a year`);
    days.set(y, [].concat(v).map((t) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
      if (!m || +m[1] !== y || DAY.iso(DAY.num(+m[1], +m[2], +m[3])) !== t) throw new Error(`DATE.islamic: ${JSON.stringify(t)} under ${k}: a date of that year, "YYYY-MM-DD"`);
      return DAY.num(+m[1], +m[2], +m[3]);
    }));
  }
  const ys = [...days.keys()];
  return { from: ys.length ? Math.min(...ys) : Infinity, to: ys.length ? Math.max(...ys) : -Infinity, days };
}

// Date rules for a season's `day`: rule.occ(year) → [{ start, end }] (day
// numbers, inclusive) of the occurrences that START in that year. rule.how
// records how the rule was made (["fixed", 12, 25, 12, 25]), so the build can
// write it into the core as data and the core can make it again
// (DATE[how[0]](...how.slice(1))); null for DATE.custom, which is code.
// rule.years: [first, last], the years the rule has an occurrence in, when
// it declares them (a table with no fallback: DATE.diwali); null: every year.
const rule = (label, occ, how = null, years = null) => Object.freeze({ label, occ, how: how && Object.freeze(how), years: years && Object.freeze(years) });
// The rule of a feast once a year: day(y) → its day number (or null: none)
// + offset days, `days` long; how: DATE's name for it; years: as rule's.
const yearlyRule = (how, label, day, offset, days, years = null) => rule(`${label}${offset ? (offset > 0 ? "+" : "") + offset : ""}`, (y) => {
  const out = [];
  for (const yy of [y - 1, y, y + 1]) { const n = day(yy); if (n != null && DAY.ymd(n + offset)[0] === y) out.push({ start: n + offset, end: n + offset + days - 1 }); }
  return out;
}, [how, offset, days], years);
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
  // The first weekday (0 = Sunday) on or after m/d, then `offset` days,
  // `days` long: the first Sunday of Advent is weekdayOnOrAfter(11, 27, 0).
  // onWesternEaster [at, by]: in a year when the day falls on Western Easter
  // + at, it moves `by` days (the twin of nthWeekday's Orthodox move): the
  // Bollenstreek flower parade, the first Saturday on or after 17 April, a
  // week earlier when that is Holy Saturday, is
  // weekdayOnOrAfter(4, 17, 6, 1, 0, [-1, -7]).
  weekdayOnOrAfter(m, d, weekday, days = 1, offset = 0, onWesternEaster = null) {
    const [at, by] = onWesternEaster || [0, 0];
    return rule(`weekday ${weekday} from ${d}.${m}${offset ? (offset > 0 ? "+" : "") + offset : ""}${by ? `, ${by > 0 ? "+" : ""}${by} on Western Easter${at ? (at > 0 ? "+" : "") + at : ""}` : ""}`, (y) => {
      const n = DAY.num(y, m, d);
      let s = n + ((weekday - DAY.weekday(n) + 7) % 7) + offset;
      if (by && s === westernEaster(y) + at) s += by;
      return [{ start: s, end: s + days - 1 }];
    }, ["weekdayOnOrAfter", m, d, weekday, days, offset, ...(by ? [[at, by]] : [])]);
  },
  // A fixed month/day, moved `by` days in a year when it falls on `weekday`
  // (King's Day: 27 April, the 26th when the 27th is a Sunday:
  // fixedMoved(4, 27, 0, -1)), `days` long. also: more weekdays it moves
  // on, each [weekday, by] (Helston's Flora Day: 8 May, the Saturday before
  // when the 8th is a Sunday or a Monday: fixedMoved(5, 8, 0, -1, 1, [[1, -2]])).
  // It moves once, by the weekday of m/d itself.
  fixedMoved(m, d, weekday, by, days = 1, also = null) {
    const moves = [[weekday, by], ...(also || [])];
    return rule(`${d}.${m}, ${moves.map(([w, k]) => `${k > 0 ? "+" : ""}${k} on weekday ${w}`).join(", ")}`, (y) => {
      const n = DAY.num(y, m, d), move = moves.find(([w]) => w === DAY.weekday(n)), s = n + (move ? move[1] : 0);
      return [{ start: s, end: s + days - 1 }];
    }, ["fixedMoved", m, d, weekday, by, days, ...(also && also.length ? [also] : [])]);
  },
  // The nths weekdays (0 = Sunday) strictly before m/d, each `days` long:
  // Materice is weekdaysBefore(1, 7, 0, [3, 2, 1]), the third, second and
  // first Sunday before 7 January (Detinjci, Materice, Oci). Each occurrence
  // carries which one it is (`which`: 3, 2, 1), handed to the beat and the
  // show (ctx.which) and matched by an about file (match.which). The ones
  // that start in the year asked, whichever year's m/d they come before.
  weekdaysBefore(m, d, weekday, nths, days = 1) {
    if (!Array.isArray(nths) || !nths.length || !nths.every((k) => Number.isInteger(k) && k >= 1)) throw new Error(`DATE.weekdaysBefore: nths: a list of whole numbers from 1 (which weekdays before ${d}.${m}), not ${JSON.stringify(nths)}`);
    const ks = [...new Set([].concat(nths))].sort((a, b) => b - a), back = Math.floor((7 * Math.max(...ks)) / 365) + 1;
    return rule(`weekday ${weekday} #${ks.join(",")} before ${d}.${m}`, (y) => {
      const out = [];
      for (let yy = y; yy <= y + back; yy++) {
        const t = DAY.num(yy, m, d) - 1, last = t - ((DAY.weekday(t) - weekday + 7) % 7);
        for (const k of ks) { const s = last - 7 * (k - 1); if (DAY.ymd(s)[0] === y) out.push({ start: s, end: s + days - 1, which: k }); }
      }
      return out;
    }, ["weekdaysBefore", m, d, weekday, ks, days]);
  },
  // Day d of month m of the Hebrew calendar (from Nisan = 1: Kislev 9,
  // Adar 12, Adar II 13; 13 is Adar in a common year), `days` long:
  // Hanukkah is hebrew(9, 25, 8). Pure arithmetic (hebrewDay).
  hebrew(m, d, days = 1) {
    return rule(`Hebrew ${d}.${m}`, (y) => [y + 3760, y + 3761].map((h) => hebrewDay(h, m, d)).filter((s) => DAY.ymd(s)[0] === y).map((s) => ({ start: s, end: s + days - 1 })), ["hebrew", m, d, days]);
  },
  // The Chinese New Year + offset days, `days` long: the table of 1990–2100
  // (CNY_DAYS), else the browser's chinese calendar, else no occurrence.
  lunarNewYear: (offset = 0, days = 1) => yearlyRule("lunarNewYear", "Chinese New Year", chineseNewYear, offset, days),
  // The Mid-Autumn Festival + offset days, `days` long: the table of
  // 1990–2100 (MAF_DAYS), else the browser's chinese calendar, else no
  // occurrence.
  midAutumn: (offset = 0, days = 1) => yearlyRule("midAutumn", "Mid-Autumn Festival", midAutumn, offset, days),
  // Diwali's main night + offset days, `days` long: the table of 1990–2100
  // (DIWALI_DAYS), else no occurrence (years: 1990–2100).
  diwali: (offset = 0, days = 1) => yearlyRule("diwali", "Diwali", diwali, offset, days, [CNY_FROM, CNY_FROM + DIWALI_DAYS.length - 1]),
  // Day d of month m of the Islamic calendar, `days` long: Ramazanski
  // bajram is islamic(10, 1, 3, table). table: the first days as published,
  // { "2027": "2027-03-09", "2033": ["2033-01-02", "2033-12-23"], … }; for
  // a year from its first to its last it decides (a year it leaves out has
  // none). Any other year: the Umm al-Qura calendar the browser carries
  // (Intl, islamic-umalqura), else no occurrence.
  islamic(m, d, days = 1, table = null) {
    const t = islamicTable(table), seen = new Map();
    return rule(`Islamic ${d}.${m}${t.days.size ? `, table ${t.from}–${t.to}` : ""}`, (y) => (y >= t.from && y <= t.to ? t.days.get(y) || [] : ummAlQura(y, m, d, seen)).map((s) => ({ start: s, end: s + days - 1 })),
      ["islamic", m, d, days, ...(table ? [table] : [])]);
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
//     numbers of the day part), which (the occurrence's: DATE.weekdaysBefore;
//     else null), show, entry, variant (beatShow), kind: "date" | "weather",
//     phases }
const RANK = { day: 3, lead: 2, after: 1 };
function beatIn(s, o, n) {
  const lead = s.parts.lead.days, after = s.parts.after.days;
  let part, dayIndex, partDays, toDay = 0, fromDay = 0;
  if (n >= o.start && n <= o.end) { part = "day"; dayIndex = n - o.start; partDays = o.end - o.start + 1; }
  else if (n < o.start && n >= o.start - lead) { part = "lead"; dayIndex = n - (o.start - lead); partDays = lead; toDay = o.start - n; }
  else if (n > o.end && n <= o.end + after) { part = "after"; dayIndex = n - o.end - 1; partDays = after; fromDay = n - o.end; }
  else return null;
  return { season: s, id: s.id, ...beatShow(s), kind: "date", part, dayIndex, partDays, daysToDay: toDay, daysFromDay: fromDay, start: o.start, end: o.end, which: o.which == null ? null : o.which, phases: s.parts[part].phases || null };
}
// What a beat of season s plays: show (the show whose code runs: its own
// id, or an entry's show), entry (an entry's id, else null) and variant (an
// entry's variant, else null) (docs/DECISIONS.md, "Entries").
const beatShow = (s) => ({ show: s.show || s.id, entry: s.show ? s.id : null, variant: s.show && s.variant != null ? s.variant : null });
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
// What plays on each of `days` days from day `from` among `seasons` (the
// shows switched on): the overlap rule in a loop, as plain data, shared by
// the editor's "Coming up" and the "what's on today" card (#29). One entry
// per day: { day, shows: [{ id, part }] (by id; several take turns),
// turns, hidden: [{ id, part }] (due that day but beaten by another) }.
// Everyday shows are not in it: they follow the weather, on days left free.
function agenda(from, days, seasons) {
  const out = [];
  for (let n = from; n < from + days; n++) {
    const top = resolveAll(n, seasons), won = new Set(top.map((b) => b.id)), hidden = [];
    for (const s of seasons) if (s.kind === "date" && !won.has(s.id)) { const b = beatOn(s, n); if (b) hidden.push({ id: b.id, part: b.part }); }
    out.push({ day: n, shows: top.map((b) => ({ id: b.id, part: b.part })), turns: top.length > 1, hidden: hidden.sort((a, b) => (a.id < b.id ? -1 : 1)) });
  }
  return out;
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
  if (s.kind === "weather") return part && part !== "day" ? null : { season: s, id: s.id, ...beatShow(s), kind: "weather", part: "day", dayIndex: 0, partDays: 1, daysToDay: 0, daysFromDay: 0, which: null, phases: s.parts.day.phases || null };
  if (!part) { const real = beatOn(s, n); if (real) return real; part = "day"; }
  const o = nearestOcc(s, n), len = o.end - o.start + 1;
  const partDays = part === "day" ? len : s.parts[part].days;
  if (!partDays) return null;
  const i = Math.min(partDays - 1, Math.max(0, Math.floor(Number(index) || 0)));
  const day = part === "lead" ? o.start - partDays + i : part === "day" ? o.start + i : o.end + 1 + i;
  return beatIn(s, o, day);
}
// "craciun-ro", "craciun-ro:lead", "craciun-ro:lead:1" → { id, part, index }
function parsePick(v) {
  const [id, part, index] = String(v).trim().split(":");
  return { id, part: part && RANK[part] ? part : part ? "?" : null, index: index == null ? 0 : Number(index) };
}
const CALENDAR = { DAY, DATE, solarDate, orthodoxEaster, westernEaster, hebrewDay, chineseNewYear, INTL_CAL, CNY_FROM, CNY_DAYS, MAF_DAYS, DIWALI_DAYS, resolveAll, agenda, turnOf, nextTurn, beatOn, beatIn, better, forcedBeat, nearestOcc, parsePick };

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
// from the centre; its pulse scales the box by up to GLOW_PULSE. The
// gradients are radial-gradient(circle, …), whose size is the farthest
// corner (half the box's diagonal), and fade out at 70 % of it: 0.495 of
// the box (a few at 72 %, past the round box, which clips them at 0.5). So
// the visible part is the whole round box, measured as it is drawn.
const GLOW_R = 0.5, GLOW_PULSE = 1.06;
// How far a glow `size` px wide reaches over a line, px, pulse included,
// its centre `depth` px under that line (negative: it ends under the line).
// The one measure of a glow's room: a box that holds a glow is raised by it.
const glowOver = (size, depth) => size * GLOW_R * GLOW_PULSE - depth;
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
  // stop: measure each element as clipped by its ancestors up to stop that
  // clip (a frame window shows one frame of a whole sheet: the sheet's other
  // frames are not drawn, and a box that turns would lift them past the box)
  const box = (els, stop) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) {
      let q = rect(e);
      if (!q.width || !q.height) continue;
      if (stop) for (let n = e.parentElement; n && n !== stop; n = n.parentElement) {
        if (getComputedStyle(n).overflow === "visible") continue;
        const k = rect(n);
        q = { left: Math.max(q.left, k.left), top: Math.max(q.top, k.top), right: Math.min(q.right, k.right), bottom: Math.min(q.bottom, k.bottom) };
      }
      if (!(q.right > q.left && q.bottom > q.top)) continue;
      l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom);
    }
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
      const q = media.length ? box(media, d) : box([d]);
      if (q) out.push({ kind: weather ? "weather" : "decor", name, ...q });
      const gl = box(glows(d, d));
      if (gl) out.push({ kind: "decor", name: `${name} glow`, ...gl });
    }
    // particles and glows a show put in the decoration's group itself (puff(…, { parent: d.g }))
    for (const e of g.children) {
      if (e.classList.contains("db") || e.classList.contains("dp") || !shown(e, g)) continue; // .dp: a cross-fade's pair of boxes (blendPair)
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
// A number in a keyframe as a script writes it: 12, -3.5, .5, or with an
// exponent (-3.67394e-15: a sine's zero worked out in floats; an arc's
// last keyframe), which an unread keyframe would let past the safety net.
const KF_NUMBER = "-?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?";
const KF_TRANSLATE = new RegExp(`^\\s*translate\\(\\s*(${KF_NUMBER})px\\s*,\\s*(${KF_NUMBER})px\\s*\\)`), KF_TRANSLATE_Y = new RegExp(`^\\s*translateY\\(\\s*(${KF_NUMBER})px\\s*\\)`);
// Safety net: keeps translate(x, y) keyframes at or under lim. A jump's rise
// is flattened, anything else held at lim. A drop-in from above the line
// with no opacity of its own fades in, within DROP_IN px of where it
// lands: faded all the way down from the line, it would cross the cards
// above its row as a ghost. Only a fall is a drop-in: two keyframes, or
// more going down all the way; a longer path keeps its shape, only its
// first keyframe starts faded, DROP_IN px above the next. A fall that ends
// below the viewport (vh) is no drop-in (it would start out of sight).
// Unreadable keyframes (calc(), vw/vh) are left alone.
const DROP_IN = 24;
function keepBelow(kf, lim, h = 0, vh = typeof innerHeight === "number" ? innerHeight : Infinity) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y >= lim - 0.5)) return kf;
  const n = kf.length, off = offsetsOf(kf), y0 = P[0].y, y1 = P[n - 1].y;
  const base = off.map((o) => y0 + (y1 - y0) * o);
  let k = 1;
  for (let i = 0; i < n; i++) if (P[i].y < lim && P[i].y < base[i] && base[i] >= lim) k = Math.min(k, (base[i] - lim) / (base[i] - P[i].y));
  const ys = P.map((p, i) => Math.max(lim, p.y < base[i] ? base[i] - (base[i] - p.y) * k : p.y));
  const drop = n > 1 && lim - y0 > h / 2 && y1 < vh && !kf.some((f) => "opacity" in f);
  if (drop) {
    if (P.every((p, i) => !i || p.y > P[i - 1].y)) for (let i = 0; i < n; i++) ys[i] = Math.max(ys[i], ys[n - 1] - DROP_IN); // a fall
    else ys[0] = Math.max(ys[0], ys[1] - DROP_IN); // a path: its first leg
  }
  const out = kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(ys[i])}px)${P[i].rest}` }));
  if (drop) out.forEach((f, i) => { f.opacity = i ? 1 : 0; });
  return out;
}
// A particle's move written as two translations, translate(a, b)
// translate(c, d) (where it starts, then how far it goes: the fountains'
// sparks, a popper's paper), as the one it is, translate(a + c, b + d), so
// the safety net reads it (keepBelow, keepAbove); keyframes without such a
// pair are left as they are. → the keyframes (the same array if none changed)
const TWO_MOVES = new RegExp(`^\\s*translate\\(\\s*(${KF_NUMBER})(?:px)?\\s*,\\s*(${KF_NUMBER})(?:px)?\\s*\\)\\s*translate\\(\\s*(${KF_NUMBER})(?:px)?\\s*,\\s*(${KF_NUMBER})(?:px)?\\s*\\)`);
function foldTranslates(kf) {
  if (!Array.isArray(kf)) return kf;
  let any = false;
  const out = kf.map((k) => {
    const m = k && typeof k.transform === "string" && TWO_MOVES.exec(k.transform);
    if (!m) return k;
    any = true;
    return { ...k, transform: `translate(${+m[1] + +m[3]}px,${+m[2] + +m[4]}px)${k.transform.slice(m[0].length)}` };
  });
  return any ? out : kf;
}
// A move along one axis, translateY(n) or translateX(n) (px or unitless),
// or none, at the start of a keyframe's transform, as the translate(x, y)
// it is, so the safety net reads it (keepBelow, keepAbove): a hop, a tap or
// a leave in a decoration (a child's hop on a lowered box, a group rising
// as it fades out). Every keyframe must read so, or none is changed.
// → the keyframes (the same array if any is not such a move, or none changed)
const AXIS_MOVE = new RegExp(`^\\s*translate([XY])\\(\\s*(${KF_NUMBER})(?:px)?\\s*\\)`);
function axisMoves(kf) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  let any = false;
  const out = kf.map((k) => {
    const t = k && typeof k.transform === "string" ? k.transform : null;
    if (t == null) return null;
    if (xyOf(t)) return k; // already read as it is
    if (/^\s*none\s*$/.test(t)) { any = true; return { ...k, transform: "translate(0px,0px)" }; }
    const m = AXIS_MOVE.exec(t);
    if (!m) return null;
    any = true;
    return { ...k, transform: `translate(${m[1] === "X" ? +m[2] : 0}px,${m[1] === "Y" ? +m[2] : 0}px)${t.slice(m[0].length)}` };
  });
  return any && out.every(Boolean) ? out : kf;
}
// translate(px, px) or a translation matrix (+ translateY) → { x, y, rest }.
function xyOf(tr) {
  let m = KF_TRANSLATE.exec(tr), x, y;
  if (m) { x = +m[1]; y = +m[2]; }
  else {
    m = /^\s*matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*(-?[\d.e+-]+)\s*,\s*(-?[\d.e+-]+)\s*\)/.exec(tr);
    if (!m) return null;
    x = +m[1]; y = +m[2];
  }
  let rest = tr.slice(m[0].length), t;
  while ((t = KF_TRANSLATE_Y.exec(rest))) { y += +t[1]; rest = rest.slice(t[0].length); }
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
  return -glowOver(size, y + size / 2);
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
// the view's tree through shadow roots with a node cap (PERCH_NODES); never
// the strip. The cards are the ones in view, in page order; more than
// PERCH_MAX in view (a huge screen of small tiles) are thinned by place, an
// even spread over the rows and columns, never the first ones in page order
// (#57: at 6K about 1,000 cards are in view).
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
const PERCH_NODES = 30000, PERCH_MAX = 1500;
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
// A section heading (Home Assistant's heading card) draws its ha-card with no
// background, border or shadow: it is text on the sky, never a card, whatever
// its height (a theme may enlarge its title past the 28 px line, #117). Its
// text and icons still count as what is drawn above the card under it. Only
// the heading card is left out by name: a card a theme or a stack makes
// transparent is still a card.
function headingCard(n) {
  const root = n.getRootNode ? n.getRootNode() : null;
  return !!(root && root.host && root.host.localName === "hui-heading-card");
}
function perches(owner, ink = false) {
  try {
    const root = viewRoot(owner);
    const clear = keepClear(owner);
    const found = [], stack = [root], marks = ink ? [] : null, inCard = ink ? [false] : null, skip = ink ? new Set([LAYER_ID, SHOW_ID, DECOR_ID]) : null;
    for (let seen = 0; stack.length && seen < PERCH_NODES; seen++) {
      const n = stack.pop(), within = inCard ? inCard.pop() : false;
      if (n === owner || SKY_TAGS.has(n.localName)) continue; // a strip: never a platform or a path
      if (marks && n.nodeType === 11) inkText(n, marks); // text right in a shadow root
      const card = n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch"));
      if (card && !headingCard(n)) found.push(n);
      if (marks && n.nodeType === 1 && (skip.has(n.id) || inkMark(n, within || card, marks))) continue; // ours, or drawn as a whole
      if (n.shadowRoot) { stack.push(n.shadowRoot); if (inCard) inCard.push(within || card); }
      for (let c = n.lastElementChild; c; c = c.previousElementSibling) { stack.push(c); if (inCard) inCard.push(within || card); }
    }
    const vw = innerWidth, vh = innerHeight, keys = new Set();
    // every card found that reaches below the line (for what stands above a
    // card: c.free, the card edges in c.ink), then the ones in view and
    // large enough to stand on
    const every = found.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => {
      const k = [b.left, b.top, b.width, b.height].map(Math.round).join();
      if (keys.has(k)) return false;
      keys.add(k);
      return true;
    });
    let r = innermost(every.filter(({ b }) => b.width >= 80 && b.height >= 28 && b.top >= PERCH_TOP && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60));
    const all = innermost(every.filter(({ b }) => b.width > 0 && b.height > 0 && b.bottom > clear.y));
    if (r.length > PERCH_MAX) r = byPlace(r, PERCH_MAX);
    const out = r.map(({ el, b }) => ({ l: Math.max(4, b.left), r: Math.min(vw - 4, b.right), top: b.top, left: b.left, width: b.width, height: b.height, room: Math.floor(b.top - clear.y), el }));
    freeAbove(out, all);
    if (marks) inkAbove(out, all, inkSeen(marks, vw, vh));
    out.root = root;
    out.clear = clear;
    return out;
  } catch (e) {
    return [];
  }
}
// Cards whose c.ink (what is drawn above them) is measured when first read:
// a second walk, done only when a decoration's slide or a card choice needs
// it (perches(owner, true)); never for a pass that does not ask, and never
// while the decorations are faded out for a scroll (unknown then: null).
function lazyInk(cards, owner) {
  let done = false;
  const measure = () => {
    if (done) return;
    done = true;
    const m = perches(owner, true), by = new Map(m.map((c) => [c.el, c]));
    for (const c of cards) Object.defineProperty(c, "ink", { value: by.has(c.el) ? by.get(c.el).ink : null, writable: true, configurable: true, enumerable: false });
  };
  for (const c of cards) Object.defineProperty(c, "ink", { get() { if (DECOR.on && DECOR.state !== "shown") return null; measure(); return this.ink; }, set(v) { Object.defineProperty(this, "ink", { value: v, writable: true, configurable: true }); }, configurable: true, enumerable: false });
  return cards;
}

// ---------------------------------------------------------------- what is drawn above a card (#81)
// A decoration standing on a card reaches up over the card above where the
// gap is smaller than it is tall. perches(owner, true) also notes, in the
// same walk that finds the cards, what is drawn in the view: text, icons and
// controls (INK_HEAVY) and, inside the cards, pictures, camera views and
// graphs (INK_LIGHT); section headings count as text, open sky and the blank
// part of a card as nothing. It only reads the page, and the decorations
// measure with it only when they are drawn and something needs it, never on
// a scroll frame. At most PERCH_NODES nodes are walked; past INK_MAX marks in
// view what is drawn is unknown (c.ink null). Each card gets c.ink, what is
// drawn in the band INK_BAND px above its top (and INK_SIDE px past its
// sides), with the top edges of the cards standing in that band (something
// rising past a card's top covers all of that card and the path along its
// top; every card found counts, in view and large enough or not), and
// c.free, the px up to the card right above it (else to the line: c.room).
// spotCost() and quietX() read them.
const INK_HEAVY = 1, INK_LIGHT = 0.3, INK_BAND = 128, INK_SIDE = 48, INK_MAX = 6000, INK_ICON = 48;
const INK_PIC = new Set(["img", "canvas", "video", "picture", "iframe", "hui-image", "ha-camera-stream", "ha-hls-player", "ha-web-rtc-player"]);
const INK_ICONS = new Set(["ha-icon", "ha-svg-icon", "ha-state-icon", "ha-domain-icon", "ha-entity-icon", "ha-icon-button"]);
const INK_CONTROL = /^(input|button|select|textarea|ha-switch|ha-slider|ha-button|ha-checkbox|ha-select|ha-textfield|mwc-.+|md-.+|ha-control-.+)$/;
// Layers that fill their parent and draw nothing at rest (a ripple, a focus
// ring, a shadow): never a mark, never walked into.
const INK_FILL = /-(ripple|focus-ring|elevation)$/;
const INK_SKIP = new Set(["style", "script", "template", "slot"]);
// Notes what element n draws as a whole (→ true: not walked into), or its own
// text; a painted leaf inside a card (a knob, a badge, a picture by CSS) is
// looked at when read. An element that is a control only by its role
// (role="button": a tile's whole background, a button card's ha-card) is
// walked into, and counts itself only if it is icon-sized.
function inkMark(n, inCard, marks) {
  const name = n.localName;
  if (INK_SKIP.has(name) || INK_FILL.test(name)) return true;
  if (INK_PIC.has(name)) { if (inCard) marks.push({ e: n, k: INK_LIGHT }); return true; } // a page's background is no ink
  if (name === "svg") { marks.push({ e: n, svg: true, out: !inCard }); return true; }
  if (INK_ICONS.has(name) || INK_CONTROL.test(name)) { marks.push({ e: n, k: INK_HEAVY }); return true; }
  const role = n.getAttribute ? n.getAttribute("role") : null;
  if (role && /^(button|slider|switch|checkbox)$/.test(role)) marks.push({ e: n, k: INK_HEAVY, small: true });
  const text = inkText(n, marks);
  if (inCard && !text && !n.firstElementChild && !n.shadowRoot && name !== "ha-card") marks.push({ e: n, paint: true });
  return false;
}
// Marks n's own non-empty text nodes (an element's, or a shadow root's) → any.
function inkText(n, marks) {
  let text = false;
  for (let t = n.firstChild; t; t = t.nextSibling) if (t.nodeType === 3 && /\S/.test(t.data)) { marks.push({ t, k: INK_HEAVY }); text = true; }
  return text;
}
// The marks' rects in view → [{ l, t, r, b, k }], or null past INK_MAX of them.
function inkSeen(marks, vw, vh) {
  const out = [], range = document.createRange ? document.createRange() : null;
  let seen = 0;
  for (const m of marks) {
    let q;
    if (m.t) { if (!range) continue; range.selectNodeContents(m.t); q = range.getBoundingClientRect(); } else q = m.e.getBoundingClientRect();
    if (!(q.width > 1 && q.height > 1 && q.bottom > 0 && q.top < vh && q.right > 0 && q.left < vw)) continue;
    if (++seen > INK_MAX) return null;
    let k = m.k;
    const icon = q.width <= INK_ICON && q.height <= INK_ICON;
    if (m.small && !icon) continue; // a control by its role alone, larger than an icon: what is in it counts
    if (m.svg) { if (!icon && m.out) continue; k = icon ? INK_HEAVY : INK_LIGHT; } // an icon, else a graph (in a card)
    else if (m.paint) {
      const cs = getComputedStyle(m.e);
      if (cs.backgroundImage && cs.backgroundImage !== "none") k = q.height <= INK_ICON ? INK_HEAVY : INK_LIGHT;
      else if (cs.backgroundColor && !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor)) k = q.height <= INK_ICON ? INK_HEAVY : 0; // a control's part (a knob, a bar), else a panel
      else k = 0;
      if (!k) continue;
    }
    out.push({ l: q.left, t: q.top, r: q.right, b: q.bottom, k });
  }
  return out;
}
// Items in rows of 64 px by their span top(q)..bottom(q): Map(row → items).
function inkRows(items, top, bottom) {
  const m = new Map();
  for (const q of items) for (let k = Math.floor(top(q) / 64), e = Math.floor(bottom(q) / 64); k <= e; k++) { let a = m.get(k); if (!a) m.set(k, (a = [])); a.push(q); }
  return m;
}
// c.free: px from each card's top up to the bottom of the card right above
// it (overlapping it by 8 px or more), at most c.room (the line).
function freeAbove(cards, all) {
  const rows = inkRows(all, (x) => x.b.bottom, (x) => x.b.bottom);
  for (const c of cards) {
    let free = c.room;
    for (let k = Math.floor((c.top + 2) / 64); k >= Math.floor((c.top - Math.max(0, free)) / 64) - 1; k--) {
      for (const { el, b } of rows.get(k) || []) if (el !== c.el && b.bottom <= c.top + 2 && Math.min(b.right, c.left + c.width) - Math.max(b.left, c.left) >= 8) free = Math.min(free, Math.floor(c.top - b.bottom));
      if (free <= c.top - k * 64) break;
    }
    c.free = free;
  }
}
// c.ink: what is drawn in each card's band, clipped to it, with the tops of
// the cards standing in it; null when unknown (rects null).
function inkAbove(cards, all, rects) {
  if (!rects) { for (const c of cards) c.ink = null; return; }
  const edges = all.map(({ el, b }) => ({ l: b.left, t: b.top - 3, r: b.right, b: b.top + 3, k: INK_HEAVY, el, box: b }));
  const rows = inkRows([...rects, ...edges], (q) => q.t, (q) => q.b);
  for (const c of cards) {
    const y0 = c.top - INK_BAND, y1 = c.top, x0 = c.left - INK_SIDE, x1 = c.left + c.width + INK_SIDE, seen = new Set(), ink = [];
    for (let k = Math.floor(y0 / 64); k <= Math.floor(y1 / 64); k++) for (const q of rows.get(k) || []) {
      if (seen.has(q) || q.el === c.el || (q.box && q.box.left >= c.left - 1 && q.box.right <= c.left + c.width + 1 && q.box.top >= c.top - 1)) continue; // its own edge, or a card in it
      seen.add(q);
      if (q.b > y0 && q.t < y1 && q.r > x0 && q.l < x1) ink.push({ l: Math.max(q.l, x0), t: Math.max(q.t, y0), r: Math.min(q.r, x1), b: Math.min(q.b, y1), k: q.k });
    }
    c.ink = ink;
  }
}
// What a thing on card c covers, weighted px²: the box x..x+w from up px
// above the card's top down to it. With what is drawn unknown (c.ink null or
// not measured), only the card right above counts: the part of up past
// c.free, the whole width. extra: more rects to weigh the same way (what
// other decorations hold on the card, DECOR.held).
function inkCost(c, x, w, up, extra) {
  if (!(up > 0)) return 0;
  const y = c.top - up, over = (list) => {
    let s = 0;
    for (const q of list) {
      const ox = Math.min(x + w, q.r) - Math.max(x, q.l), oy = Math.min(c.top, q.b) - Math.max(y, q.t);
      if (ox > 0 && oy > 0) s += ox * oy * q.k;
    }
    return s;
  };
  const ink = c.ink, more = extra && extra.length ? over(extra) : 0;
  if (!Array.isArray(ink)) { const f = c.free != null ? c.free : c.room != null ? c.room : Infinity; return (up > f ? (up - f) * w : 0) + more; }
  return over(ink) + more;
}
// The place for a thing w wide reaching up px above card c, from x0 (the
// place asked for) between lo and hi: x0 when it covers nothing; else the
// nearest place that covers least (#81). The cost is piecewise linear in x,
// so its least is at x0, lo, hi or where an edge of the box meets an edge of
// something drawn (or held: extra). → { x, cost }.
function quietX(c, x0, w, up, lo = x0, hi = x0, extra) {
  return quietGroup(c, x0, [{ dx: 0, w, up }], lo, hi, extra);
}
// The same for things that move together along card c (a decoration and
// the ones that follow it): parts [{ dx, w, up }], each dx px right of the
// place x; the cost is what they cover together. → { x, cost }.
function quietGroup(c, x0, parts, lo = x0, hi = x0, extra) {
  const at = (x) => parts.reduce((s, p) => s + inkCost(c, x + p.dx, p.w, p.up, extra), 0), c0 = at(x0);
  if (!c0 || !(hi >= lo)) return { x: x0, cost: c0 };
  const xs = [lo, hi], ink = c.ink;
  for (const list of [Array.isArray(ink) ? ink : [], extra || []]) for (const q of list) for (const { dx, w } of parts) xs.push(q.l - w - dx, q.r - dx, q.l - dx, q.r - w - dx);
  let best = { x: x0, cost: c0 };
  for (const v of xs) {
    const x = Math.min(hi, Math.max(lo, v)), k = at(x);
    if (k < best.cost - 0.5 || (Math.abs(k - best.cost) <= 0.5 && Math.abs(x - x0) < Math.abs(best.x - x0))) best = { x, cost: k };
  }
  return best;
}
// The least a thing w wide reaching up px above card c covers anywhere along
// it (its box inset px in from the card's sides, what turns in it reaching
// l px further left and r px further right, as the slide has it; 0: a blank
// spot wide enough).
const spotCost = (c, w, up, inset = 4, l = 0, r = 0) => {
  const lo = c.left + inset, hi = c.left + c.width - inset - w;
  return quietX(c, lo - l, w + l + r, up, lo - l, hi - l).cost;
};
// The innermost cards of [{ el, b }]: a stack or grid that contains another
// card is dropped. Sorted by left edge, each card is held only against the
// cards starting inside its own width (a column), not every card on the page.
function innermost(r) {
  const byL = r.slice().sort((p, q) => p.b.left - q.b.left), L = byL.map((x) => x.b.left);
  return r.filter(({ b: a }) => {
    let lo = 0, hi = L.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (L[m] < a.left - 1) lo = m + 1; else hi = m; }
    for (let i = lo; i < byL.length && L[i] <= a.right + 1; i++) {
      const b = byL[i].b;
      if (b !== a && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1) return false;
    }
    return true;
  });
}
// max of [{ el, b }] chosen by place: in rows (tops within 8 px: the same
// Math.round(top / 8), top down; left to right in a row), every row keeps
// the same share of its cards, at an even stride along it, from a start
// that shifts by the golden ratio from row to row (a Bresenham line with a
// moving phase): no column is dropped in every row, whatever the number of
// columns, and each column keeps about its share of the rows; then back in
// page order.
function byPlace(r, max) {
  const PHI = 0.6180339887498949, by = new Map();
  for (const [i, x] of r.entries()) { const k = Math.round(x.b.top / 8); let a = by.get(k); if (!a) by.set(k, (a = [])); a.push(i); }
  const rows = [...by.keys()].sort((p, q) => p - q).map((k) => by.get(k).sort((p, q) => r[p].b.left - r[q].b.left || p - q));
  const o = (j) => ((j + 1) * PHI) % 1, kept = (n, f, j) => Math.floor(n * f + o(j)) - Math.floor(o(j));
  let lo = 0, f = 1; // the least share that keeps max (or a few more)
  for (let k = 0; k < 40; k++) { const m = (lo + f) / 2; if (rows.reduce((s, row, j) => s + kept(row.length, m, j), 0) >= max) f = m; else lo = m; }
  const keep = rows.map((row, j) => row.filter((i, x) => Math.floor((x + 1) * f + o(j)) > Math.floor(x * f + o(j))));
  let extra = keep.reduce((s, k) => s + k.length, 0) - max;
  for (let j = keep.length - 1; extra > 0; j = (j || keep.length) - 1) if (keep[j].length) { keep[j].pop(); extra--; }
  const set = new Set(keep.flat());
  return r.filter((x, i) => set.has(i));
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
// What turns past the box (spec.reach, decorReach) counts for the line.
// o: held, lead (zoneBox0).
function zoneBox(spec, c, y, under, lower = false, o = {}) {
  let z = zoneBox0(spec, c, o);
  const up = decorReach(spec).t;
  if (z && lower && y != null && z.y - up < y) z = Object.defineProperties({ ...z, y: y + up }, { slid: { value: z.slid }, held: { value: z.held } });
  return z && ((y != null && z.y - up < y) || (under != null && z.y + z.h > under + KEEP_GAP)) ? null : z;
}
// The place a show asks for (zone, at) is a wish: a decoration with a width
// slides along the card's top edge from there to the nearest place that
// covers least of what is drawn above the card, text, icons and controls
// most, pictures and graphs less, and of what the decorations drawn before
// it hold on the card (o.held, DECOR.held), more than anything (quietX);
// covering nothing, it stays; with no blank spot it takes the least bad
// place, and it is always drawn (#81). spec.slide false keeps it where it
// was asked for. A follower (spec.follow: the decoration it belongs to,
// whose box on this card is o.lead) does not slide on its own: it keeps the
// place the two asked for to each other beside its leader's box, or takes
// the leader's other side if that fits better (or only that fits). The
// leader slides for both (o.followers: its followers on this card), so the
// group stands where the card above is empty when such a place exists;
// without one, the leader slides alone, as if it had none.
// The box notes how it was placed (z.slid: { x, w, up, lo, hi, cost }, for
// DECOR.check) and what it holds on its card (z.held).
function zoneBox0(spec, c, o = {}) {
  const inset = spec.inset != null ? spec.inset : 3, sink = spec.sink != null ? spec.sink : 3, h = spec.h;
  const top = Math.round(c.top) + sink - h;
  switch (spec.zone || "top") {
    case "top": return { x: Math.round(c.left + inset), y: top, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
    case "bottom": return { x: Math.round(c.left + inset), y: Math.round(c.top + (c.height || 0)) - sink, w: Math.max(20, Math.round(c.width - 2 * inset)), h };
  }
  const w = spec.w;
  if (c.width < w + 2 * inset) return null;
  const lo = c.left + inset, hi = c.left + c.width - inset - w;
  let x = spec.zone === "top-left" ? lo : spec.zone === "top-right" ? hi
    : Math.min(hi, Math.max(lo, c.left + c.width * (spec.at != null ? spec.at : 0.5) - w / 2));
  const R = decorReach(spec), up = h - sink + R.t, held = o.held || [];
  const cost = (v) => inkCost(c, v - R.l, w + R.l + R.r, up, held);
  let slid = null;
  const L = o.lead, L0 = L && spec.follow ? zoneBox0(spec.follow, c, { asked: true }) : null;
  if (L && L0) {
    // beside the leader as asked, else on its other side
    const gap = x < L0.x ? L0.x - (x + w) : x - (L0.x + L0.w);
    const near = x < L0.x ? L.x - gap - w : L.x + L.w + gap, far = x < L0.x ? L.x + L.w + gap : L.x - gap - w;
    const fits = (v) => v >= lo - 0.5 && v <= hi + 0.5;
    x = fits(near) && (!fits(far) || cost(near) <= cost(far) + 0.5) ? near : fits(far) ? far : Math.min(hi, Math.max(lo, near));
  } else if (o.stay != null && o.stay >= lo - 0.5 && o.stay <= hi + 0.5) {
    // a leader redrawn in place (DECOR.redraw): it stays where it stood
    x = o.stay;
    slid = { x: x - R.l, w: w + R.l + R.r, up, lo: lo - R.l, hi: hi - R.l, cost: inkCost(c, x - R.l, w + R.l + R.r, up), held };
  } else if (spec.slide !== false && !o.asked) {
    // its followers on this card (o.followers) slide with it, beside it as
    // asked, so the group looks for a blank spot together; one that would
    // leave the card that way is left out (it takes the leader's other side).
    let a = lo, b = hi;
    const parts = [{ dx: 0, w: w + R.l + R.r, up }];
    for (const f of o.followers || []) {
      const F = zoneBox0(f, c, { asked: true }), Rf = decorReach(f), fi = f.inset != null ? f.inset : 3, fw = f.w;
      if (!F) continue;
      const off = F.x - x, fa = Math.max(a, c.left + fi - off), fb = Math.min(b, c.left + c.width - fi - fw - off);
      if (fb < fa) continue;
      a = fa; b = fb;
      parts.push({ dx: off - Rf.l + R.l, w: fw + Rf.l + Rf.r, up: f.h - (f.sink != null ? f.sink : 3) + Rf.t });
    }
    // with no blank place for them all, the leader slides alone (its own
    // place is never made worse for a follower's)
    const g = parts.length > 1 ? quietGroup(c, Math.min(b, Math.max(a, x)) - R.l, parts, a - R.l, b - R.l, held) : null;
    const q = g && g.cost <= 0.5 ? g : quietX(c, x - R.l, w + R.l + R.r, up, lo - R.l, hi - R.l, held);
    x = q.x + R.l;
    slid = { x: q.x, w: w + R.l + R.r, up, lo: lo - R.l, hi: hi - R.l, cost: inkCost(c, q.x, w + R.l + R.r, up), held };
  }
  // to whole px: a slid box takes the side that covers less (#114: slid
  // flush against text, rounding toward it covered its edge)
  const xl = Math.floor(x), xr = Math.ceil(x), kl = slid && xl !== xr ? cost(xl) : 0, kr = slid && xl !== xr ? cost(xr) : 0;
  x = kl !== kr ? (kl < kr ? xl : xr) : Math.round(x);
  const z = { x, y: top, w, h };
  if (o.asked) return z;
  return Object.defineProperties(z, { // not enumerable: the box is { x, y, w, h }
    slid: { value: slid },
    held: { value: up > 0 ? [{ l: x - R.l, r: x + w + R.r, t: c.top - up, b: c.top, k: HELD_K }] : [] },
  });
}
// What a decoration's box holds on its card weighs, against what is drawn
// (INK_HEAVY): more than anything, so decorations keep off each other.
const HELD_K = 8;
// Where el's own top (its inline top 0) is on the screen, px, for an
// element in a decoration's group: the group (at the overlay's origin), a
// box in it (at its card, by its inline top) or anything nested in a box
// (by theirs): the inline tops from el up to the group, summed. null for
// an element outside the decorations, or in the weather's (caps, puddles).
// rise() and run.clear() hold what moves in a decoration under the
// keep-clear line from it (#123).
function decorTop(el) {
  let y = 0;
  for (let e = el; e && e.dataset; e = e.parentNode) {
    if ("sfDecor" in e.dataset) return "sfWeather" in e.dataset ? null : y;
    y += parseFloat(e.style && e.style.top) || 0;
  }
  return null;
}
// How far what turns in a decoration reaches past its box, px: spec.reach,
// a number (above it) or { t, l, r } (above, left, right; turnReach() works
// it out from the angles). Turning rigs declare their reach; so do turning
// decorations (#81: Armindeni's pole lying and swaying).
function decorReach(spec) {
  const r = spec && spec.reach;
  if (!r) return { t: 0, l: 0, r: 0 };
  if (typeof r === "number") return { t: Math.max(0, r), l: 0, r: 0 };
  return { t: Math.max(0, r.t || 0), l: Math.max(0, r.l || 0), r: Math.max(0, r.r || 0) };
}
// The blank spot a decoration (or { w, up }) needs above its card for the
// card choice (pickCard, keepChoice: cards with one come first): its width,
// how far it reaches above the card's top, and how far what turns in it
// reaches past its sides (l, r: the slide lets that overhang the card, so
// the choice does too); null for strips along a whole edge (zone top or
// bottom) and for things that do not reach above the card.
function spotNeed(s) {
  if (!s) return null;
  if (s.up != null) return s.up > 0 && s.w > 0 ? { w: s.w, up: s.up, l: 0, r: 0 } : null;
  const z = s.zone || "top";
  if (z === "top" || z === "bottom" || !(s.w > 0)) return null;
  const R = decorReach(s), up = s.h - (s.sink != null ? s.sink : 3) + R.t;
  return up > 0 ? { w: s.w, up, l: R.l, r: R.r, inset: s.inset != null ? s.inset : 3 } : null;
}
// Is there a blank spot for need on card c (spotNeed's), and how bad is the least bad one: 0 = blank.
const blankCost = (c, need) => (need ? spotCost(c, need.w, need.up, need.inset != null ? need.inset : 4, need.l || 0, need.r || 0) : 0);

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
  picking: null, // the decoration whose pick() runs now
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
    // The weather's own decorations follow the device's reduced motion,
    // not the editor preview's force (that is for the preview's show alone).
    const still = SHOW.deviceReduced(), caps = !still && CAPS.wanted(o);
    if (caps && !CAPS.deco) CAPS.deco = this.add(CAPS.spec(), grow, o);
    else if (!caps && CAPS.deco) this.remove(CAPS.deco, true);
    PUDDLES.ask(o);
    const st = PUDDLES.state(o), pud = !still && PUDDLES.wanted(o, st), P = PUDDLES.deco;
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
      // a follower of a decoration drawn in this same step: the leader slides
      // again for both before either is seen (it stays where it is once seen)
      const lead = spec.follow && !spec.follow.dead && spec.follow.unpainted ? spec.follow : null;
      if (lead && this.state === "shown") {
        const at = () => [...lead.boxes.values()].map((b) => b.x).join(";"), was = at();
        this.draw(lead, grow);
        // it moved: the ones drawn after it in this step slide again off its new place
        if (at() !== was) for (const e of this.list.slice(this.list.indexOf(lead) + 1)) if (e !== d && e.unpainted && !e.under && !e.dead) this.draw(e, grow);
      }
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
      else { clearTimeout(this._c); this._c = setTimeout(() => this.check(true), 200); }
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
    Object.assign(this, { on: false, owner: null, el: null, cards: [], all: [], clear: null, key: "", state: "off", list: [], _out: null });
    CAPS.deco = null;
    PUDDLES.deco = null;
    for (const d of list) { d.dead = true; if (d.gone) safely(() => d.gone(d)); }
    if (fade) el.animate([{ opacity: 0 }], { duration: 400, fill: "forwards" }).finished.then(() => el.remove(), () => el.remove());
    else el.remove();
  },
  fade(to, ms) {
    const a = this.el.animate([{ opacity: to }], { duration: ms, fill: "forwards" });
    if (!to) for (const i of this.el.querySelectorAll(".rp img")) i.getAnimations().forEach((a) => a.pause()); // the next build redraws them
    return a;
  },
  // Fade out (scroll, resize, a dialog), kept so settle() can wait for its end.
  fadeOut() {
    this._out = this.fade(0, 150);
    this._outAt = performance.now();
    this.state = "faded";
  },
  // Scroll or resize: fade out at once, re-measure when quiet. No layout reads here.
  moved() {
    if (this.state === "shown") this.fadeOut();
    clearTimeout(this._q);
    this._q = setTimeout(() => this.settle(), 280);
  },
  // Re-measure and fade back in, once the fade out has ended: drawing with
  // a GPU, a fade's start can wait on the compositor for 100 ms or more, and
  // fading back on the 280 ms clock alone would cut it short, the old boxes
  // still faintly there (#77). Waits at most 1 s past the fade's start.
  settle() {
    if (!this.on || this.dialog) return;
    const out = this._out;
    if (out && !["finished", "idle"].includes(out.playState) && performance.now() - this._outAt < 1000) {
      clearTimeout(this._q);
      this._q = setTimeout(() => this.settle(), 30);
      return;
    }
    this._out = null;
    this.build(false);
    this.fade(1, 200);
  },
  // Card geometry may have changed without a scroll: fade out/in if it did.
  // Or what is drawn on the cards did (content that renders after the first
  // draw): for INK_CHECKS checks after a draw, and on every resize of a card
  // (the ResizeObserver's check: ink true), what is drawn is measured again
  // in the same walk, and a decoration that slid to a blank place now covered,
  // with a better place along its card, redraws them all (once, faded). On
  // the timer and the observer that are already there: never on a scroll frame.
  check(ink = false) {
    if (!this.on || this.state !== "shown") return;
    const slid = [];
    for (const d of this.list) for (const b of d.boxes.values()) for (const s of b.slides || []) slid.push([b.card.el, s]);
    const look = slid.length > 0 && (ink || this._inkChecks > 0);
    if (look) this._inkChecks--;
    const cards = perches(this.owner, look);
    if (cardsKey(cards) !== this.key) return this.moved();
    if (!look) return;
    const by = new Map(cards.map((c) => [c.el, c]));
    if (slid.some(([el, s]) => coveredNow(by.get(el), s))) this.moved();
  },
  onDialog(open) {
    this.dialog = open;
    if (!this.on) return;
    clearTimeout(this._q);
    if (open) { if (this.state === "shown") this.fadeOut(); this.state = "faded"; }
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
  // What is drawn on the cards is measured (perches(owner, true)) only when
  // a decoration's slide or a card choice reads it (lazyInk), and only when
  // nothing scrolls: never while the decorations are faded out.
  forDecor(owner) {
    if (!this.on || owner !== this.owner) return platforms(lazyInk(perches(owner), owner));
    if (this.state !== "shown") return platforms(perches(owner));
    const cards = perches(owner);
    if (cardsKey(cards) !== this.key) {
      this.build(false);
      this.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, fill: "forwards" });
    }
    return this.cards;
  },
  // Redraw all from a fresh measurement, what is drawn on the cards included
  // when a decoration needs it (lazyInk; grow: first-draw build-up).
  build(grow, cards = lazyInk(perches(this.owner), this.owner)) {
    this.key = cardsKey(cards);
    this._inkChecks = INK_CHECKS;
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
  // o.stay: Map card element → x, a leader's places to keep (redraw).
  draw(d, grow, o = {}) {
    d.g.replaceChildren();
    d.boxes = new Map();
    const first = !d.drawn || !!d.unpainted;
    d.drawn = true;
    // just drawn, in the step that is running (no await since): a follower
    // added in it may still move it, first build-up and all (add); a
    // microtask, not a timer: it ends with the step, before any paint
    if (first && !d.unpainted) { d.unpainted = true; queueMicrotask(() => { d.unpainted = false; }); }
    // A season's: the platforms, else their stand-ins (boxes lowered under
    // the line), else every card (only what fits in the room the zone leaves).
    const pool = d.all || !this.cards.length ? this.all : this.cards;
    this.picking = d; // keepChoice's spot (the cards with a blank spot for it first)
    const cards = d.pick ? safely(() => d.pick(pool, d)) || [] : pool;
    this.picking = null;
    const ctx = d.run && !d.run.dead ? d.run.ctx() : null, z0 = this.clear && !d.all ? this.clear : null;
    const y = z0 ? z0.y : null, under = z0 && z0.under < Infinity ? z0.under : null, lower = !d.all && !!this.cards.standIn;
    const lead = d.follow && !d.follow.dead ? d.follow : null, fol = this.list.filter((f) => f.follow === d && !f.dead);
    cards.forEach((c, i) => {
      const followers = fol.filter((f) => { this.picking = f; const on = (safely(() => (f.pick ? f.pick([c], f) : [c])) || []).includes(c); this.picking = null; return on; });
      const held = this.held(d, c), z = zoneBox(d, c, y, under, lower, { held, lead: lead && lead.boxes.get(c.el), followers, stay: o.stay && o.stay.get(c.el) });
      if (!z) return;
      const el = document.createElement("div");
      el.className = "db";
      el.style.cssText = `left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px`;
      d.g.appendChild(el);
      const { slid, held: own, ...at } = z;
      const box = { el, card: c, ...at, i, first, ctx, data: d.data, others: held, held: own || [], slides: slid ? [slid] : [] };
      d.draw(box);
      d.boxes.set(c.el, box);
      if (grow && first && d.grow) d.grow(box);
    });
  },
  // What the decorations drawn before d (in drawing order; not the weather's,
  // not the lowest) hold on card c: [{ l, t, r, b, k }] for the slide
  // (zoneBox0) and the props (cardSpots). A box's own (box.held) is its
  // sweep above the card; a strip along the edge holds what it draws there.
  held(d, c) {
    const out = [];
    for (const e of this.list) {
      if (e === d) break;
      if (e.under || e.all || e.weather || e.dead) continue;
      const b = e.boxes.get(c.el);
      if (b && b.held) out.push(...b.held);
    }
    return out;
  },
  // Redraw one decoration in place (e.g. after its data changed); the
  // decorations that follow it (spec.follow) come along.
  redraw(d) {
    if (d.dead || !this.on || this.state !== "shown") return;
    const at = (x) => [...x.boxes.values()].map((b) => [b.x, b.y, b.w, b.h]).join(";"), was = at(d);
    // a leader with followers keeps its places (a new dress for the tree
    // must not carry it off along the card); a build may move it, faded
    const leads = this.list.some((f) => f.follow === d && !f.dead);
    this.draw(d, false, leads ? { stay: new Map([...d.boxes].map(([el, b]) => [el, b.x])) } : {});
    const moved = was !== at(d);
    if (moved) for (const f of this.list) if (f.follow === d && !f.dead) this.draw(f, false);
    if (!d.under && moved) this.reflow(); // its boxes moved: the puddles under them too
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
// After a draw, how many of the timer's checks measure what is drawn again.
const INK_CHECKS = 4;
// Is a place a decoration slid to (zoneBox0's z.slid) covered now on card c,
// with a better place along the card? (DECOR.check; c gone: no.)
function coveredNow(c, s) {
  if (!c || !Array.isArray(c.ink)) return false;
  const now = inkCost(c, s.x, s.w, s.up);
  return now > s.cost + 0.5 && quietX(c, s.x, s.w, s.up, s.lo, s.hi, s.held).cost < inkCost(c, s.x, s.w, s.up, s.held) - 0.5;
}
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

// HA dialogs, kept as a stack of the open ones' tags (`tags`, each once,
// the top last): show-dialog opens one (its dialogTag, "?" without one),
// hass-more-info with an entity opens the more-info dialog, without one it
// closes it. dialog-closed closes the dialog it names (detail.dialog, else
// the element that fired it); one that names none we know of closes the top
// one. popstate (HA closes its top dialog on Back; HA 2026.11 closes
// more-info through history.back()) closes every one but the card dialog.
// The card's own dialog (the "what's on today" card's explanation) counts
// too, while it is open (ownDialog): `ha` is Home Assistant's, `own` ours.
// `edit`: Home Assistant's card dialog (hui-dialog-edit-card) is open, from
// its show-dialog until its own dialog-closed: a dialog it opens on top,
// such as "unsaved changes", closing does not end it, and `open` stays true
// under it. After a popstate it is looked at once HA has handled the Back
// (EDIT_WAIT): disconnected or closed without its dialog-closed, it ends
// there (editDialogOpen). The editor's pick waits for it (DIALOG.open
// stays true under it).
const DIALOG = {
  open: false, ha: false, own: false, edit: false, tags: [], _wait: 0,
  EDIT_TAG: "hui-dialog-edit-card", MORE_TAG: "ha-more-info-dialog", EDIT_WAIT: 700, EVENT: `${NAMES.keyframes}dialog`,
};
const dialogSet = () => {
  DIALOG.ha = DIALOG.tags.length > 0;
  DIALOG.edit = DIALOG.tags.includes(DIALOG.EDIT_TAG);
  DIALOG.open = DIALOG.ha || DIALOG.own;
  DECOR.onDialog(DIALOG.open);
};
// Is Home Assistant's card dialog still open? Its element (in Home
// Assistant's shadow root, or in the page) disconnected, or saying it is
// closed (`_open` false): no. Not found where it is looked for (Home
// Assistant may place it elsewhere): taken as still open, so a Back that
// only dismissed a dialog on top never ends it; its own dialog-closed does.
function editDialogOpen() {
  const ha = document.querySelector("home-assistant"), T = DIALOG.EDIT_TAG;
  const el = (ha && ha.shadowRoot && ha.shadowRoot.querySelector(T)) || document.querySelector(T);
  if (!el) return true;
  return el.isConnected && el._open !== false;
}
// origin: the tag of the element that fired the event, if any.
function dialogEvent(type, detail, origin) {
  const d = detail || {}, T = DIALOG.tags, E = DIALOG.EDIT_TAG;
  const drop = (tag) => { const i = T.indexOf(tag); if (i >= 0) T.splice(i, 1); return i >= 0; };
  const open = (tag) => { drop(tag); T.push(tag); };
  const top = () => { for (let i = T.length - 1; i >= 0; i--) if (T[i] !== E) return T.splice(i, 1); };
  if (type === "show-dialog") open(d.dialogTag || "?");
  else if (type === "hass-more-info") { if (d.entityId) open(DIALOG.MORE_TAG); else if (!drop(DIALOG.MORE_TAG)) top(); }
  else if (type === "dialog-closed") { const tag = d.dialog || origin; if (!drop(tag) && tag !== E) top(); }
  else if (type === "popstate") {
    T.splice(0, T.length, ...T.filter((t) => t === E));
    clearTimeout(DIALOG._wait);
    if (T.length) DIALOG._wait = setTimeout(() => { if (DIALOG.edit && !editDialogOpen()) { drop(E); dialogSet(); } }, DIALOG.EDIT_WAIT);
  }
  dialogSet();
}
// Back to no dialog (the self-test and the tests).
function dialogReset() {
  clearTimeout(DIALOG._wait);
  DIALOG.tags.length = 0;
  dialogSet();
}
for (const type of ["hass-more-info", "show-dialog", "dialog-closed", "popstate"]) {
  window.addEventListener(type, (e) => {
    const from = type === "dialog-closed" && e.composedPath ? e.composedPath()[0] : null;
    dialogEvent(type, e.detail, from && from.localName ? from.localName : undefined);
  });
}
// The card's own dialog opened (true) or closed (false); a running show
// halts as for Home Assistant's (ShowRun listens for DIALOG.EVENT).
function ownDialog(open) {
  DIALOG.own = !!open;
  dialogSet();
  window.dispatchEvent(new Event(DIALOG.EVENT));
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
// Are the puddles on for card o? `puddles: true` written, or `puddles` not
// false and the sky on (skyOn: with the sky off they go with it unless
// `puddles: true` brings them back; docs/DECISIONS.md, "Shows without the
// sky"). The one check the draw, the history request and ctx.wet use.
function puddlesOn(o) {
  const p = o && o._config ? o._config.puddles : undefined;
  return p === true || (p !== false && skyOn(o));
}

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
  // Never with reduced motion on the device, also while the editor's
  // preview forces motion (SHOW.deviceReduced).
  ask(o, now = Date.now()) {
    if (this.asked || !puddlesOn(o) || SHOW.deviceReduced()) return;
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
    return puddlesOn(o) && st.level > 0;
  },
  // Another decoration's box over this spot of the card top.
  covered(el, x0, x1, y0, y1) {
    return DECOR.list.some((d) => { const b = !d.under && !d.dead && d.boxes.get(el); return b && pudHit(x0, x1, b.x, b.x + b.w) && pudHit(y0, y1, b.y, b.y + b.h); });
  },
  spec() {
    return {
      id: "rain-puddles", zone: "top", inset: 12, sink: PUD.H, h: PUD.H, all: true, weather: true, under: true,
      pick(cards, d) {
        const st = (PUDDLES.cur = PUDDLES.state(DECOR.owner)), s = DECOR.clear && DECOR.clear.strip;
        PUDDLES.ripples = 0;
        d.key = st.key;
        for (const c of DECOR.all) delete c.puddles;
        // room under the line, and never on the strip (a strip lower down, cards right under it)
        return cards.filter((c) => c.room >= PUD.H && !(s && c.top < s.bottom + KEEP_GAP && c.top + PUD.H > s.top && c.left + 12 < s.right && c.left + c.width - 12 > s.left));
      },
      draw(box) {
        const c = box.card, st = PUDDLES.cur, sp = pudArt[st.pal](), set = st.ice ? "i" : "w", list = [], wet = [];
        let s = pudSeed(c.el) ^ 0x2545f491, html = "";
        const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (const { at, rank } of pudLayout(c.width, pudSeed(c.el))) {
          const stage = pudStage(rank, st.level);
          if (stage < 0) continue;
          const a = sp[set + stage], x = Math.round(at - a.w / 2), X0 = box.x + x;
          if (PUDDLES.covered(c.el, X0, X0 + a.w, box.y - 6, box.y + PUD.H)) continue; // also by what stands on the edge above it
          html += imgHtml(a, x, 0, { cls: "pd", attrs: `data-stage="${stage}"${st.ice ? " data-ice" : ""}` });
          if (!st.ice && stage) wet.push({ x0: X0, x1: X0 + a.w }); // a footstep splashes here
          // drops on large and medium puddles while it rains (not on ice)
          if (st.rain && !st.ice && stage >= 2) for (const rx of stage === 3 ? [4, 12] : [4]) {
            if (PUDDLES.ripples >= PUD.MAX_RIPPLES) break;
            PUDDLES.ripples++;
            html += frameHtml(sp.ripple, 7, x + rx * 2, 0, { cls: "rp" });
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
    this.onHalt = new Set(); // what a halt stops at once (castPass's scenes)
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
    el.sfRun = this;
    el.sfBody = sp;
    el.style.cssText = `width:${sp.w}px;height:${sp.h}px;transform:translate(-999px,-999px)`;
    el.innerHTML = `<div class="sq"><div class="fl"><div class="fr"><img class="st" alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}"></div></div></div>`;
    el.sq = el.firstChild;
    el.fl = el.sq.firstChild;
    el.fr = el.fl.firstChild;
    this.stage.appendChild(el);
    return el;
  }
  // Pin a sprite: a strip on the body's frame grid, or a picture at x, y. The
  // umbrella gets the holder's hand on its shaft (heldUmbrella). On a figure
  // that is seen it fades in, and out when it is removed (inHand).
  wear(el, sp, x, y, look) {
    const whole = sp; // as given, without a hand
    if (look === "umbrella" && x != null) sp = heldUmbrella(el.sfBody, sp, x, y);
    const img = document.createElement("img");
    img.alt = "";
    img.dataset.look = look || "";
    img.sfWorn = { run: this, sp, x, y, whole }; // LOOKS.inside puts it away and takes it out where that can be seen
    img.src = sp.url;
    img.width = sp.w * sp.n;
    img.height = sp.h;
    if (x == null) { img.className = "st"; el.fr.appendChild(img); }
    else { img.style.cssText = `left:${x}px;top:${y}px`; el.fl.appendChild(img); }
    if (sp !== whole) queueMicrotask(() => gripClear(el, img)); // once the figure is dressed
    return inHand(this, img, el);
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
      const p = el.parentNode;
      if (p !== this.stage) {
        // A particle the show put in a decoration, in its group (the fountains' sparks, a
        // popper's paper; puff(…, { parent: d.g })) or in a box or anything
        // nested in one (rise's notes, steam, embers), moves in the
        // screen's px as the show's own do, and is held out of the zone the
        // same way, from where its own top puts it: its inline top and
        // those up to the group (decorTop; #123: the sparks rose 60 px over
        // the strip on one row of cards). Not the weather's groups (caps,
        // puddles), nor what is not in a decoration.
        // A box, or a decoration's whole group (its leave), is held the
        // same way: a box from its own top, a group from the top of its
        // boxes (Sf. Ilie's honey scene rose 26 px out of its lowered box as
        // it left, 22 px over the strip). A move along one axis (a hop, a
        // tap: translateY(n)) is read as the translate(x, y) it is.
        let y0, h;
        if ("sfDecor" in el.dataset) {
          if ("sfWeather" in el.dataset) return kf;
          const boxes = [...el.querySelectorAll(".db")];
          if (!boxes.length) return kf;
          y0 = Math.min(...boxes.map((b) => parseFloat(b.style.top) || 0));
          h = Math.max(...boxes.map((b) => (parseFloat(b.style.top) || 0) + (parseFloat(b.style.height) || 0))) - y0;
        } else {
          const top0 = decorTop(p);
          if (top0 == null) return kf;
          h = parseFloat(el.style.height) || 0;
          y0 = top0 + (parseFloat(el.style.top) || 0);
        }
        const f = axisMoves(foldTranslates(kf)), g = scaleGrow(f, h, el.style.transformOrigin);
        const out = keepAbove(keepBelow(f, KEEP.y + g - y0, h), KEEP.floor - h - g - y0);
        return out === f ? kf : out;
      }
      // the show's own on its stage (puff, popperBurst), a move written as
      // two translations read as one, as in a decoration; held from its own
      // inline top, which is where rise() puts its mark (0 for what is placed
      // by its transform alone)
      const f = foldTranslates(kf), h = parseFloat(el.style.height) || +el.height || 0, g = scaleGrow(f, h, el.style.transformOrigin), y0 = parseFloat(el.style.top) || 0;
      const out = keepAbove(keepBelow(f, KEEP.y + g - y0, h), KEEP.floor - h - g - y0);
      return out === f ? kf : out;
    }
    if ("sfFixed" in el.dataset) return kf;
    const h = parseFloat(el.style.height) || 0;
    return keepAbove(keepBelow(kf, KEEP.y + headroom(el), h), KEEP.floor - h + 2); // feet sink 2 px into a card top
  }
  // Animate transform/opacity; resolves true when finished, false if cancelled.
  // The latest move of a thing not fixed to the screen is run.cur, which a
  // halt cancels; a flyby's flight (data-sf-fixed) never is, so a scroll
  // leaves it flying (the scrolling rule: screen-fixed ignores scrolling).
  move(el, kf, ms, easing = "linear") {
    return new Promise((res) => {
      if (this.dead) return res(false);
      kf = this.clear(el, kf);
      const a = el.animate(kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
      this._a.add(a);
      if (!(el.dataset && "sfFixed" in el.dataset)) this.cur = a;
      a.oncancel = () => { this._a.delete(a); if (this.cur === a) this.cur = null; res(false); };
      a.onfinish = () => { Object.assign(el.style, kf[kf.length - 1]); res(true); a.cancel(); };
    });
  }
  // A one-off effect nobody waits for. A thing not placed by itself (no
  // inline transform: a particle) holds its first keyframe until it starts
  // (a delay, or a start time the browser sets a moment ahead on a busy
  // page), instead of showing at the top-left corner of the screen.
  fx(el, kf, opts) {
    if (opts && typeof opts === "object" && opts.fill === "forwards" && el.classList && !el.classList.contains("a") && !el.style.transform) opts = { ...opts, fill: "both" };
    const a = el.animate(this.clear(el, kf), opts), last = Array.isArray(kf) && kf[kf.length - 1];
    if (last && last.opacity != null) el.sfOut = +last.opacity === 0 ? a : null; // faded out by its show: nothing left to fade as it is removed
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
    for (const type of ["hass-more-info", "show-dialog", "popstate", DIALOG.EVENT]) add(window, type, type === "popstate" ? moved : dialog);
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
  // run card-tied (.holds, followTrail): never a flyby). In the scroll,
  // resize or dialog event itself: the pass's move is cancelled and the
  // scenes of several actors (run.onHalt: castPass) hop out at once, never
  // on a timer, which a busy page runs late.
  halt() {
    if (!(this.tied || this.holds > 0) || this.halted || this.dead) return;
    this.halted = true;
    const a = this.cur;
    if (a) { try { a.commitStyles(); } catch (e) { /* not rendered */ } a.cancel(); }
    for (const f of [...this.onHalt]) safely(f);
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
  // finish their leave: DECOR.retire waits for it) and the atEnd() steps run
  // (a firefly swarm fades out: helpers/fireflies.js), all at once, before kill().
  async finish() {
    const wait = DECOR.ofRun(this).map((d) => DECOR.retire(d));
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
// contract and its options. What only some shows use lives in a helper file
// of its own (src/helpers/, loaded with the shows that need it:
// docs/DECISIONS.md, "Helper files"); what the core itself or most shows
// use stays here.

// A burst of particles at x, y (viewport px), held where its rise (up to
// PUFF_RISE px) stays out of the keep-clear zone. o.fixed: from something
// fixed to the screen (the bottom-edge stroll): the particles are too
// (data-sf-fixed), not held above a lower strip's floor. o.dx, o.dy: a
// drift every particle adds to its own (px; a splash thrown to one side,
// drops flung up), the start held further from the zone and the floor by it.
const PUFF_RISE = 16;
// A particle on the stage: data-sf-fixed when its source is fixed to the screen.
// Its animation places and shows it: without one it is not seen.
function particle(fixed) {
  const p = document.createElement("div");
  p.className = "pt";
  p.style.opacity = "0";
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
    if (now < next || (el && (!shown(el) || (fx === breath && "sfIndoor" in el.dataset)))) return; // no breath indoors (LOOKS.inside)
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

// ---- things in a hand
// A thing put on a figure that is seen fades in, and fades out when it is
// taken off with remove() (propDrop too): never a cut. What is removed is gone
// from the page at once, as a scene expects; a copy without its data marks
// stays in its place for the fade. The same picture taken off one place and
// put on another beside it in the same moment (a hand to the air, one hand to
// the other) is one thing moving on: it stays solid. Nothing fades on a figure
// not on the screen yet (its dress), nor once the show has faded it out
// itself. node: the picture; el: the actor that has it, or null (C.toss: on
// the stage). → node.
const HAND_MS = 200, HAND_NEAR = 26, HAND_SAME = 50; // ms of a fade; px and ms within which it is the same thing moving on
const middleOf = (n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const urlOf = (n) => { const i = n.tagName === "IMG" ? n : n.querySelector("img"); return i ? i.src : ""; };
// The moves of this moment (run.hands), without what is older; the one that
// is the same thing as node (kind "off" or "on"), taken off the list.
function sameThing(run, kind, url, at) {
  const now = performance.now();
  run.hands = (run.hands || []).filter((m) => now - m.t < HAND_SAME);
  const i = run.hands.findIndex((m) => m.kind === kind && m.url === url && Math.hypot(m.at[0] - at[0], m.at[1] - at[1]) <= HAND_NEAR);
  return i < 0 ? null : run.hands.splice(i, 1)[0];
}
// An actor on the screen (placed: not at -999, where run.actor leaves it) and shown.
const inView = (el) => shown(el) && getComputedStyle(el).transform !== "none" && new DOMMatrixReadOnly(getComputedStyle(el).transform).m41 > -900;
function inHand(run, node, el) {
  const off = node.remove, gone = () => node.sfOut === true || (node.sfOut && node.sfOut.playState !== "idle"), seen = () => !run.dead && node.isConnected && (!el || inView(el));
  node.remove = () => {
    if (seen() && !gone() && shown(node) && getComputedStyle(node).visibility !== "hidden") {
      const url = urlOf(node), at = middleOf(node), on = sameThing(run, "on", url, at);
      if (on) on.drop();
      else {
        const copy = node.cloneNode(true);
        for (const [c, n] of [[copy, node], ...[...copy.querySelectorAll("*")].map((c, i) => [c, node.querySelectorAll("*")[i]])]) {
          for (const k of Object.keys(c.dataset)) delete c.dataset[k];
          c.style.transform = getComputedStyle(n).transform; // where a running animation has it
        }
        copy.classList.remove("st"); // no strip of the body any more, but placed as one
        copy.dataset.sfLeaving = "";
        node.after(copy);
        const a = run.fx(copy, [{ opacity: getComputedStyle(node).opacity }, { opacity: 0 }], { duration: HAND_MS, easing: "ease-in", fill: "forwards" }), done = () => copy.remove();
        a.finished.then(done, done);
        run.hands.push({ kind: "off", t: performance.now(), url, at, drop: () => { copy.remove(); a.cancel(); } });
      }
    }
    off.call(node);
  };
  if (seen()) {
    const url = urlOf(node), at = middleOf(node), left = sameThing(run, "off", url, at);
    if (left) left.drop();
    else if (el) { // (a thing thrown is solid from the start: it was in a hand, or drawn in one)
      const a = run.fx(node, [{ opacity: 0 }, {}], { duration: HAND_MS, easing: "ease-out" }); // to whatever opacity the scene gives it
      run.hands.push({ kind: "on", t: performance.now(), url, at, drop: () => a.cancel() });
    } else run.hands.push({ kind: "on", t: performance.now(), url, at, drop() {} });
  }
  return node;
}
// The umbrella sp at (x, y) on a figure of the sheet body, held: a fist of
// the holder's skin on the shaft, where a hand of the figure touches it, else
// near its end, and a sleeve to it where the shaft stands clear of the body.
// The folding frames have the same hand. Painted once for each holder. sp as
// it is when the figure's or the umbrella's art is not known (17 × 17, the
// shaft in column 8, as UMBRELLA).
const heldArt = new WeakMap();
function heldUmbrella(body, sp, x, y, row = null) {
  const fold = sp.fold || (sp === sharedArt().umbrella ? sharedArt().umbrellaFold : null);
  if (!body || !body.from || (fold && !fold.from) || !sp.from || sp.from.frames[0].length !== 17 || sp.from.frames[0][16][8] === "." || body.from.k !== sp.from.k) return sp;
  let of = heldArt.get(body);
  if (!of) heldArt.set(body, of = new Map());
  const key = `${x},${y},${row}`, had = of.get(key);
  if (had && had.sp === sp) return had.held;
  const g = umbrellaGrip(body.from, Math.round(x / sp.from.k), Math.round(y / sp.from.k), row);
  const long = (f) => [...f, ...Array(g.rows - f.length).fill(f[16])]; // the shaft down to a hand lower than its end
  const paintHeld = (s) => paint(s.from.frames.map((f) => dots(long(f), g.cells)), s.from.k, s.from.ring, { ...s.from.pal, H: g.skin, J: g.sleeve });
  const held = { ...paintHeld(sp), ...(fold ? { fold: paintHeld(fold) } : {}), row: g.cells[0][1] };
  of.set(key, { sp, held });
  return held;
}
// What the figure carries, put on with the umbrella img, may lie over the fist:
// the hand then holds the shaft higher up, where it is seen (the figure's own
// hand has the load). Nothing changes when it is covered there too.
function gripClear(el, img) {
  const w = img.sfWorn, at = (n, k) => parseFloat(n.style[k]) || 0;
  if (!w || w.sp.row == null || !img.isConnected) return;
  const k = w.sp.from.k, over = [], put = (row) => { w.sp = heldUmbrella(el.sfBody, w.whole, w.x, w.y, row); img.src = w.sp.url; img.height = w.sp.h; };
  if (at(img, "left") !== w.x || at(img, "top") !== w.y) { w.x = at(img, "left"); w.y = at(img, "top"); put(null); } // the show moved it as it put it on
  for (let n = img.nextElementSibling; n; n = n.nextElementSibling) if (n !== el.fr && n.className !== "glow" && !["umbrella", "hand", "hold"].includes(n.dataset.look)) over.push([at(n, "left"), at(n, "top"), at(n, "width") || +n.width || 0, at(n, "height") || +n.height || 0]);
  const x = at(img, "left") + 9 * k, covered = (row) => { const y = at(img, "top") + (row + 2) * k; return over.some(([l, t, wd, h]) => x >= l && x <= l + wd && y >= t && y <= t + h); };
  if (!covered(w.sp.row)) return;
  const row = [19, 17, 15, 13, 11, 9, 7].find((q) => q < w.sp.row && !covered(q));
  if (row != null) put(row);
}
// Skin: a warm tone, from pale to dark brown.
const isSkin = (hex) => { const [r, g, b] = SF.hex2rgb(hex); const t = (g - b) / (r - b); return r > g && g > b && r - b > 24 && r > 70 && t > 0.2 && t < 0.7; };
// Where the hand goes: { skin, sleeve (colours), cells: [[col, row, "H" the
// fist | "J" the sleeve]] on the umbrella's grid, rows (of that grid: 17, or more
// for a hand lower than the shaft's end) }. from: { frames, pal } of
// the body; dx, dy: the umbrella's place on it, art px; fixed: the fist's row, when the hand is
// not to be looked for. Pure.
function umbrellaGrip({ frames, pal }, dx, dy, fixed = null) {
  const f = frames[0], S = 8 + dx, hex = (ch) => (pal && pal[ch]) || PAL[ch];
  const at = (c, r) => { const ch = f[r] && f[r][c]; return ch && ch !== "." && hex(ch) ? ch : null; };
  // the holder: what stands within a body's width of the shaft (an actor may be several people)
  const cells = [];
  for (let r = 0; r < f.length; r++) for (let c = Math.max(0, S - 10); c <= S + 10; c++) { const ch = at(c, r); if (ch) cells.push([c, r, ch]); }
  const top = cells.length ? cells[0][1] : 0, neck = top + Math.round((f.length - top) * 0.45), hip = top + Math.round((f.length - top) * 0.7);
  const most = (list) => { const n = new Map(); for (const [, , ch] of list) n.set(ch, (n.get(ch) || 0) + 1); return [...n].sort((a, b) => b[1] - a[1]).map(([ch]) => ch)[0]; };
  const head = cells.filter(([, r, ch]) => r < neck && isSkin(hex(ch))), low = new Set(cells.filter(([, r]) => r >= neck).map(([, , ch]) => ch));
  // the skin of its hands (the ends of the rows under the neck) before that of the
  // head, which may be a mask; an animal's is its own colour
  const ends = cells.filter(([c, r, ch]) => r >= neck && ch === "s" && isSkin(hex(ch)) && !(at(c - 3, r) && at(c + 3, r)));
  const skin = ends.length || head.some(([, , ch]) => ch === "s") ? "s" : most(head.filter(([, , ch]) => low.has(ch))) || most(head) || most(cells) || "s";
  const torso = cells.filter(([, r, ch]) => r >= neck && r < hip && ch !== skin), sleeve = most(torso) || skin;
  const mid = torso.length ? torso.reduce((n, [c]) => n + c, 0) / torso.length : S, to = mid <= S ? -1 : 1; // the way to the body
  // a hand of its own at the shaft, or up to five rows under its end, in every
  // step of the walk holds it there (the shaft is drawn down to it), or one at
  // the shaft's end in another frame (a pose made for the umbrella); else the
  // fist is two rows above the shaft's end, or lower, level with the shoulder
  const has = (g, r) => [-1, 0, 1].some((i) => g[r + dy] && g[r + dy][S + i] === skin), walk = frames.slice(0, 4), own = (r) => walk.every((g) => has(g, r)) || (r >= 13 && r <= 18 && frames.slice(4).some((g) => has(g, r)));
  const hands = Array.from({ length: 13 }, (_, i) => 9 + i).filter((r) => r + dy >= neck - 1 && own(r));
  const row = fixed != null ? fixed : hands.length ? hands.sort((a, b) => Math.abs(a - 13) - Math.abs(b - 13))[0] : Math.max(13, Math.min(21, neck - dy)), rows = Math.max(17, row + 3);
  const out = [[8, row, "H"], [8, row + 1, "H"], [8 - to, row, "H"], [8 - to, row + 1, "H"]], arm = [];
  for (let i = 0; i <= 7; i++) {
    const r = row + dy < neck ? Math.min(15, row + i) : row;
    if ((r + dy >= neck || fixed != null) && (at(S + to * i, r + dy) || at(S + to * i, r + 1 + dy))) return { skin: hex(skin), sleeve: hex(sleeve), rows, cells: [...out, ...arm] };
    if (i) arm.push([8 + to * i, r, "J"], [8 + to * i, r + 1, "J"]);
  }
  return { skin: hex(skin), sleeve: hex(sleeve), rows, cells: out }; // no body beside it: the hand alone
}

// Weather looks, the same for every character, in every weather (every
// family, band and time of day: docs/DECISIONS.md, "A deliberate look in
// every weather"). acc: umbrella (rain, storm) > snow on the head > shades (hot);
// hurry: storm and exceptional weather; glow: night and fog; slip: ice
// (freezing without snow); trail: snow and night; sweat: the hot band when
// it is dry (no shades on: a drop from the brow now and then); breath: the
// freezing band (a puff from the mouth, for a character that says where).
// Indoors (docs/DECISIONS.md, "Indoors"): o.indoor gives the look of a scene
// played only at things indoors (a table, a shelf, the hats by the door):
// nothing for the weather (no umbrella, no snow on the head, no shades, no
// hurry, no slip, no breath), the glow at night only (the room's lamp, not
// the fog's), sweat in the hot band whatever falls outside.
const UMB_FOLD_MS = 640, UMB_STEP = 0.22; // ms from open to put away; each frame's share of it
// The umbrella w goes (on) or comes back: a picture of it folding, or opening,
// at its place in the hand; w itself is seen again only once it is open.
// Told the other way before it is done, it turns round where it is.
function umbrellaFolds(w, on) {
  if (w.sfFold) return w.sfFold.forEach((a) => a.reverse());
  const { run, sp } = w.sfWorn, fold = sp.fold || sharedArt().umbrellaFold;
  const box = frameEl(fold, 0, parseFloat(w.style.left), parseFloat(w.style.top)), o = { duration: UMB_FOLD_MS, direction: on ? "normal" : "reverse", fill: "both" };
  box.style.translate = w.style.translate;
  w.after(box);
  const at = (f, offset) => ({ transform: `translateX(${-f * fold.w}px)`, offset, easing: "step-end" });
  const put = (opacity, y, offset) => ({ opacity, transform: `translateY(${y}px)`, offset });
  const veil = run.fx(w, [{ opacity: 0 }, { opacity: 0 }], { duration: UMB_FOLD_MS, fill: "both" });
  const turn = run.fx(box.querySelector("img"), [at(0, 0), at(1, UMB_STEP), at(2, 2 * UMB_STEP), at(2, 1)], o);
  const away = run.fx(box, [put(1, 0, 0), put(1, 0, 3 * UMB_STEP), put(0, 8, 1)], o);
  w.sfFold = [turn, away];
  const done = () => { box.remove(); veil.cancel(); w.sfFold = null; };
  away.finished.then(done, done);
}
// Snow on the head, shades, an umbrella without folding frames: a short fade.
function wearFades(w, on) {
  if (w.sfFade) return w.sfFade.reverse();
  const seen = (opacity) => ({ opacity, visibility: "visible" }), done = () => { w.sfFade = w.sfOut = null; };
  w.sfFade = w.sfWorn.run.fx(w, on ? [seen(1), seen(0)] : [seen(0), seen(1)], { duration: 300 });
  w.sfFade.finished.then(done, done);
}
const LOOKS = {
  of(ctx, o = {}) {
    const f = ctx.family, wet = f === "rain" || f === "storm";
    if (o.indoor) return { acc: null, hurry: false, glow: ctx.phase === "night", slip: false, trail: false, sweat: ctx.band === "hot", breath: false, indoor: true };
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
  // A figure on a walk over the cards that stops at a thing indoors (sits
  // at the table, sets an egg on the shelf) steps in for the stop: inside(el)
  // puts what it wears for the weather away (the umbrella, snow on the head,
  // the shades) and stops its breath; inside(el, false) as it walks on takes
  // them out again. Its glow and sweat stay as they were outside. Nothing
  // pops: the umbrella folds shut in the hand and is put away, and comes out
  // furled and opens again; snow and shades fade. The mark and the
  // visibility change at once, so a scene reads the state it is in; what is
  // seen of the change is drawn over it.
  WEATHER_WEAR: ["umbrella", "snow", "shades"],
  inside(el, on = true) {
    if (!el || !el.dataset) return;
    if (on) el.dataset.sfIndoor = ""; else delete el.dataset.sfIndoor;
    for (const k of LOOKS.WEATHER_WEAR) LOOKS.stow(el, k, on);
  },
  // One thing worn for the weather put away (on) or taken out again. Out of
  // doors under a roof (eaves, a porch, a stall) only the umbrella goes:
  // stow(el, "umbrella"), the snow, the shades and the breath stay.
  stow(el, k, on = true) {
    const v = on ? "hidden" : "";
    for (const w of el.querySelectorAll(`[data-look="${k}"]`)) {
      if (w.style.visibility === v) continue;
      w.style.visibility = v;
      const own = w.sfWorn; // put on by run.wear, and seen (a show may have faded it out itself)
      if (own && shown(el) && (w.sfFold || w.sfFade || shown(w))) (k === "umbrella" && own.x != null && (own.sp.fold || own.sp === sharedArt().umbrella) ? umbrellaFolds : wearFades)(w, on);
    }
  },
  // beat() played with els stepped in (each inside, and out again after it;
  // not after a halt, false: they hop out as they were). The stops of
  // groupPass and bringerPass take indoor: true for the same. → its result
  async within(els, beat) {
    const list = els.filter(Boolean), out = () => list.forEach((el) => LOOKS.inside(el, false));
    list.forEach((el) => LOOKS.inside(el));
    let r;
    try { r = await beat(); } catch (e) { out(); throw e; }
    if (r !== false) out();
    return r;
  },
};

// The wind, a shared look (in the core: the shows, the embers' smoke and the
// wind family all read it): how hard it blows on ribbons, cloth, leaves and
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
// A family of wild weather (a storm, the exceptional), for a show's plan.
const WILD = (f) => f === "storm" || f === "exceptional";
// The time of day as one of six cells: 0 the small hours (night before
// sunrise: ctx.rising), 1 dawn … 5 night (DAY_PHASES); 3 without a phase.
const cell = (ctx) => (ctx.phase === "night" && ctx.rising === true ? 0 : DAY_PHASES.indexOf(ctx.phase) + 1 || 3);
// How a figure answers the sky: "palm" (a hand out: rain, a storm, snow,
// the exceptional), else "nod"; o.warm: "warm" (hands rubbed) in the cold
// and freezing bands; o.grey: "shrug" under a grey sky (cloudy, fog).
const skyLook = (ctx, o = {}) => (["rain", "storm", "snow", "exceptional"].includes(ctx.family) ? "palm"
  : o.warm && (ctx.band === "freezing" || ctx.band === "cold") ? "warm" : o.grey && (ctx.family === "cloudy" || ctx.family === "fog") ? "shrug" : "nod");

// ---- the evening, the small hours, lamps lit (by the sun, never the clock)
// Small checks several helper families and shows share (a family may use
// only core names). The evening: dusk, or a night whose sun is not on its
// way up (rising false, or unknown, which counts as the evening): Christmas
// Eve's "from dusk". The small hours: a night whose sun is rising (after
// solar midnight, already the next day's date).
const evening = (ctx) => !!ctx && (ctx.phase === "dusk" || (ctx.phase === "night" && ctx.rising !== true));
const smallHours = (ctx) => !!ctx && ctx.phase === "night" && ctx.rising === true;
// Lamps lit (a tree's lights, a lantern on a decoration): dusk, night or
// fog. Its own name, not LOOKS.of(ctx).glow: a character's lantern glow is
// night and fog only, and lamps are lit from dusk; one rule for both would
// change either every character's look at dusk or every lamp's.
const lampsLit = (ctx) => !!ctx && (ctx.phase === "dusk" || ctx.phase === "night" || ctx.family === "fog");

// ---- picking cards (as DECOR.forPass gives them)
// Top rows first (tops within 8 px are one row), then left to right.
const byTop = (cards, ok = () => true) => cards.filter(ok).sort((a, b) => Math.round((a.top - b.top) / 8) || a.left - b.left);
// At least minW wide, top in the upper `below` of the screen.
const upperCards = (cards, minW = 90, below = 0.85) => byTop(cards, (c) => c.width >= minW && c.top < innerHeight * below);
// The cards with a blank spot for `spot` above them first (#81), the rest
// after them, each part in the order given. spot: a decoration (its width
// and how far it reaches above its card, spotNeed) or { w, up }, or a
// function giving one (called only when a card is measured, so a pure
// layout may name its painted sprites' sizes); none, or a strip along a
// whole edge: the list as given. A card not measured (no ink, free or room)
// is blank.
function blankFirst(cards, spot) {
  if (typeof spot === "function") spot = cards.some((c) => Array.isArray(c.ink) || c.free != null || c.room != null) ? spot() : null;
  const need = spotNeed(spot);
  if (!need) return cards.slice();
  const blank = [], rest = [];
  for (const c of cards) (blankCost(c, need) ? rest : blank).push(c);
  return [...blank, ...rest];
}
// The chosen cards (a Set of elements) still measured, topped up to max:
// byTop, the cards with a blank spot above them for spot first (default:
// the decoration whose pick this is, DECOR.picking).
function keepChoice(cards, chosen, max, ok = () => true, spot = DECOR.picking) {
  const vis = cards.filter((c) => chosen.has(c.el));
  for (const c of blankFirst(byTop(cards), spot)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}
// A decoration's pick: only the card whose element is el.
const onCardEl = (el) => (cards) => cards.filter((c) => c.el === el);
// The show's own (weather) card element, or null.
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// A card for a scene need px wide; o: avoid, own, room (px it stands above
// the card: cards with that much under the keep-clear line, card.room,
// first), tall, rnd, spot (the blank spot it needs above the card: a
// decoration or { w, up }; default need × room). Among those, the cards with
// a blank spot above them come first (#81): nothing drawn there, or, where
// what is drawn is not known, no card closer above than that (card.free).
function pickCard(cards, need, o = {}) {
  const avoid = o.avoid || [], own = o.own || null, rnd = o.rnd || Math.random;
  let ob = own && o.tall && cards.find((c) => c.el === own);
  if (own && o.tall && !ob && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); ob = { top: b.top, height: b.height, l: b.left, r: b.right }; }
  const under = (c) => ob && c.top >= ob.top && c.top - (ob.top + (ob.height || 0)) < o.tall && c.l < ob.r && c.r > ob.l;
  const fit = byTop(cards, (c) => c.width >= need && !avoid.includes(c.el) && c.el !== own && c.top >= 0 && c.top < innerHeight * 0.75);
  const roomOf = (c) => (c.room != null ? c.room : c.top - KEEP.y);
  const best = fit.filter((c) => !under(c) && (!o.room || roomOf(c) >= o.room));
  let list = best.length ? best : fit;
  const spot = spotNeed(o.spot !== undefined ? o.spot : o.room ? { w: need, up: o.room } : null);
  if (spot) { const blank = list.filter((c) => !blankCost(c, spot)); if (blank.length) list = blank; }
  return list.length ? list[Math.floor(rnd() * Math.min(4, list.length))] : null;
}
// How far a picture w × h turned about its origin (o.origin [x, y], px;
// default its bottom centre) through the angles degs (degrees) reaches past
// its box, then moved o.dy px down: { t, l, r } for a decoration's reach
// (spec.reach) or an actor's (data-sf-reach: t).
function turnReach(w, h, degs, o = {}) {
  const [ox, oy] = o.origin || [w / 2, h], dy = o.dy || 0;
  let x0 = 0, x1 = w, y0 = 0;
  for (const deg of degs) {
    const r = (deg * Math.PI) / 180, cs = Math.cos(r), sn = Math.sin(r);
    for (const [x, y] of [[0, 0], [w, 0], [0, h], [w, h]]) {
      const X = ox + (x - ox) * cs - (y - oy) * sn, Y = oy + (x - ox) * sn + (y - oy) * cs + dy;
      x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y);
    }
  }
  return { t: Math.max(0, Math.ceil(-y0 - 1e-9)), l: Math.max(0, Math.ceil(-x0 - 1e-9)), r: Math.max(0, Math.ceil(x1 - w - 1e-9)) };
}
// A decoration's boxes (none once gone), its first box.
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
// A decoration's data[k] to v, redrawn only when it changes (none once it is gone).
const setDecor = (d, k, v) => { if (d && !d.dead && d.data[k] !== v) { d.data[k] = v; DECOR.redraw(d); } };
// Two pictures of one thing (nu on the page, old put just under it) that
// cross-fade, the one's opacity from 1 to 0 as the other's goes from 0 to 1:
// what is the same in both stays solid (one over the other, two half-clear
// pictures let the card show through), what is only in the old one fades out
// and what is only in the new one fades in. The two are added up
// ("plus-lighter") inside a box of their own (isolation), so nothing else is
// added to; a browser without that blending draws them over each other.
// → end(): the old one goes, the new one is drawn as usual again. It stays
// in the box: taking it out would start its CSS animations (a glow) again.
function blendPair(old, nu) {
  const w = document.createElement("div");
  w.className = "dp"; // not a thing of its own to run.clear and showRects
  w.style.isolation = "isolate";
  nu.before(w);
  w.append(old, nu);
  nu.style.mixBlendMode = "plus-lighter";
  return () => { old.remove(); nu.style.mixBlendMode = ""; w.style.isolation = ""; };
}
// A decoration's data[k] (k "f": its frame) to v by a cross-fade of ms
// (2000): its boxes as they are fade out as the boxes drawn anew fade in
// (data.k is v from the start), never a cut, and what both show stays solid
// all through (blendPair); at once while the decorations are not
// shown. A call while a fade runs waits for it. → Promise (false once the
// decoration or the run is gone in it; true with nothing to do).
function fadeFrame(run, d, v, ms = 2000, k = "f") {
  if (!d || d.dead) return Promise.resolve(true);
  if (d.fading) return d.fading.then(() => fadeFrame(run, d, v, ms, k));
  if (d.data[k] === v) return Promise.resolve(true);
  const old = new Map([...d.boxes].map(([c, b]) => [c, b.el])), fades = [], ends = [], o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  d.data[k] = v;
  DECOR.redraw(d);
  for (const [c, b] of DECOR.state === "shown" ? d.boxes : []) {
    const e = old.get(c);
    if (!e || e === b.el) continue;
    ends.push(blendPair(e, b.el));
    fades.push(run.fx(e, [{ opacity: 1 }, { opacity: 0 }], o).finished, run.fx(b.el, [{ opacity: 0 }, { opacity: 1 }], o).finished);
  }
  const done = () => { d.fading = null; ends.forEach((end) => end()); return !d.dead && !run.dead; };
  return (d.fading = Promise.all(fades).then(done, done));
}
// A decoration's grow (its box fades in over ms) and leave (it fades out over ms).
const fadeIn = (box, ms = 900) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out" });
const fadeOut = (g, ms = 2000) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished;
// A decoration's grow that settles in place from its foot: it swells up
// from a smaller self at its bottom centre, squats a little and stands,
// never reaching above its box (a box lowered onto a stand-in card has its
// top on the keep-clear line, and a box in a blank spot reaches no higher
// than that spot). Use it instead of a drop from above (translateY(-n px)).
// o: el (one part of the box to settle instead of the whole box, from that
// part's own foot: a figure among others, the picture of a spot), hang
// (true: a thing hanging from its top, a coat on a line or a shelter under a
// card, unfolds from its top centre instead, never reaching above its box
// either), ms (500), delay (0), easing ("ease-out"). It squats without
// widening: a box slid flush against the text beside it never covers it
// (#114), not even for the squat (#124). The settling thing's own
// transform origin is put back once it has stood up. → the Animation.
const SETTLE_IN = [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1,.92)", opacity: 1, offset: 0.7 }, { transform: "scale(1,1)", opacity: 1 }];
function settleIn(run, box, o = {}) {
  const el = o.el || box.el, was = el.style.transformOrigin || "";
  el.style.transformOrigin = o.hang ? "50% 0" : "50% 100%";
  const a = run.fx(el, SETTLE_IN, { duration: o.ms || 500, delay: o.delay || 0, easing: o.easing || "ease-out", fill: "backwards" }), back = () => { el.style.transformOrigin = was; };
  a.finished.then(back, back);
  return a;
}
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
// Frame f as a box at (x, y) holding its window; o: cls, attrs, flip, foot,
// style, filter (a CSS filter on the frame as it is shown, after the window
// has cut it from the sheet: a halo or a shadow goes round the figure's
// outline and past the frame's edges instead of being cut at them).
function frameHtml(sp, f = 0, x = 0, y = 0, o = {}) {
  return `<div${o.cls ? ` class="${o.cls}"` : ""}${o.attrs ? ` ${o.attrs}` : ""} style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;${o.foot ? "transform-origin:50% 100%;" : ""}${o.filter ? `filter:${o.filter};` : ""}${o.style || ""}">`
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
// A frame window pinned on an actor (data-look=look); on one that is seen it
// fades in, and out when it is removed (inHand). → the box.
function wearFrame(el, sp, x, y, look = "", f = 0) {
  el.fl.insertAdjacentHTML("beforeend", frameHtml(sp, f, x, y, { attrs: `data-look="${look}"` }));
  const box = el.fl.lastElementChild;
  return el.sfRun ? inHand(el.sfRun, box, el) : box;
}
// A glow centred at (x, y) (bg: another gradient).
const glowHtml = (size, x, y, bg) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px${bg ? `;background:${bg}` : ""}"></div>`;
// A glow that never pulses, for candle and fire light (docs/DECISIONS.md,
// "Rules for every show"): glowHtml held still. o: opacity (fixed), bg
// (another gradient), attrs (more attributes on it).
const steadyGlowHtml = (size, x, y, o = {}) => `<div class="glow"${o.attrs ? ` ${o.attrs}` : ""} style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px;animation:none${o.opacity != null ? `;opacity:${o.opacity}` : ""}${o.bg ? `;background:${o.bg}` : ""}"></div>`;
// A picture floating up from (x, y) (its bottom centre) and fading; o: dx,
// up (30), ms (1800), delay, cls, frame (0), op (1: its opacity at the
// fullest), clear (held low enough that it never rises into the keep-clear
// zone: for a parent fixed at the stage's origin). In a decoration (its
// group, a box, or something nested in a box) it never shows over the
// keep-clear line: it starts with its top under the line and rises no
// higher than the line, so on a box lowered onto a stand-in card (its top
// on the line) it rises as far as the box's top allows, or only fades in
// and out where it is (#123). Where the parent's top is comes from the
// inline tops up to the decoration's group (decorTop).
function rise(run, parent, sp, x, y, o = {}) {
  let up = o.up || 30;
  const top0 = o.clear ? null : decorTop(parent);
  if (o.clear) y = Math.max(KEEP.y + sp.h + up + 4, y);
  else if (top0 != null) {
    y = Math.max(y, Math.ceil(KEEP.y - top0 + sp.h));
    up = Math.max(0, Math.min(up, Math.floor(top0 + y - sp.h - KEEP.y)));
  }
  const el = frameEl(sp, o.frame || 0, x - sp.w / 2, y - sp.h, { cls: o.cls });
  // on the stage, from below the floor (a strip low on the dashboard): it
  // comes from something fixed to the screen, on its bottom edge, and is
  // fixed too, or the safety net would lift it over the strip
  if (parent === run.stage && y > KEEP.floor + 2) el.dataset.sfFixed = "";
  parent.appendChild(el);
  const dx = o.dx != null ? o.dx : (Math.random() - 0.5) * 14;
  run.fx(el, [{ transform: "translate(0px,0px) scale(.6)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,${-Math.min(8, up)}px) scale(1)`, opacity: o.op != null ? o.op : 1, offset: 0.25 }, { transform: `translate(${dx}px,${-up}px) scale(1)`, opacity: 0 }],
    { duration: o.ms || 1800, delay: o.delay || 0, easing: "ease-out", fill: "both" }).finished.then(() => el.remove(), () => el.remove());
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
// A point on an actor (a, or where actorAt says it is) from p = [x, y] in
// its unmirrored box (viewport px).
const onActor = (a, p) => ({ x: a.x + (a.d > 0 ? 1 : -1) * (p[0] - a.w / 2), y: a.y - a.h + 2 + p[1] });
// A little up-and-down of an actor's body (a cast actor: its .sq layer) or
// an element: translate(ax) through ys px (e.g. [0, 2, 0]); o: ms, or the
// animation's options. → the Animation (none without one). nod: a nod, 2 px down and back.
const bob = (run, a, ys, o = 450, ax = "Y") => { const el = a && (a.el ? a.el.sq : a); return el ? run.fx(el, ys.map((v) => ({ transform: `translate${ax}(${v}px)` })), typeof o === "number" ? { duration: o } : o) : null; };
const nod = (run, a, ms = 450) => bob(run, a, [0, 2, 0], ms);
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

// The hop-out keyframes ending a card-tied pass: a hop up while fading out
// from the opacity it has now (call after committing and cancelling the
// running animation), so an actor not yet shown never flashes.
function hopOut(el, op = +getComputedStyle(el).opacity) {
  const tr = el.style.transform;
  return [{ transform: tr, opacity: Math.min(1, op > 0 ? op : 0) }, { transform: `${tr} translateY(-24px)`, opacity: 0 }];
}

// How far the pictures an actor carries behind its body (in el.fl, facing
// right: C.wear at x, y, a frameEl box; glows not counted) stick out, px: it
// leaves the screen that much further, so none of them stays at the edge.
function trailing(el) {
  let n = 0;
  for (const e of (el && el.fl && el.fl.children) || []) if (e !== el.fr && e.className !== "glow" && e.offsetWidth > 0) n = Math.max(n, -e.offsetLeft);
  return n;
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
      const off = w + trailing(el);
      if (ok && !run.halted) ok = await jump(d > 0 ? vw + off : -off, y + 100, 90);
    } else {
      // Fallback: the bottom edge, in vw/vh (scrolling changes nothing).
      d = side;
      pose(-1, d);
      const past = trailing(el), bottom = (t) => { const u = d > 0 ? t : 1 - t; return { transform: `translate(calc(${u * 100}vw + ${(u - 1) * w + d * t * past}px),calc(100vh - ${h}px))` }; };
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
  const live = new Set(), air = new Set(), JUMP = o.jump != null ? o.jump : 4, STAND = o.stand;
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
  // The walk cycle of an actor with a.still (a frame) is that frame held;
  // with a.carry (a frame), two frames from it at half the cycle (laden).
  C.pose = (a, frame, dir = a.d) => {
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    const f = frame !== -1 ? frame : a.still != null ? a.still : a.carry ? { from: a.carry, n: 2, ms: a.cycle / 2 } : { from: 0, n: a.n, ms: a.cycle };
    [...a.strips, ...(a.old ? [a.old.img] : [])].forEach((img) => {
      if (a.old && a.old.img === img && (typeof f === "object" ? f.from + f.n : f + 1) * a.w > img.width) return; // a frame the sheet going out has not: it keeps its own
      if (typeof f !== "object") { img.style.transform = `translateX(${-f * a.w}px)`; return; }
      const k = (i) => ({ transform: `translateX(${-i * a.w}px)` });
      img.style.transform = k(f.from).transform;
      a.walk.push(run.fx(img, [k(f.from), k(f.from + f.n)], { duration: f.ms, easing: `steps(${f.n})`, iterations: Infinity }));
    });
  };
  C.cycle = (a, from, n, ms, dir = a.d) => C.pose(a, n > 1 ? { from, n, ms } : from, dir);
  // Another sheet of the same size for the body (a hat comes off, a load is
  // set down). On a figure that is seen, the new one fades in over the old,
  // which then fades out from under it, so the body never turns see-through.
  C.swap = (a, sp) => {
    const img = a.strips[0];
    if (img.src === sp.url) return;
    if (a.old) a.old.done();
    if (![...a.el.fr.querySelectorAll("img.st")].some((i) => i !== img && i.src === sp.url) && inView(a.el) && !C.halted && !run.dead) {
      const old = img.cloneNode(true), ms = HAND_MS;
      old.style.transform = getComputedStyle(img).transform;
      old.classList.remove("st");
      delete old.dataset.look;
      old.dataset.sfLeaving = "";
      img.before(old);
      for (const w of img.getAnimations()) { const kf = w.effect.getKeyframes(); if (w.playState === "running" && kf[0].transform) { const o = run.fx(old, kf, w.effect.getTiming()); o.currentTime = w.currentTime; a.walk.push(o); } } // in step with the walk
      const on = run.fx(img, [{ opacity: 0 }, {}], { duration: ms }), off = run.fx(old, [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 2 * ms, fill: "forwards" });
      const done = () => { on.cancel(); off.cancel(); old.remove(); if (a.old && a.old.img === old) a.old = null; };
      a.old = { img: old, done };
      off.finished.then(done, done);
    }
    img.src = sp.url;
  };
  // Pin one more strip on the body mid-scene (an overlay on its frame grid,
  // data-look=name): it shows the body's frame now and steps with it from
  // the next pose. → the img.
  C.wear = (a, sp, name) => {
    const img = run.wear(a.el, sp, null, null, name);
    img.style.transform = a.strips[0] ? a.strips[0].style.transform : "";
    a.strips = a.el.querySelectorAll("img.st");
    return img;
  };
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
  // A picture (frame f of sp) thrown on the stage along arcFrames from `from`
  // to `to` (its bottom centre; o.mid: its centre), lift px, in ms: o.wait ms
  // shown at `from` first (frame o.f0), o.spin degrees turned in flight,
  // o.attrs. It is solid from the start and fades out where it lands, unless
  // it goes into a hand there (inHand). Removed when it lands
  // (o.keep: left there) and on a halt.
  // → true (o.keep: the element) once landed, false if halted.
  C.toss = async (sp, f, from, to, lift, ms = 700, o = {}) => {
    const dy = o.mid ? sp.h / 2 : sp.h, at = (x, y) => ({ transform: `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - dy)}px)` });
    const el = frameEl(sp, o.f0 != null ? o.f0 : f, 0, 0, { attrs: o.attrs });
    let ok = false;
    Object.assign(el.style, at(from.x, from.y));
    run.stage.appendChild(el);
    inHand(run, el, null);
    air.add(el);
    try {
      if (o.wait && !(await C.wait(o.wait))) return false;
      setFrame(el, sp, f);
      if (o.spin) run.fx(el.firstChild, [{ transform: "rotate(0deg)" }, { transform: `rotate(${o.spin}deg)` }], { duration: ms });
      ok = await C.move(el, arcFrames(from, to, lift, at), ms);
      return ok && (o.keep ? el : true);
    } finally { if (!ok || !o.keep) { if (!ok) el.sfOut = true; el.remove(); air.delete(el); } }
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
  C.exit = (a, d = a.d) => {
    const off = a.w + trailing(a.el);
    return C.jump(a, d > 0 ? C.vw + off : -off, a.y + 100, 90);
  };
  // Without cards: walk along the bottom edge of the screen, in d, in ms.
  C.stroll = (a, d, ms) => {
    const at = (u, on = 0) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w) + on}px),calc(100vh - ${a.h}px))` });
    C.pose(a, -1, d);
    return C.move(a.el, [at(d > 0 ? 0 : 1), at(d > 0 ? 1 : 0, d * trailing(a.el))], ms);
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
    for (const el of air) { el.sfOut = true; el.remove(); }
    air.clear();
    if (o.halt) safely(() => o.halt(C));
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {})));
  };
  // A halt of the run (scroll, resize, dialog) halts the scene in the same
  // event (run.onHalt): the actors start hopping out at once, however busy
  // the page is. → a function that stops watching.
  C.watch = () => {
    const f = () => C.halt();
    if (run.halted) f();
    run.onHalt.add(f);
    return () => run.onHalt.delete(f);
  };
  return C;
}
// A scene's script stops (halted, the window over) by throwing STOP:
// $(p) throws it when p resolves false, else → what p gave (true, or a
// picture C.toss kept); safe(f) runs f()
// (or awaits a promise) and turns STOP into false, other errors go on.
const STOP = Object.freeze({ stop: true });
const $ = async (p) => { const v = await p; if (!v) throw STOP; return v; };
const safe = (f) => new Promise((ok) => ok(typeof f === "function" ? f() : f)).catch((e) => { if (e === STOP) return false; throw e; });
// A scene of several actors: script(C, legs, cards) on a route from o.side
// (o.cards, o.pad) or o.legs; legs null without cards; a STOP it throws
// ends it quietly. → true if it ended.
async function castPass(run, o, script) {
  const cards = o.cards || DECOR.forPass(run.owner);
  const legs = o.legs !== undefined ? o.legs : route(cards, o.pad || 26, innerWidth, innerHeight, o.side || 1);
  const C = cast(run, !!legs, o);
  run.halted = false;
  run.tied = !!legs;
  const unwatch = legs ? C.watch() : null;
  try {
    await safe(() => script(C, legs, cards));
  } finally {
    if (unwatch) unwatch();
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}

// The path lowered as a whole just enough that a sprite h px tall (tilted,
// with o.w) passes FLY_GAP px under the strip, the visible part of its glow
// too (o.glow: { size, x, y }, as flyby takes it, its round box tilted with
// the sprite); high: the path as given. When
// the shows play above a lower strip, the path also keeps FLY_GAP +
// FLY_TRAIL px (room for a trail) above the strip, raised if needed. Where
// the path climbs or falls more than the band between the top bar and the
// strip holds, it is squashed upright into the band (same ends along u,
// heights scaled), and only where even the sprite does not fit the band
// does the strip win (docs/DECISIONS.md, "A weather card lower on the
// dashboard").
const FLY_GAP = 4, FLY_TRAIL = 20;
function clearPath(run, path, h, high = false, o = {}) {
  if (high || path.cleared != null) return path;
  const z = keepClear(run.owner), vh = innerHeight || 1, vw = innerWidth || 1, e = 0.01;
  const under = z.under != null && z.under < Infinity ? z.under : null;
  // the glow's round box tilts with the sprite: its bounding box is G (cos r
  // + |sin r|) tall, and its centre (o.glow.x, o.glow.y in the sprite's box)
  // swings round the sprite's centre
  const g = o.glow, G = g ? 2 * g.size * GLOW_R * GLOW_PULSE : 0, gy = g ? Math.abs((g.y != null ? g.y : h / 2) - h / 2) : 0, gx = g && g.x != null && o.w ? Math.abs(g.x - o.w / 2) : 0;
  const tilt = (t) => {
    if (!o.w) return 0;
    if (o.slope) return Math.atan(o.slope(t));
    const a = path(Math.max(0, t - e)), b = path(Math.min(1, t + e));
    return Math.atan(((b.yv - a.yv) * vh) / (((b.u - a.u) * vw * 100) || 1e-6)); // yv in vh (%), u a fraction of vw
  };
  let s = -Infinity, up = Infinity, hmax = 0, lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= 48; i++) {
    const t = i / 48, r = tilt(t), cr = Math.abs(Math.cos(r)), sr = Math.abs(Math.sin(r)), yv = path(t).yv;
    const half = Math.max((h * cr + (o.w || 0) * sr) / 2, g ? gy * cr + gx * sr + (G * (cr + sr)) / 2 : 0);
    s = Math.max(s, ((z.y + FLY_GAP + half) / vh) * 100 - yv);
    if (under != null) up = Math.min(up, ((under - FLY_GAP - FLY_TRAIL - half) / vh) * 100 - yv);
    hmax = Math.max(hmax, half); lo = Math.min(lo, yv); hi = Math.max(hi, yv);
  }
  if (up < s) {
    // No room for both as it is: squash its heights into the band between
    // the top bar and the strip; if the sprite itself does not fit, keep
    // the strip clear.
    const top = ((z.y + FLY_GAP + hmax) / vh) * 100, bottom = ((under - FLY_GAP - FLY_TRAIL - hmax) / vh) * 100;
    if (bottom > top && hi > lo) {
      const k = Math.min(1, (bottom - top) / (hi - lo)), a = top - k * lo;
      return Object.assign((t) => { const q = path(t); return { ...q, yv: a + k * q.yv }; }, { cleared: a + k * lo - lo, squashed: k });
    }
    s = up;
  } else if (!(s > 0)) s = up < 0 ? up : 0;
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

// The toolkit as the tests and the self-test see it: the core's names here,
// and each helper family's names once its file is loaded (core/85-loader.js
// adds them). Show files get theirs from kit() and the helper files.
const TOOLKIT = { evening, smallHours, lampsLit, windOf, WILD, cell, skyLook, onCardEl, fadeFrame, bob, nod, line, eyesOf, shadesAt, pinOn, basilPot, CLAY_JUG, STOP, $, safe, byTop, upperCards, keepChoice, ownCard, pickCard, blankFirst, turnReach, spotNeed, blankCost, inkCost, quietX, boxesOf, firstBox, setDecor, fadeIn, fadeOut, settleIn, SETTLE_IN, frameHtml, frameEl, setFrame, imgHtml, wearFrame, glowHtml, steadyGlowHtml, rise, puff, breath, breather, LOOKS, heldUmbrella, umbrellaGrip, inHand, actorAt, onActor, shown, arcFrames, actorNamed, follow, cardPass, hopOut, cast, castPass, flyby, ARC, clearPath, dropOnCards, paint, lazyArt, fr, tint, snowdrops, blank, stamp, dots, mirror, padTo, grid, out, px, hl, pen, shadesOn, snowTop, PAL, UMBRELLA, UMBRELLA_FOLD, sharedArt, FIREFLY, FIREFLY_LAMP, FIREFLY_PAL };

// ==== core/75-settings.js ====
// ---------------------------------------------------------------- settings
// The card's options as settings (docs/DECISIONS.md, "Options and developer
// switches"): each has a version in this table. A release that
// changes what a setting means bumps its version here and gives it a
// default; a value stored under another version then has no effect (the
// default applies) until somebody saves in the editor, which drops it.
// Nothing is converted and an old meaning is never read; other settings are
// untouched. The three parts of `shows` are three settings.
// Version 2 of the sky's three strengths (0.2.8, decided 5 December 2026):
// whole percents (SKY_PERCENT); a decimal of version 1 is not read.
// The stored side: `versions: { <setting>: n }` in the card's YAML, only for
// a setting whose version is above 1 (no entry means 1).
const SETTINGS = Object.freeze({
  entity: 1, sun: 1, sky: 1, intensity: 2, feels_like: 1, band_strength: 2, phase_strength: 2, bands: 1,
  seasonal: 1, "shows.cultures": 1, "shows.holidays": 1, "shows.everyday": 1,
  breaks: 1, play_minutes: 1, break_minutes: 1, puddles: 1, seasonal_preview: 1, preview: 1,
});
// The options' defaults (setConfig fills them in; the editor leaves them out).
const CONFIG_DEFAULTS = Object.freeze({ sun: "sun.sun", sky: true, intensity: 100, feels_like: true, band_strength: 100, phase_strength: 100, seasonal: true, breaks: false, play_minutes: 1, break_minutes: 3 });
// The sky's three strengths: whole percents from lowest to highest (100 is
// the sky as drawn). The card turns them into its factors (percent / 100).
const SKY_PERCENT = Object.freeze({ intensity: Object.freeze([30, 150]), band_strength: Object.freeze([50, 160]), phase_strength: Object.freeze([30, 150]) });
// The three parts of `shows`, each a setting of its own ("shows.<part>").
const SHOWS_PARTS = Object.freeze(["cultures", "holidays", "everyday"]);
// The version a stored setting was chosen under: its `versions` entry, else
// 1; NaN for an entry that is not a whole number of 1 or more (it matches
// no version, so the value has no effect).
function storedVersion(cfg, name) {
  const v = hasOwn(cfg && cfg.versions, name) ? cfg.versions[name] : 1;
  return Number.isInteger(v) && v >= 1 ? v : NaN;
}
// The setting an id of the old `seasons:` belongs to: shows.everyday for an
// everyday show, else shows.holidays (also for an id this build does not
// know; an old id is its new show's). `seasons:` was written only under
// version 1 of both.
const seasonsSetting = (id) => {
  const s = showById(id);
  return s && isEveryday(s) ? "shows.everyday" : "shows.holidays";
};
// The stored configuration with every value whose recorded version is not
// the installed one taken out → { config (a copy; `versions` is kept as
// it is), reset: the names of the settings taken out, sorted }. table: the
// installed versions (the tests pass a bumped one). Never throws; anything
// that is not a map reads as {}.
function settingsGate(raw, table = SETTINGS) {
  const cfg = isPlainMap(raw) ? raw : {}, out = { ...cfg }, reset = new Set();
  const stale = (name) => hasOwn(table, name) && storedVersion(cfg, name) !== table[name];
  for (const k of Object.keys(cfg)) if (k !== "shows" && k !== "seasons" && stale(k)) { delete out[k]; reset.add(k); }
  if (isPlainMap(cfg.shows)) {
    const sh = { ...cfg.shows };
    for (const p of SHOWS_PARTS) if (hasOwn(sh, p) && stale(`shows.${p}`)) { delete sh[p]; reset.add(`shows.${p}`); }
    out.shows = sh;
  }
  if (isPlainMap(cfg.seasons)) {
    const keep = {};
    for (const [id, v] of Object.entries(cfg.seasons)) {
      const name = seasonsSetting(id);
      if (hasOwn(table, name) && table[name] !== 1) reset.add(name);
      else keep[id] = v;
    }
    out.seasons = keep;
  }
  return { config: out, reset: [...reset].sort() };
}
// The `versions` map to store with a configuration: an entry for each
// setting it holds whose installed version is above 1, sorted; null when
// there is none (the key is left out).
function versionsFor(cfg, table = SETTINGS) {
  const c = isPlainMap(cfg) ? cfg : {}, names = [];
  for (const k of Object.keys(c)) if (k !== "shows" && k !== "versions" && hasOwn(table, k)) names.push(k);
  if (isPlainMap(c.shows)) for (const p of SHOWS_PARTS) if (hasOwn(c.shows, p)) names.push(`shows.${p}`);
  const m = {};
  for (const n of names.sort()) if (table[n] > 1) m[n] = table[n];
  return Object.keys(m).length ? m : null;
}
// A whole number from lo to hi: a number (or a numeric text) rounded, then
// limited; anything else is def. Never throws (docs/DECISIONS.md, "Options
// and developer switches", "Numbers are whole": every number field holds a
// whole number from 1 to 99).
function wholeIn(v, def, lo = 1, hi = 99) {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : def;
}
// The temperature bands' upper bounds in °C: whole numbers, limited to
// BAND_RANGE (a bound may be 0 or below, so not 1 to 99); a key that is not
// a band, or a value that is not a number, is left out (its default applies).
const BAND_KEYS = Object.freeze(["freezing", "cold", "cool", "mild", "warm"]);
const BAND_RANGE = Object.freeze([-60, 60]);
function bandsOf(v) {
  if (!isPlainMap(v)) return undefined;
  const out = {};
  for (const k of BAND_KEYS) if (hasOwn(v, k)) { const n = wholeIn(v[k], null, ...BAND_RANGE); if (n !== null) out[k] = n; }
  return out;
}
// The options a card plays by: the stored configuration gated by version
// (settingsGate), the defaults filled in, and the numbers checked again
// (whole minutes 1 to 99, whole-degree bands, the sky's three strengths
// whole percents in SKY_PERCENT). `breaks` is on only when it is true;
// `sky` is off only when it is false (docs/DECISIONS.md, "Shows without the
// sky"). Never throws on a value; the shape of `shows` is checked by setConfig.
function cardSettings(raw, table = SETTINGS) {
  const c = { ...CONFIG_DEFAULTS, ...settingsGate(raw, table).config };
  c.breaks = c.breaks === true;
  c.sky = c.sky !== false;
  c.play_minutes = wholeIn(c.play_minutes, CONFIG_DEFAULTS.play_minutes);
  c.break_minutes = wholeIn(c.break_minutes, CONFIG_DEFAULTS.break_minutes);
  for (const k of Object.keys(SKY_PERCENT)) c[k] = wholeIn(c[k], CONFIG_DEFAULTS[k], ...SKY_PERCENT[k]);
  if (c.bands !== undefined) { const b = bandsOf(c.bands); if (b) c.bands = b; else delete c.bands; }
  return c;
}
// ---------------------------------------------------------------- the sky on or off
// Is the sky on for card o (docs/DECISIONS.md, "Shows without the sky")?
// A preview's `sky` (the address token sky:0 or sky:1, sf_sky, setPreview(),
// YAML `preview:`) wins over the option, as `puddles` does: false, 0, "0"
// or "false" turn it off, true, 1, "1" or "true" on; anything else leaves
// the option. The option `sky` is off only when it is false. Never throws.
function skyOn(o) {
  try {
    const v = (o && typeof o._overrides === "function" && o._overrides()) || {};
    if (v.sky === false || v.sky === 0 || v.sky === "0" || v.sky === "false") return false;
    if (v.sky === true || v.sky === 1 || v.sky === "1" || v.sky === "true") return true;
    return !(o && o._config && o._config.sky === false);
  } catch (e) {
    return true;
  }
}

// ==== core/77-dashboard.js ====
// ---------------------------------------------------------------- the dashboard's configuration
// Read only. The cards and their editors never save the dashboard: an
// editor reports only its own card's config to Home Assistant's dialog
// (config-changed), and Home Assistant saves it when the user presses Save
// (docs/DECISIONS.md, "Why no extra requests"). What is read here: where the
// Skyfolk card sits (the "what's on today" card's editor points to it) and
// how the dashboard is kept (its mode). Nothing is requested.
//
// A path is a list of keys from the dashboard's config down to a card:
// ["views", 0, "sections", 1, "cards", 2] (in a stack: ..., "cards", 0).

// The card types of the background card of this build, and of the today card.
const BACKGROUND_TYPES = Object.freeze([`custom:${NAMES.tag}`, ...(NAMES.alias ? [`custom:${NAMES.alias}`] : [])]);
const TODAY_TYPE = `custom:${NAMES.todayTag}`;
const isBackgroundCard = (c) => isPlainMap(c) && BACKGROUND_TYPES.includes(c.type);
const isTodayCard = (c) => isPlainMap(c) && c.type === TODAY_TYPE;
// Home Assistant's own keys on a card entry, which are not Skyfolk settings
// ("Reset all" keeps them: where the card sits and when it shows).
const HA_CARD_KEYS = Object.freeze(["type", "grid_options", "layout_options", "view_layout", "visibility"]);

// Every card of a view with its path, in page order: any map with a `type`
// below the view, found by walking every map and list under it (the view's
// cards, each section's cards, stacks and grids, a conditional card's card,
// and the containers other cards bring: tabs, pop-ups, expanders), at most
// VIEW_WALK.depth levels down and VIEW_WALK.nodes maps and lists per view.
// The walk does not go into a Skyfolk or today card (their settings hold no
// cards), nor into a view or section made by a strategy (no cards of its
// own in the configuration).
const VIEW_WALK = { depth: 32, nodes: 5000 };
function viewCards(view, base) {
  const out = [];
  if (!isPlainMap(view) || view.strategy) return out;
  let nodes = 0;
  const walk = (v, p, depth) => {
    if (depth > VIEW_WALK.depth || ++nodes > VIEW_WALK.nodes) return;
    if (Array.isArray(v)) return v.forEach((x, i) => { if (x && typeof x === "object") walk(x, [...p, i], depth + 1); });
    if (!isPlainMap(v) || (depth && v.strategy)) return;
    const card = depth > 0 && typeof v.type === "string";
    if (card) out.push({ path: p, card: v });
    if (card && (isBackgroundCard(v) || isTodayCard(v))) return;
    for (const [k, x] of Object.entries(v)) if (x && typeof x === "object") walk(x, [...p, k], depth + 1);
  };
  walk(view, base, 0);
  return out;
}
// The views of a dashboard's config (none for a strategy dashboard).
const viewsOf = (dash) => (isPlainMap(dash) && !dash.strategy && Array.isArray(dash.views) ? dash.views : []);
// The Skyfolk card the today card's editor points to → { state, path, config,
// count, view: { index, title }, here }:
//   state "ok": path and config of the card; count: how many background
//     cards its view has; here: in the view shown now (else in another view,
//     the first that has one);
//   "strategy": the dashboard is made by a strategy (no cards to edit);
//   "none": no background card in any view.
// viewIndex: the view shown now (0 when not known). prefer: the raw config
// of the Skyfolk card drawing on the page: among several in the view, the
// one whose entry equals it, else the first.
function dashTarget(dash, viewIndex = 0, prefer = null) {
  if (isPlainMap(dash) && dash.strategy) return { state: "strategy" };
  const views = viewsOf(dash), here = Number.isInteger(viewIndex) && viewIndex >= 0 && viewIndex < views.length ? viewIndex : 0;
  const order = [here, ...views.map((v, i) => i).filter((i) => i !== here)];
  for (const i of order) {
    const found = viewCards(views[i], ["views", i]).filter((x) => isBackgroundCard(x.card));
    if (!found.length) continue;
    const same = prefer ? found.find((x) => JSON.stringify(x.card) === JSON.stringify(prefer)) : null;
    const t = same || found[0], v = views[i];
    return { state: "ok", path: t.path, config: t.card, count: found.length, index: found.indexOf(t), here: i === here, view: { index: i, title: (isPlainMap(v) && (v.title || v.path)) || String(i + 1) } };
  }
  return { state: "none" };
}
// The view shown now: the address's last part as a view's path or number
// (as Home Assistant reads it), else 0.
function viewFromUrl(dash, pathname = (typeof location !== "undefined" && location.pathname) || "") {
  const last = decodeURIComponent(String(pathname).split("/").filter(Boolean).slice(1).pop() || "");
  const views = viewsOf(dash), byPath = views.findIndex((v) => isPlainMap(v) && v.path === last);
  if (byPath >= 0) return byPath;
  return /^\d+$/.test(last) && Number(last) < views.length ? Number(last) : 0;
}
// The settings of a Skyfolk card back to their defaults: only `type` and
// Home Assistant's own keys stay (HA_CARD_KEYS).
const resetSettings = (cfg) => Object.fromEntries(Object.entries(isPlainMap(cfg) ? cfg : {}).filter(([k]) => HA_CARD_KEYS.includes(k)));

// ---- where the page keeps the dashboard
// Home Assistant's dashboard object (Lovelace: its config and its mode)
// above an element on the page, and the view it is in → { lovelace, view }
// or null. The outermost one wins (the dashboard panel's own, which Home
// Assistant replaces on every save); a card in the edit dialog's preview has none.
function lovelaceOf(el) {
  let best = null, view = null;
  for (const n of ancestors(el)) {
    const l = n && n.lovelace;
    if (l && typeof l === "object" && isPlainMap(l.config) && typeof l.mode === "string") best = l;
    if (view == null && n.localName === "hui-view" && Number.isInteger(n.index)) view = n.index;
  }
  return best ? { lovelace: best, view } : null;
}
// The dashboard of the page, found from a today card or a Skyfolk card on it.
function pageLovelace() {
  for (const set of [SkyfolkTodayCard._live, SkyfolkCard._live]) for (const c of set) {
    const l = lovelaceOf(c);
    if (l) return l;
  }
  return null;
}
// Can this dashboard's cards be edited in Home Assistant's dialog? → null,
// or why not: "yaml" (a YAML-mode dashboard), "generated" (made by Home
// Assistant until somebody takes control), "strategy" (made by a strategy).
function dashReadOnly(lovelace) {
  if (!lovelace) return null;
  if (lovelace.mode === "yaml") return "yaml";
  if (lovelace.mode === "generated") return "generated";
  if ((isPlainMap(lovelace.rawConfig) && lovelace.rawConfig.strategy) || (isPlainMap(lovelace.config) && lovelace.config.strategy)) return "strategy";
  return null;
}

// ==== core/78-view-background.js ====
// ---------------------------------------------------------------- the view's own background
// A background of the view's own (docs/DECISIONS.md, "The sky"): Home
// Assistant draws it in hui-view-background, over the sky, and the card
// never overrides it. The card and the editor only read it: the card
// pauses the sky while it covers it (VIEW_COVER), the editor says so. Nothing
// is written to the page or to the view.
//
// How Home Assistant paints it (hui-view-background.ts, 2026.12): the
// view's `background` (else the dashboard's) becomes the element's inline
// --view-background: a CSS value as written, or, for the map its view
// settings write ({ image, opacity, size, … }), the image (a text, or
// { media_content_id }, painted once resolved); none otherwise. Its inline
// --view-background-opacity is `${opacity}%` only for a map with an image
// and an opacity that is not 0 or empty; unset, the image is painted at
// full opacity (an opacity of 0 included). A theme's background is not
// the view's: the card makes --lovelace-background and
// --ha-panel-background transparent.
//
// It covers the sky only when it paints the whole view, opaque, at full
// opacity; anything else leaves the sky showing (or may), and nothing is
// paused. Read without layout: only the configuration and the inline
// variables Home Assistant writes.
//  - The map of the view's settings: an image with size cover (Home
//    Assistant's default when unset), or repeated (repeat: repeat). Fit
//    view (contain) or Original (auto) not repeated (no-repeat, the
//    default) leave the rest of the view empty.
//  - A CSS value written as the view's background, and the page's
//    --view-background (where Home Assistant writes the map as
//    `${alignment} / ${size} ${repeat} url('…')`): read as the background
//    shorthand. A layer covers with an image (url(), image-set() or an
//    opaque gradient) sized cover or repeated (the shorthand's own
//    default, repeat, included), or a gradient at its default size, or an
//    opaque colour. Not: a CSS variable anywhere (var(…): not resolved
//    here), a colour or gradient stop with alpha below 1 (rgba, hsla,
//    `/ a`, #RGBA, #RRGGBBAA, transparent), currentcolor, color-mix() and
//    other functions, words that are not CSS (an address: Home Assistant's
//    media text, which paints nothing).
//  - The opacity: unset, 0 or at least 100.
const NO_PAINT = ["", "none", "transparent", "currentcolor", "initial", "unset", "inherit", "revert", "revert-layer"];
const BG_WORDS = {
  pos: ["top", "bottom", "left", "right", "center"],
  size: ["cover", "contain", "auto"],
  repeat: ["repeat", "no-repeat", "repeat-x", "repeat-y", "space", "round"],
  other: ["scroll", "fixed", "local", "border-box", "padding-box", "content-box", "text"],
};
const BG_IMAGE = /^(url|image-set|-webkit-image-set)\(/;
const BG_GRADIENT = /^(repeating-)?(linear|radial|conic)-gradient\(/;
const BG_COLOUR_FN = /^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(/;
// A CSS value split at the top level: by commas into layers, each into
// words (a function call, a quoted text and "/" each one word).
function bgSplit(s, comma) {
  const out = [[]];
  let w = "", depth = 0, q = "";
  const end = () => { if (w) out[out.length - 1].push(w); w = ""; };
  for (const c of s) {
    if (q) { w += c; if (c === q) q = ""; continue; }
    if (c === "\"" || c === "'") { q = c; w += c; continue; }
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (depth > 0 || c === "(" || c === ")") { w += c; continue; }
    if (c === "," && comma) { end(); out.push([]); continue; }
    if (/\s/.test(c)) { end(); continue; }
    if (c === "/") { end(); out[out.length - 1].push("/"); continue; }
    w += c;
  }
  end();
  return out;
}
const fnBody = (w) => w.slice(w.indexOf("(") + 1, w.lastIndexOf(")"));
// An alpha as written ("0.5", "50%", "none"): at least 1? No alpha: yes.
function alphaFull(a) {
  if (a == null) return true;
  const n = parseFloat(a);
  return Number.isFinite(n) && (a.endsWith("%") ? n / 100 : n) >= 1;
}
// A colour that paints opaque: true; one with alpha below 1, or not a
// colour: false. Named colours are taken as opaque.
function bgColourOpaque(w) {
  if (/^#[0-9a-f]+$/.test(w)) {
    const h = w.slice(1);
    return h.length === 3 || h.length === 6 || (h.length === 4 && h[3] === "f") || (h.length === 8 && h.slice(6) === "ff");
  }
  if (BG_COLOUR_FN.test(w)) {
    const [layer] = bgSplit(fnBody(w), false), slash = layer.indexOf("/");
    if (slash >= 0) return alphaFull(layer[slash + 1]);
    const parts = fnBody(w).split(",");
    return alphaFull(parts.length === 4 ? parts[3].trim() : null);
  }
  return /^[a-z]+$/.test(w) && !NO_PAINT.includes(w) && !Object.values(BG_WORDS).some((l) => l.includes(w));
}
// A gradient with no stop below full alpha.
function bgGradientOpaque(w) {
  return bgSplit(fnBody(w), true).every((stop) => stop.every((x) => !(BG_COLOUR_FN.test(x) || x.startsWith("#") || NO_PAINT.includes(x)) || bgColourOpaque(x)));
}
// One layer of the shorthand: does it cover the view?
function bgLayerCovers(words) {
  let image = null, colour = false, size = [], repeat = [], afterSlash = false;
  for (const w of words) {
    if (w === "/") { afterSlash = true; continue; }
    const sized = afterSlash && (BG_WORDS.size.includes(w) || /^-?[\d.]+(%|[a-z]+)?$/.test(w));
    if (sized) { size.push(w); continue; }
    afterSlash = false;
    if (BG_IMAGE.test(w)) image = "image";
    else if (BG_GRADIENT.test(w)) { if (!bgGradientOpaque(w)) return false; image = "gradient"; }
    else if (BG_WORDS.repeat.includes(w)) repeat.push(w);
    else if (BG_WORDS.pos.includes(w) || BG_WORDS.other.includes(w) || /^-?[\d.]+(%|[a-z]+)?$/.test(w) || w === "none") continue;
    else if (bgColourOpaque(w)) colour = true;
    else return false; // not a word of the background shorthand, or a colour that is not opaque
  }
  if (colour) return true;
  if (!image) return false;
  const sz = size.join(" ");
  const full = sz === "cover" || (image === "gradient" && ["", "auto", "auto auto", "100%", "100% 100%"].includes(sz));
  const tiled = !repeat.length || repeat.every((r) => r === "repeat" || r === "round");
  return full || tiled;
}
// A CSS background value: does it cover the view?
function bgTextCovers(v) {
  if (typeof v !== "string") return false;
  const s = v.trim().toLowerCase();
  if (NO_PAINT.includes(s) || s.includes("var(") || s.startsWith("/") || /:\/\//.test(s.replace(/url\([^)]*\)|"[^"]*"|'[^']*'/g, ""))) return false;
  return bgSplit(s, true).some((layer) => layer.length > 0 && bgLayerCovers(layer));
}
const bgPaints = (v) => typeof v === "string" && !NO_PAINT.includes(v.trim().toLowerCase());
// An opacity as the page gives it ("50%", or a number from 0 to 1): at
// least 100%? Unset or unreadable (Home Assistant's CSS then falls back to
// full opacity): yes.
function fullOpacity(v) {
  const s = String(v == null ? "" : v).trim(), n = parseFloat(s);
  return !Number.isFinite(n) || (s.endsWith("%") ? n : n * 100) >= 100;
}
// From the view's configuration: does its background cover the sky?
function viewHasBackground(view) {
  const b = isPlainMap(view) ? view.background : null;
  if (typeof b === "string") return bgTextCovers(b);
  if (!isPlainMap(b)) return false;
  if (!(bgPaints(b.image) || (isPlainMap(b.image) && bgPaints(b.image.media_content_id)))) return false;
  const size = String(b.size || "cover").trim().toLowerCase(), repeat = String(b.repeat || "no-repeat").trim().toLowerCase();
  if (size !== "cover" && repeat !== "repeat") return false;
  return !b.opacity || fullOpacity(`${b.opacity}%`);
}
// From the page: does this hui-view-background cover the sky (its inline
// --view-background covers, at full opacity)?
function bgCovers(el) {
  const st = el && el.style;
  if (!st || typeof st.getPropertyValue !== "function") return false;
  return bgTextCovers(st.getPropertyValue(VIEW_BG.prop)) && fullOpacity(st.getPropertyValue(VIEW_BG.opacity));
}
// Where the page's view background is: the shadow root of hui-root above a
// Skyfolk or today card on the dashboard (cards: those on the page), else
// home-assistant-main's (never the edit dialog's), else null.
function viewBgRoot(cards = []) {
  for (const c of cards) {
    if (!lovelaceOf(c)) continue; // the dialog's preview has no dashboard above it
    const root = ancestors(c).find((n) => n.localName === "hui-root" && n.shadowRoot);
    if (root) return root.shadowRoot;
  }
  const ha = typeof document !== "undefined" && typeof document.querySelector === "function" && document.querySelector("home-assistant");
  const main = ha && ha.shadowRoot && ha.shadowRoot.querySelector("home-assistant-main");
  return (main && main.shadowRoot) || null;
}
// The first view background under root, through the shadow roots (at most
// VIEW_BG.nodes elements looked at; hui-root holds it in its own shadow
// root, so it is found among the first), or null.
const VIEW_BG = { tag: "hui-view-background", prop: "--view-background", opacity: "--view-background-opacity", nodes: 5000 };
function viewBgEl(root) {
  const roots = root ? [root] : [];
  let n = 0;
  while (roots.length) {
    const r = roots.pop();
    if (!r || typeof r.querySelectorAll !== "function") continue;
    for (const el of r.querySelectorAll("*")) {
      if (++n > VIEW_BG.nodes) return null;
      if (el.shadowRoot) roots.push(el.shadowRoot);
      if (el.localName === VIEW_BG.tag) return el;
    }
  }
  return null;
}
// Does the view background under root cover the sky?
const pageViewBackground = (root) => bgCovers(viewBgEl(root));

// The sky paused while the view's background covers it (docs/DECISIONS.md,
// "The sky"), as a hidden tab pauses it: the layer is not drawn (display:
// none, so its animations and the storm's lightning stop), and the top
// bar's and the headings' colours are the theme's own; the shows, the
// decorations and the weather strip carry on. The card looks for the
// hui-view-background once, when a card starts drawing and when the
// address changes (another view), then watches its inline style (a
// MutationObserver on that one attribute: a view switch, the view's
// settings saved, an image resolved, each reach it); the hass updates only
// check, at no cost, that the watched element is still on the page, and
// look again (at most every REFIND_MS) when it is not. Read only. (The
// address changing: urlPreviewChanged, card/20-card.js.)
const VIEW_COVER = {
  on: false, // the sky is paused
  el: null, // the hui-view-background watched
  mo: null,
  t: 0, // when it was last looked for
  timer: 0,
  REFIND_MS: 2000,
  // Look again soon (several cards starting together look once).
  soon() {
    if (this.timer) return;
    this.timer = setTimeout(() => { this.timer = 0; this.find(); }, 0);
  },
  find() {
    this.t = Date.now();
    const live = [...SkyfolkCard._live];
    const el = live.length ? viewBgEl(viewBgRoot(live)) : null;
    if (el !== this.el) {
      if (this.mo) this.mo.disconnect();
      this.el = el;
      if (el && typeof MutationObserver === "function") {
        this.mo = this.mo || new MutationObserver(() => this.check());
        this.mo.observe(el, { attributes: true, attributeFilter: ["style"] });
      }
    }
    this.check();
  },
  check() {
    this.set(!!(this.el && this.el.isConnected && SkyfolkCard._live.size && bgCovers(this.el)));
  },
  // On every hass update: the watched element gone from the page (the
  // dashboard drawn again) → look again.
  touch() {
    if (this.el && !this.el.isConnected && Date.now() - this.t >= this.REFIND_MS) this.find();
  },
  set(on) {
    if (on === this.on) return;
    this.on = on;
    SkyfolkCard._cover();
  },
  // No card left drawing: nothing watched, nothing paused.
  stop() {
    clearTimeout(this.timer);
    this.timer = 0;
    if (this.mo) this.mo.disconnect();
    this.el = null;
    this.set(false);
  },
};

// ==== core/80-seasons.js ====
// ---------------------------------------------------------------- season registry
// Every season file calls defineSeason({...}) once (dev/SEASONS.md has the
// full contract). Fields:
//   id          "craciun-ro" (= the file name; lowercase, digits, hyphens; never an old id of SHOW_ALIASES)
//   name        "Crăciun" (for people: self-test, docs)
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
//   cultures    a holiday's calendars, ["romania"]: a card that follows its
//               group in one of them (shows.cultures, else the home's
//               calendar, defaultCultures: the whole calendar, or its
//               national or regional half)
//               switches it on unless it says otherwise; a key of CULTURES.
//               Everyday shows have none
//   defaultOn   true or false: whether an everyday show (or a holiday that
//               names no culture) is on when the card says nothing of it; a
//               holiday that names cultures may not set it false
//   region      where a holiday is kept, for people (the editor's tags; it
//               plays no part in the overlap rule): "nationwide", or the
//               regions by name, broadest first ("Muntenia" or ["Muntenia",
//               "Dobrogea"]); kept as a list. It also gives the holiday's
//               kind (holidayKind): "nationwide" is national, a region is
//               regional; a region itself is never selected or stored. An
//               everyday show has none.
//   since       the release the show first shipped in, "0.2.6" (a build
//               fact: the build asks for it in every show file; the editor
//               tags a show "New in <version>" while that release is
//               installed, newIn)
//   snowCaps    caps on every card while it snows; default true for every
//               show. They follow the weather, never the calendar: a show
//               may set false only when its own scene covers the card tops
//               (docs/DECISIONS.md, "Snow caps follow the weather")
//   play        async (run, ctx) → one sequence; the scheduler repeats it
//   art         { name: { frames, scale, ring, pal } } (sprite data, checked by the tests)
//   selftest    what the live self-test looks for (see the self-test file)
//   internals   anything the season's own unit tests need (not an API)
// An entry (docs/DECISIONS.md, "Entries"; src/entries/<id>.json) is a
// holiday of its own that plays another show's code: a dated season with
//   show        the id of the show whose code it plays
//   variant     a short text that show reads (ctx.variant), or none
// and the facts of its own (id, name, date, parts, cultures, region, since).
// It is known from its facts only; when its show's file defines the show,
// the entry is filled in with the show's code (fillEntries).
// There is no priority field (makeSeason rejects one): overlaps follow the
// overlap rule in 30-calendar.js (better).
const SEASONS = [];
// ---- old ids (docs/DECISIONS.md, "A holiday's id is its own name plus its
// country's code"): the 26 Romanian holidays shipped before 0.3.0 under ids
// without the country's code; 0.3.0 gave them the -ro form. An old id is read
// as its new one wherever an id comes from outside: the card's seasons: and
// shows.holidays / shows.everyday (seasonOn; the editor shows it ticked and
// writes the new id on Save, showsCanonical), sf_preview and sf_season
// (parseUrlPreview), seasonal_preview and playSeasonal (seasonFor), the
// loader (it loads the new id's file), the self-test (sf_season) and the
// test hook. One table, here only; an id in it is never a show's own.
const SHOW_ALIASES = Object.freeze({
  "anul-nou": "anul-nou-ro", armindeni: "armindeni-ro", boboteaza: "boboteaza-ro", caloianul: "caloianul-ro",
  christmas: "craciun-ro", cucii: "cucii-ro", dragobete: "dragobete-ro", florii: "florii-ro", ignat: "ignat-ro",
  "junii-brasovului": "junii-brasovului-ro", lazarelul: "lazarelul-ro", martisor: "martisor-ro", maslenita: "maslenita-ro",
  "mos-nicolae": "mos-nicolae-ro", "opt-martie": "opt-martie-ro", paparuda: "paparuda-ro", paste: "paste-ro",
  rusalii: "rusalii-ro", "sambra-oilor": "sambra-oilor-ro", sanziene: "sanziene-ro", "sf-andrei": "sf-andrei-ro",
  "sf-ilie": "sf-ilie-ro", "sf-maria": "sf-maria-ro", tanjaua: "tanjaua-ro", "unu-iunie": "unu-iunie-ro",
  "ziua-nationala": "ziua-nationala-ro",
});
// A show id as given (any value) → the id it names now: the new id for an
// old one, anything else as it is.
const showId = (id) => (typeof id === "string" && Object.prototype.hasOwnProperty.call(SHOW_ALIASES, id) ? SHOW_ALIASES[id] : id);
// The ids a show may be named by in a config, its own first: ["craciun-ro",
// "christmas"].
const showIds = (id) => [id, ...Object.keys(SHOW_ALIASES).filter((k) => SHOW_ALIASES[k] === id)];
const PARTS = ["lead", "day", "after"];
const WHEN_KEYS = ["family", "condition", "band", "phase", "phaseBy"];
// A key a context may leave out, and what that means (a test's context).
const WHEN_DEFAULT = { phaseBy: "sun" };
// The card's phases of the day (SF.PHASES; here too for the build's facts sandbox).
const DAY_PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
// A release as a show's `since` names it: "0.2.6" (no pre-release part).
const RELEASE_RE = /^\d+\.\d+\.\d+$/;
// The release of a version: "0.2.8-beta.1" → "0.2.8".
const releaseOf = (v) => String(v).split(/[-+]/)[0];
// "New in <release>": the show's `since` while that release is installed
// (version: the installed one, VERSION; a pre-release counts as its
// release), else null. Nothing is stored about what the user has seen.
const newIn = (s, version = VERSION) => (s && s.since && s.since === releaseOf(version) ? s.since : null);
// The season object with its defaults filled in (not registered).
function makeSeason(spec) {
  const s = { defaultOn: true, ...spec };
  if (!/^[a-z][a-z0-9-]*$/.test(String(s.id))) throw new Error(`${NAMES.log}: bad season id ${s.id}`);
  if (showId(s.id) !== s.id) throw new Error(`${NAMES.log}: season id ${s.id} is the old id of ${showId(s.id)} (SHOW_ALIASES): pick another`);
  if ("priority" in s) throw new Error(`${NAMES.log}: season ${s.id} sets priority, which no longer exists: overlaps follow the overlap rule (dev/SEASONS.md); remove the field`);
  if (!s.weather && !(s.date && typeof s.date.occ === "function")) throw new Error(`${NAMES.log}: season ${s.id} needs a date rule (DATE.…) or a weather condition`);
  s.kind = s.weather ? "weather" : "date";
  if (s.cultures !== undefined) {
    if (s.kind === "weather") throw new Error(`${NAMES.log}: season ${s.id}: an everyday show belongs to no culture (cultures)`);
    if (!(Array.isArray(s.cultures) && s.cultures.length && s.cultures.every((c) => typeof c === "string" && /^[a-z][a-z0-9-]*$/.test(c)))) throw new Error(`${NAMES.log}: season ${s.id}: cultures: a list of calendar ids, e.g. ["romania"]`);
    if (spec.defaultOn === false) throw new Error(`${NAMES.log}: season ${s.id}: a holiday that names cultures is on wherever one of them is in force, so defaultOn: false would be ignored; remove defaultOn (or cultures)`);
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
  if (s.since !== undefined && !(typeof s.since === "string" && RELEASE_RE.test(s.since))) throw new Error(`${NAMES.log}: season ${s.id}: since: the release it first shipped in, as "0.2.6"`);
  if (s.aka !== undefined) s.aka = [].concat(s.aka); // checked by the build (dev/build.mjs, akaOf); the editor's search reads them (SHOW_AKA)
  if (s.show !== undefined && (s.kind !== "date" || typeof s.show !== "string" || s.show === s.id)) throw new Error(`${NAMES.log}: season ${s.id}: show: an entry is a dated holiday that names another show`);
  if (s.variant !== undefined && (!s.show || typeof s.variant !== "string")) throw new Error(`${NAMES.log}: season ${s.id}: variant: a text, on an entry only`);
  if (s.snowCaps === undefined) s.snowCaps = true;
  s.caps = (ctx) => !!s.snowCaps && ctx.family === "snow";
  return s;
}
// The calendar facts of a season: what the core knows of a show without its
// code (id, name, date rule as data, parts, default, snow caps, region,
// the release it first shipped in). A show's other names (`aka`) are not
// among them: only the editor's search reads them, so the build writes them
// into the editor file (SHOW_AKA).
// Plain JSON.
function factsOf(s) {
  const part = (p, days) => ({ ...(days ? { days: p.days } : {}), ...(p.phases ? { phases: [...p.phases] } : {}) });
  if (s.kind === "date" && !s.date.how) throw new Error(`${NAMES.log}: show ${s.id}: a show's date rule must be DATE.fixed, fixedMoved, orthodoxEaster, westernEaster, nthWeekday, weekdayOnOrAfter, weekdaysBefore, hebrew, lunarNewYear, midAutumn, diwali or islamic (the core keeps it as data)`);
  if (s.kind === "weather" && !s.when) throw new Error(`${NAMES.log}: show ${s.id}: a show's weather condition must be data, e.g. weather: { family: "snow" } (the core keeps it)`);
  if (typeof s.defaultOn !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: defaultOn must be true or false`);
  if (typeof s.snowCaps !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: snowCaps must be true or false`);
  for (const c of s.cultures || []) if (!Object.prototype.hasOwnProperty.call(CULTURES, c)) throw new Error(`${NAMES.log}: show ${s.id}: unknown culture ${c} (CULTURES in core/80-seasons.js lists them)`);
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: JSON.parse(JSON.stringify(s.when)) }),
    ...(s.cultures ? { cultures: [...s.cultures] } : {}),
    parts: { lead: part(s.parts.lead, true), day: part(s.parts.day), after: part(s.parts.after, true) },
    defaultOn: s.defaultOn, snowCaps: s.snowCaps, ...(s.region ? { region: [...s.region] } : {}), ...(s.since ? { since: s.since } : {}),
    ...(s.show ? { show: s.show } : {}), ...(s.show && s.variant !== undefined ? { variant: s.variant } : {}),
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
  fillEntries(out);
  return out;
}
// The fields of a season that are its facts (an entry keeps its own).
const FACT_FIELDS = ["id", "name", "date", "weather", "when", "kind", "cultures", "parts", "defaultOn", "snowCaps", "caps", "region", "since", "aka", "show", "variant", "loaded"];
// Every entry of show s takes the show's code (play, art, selftest,
// internals and anything else that is not a fact) and is loaded. Its
// painted art stays the show's (LOADER.release).
function fillEntries(s) {
  for (const e of SEASONS) if (e.show === s.id && e !== s) {
    for (const [k, v] of Object.entries(s)) if (!FACT_FIELDS.includes(k)) e[k] = v;
    e.loaded = true;
  }
}
// The calendar facts the core carries itself, in file order: those of the
// everyday shows (they belong to no calendar) and of any holiday that names
// none (test-only seasons). The build (dev/build.mjs) writes them here from
// each show's own defineSeason. Every holiday of a calendar has its facts in
// that calendar's file instead (skyfolk-calendar-<calendar>.js, NAMES.calendarFile),
// which the core loads when it needs them (CALENDARS, core/85-loader.js;
// docs/DECISIONS.md, "Show files") and adds with addFacts. The one-file
// build for dev/preview.html (dev/build.mjs --single) writes every show's
// facts here instead and sets CALENDARS_INLINE: it has no calendar files,
// and asks for none. EMPTY_CALENDARS, written by the build too: the
// calendars of CULTURES' list with no holiday in this build (withHolidays).
const SHOW_FACTS = [
  {"id":"fireflies","name":"Fireflies","weather":{"condition":["clear-night","sunny","partlycloudy"],"band":["mild","warm","hot"],"phase":["night"],"phaseBy":["sun"]},"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"since":"0.2.1"},
  {"id":"snowman","name":"Snowman","weather":{"family":["snow"]},"parts":{"lead":{"days":0},"day":{},"after":{"days":0}},"defaultOn":true,"snowCaps":true,"since":"0.1.0"},
];
const CALENDARS_INLINE = false;
const EMPTY_CALENDARS = [];
// Add calendar facts (a calendar file's list) to SEASONS: a show already
// known (a holiday in two calendars, whose facts are in both files, or a
// show whose code came first) is kept as it is, so it is known and plays
// once. SEASONS is kept in one order whatever order the files arrive in:
// the shows by id, then the entries (they name another show) by id.
// All or nothing: every fact is read first, and a list that is not one, or
// a fact that cannot be read, throws with SEASONS untouched.
// → how many were added.
function addFacts(list) {
  if (!Array.isArray(list)) throw new Error("the calendar facts are not a list");
  const made = [];
  for (const f of list) {
    if (!f || typeof f !== "object" || typeof f.id !== "string" || !f.id) throw new Error("a calendar fact without an id");
    if (SEASONS.some((s) => s.id === f.id) || made.some((s) => s.id === f.id)) continue;
    made.push(fromFacts(f));
  }
  if (!made.length) return 0;
  SEASONS.push(...made);
  SEASONS.sort((a, b) => (a.show ? 1 : 0) - (b.show ? 1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return made.length;
}
addFacts(SHOW_FACTS);
// ---- which shows are on (docs/DECISIONS.md, "Choosing shows"; seasonOn)
// A switch on a group follows that group for good; a checkbox on a holiday
// is that one holiday only. Groups, two per country and nothing smaller:
// "<calendar>" (the whole country: its national and its regional holidays,
// now and later), "<calendar>/national" and "<calendar>/regional". Regions
// are not selected, stored or filtered by: `region` is a fact for people.
// A calendar with no holiday in this build is not there for anyone: not
// offered, not a home's calendar, no file. It appears with its
// first show (docs/DECISIONS.md, "An empty calendar is not offered").
const withHolidays = (m) => Object.freeze(Object.fromEntries(Object.entries(m).filter(([c]) => !EMPTY_CALENDARS.includes(c))));
// The calendars a show can name, with their names for people. Their order
// here is the order the stored shows.cultures is written in (groupsText).
const CULTURES = withHolidays({ romania: "Romania", france: "France", germany: "Germany", netherlands: "Netherlands", portugal: "Portugal", serbia: "Serbia", usa: "United States", uk: "United Kingdom" });
// The order people are offered the calendars in (the editor's "Add a
// calendar"; the README's calendar table follows it): every key of
// CULTURES, once.
const CALENDAR_ORDER = Object.freeze(["netherlands", "germany", "usa", "romania", "france", "portugal", "serbia", "uk"].filter((c) => !EMPTY_CALENDARS.includes(c)));
// The country (Home Assistant's hass.config.country, an ISO 3166 code) each
// calendar belongs to.
const CULTURE_COUNTRY = withHolidays({ romania: "RO", france: "FR", germany: "DE", netherlands: "NL", portugal: "PT", serbia: "RS", usa: "US", uk: "GB" });
// ---- the home's calendar (docs/DECISIONS.md, "Choosing shows")
// A card without shows.cultures follows the calendar of its home's country
// when Skyfolk has one, else no calendar (the everyday shows still play);
// one written under 0.3.0 follows Romania (culturesOf). The home's country
// is Home Assistant's hass.config.country; when that is not set (or not a
// country code), none. Every card, today card and editor hands each hass it
// gets to homeFrom, so the card, the today card, the editor and the
// self-test read the same default. One page has one home. Nothing is stored.
const HOME_COUNTRY = { code: "", known: false };
// An ISO 3166 code as Home Assistant gives it ("ro", " RO") → "RO", or "".
const countryCode = (v) => (typeof v === "string" && /^[A-Za-z]{2}$/.test(v.trim()) ? v.trim().toUpperCase() : "");
// Take the home's country from a hass (one without config changes nothing):
// its country, else none (and the home is known to have none).
function homeFrom(hass) {
  if (hass && hass.config && typeof hass.config === "object") {
    HOME_COUNTRY.code = countryCode(hass.config.country);
    HOME_COUNTRY.known = true;
  }
  return HOME_COUNTRY.code;
}
// The calendar of a country (code), or null.
const calendarOf = (code) => Object.keys(CULTURE_COUNTRY).find((k) => CULTURE_COUNTRY[k] === countryCode(code)) || null;
// The followed entries of a card without shows.cultures: the home's calendar, or none.
const defaultCultures = () => { const c = calendarOf(HOME_COUNTRY.code); return c ? [c] : []; };
// The home's country when Skyfolk has no calendar for it ("CD"); "ZZ" (no
// name: "this home") when a hass told the home has no country; else "" (a covered country, or no hass yet).
const uncoveredHome = () => (HOME_COUNTRY.code ? (calendarOf(HOME_COUNTRY.code) ? "" : HOME_COUNTRY.code) : HOME_COUNTRY.known ? "ZZ" : "");
// A country's name in a language (Intl.DisplayNames), or null when the
// browser cannot name it (ZZ is the code of an unknown region).
// A language tag the browser rejects counts as English.
function countryName(code, lang) {
  if (code === "ZZ") return null;
  for (const l of [lang || "en", "en"]) {
    try {
      const n = new Intl.DisplayNames([l, "en"], { type: "region", fallback: "none" }).of(code);
      return n && n !== code ? n : null;
    } catch (e) { /* a bad tag: try English; a bad code: none */ }
  }
  return null;
}
const isPlainMap = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const hasOwn = (m, k) => isPlainMap(m) && Object.prototype.hasOwnProperty.call(m, k);
// An everyday show (a weather moment; season objects and calendar facts alike).
const isEveryday = (s) => (s.kind ? s.kind === "weather" : !!s.weather);
// The two halves of a calendar.
const HALVES = Object.freeze(["national", "regional"]);
// National or regional: one fact per holiday, the same in every calendar it
// belongs to. Today it is read from `region`: "nationwide" (or none) is
// national, any region regional. null for an everyday show.
const holidayKind = (s) => (isEveryday(s) ? null : !s.region || [].concat(s.region).includes("nationwide") ? "national" : "regional");
// One entry of shows.cultures → { calendar, halves }, or null for anything
// that is not a group (ignored by the card, kept by the editor).
function parseGroup(g) {
  const m = typeof g === "string" ? /^([a-z][a-z0-9-]*)(?:\/(national|regional))?$/.exec(g) : null;
  return m ? { calendar: m[1], halves: m[2] ? [m[2]] : [...HALVES] } : null;
}
// The followed entries as they are stored: shows.cultures when it is a list
// (an empty list: none); else, for a card with hand entries (shows.holidays,
// shows.everyday or the old seasons:), Romania, which 0.3.0 followed then
// (legacyCard); else the home's calendar (defaultCultures).
function culturesOf(cfg) {
  const c = cfg && isPlainMap(cfg.shows) ? cfg.shows.cultures : null;
  return Array.isArray(c) ? c : legacyCard(cfg) ? ["romania"] : defaultCultures();
}
// A card without shows.cultures that names shows by hand (shows.holidays,
// shows.everyday or seasons: entries): written under 0.3.0, whose default
// was Romania (0.3.1's editor writes shows.cultures down on every change).
const legacyCard = (cfg) => !!cfg && [isPlainMap(cfg.shows) ? cfg.shows.holidays : null, isPlainMap(cfg.shows) ? cfg.shows.everyday : null, cfg.seasons].some((m) => isPlainMap(m) && Object.keys(m).length > 0);
// The groups followed by a list of entries, per calendar: { romania: {
// national: true, regional: true } } (a calendar this build does not know
// is kept; it contains no holiday).
function groupsOf(list) {
  const out = {};
  for (const g of list || []) {
    const p = parseGroup(g);
    if (!p) continue;
    const c = (out[p.calendar] = out[p.calendar] || { national: false, regional: false });
    for (const h of p.halves) c[h] = true;
  }
  return out;
}
// The groups a card follows (groupsOf its culturesOf).
const followedGroups = (cfg) => groupsOf(culturesOf(cfg));
// ---- which calendar files a card needs (CALENDARS, core/85-loader.js)
// The calendars a card follows, a group of them or both halves (culturesOf:
// its shows.cultures, a 0.3.0 card's Romania, else the home's calendar),
// those of this build only (a key of CULTURES), in CULTURES' order.
const calendarsOf = (cfg) => { const g = followedGroups(cfg); return Object.keys(CULTURES).filter((c) => !!g[c] && (g[c].national || g[c].regional)); };
// The show ids a card names that SEASONS does not know yet: a holiday ticked
// by hand (shows.holidays: true; an old seasons: entry that is not false),
// its seasonal_preview and the picks given (sf_preview, playSeasonal), each
// as its id ("craciun-ro:lead" → "craciun-ro"; an old id names its new
// show). The core cannot tell their calendar without the files, so every
// calendar file is loaded for them (CALENDARS.forCfg).
function unknownIds(cfg, picks = []) {
  const sh = cfg && isPlainMap(cfg.shows) ? cfg.shows : null, out = [];
  const named = [
    ...(sh && isPlainMap(sh.holidays) ? Object.keys(sh.holidays).filter((k) => sh.holidays[k] === true) : []),
    ...(cfg && isPlainMap(cfg.seasons) ? Object.keys(cfg.seasons).filter((k) => cfg.seasons[k] !== false) : []),
    ...(cfg && cfg.seasonal_preview ? [cfg.seasonal_preview] : []), ...picks,
  ];
  for (const x of named) {
    if (typeof x !== "string" || !x) continue;
    const id = showId(parsePick(x).id);
    if (!showById(id) && !out.includes(id)) out.push(id);
  }
  return out;
}
// Does a followed group contain holiday s? (groups: as groupsOf gives them)
// A holiday in two calendars is in a group of either.
const groupHas = (groups, s) => !isEveryday(s) && !!s.cultures && s.cultures.some((c) => !!groups[c] && groups[c][holidayKind(s)]);
// Is a show on when the card names it nowhere? A holiday with calendars:
// when a followed group contains it (cultures: the followed entries, as
// culturesOf gives them); an everyday show (always followed) or a holiday
// that names no calendar: its defaultOn.
const preselected = (s, cultures) => (!isEveryday(s) && s.cultures ? groupHas(groupsOf(cultures), s) : s.defaultOn !== false);
// Is a show switched on for this card? The one rule, in this order:
// shows.holidays (shows.everyday for an everyday show) names it: that
// value; the old seasons: names it: anything but false is on (an old id,
// SHOW_ALIASES, counts as its show's, the show's own id first); a followed
// group contains it (an everyday show: its default): on; else off.
// (seasonal: false is the scheduler's.) cfg: the configuration as the card
// plays it, gated by settings version (settingsGate: card._config is).
function seasonOn(s, cfg) {
  const sh = cfg && isPlainMap(cfg.shows) ? cfg.shows : null, m = sh && sh[isEveryday(s) ? "everyday" : "holidays"];
  const ids = showIds(s.id), on = ids.find((id) => hasOwn(m, id) && typeof m[id] === "boolean"); // its own id first, then an old one
  if (on) return m[on];
  const old = ids.find((id) => hasOwn(cfg && cfg.seasons, id));
  if (old) return cfg.seasons[old] !== false;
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
// Can the shows part be read (and so rewritten): shows well formed, seasons
// a map or absent.
const showsReadable = (cfg) => isPlainMap(cfg) && !showsProblem(cfg) && (cfg.seasons == null || isPlainMap(cfg.seasons));

// ---- writing the choices (the editor's Save; dev/EDITOR.md, "The stored YAML")
// The calendars in a fixed order: CULTURES' order, then any other
// alphabetically.
const calendarRank = (c) => { const ids = Object.keys(CULTURES); return ids.includes(c) ? ids.indexOf(c) : ids.length; };
const byCalendar = (a, b) => calendarRank(a) - calendarRank(b) || (a < b ? -1 : a > b ? 1 : 0);
// Followed entries in their smallest stable form: one per calendar ("<c>"
// for both halves, "<c>/<half>" for one, none when neither), calendars in
// CULTURES' order then the others alphabetically; entries that are not
// groups are kept, once each, sorted, after them.
function groupsText(list) {
  const g = groupsOf(list), out = [];
  for (const c of Object.keys(g).sort(byCalendar)) {
    const x = g[c];
    if (x.national && x.regional) out.push(c);
    else if (x.national || x.regional) out.push(`${c}/${x.national ? "national" : "regional"}`);
  }
  const other = [...new Set((list || []).filter((e) => !parseGroup(e)))].sort((a, b) => (String(a) < String(b) ? -1 : 1));
  return [...out, ...other];
}
const sortedMap = (m) => Object.fromEntries(Object.keys(m).sort().map((k) => [k, m[k]]));
// The show an id names (an old id: its new show, showId), or null.
const showById = (id) => { const k = showId(id); return SEASONS.find((s) => s.id === k) || null; };
// The shows part in its smallest stable form → { shows, seasons } (null: no
// key). cfg: as the card plays it (gated by version); pin: write the
// calendars down in any case (the editor's every change) once a hass has
// told the home's country (before that, a bare card's are not known yet).
// Rules:
//   - cultures in groupsText's form (culturesOf: a stored list, [] too, a
//     0.3.0 card's Romania, else the home's calendar or [] where Skyfolk has
//     none), written with pin, whenever the card has a calendar choice (a
//     stored list or a 0.3.0 card's Romania), or once it names shows by
//     hand or keeps old seasons: entries (so that it is not read as a 0.3.0
//     card); left out only, without pin, for a card that names no calendar
//     and nothing by hand (it follows its home's);
//   - holidays: false only for a holiday a followed group contains, true
//     only for one no followed group contains; everyday: only what differs
//     from the default; both sorted, left out when empty;
//   - the old seasons: is moved in (where both name a show, shows wins);
//   - ids the build does not know, or a known id in the other map, stay
//     where they were, and so does any other key of shows (a newer release's).
// A cfg whose shows part cannot be read gives its parts back as they are.
function showsCanonical(cfg, pin = false) {
  if (!showsReadable(cfg)) return { shows: cfg && cfg.shows != null ? cfg.shows : null, seasons: cfg && cfg.seasons != null ? cfg.seasons : null };
  const sh = isPlainMap(cfg.shows) ? cfg.shows : {}, old = isPlainMap(cfg.seasons) ? cfg.seasons : {};
  const cultures = groupsText(culturesOf(cfg)), holidays = {}, everyday = {};
  for (const s of SEASONS) {
    const on = seasonOn(s, cfg);
    if (on !== preselected(s, cultures)) (isEveryday(s) ? everyday : holidays)[s.id] = on;
  }
  for (const [k, m] of [["holidays", holidays], ["everyday", everyday]]) if (isPlainMap(sh[k])) for (const id of Object.keys(sh[k])) {
    const s = showById(id);
    if (!s || isEveryday(s) !== (k === "everyday")) m[id] = sh[k][id];
  }
  const rest = {};
  for (const id of Object.keys(old)) if (!showById(id)) rest[id] = old[id];
  const shows = {};
  const chosen = (pin && HOME_COUNTRY.known) || Array.isArray(sh.cultures) || legacyCard(cfg) || Object.keys(holidays).length > 0 || Object.keys(everyday).length > 0 || Object.keys(rest).length > 0;
  if (chosen) shows.cultures = cultures;
  if (Object.keys(holidays).length) shows.holidays = sortedMap(holidays);
  if (Object.keys(everyday).length) shows.everyday = sortedMap(everyday);
  for (const k of Object.keys(sh)) if (!SHOWS_PARTS.includes(k)) shows[k] = sh[k];
  return { shows: Object.keys(shows).length ? shows : null, seasons: Object.keys(rest).length ? rest : null };
}
// cfg with its shows part in canonical form (the shows and seasons keys set
// or removed; every other key as it was, in its place).
function withShows(cfg, w = showsCanonical(cfg)) {
  const out = { ...cfg };
  if (w.shows) out.shows = w.shows; else delete out.shows;
  if (w.seasons) out.seasons = w.seasons; else delete out.seasons;
  return out;
}
// The hand-made changes of cfg, by id: each holiday whose switch differs
// from what its followed groups say (an untick in a followed group, a tick
// outside them), with its value.
const handChanges = (cfg) => Object.fromEntries(SEASONS.filter((s) => !isEveryday(s)).map((s) => [s.id, seasonOn(s, cfg)]).filter(([id, on]) => on !== preselected(showById(id), culturesOf(cfg))));
// A config with these followed entries and these hand-made holiday changes;
// the old seasons: keeps only what is not a known holiday (those are in the
// changes already).
function rebuilt(cfg, cultures, changes) {
  const sh = { ...(isPlainMap(cfg.shows) ? cfg.shows : {}), cultures: [...cultures] }, holidays = {};
  for (const [id, v] of Object.entries(isPlainMap(sh.holidays) ? sh.holidays : {})) { const s = showById(id); if (!s || isEveryday(s)) holidays[id] = v; }
  Object.assign(holidays, changes);
  sh.holidays = holidays;
  const c = { ...cfg, shows: sh };
  if (isPlainMap(cfg.seasons)) c.seasons = Object.fromEntries(Object.entries(cfg.seasons).filter(([id]) => !showById(id) || isEveryday(showById(id))));
  return withShows(c);
}
// Follow a group, or stop following it: calendar (a key of CULTURES),
// half ("national", "regional", or null for the whole country), on. The
// hand-made changes stay while they still differ from what the new groups
// say, so an untick in a country no longer followed is dropped (following
// it again starts clean), and a hand tick whose group is switched on is
// absorbed: it is a grey tick like the rest and goes off with the group.
// → the new config in canonical form (cfg unchanged when its shows part
// cannot be read or the call names no calendar).
function showsFollow(cfg, calendar, half, on) {
  if (!showsReadable(cfg) || typeof calendar !== "string" || !/^[a-z][a-z0-9-]*$/.test(calendar)) return cfg;
  const g = groupsOf(culturesOf(cfg)), x = (g[calendar] = g[calendar] || { national: false, regional: false });
  for (const h of half === "national" || half === "regional" ? [half] : HALVES) x[h] = !!on;
  const kept = culturesOf(cfg).filter((e) => !parseGroup(e));
  const cultures = groupsText([...Object.entries(g).flatMap(([c, v]) => HALVES.filter((h) => v[h]).map((h) => `${c}/${h}`)), ...kept]);
  return rebuilt(cfg, cultures, handChanges(cfg));
}
// Switch shows by id, { "rusalii-ro": false, snowman: true } (ids this build
// does not know are ignored): a holiday unticked or ticked by hand, an
// everyday show switched. A switch back to what the groups say leaves no
// entry; the followed entries are written down in any case. → the new
// config in canonical form.
function showsSet(cfg, set) {
  if (!showsReadable(cfg) || !isPlainMap(set)) return cfg;
  const sh = { ...(isPlainMap(cfg.shows) ? cfg.shows : {}) }, holidays = { ...(isPlainMap(sh.holidays) ? sh.holidays : {}) }, everyday = { ...(isPlainMap(sh.everyday) ? sh.everyday : {}) };
  for (const [id, on] of Object.entries(set)) { const s = showById(id); if (s) (isEveryday(s) ? everyday : holidays)[s.id] = !!on; }
  // A switch writes the followed entries down with it, so that the card is
  // not read as a 0.3.0 one (culturesOf).
  return withShows({ ...cfg, shows: { ...sh, cultures: [...culturesOf(cfg)], holidays, everyday } });
}
// "Clear my changes": every holiday as its followed groups say (the
// everyday switches stay). → the new config in canonical form.
function showsClear(cfg) {
  if (!showsReadable(cfg)) return cfg;
  return rebuilt(cfg, culturesOf(cfg), {});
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
// Holidays that take turns (docs/DECISIONS.md, "Calendar"): whose turn it
// is, page-wide and in memory only (nothing stored): the first id at or
// after TURN.at, round to the start. Null (a page just opened): a random one
// of them (TURN.rng, Math.random; the tests give their own), kept in
// TURN.at, so short visits see each show and then they go round in a fixed
// order. The scheduler moves it on after each window that played one of
// them. Everyday shows never take turns (one at a time, by the weather).
const TURN = { at: null, rng: Math.random };
const firstTurn = (list) => list[Math.min(list.length - 1, Math.floor(Math.max(0, Number(TURN.rng()) || 0) * list.length))].id;
// The beat whose turn it is among `list` (dueBeats), for card o: from
// TURN.at on, the first that may play now (its phase gate open; ok(season):
// the scheduler's "its file is here"), else the first whose file is here,
// else the turn itself. With several, the beat carries `turns`: their ids.
function takeTurn(list, o, ok = () => true) {
  if (list.length < 2) return list[0] || null;
  if (TURN.at == null) TURN.at = firstTurn(list);
  const first = list.indexOf(turnOf(list, TURN.at)), order = [...list.slice(first), ...list.slice(0, first)], ctx = seasonCtx(o);
  const b = order.find((x) => ok(x.season) && phaseOk(x, ctx)) || order.find((x) => ok(x.season)) || order[0];
  b.turns = list.map((x) => x.id);
  return b;
}
// The beat to play for a card: the given id (playSeasonal), else the season
// from the page address (sf_preview), else its seasonal_preview, else what
// is due on its effective date (dueBeats), the one whose turn it is when
// several take turns (takeTurn; ok as there).
// id / seasonal_preview: "craciun-ro", "craciun-ro:lead", "craciun-ro:lead:1" (an old id, SHOW_ALIASES, names its new show).
function seasonFor(o, id, ok) {
  const cfg = o._config || {}, want = id || (URLP && URLP.season) || cfg.seasonal_preview;
  if (want) {
    const p = parsePick(want), s = showById(p.id);
    return s && p.part !== "?" ? forcedBeat(s, DAY.of(o._date()), p.part, p.index) : null;
  }
  return takeTurn(dueBeats(o), o, ok);
}
// May this beat play now? A part limited to some phases of the day
// (parts.<part>.phases) plays only while the sun is in one of them. The rule
// for a phase that may never come (polar day, polar night, a day without a
// dawn or a dusk): that part does not play, and nothing waits or stalls for
// it; the show's other parts, and anything not tied to that phase, play as
// usual. The phase is read from the sun as always (sun.sun, or the sun the
// card computes without one: SF.sunAt) and there is no stand-in phase
// (docs/DECISIONS.md).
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
    rising: sc.rising === undefined ? null : sc.rising, noon: typeof sc.noon === "boolean" ? sc.noon : null, lastPhase: sc.lastPhase || "night", wet: wetOf(o), temperature: sc.tempC, feelsLike: sc.feelsC, dark: !!sc.dark,
  };
}
// How wet the cards are: the puddles' level (PUDDLES.state: 0 dry … 4 full,
// forced by a preview's puddles); 0 while the puddles are off (puddlesOn:
// puddles: false, or the sky off without puddles: true), before any state,
// or on any error.
function wetOf(o) {
  try {
    return typeof o._overrides !== "function" || !puddlesOn(o) ? 0 : PUDDLES.state(o).level || 0;
  } catch (e) {
    return 0;
  }
}
// What play() and decorations get: the weather context plus the beat.
function beatCtx(o, b) {
  const c = seasonCtx(o);
  if (!b) return c;
  return { ...c, season: b.id, show: b.show || b.id, entry: b.entry || null, variant: b.variant == null ? null : b.variant, which: b.which == null ? null : b.which, kind: b.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay };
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
// An entry (docs/DECISIONS.md, "Entries") has no file: asking for it loads
// its show's file, once for both (its state is the show's), and the show's
// defineSeason fills in the entry too (fillEntries).
// Nothing is requested with reduced motion or seasonal: false. A file that
// cannot be fetched is skipped silently (one console line names it) and
// tried again at later looks, with growing gaps and a slightly different
// address each time (a browser keeps a failed import); after a few failures,
// not again until the next day or a reload. A file that is not valid code
// or throws while it loads is caught: that show stays off for the page's
// life, and so does one that throws while it plays (LOADER.crashed). Every show file states the exact version it was built with; the core
// refuses another version (one console line), plays no show from it and
// keeps the sky. A show's painted sprites are released when it stops being
// the current one.
//
// The show file is a module: `export const version`, `export const id`,
// `export const helpers` (the helper families its code uses, written by the
// build) and a default function of one argument, the core's toolkit (kit()
// below, with the names of those families), that runs the show's own code;
// its defineSeason fills in the season the core already knows from its
// calendar facts (core/80-seasons.js).
//
// Helper files (skyfolk-helpers-<family>.js, NAMES.helperFile;
// docs/DECISIONS.md, "Helper files"): shared helpers that only some shows
// use. A family's file is loaded once per page, from the same folder and
// with the same query string, when the first show that names it is loaded,
// before that show's code runs; every later show shares it. It is a module:
// `export const version`, `export const family` and a default function of
// the toolkit that returns the family's names. Its retries, version check
// and console lines are a show file's. A show waits for its families: while
// one is missing the show is not ready (both are tried again at later
// looks); a family that is refused or broken keeps every show that needs it
// off for the page's life.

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

// A helper family's file URL (as showUrl).
const helperUrl = (moduleUrl, family, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.helperFile}${family}.js`);

// The core names show and helper files use, handed to each as its toolkit.
// The build writes the list (dev/build.mjs, namesUsed over every show and
// helper file of the build).
const kit = () => ({ $, ARC, ARC_SLOPE, CALENDAR, CAPS, CLAY_JUG, CSS, DATE, DAY, DAY_PHASES, DECOR, DECOR_ID, FIREFLY, GLOW_PULSE, GLOW_R, HALVES, HELD_K, ICONS, INK_HEAVY, INK_ICON, KEEP, KF, LOOKS, NAMES, PAL, PARTS, PERCH_NODES, PIXEL_IMG, PLATFORM_ROOM, SEASONS, SF, SHOW, SKY_TAGS, STOP, ShowRun, TURN, UMBRELLA, WILD, actorAt, actorNamed, arcFrames, basilPot, blank, blankCost, blankFirst, bob, boxesOf, breath, breather, byTop, cardPass, cast, castPass, cell, clearPath, defineSeason, diwali, dots, dropOnCards, evening, eyesOf, fadeFrame, fadeIn, fadeOut, firstBox, flyby, follow, footsteps, fr, frameEl, frameHtml, glowHtml, glowOver, grid, headroom, hl, hopOut, imgHtml, inHand, inkCost, inkMark, inkSeen, inkText, keepChoice, keepClear, kit, lampsLit, lazyArt, line, midAutumn, middleOf, mirror, nod, onActor, onCardEl, orthodoxEaster, out, ownCard, padTo, paint, particle, pen, perches, pickCard, pinOn, platforms, puddlesOn, puff, px, quietX, rise, route, rule, safe, seasonFor, setDecor, setFrame, settleIn, shadesAt, shadesOn, sharedArt, shown, skyFlash, skyLook, smallHours, snowTop, snowdrops, spotCost, spotNeed, stamp, steadyGlowHtml, sweat, tint, trailing, turnOf, turnReach, upperCards, viewRoot, wearFrame, westernEaster, wetOf, windOf, zoneBox });

const LOADER = {
  RETRY: [60000, 5 * 60000, 15 * 60000], // the gap after the 1st, 2nd and 3rd failure; after the 4th: the next day
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  // key (a show's id, or "helpers:<family>") → { p (pending Promise), fails,
  // next (ms), day (of the last failure), off: "broken" | "version" | null,
  // tries, m (a show module imported, waiting for its helper files) }
  state: new Map(),
  helpers: new Map(), // family → its names, once its file is loaded
  told: new Set(), // console lines already written
  st(key) {
    if (!this.state.has(key)) this.state.set(key, { p: null, fails: 0, next: 0, day: null, off: null, tries: 0, m: null });
    return this.state.get(key);
  },
  // May show files be requested for this card? Not with seasonal: false,
  // reduced motion (unless forced) or a hidden tab.
  wanted: (o) => !!(o && o._config && o._config.seasonal !== false && !SHOW.reduced() && !document.hidden),
  // Is this season's code here and usable? (An entry: its show's.)
  ready(s) { return !!(s && s.loaded && !this.st(s.show || s.id).off); },
  once(key, text) {
    if (this.told.has(key)) return;
    this.told.add(key);
    console.warn(`${NAMES.log}: ${text}`);
  },
  // A show's own code threw while it played (SHOW.play): off for the page's
  // life (an entry and its show alike: one code), said once with the reason.
  crashed(s, e) {
    const id = s.show || s.id;
    this.st(id).off = "broken";
    this.once(`crashed ${id}`, `the show ${id} stopped with an error (${(e && e.message) || e}); it stays off until the page is reloaded, the sky and the other shows go on`);
  },
  // Waiting for a retry (true), or may this file be asked for now?
  waiting(st, now) {
    if (st.fails > this.RETRY.length) {
      if (DAY.of(new Date(now)) === st.day) return true;
      st.fails = 0; // a new day: try again
    }
    return !!(st.fails && now < st.next);
  },
  // Import one file (url(attempt)) → Promise<module>, or null when it could
  // not be fetched (counted for the retries, said once) or is not valid code
  // (off: "broken").
  importFile(st, file, url, now, what) {
    return Promise.resolve()
      .then(() => this.importer(url(st.tries++)))
      .then((m) => m, (e) => {
        if (e instanceof SyntaxError) { st.off = "broken"; return null; } // fetched but not valid code
        st.fails++;
        st.day = DAY.of(new Date(now));
        st.next = now + (this.RETRY[st.fails - 1] || 0);
        this.once(`missing ${file}`, `could not load ${file} (next to the card); ${what} skipped and tried again later`);
        return null;
      });
  },
  // Is m of this card's version? Else off: "version", said once.
  same(st, m, file) {
    const want = VERSION + NAMES.stamp;
    if (m && m.version === want) return true;
    st.off = "version";
    this.once("version", `${file} is from version ${m && m.version}, this card is ${want}: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
    return false;
  },
  // Load one show's file, and the helper files it names → Promise<true> once
  // its code is here, false when it is not (failed, refused, waiting for a
  // retry, or not a known show). An old id is its new show's.
  load(given, now = Date.now()) {
    const s = showById(given); // an old id (SHOW_ALIASES) loads its new show's file
    if (!s) return Promise.resolve(false);
    if (s.show) return this.load(s.show, now).then((ok) => ok && !!s.loaded); // an entry: its show's file
    const id = s.id, st = this.st(id);
    if (st.off) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (st.p) return st.p;
    if (!st.m && this.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.showFile}${id}.js`;
    st.p = (st.m ? Promise.resolve(st.m) : this.importFile(st, file, (n) => showUrl(this.base, id, n), now, "that show is"))
      .then((m) => (m ? this.take(s, st, m, file, now) : false))
      .finally(() => { st.p = null; });
    return st.p;
  },
  // A show module imported: its version, then its helper files, then its code.
  async take(s, st, m, file, now) {
    if (!this.same(st, m, file)) return false;
    st.m = m; // kept while its helper files load (or wait for a retry)
    const fams = Array.isArray(m.helpers) ? m.helpers : [];
    const ok = await Promise.all(fams.map((f) => this.helper(f, now)));
    const bad = fams.find((f, i) => !ok[i]);
    if (bad) {
      const off = this.st(`helpers:${bad}`).off;
      if (off) { st.off = off; st.m = null; } // refused or broken: so is the show
      return false; // missing: the show waits, both are tried again later
    }
    st.m = null;
    try {
      m.default(Object.assign({}, kit(), ...fams.map((f) => this.helpers.get(f)), { defineSeason: (spec) => { if (!spec || spec.id !== s.id) throw new Error(`${file} defines ${spec && spec.id}`); return defineSeason(spec); } }));
      if (!s.loaded) throw new Error(`${file} defined no show`);
    } catch (e) {
      st.off = "broken"; // silent, and off for this page
      ART_MADE.length = 0; // art its file made before it threw is no other show's
      return false;
    }
    return true;
  },
  // Load one helper family's file → Promise<true> once its names are here.
  helper(family, now = Date.now()) {
    if (this.helpers.has(family)) return Promise.resolve(true);
    const st = this.st(`helpers:${family}`);
    if (st.off) return Promise.resolve(false);
    if (st.p) return st.p;
    if (this.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.helperFile}${family}.js`;
    st.p = this.importFile(st, file, (n) => helperUrl(this.base, family, n), now, "the shows that need it are")
      .then((m) => {
        if (!m || !this.same(st, m, file)) return false;
        try {
          const names = m.default(kit());
          if (!names || typeof names !== "object") throw new Error(`${file} gave no helpers`);
          this.helpers.set(family, names);
          Object.assign(TOOLKIT, names); // for the tests and the self-test
        } catch (e) {
          st.off = "broken"; // silent, like a show's file
          return false;
        }
        return true;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  // The weather moments switched on for this card and not here yet (at the
  // first look; a failed one again at later looks, as load() allows) → a
  // Promise while some are loading, else null.
  everyday(o) {
    if (!this.wanted(o) || SHOW.deviceReduced()) return null; // never for the editor preview's forced motion
    const todo = SEASONS.filter((s) => s.kind === "weather" && !s.loaded && !this.st(s.id).off && seasonOn(s, o._config));
    return todo.length ? Promise.all(todo.map((s) => this.load(s.id))) : null;
  },
  // At the end of a window: the shows due at the next look and after the
  // next midnight (the effective date's: solar midnight, card _date()),
  // all of those that take turns.
  // Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o) || SHOW.deviceReduced()) return Promise.resolve(); // never for the editor preview's forced motion
    const on = SEASONS.filter((s) => seasonOn(s, o._config));
    const next = DAY.of(o._date(Date.now() + SHOW.pauseMs(o._config))), midnight = DAY.of(o._date()) + 1;
    const due = [...new Set([...resolveAll(next, on), ...resolveAll(midnight, on)].map((b) => b.id))]; // every show taking turns
    const cur = seasonFor(o);
    this.release(new Set([...due, ...(cur ? [cur.id, ...(cur.turns || [])] : [])]));
    return Promise.all(due.map((id) => this.load(id)));
  },
  // Release the painted sprites of every show not in keep (ids; an entry
  // keeps its show's: the art is the show's own).
  release(keep) {
    const shows = new Set([...keep].map((id) => { const s = showById(id); return s ? s.show || s.id : id; }));
    for (const s of SEASONS) if (!s.show && !shows.has(s.id) && s.arts) for (const a of s.arts) a.release();
  },
};

// ---------------------------------------------------------------- calendar files
// The calendar facts of every holiday ship in its calendar's file next to
// this one (skyfolk-calendar-<calendar>.js, NAMES.calendarFile; one per key
// of CULTURES; docs/DECISIONS.md, "Show files"); the core itself carries
// only the everyday shows' (SHOW_FACTS). A calendar file is a module:
// `export const version`, `export const calendar` and the facts as its
// default export (plain data, no code). Each is loaded at most once per
// page, from the same folder and with the same query string, and only by:
//   - a Skyfolk card (CALENDARS.card): the calendars it follows, as soon as
//     it has its config and the home's country (its first hass), so a
//     holiday's snow caps come once its file is in; the scheduler waits for
//     them before it decides (SHOW.play). A card that names a show none of
//     the loaded files knows (a hand tick, seasonal_preview, playSeasonal(id))
//     loads every calendar file: the core cannot tell that show's calendar
//     without them. Not with seasonal: false, reduced motion (unless forced)
//     or a hidden tab, like a show file (LOADER.wanted);
//   - the "what's on today" card: the calendars of the card it reads
//     (todaySource), with reduced motion too (it is text);
//   - the visual editor and the self-test: every calendar file, when opened
//     or run;
//   - the page address: when sf_preview names a show no loaded file knows
//     (URLP_LATER, urlPreviewRead), a Skyfolk card that may request files
//     loads every calendar file for it, as for a pick (CALENDARS.card);
//     nothing is loaded for the address alone.
// In the editor's preview frame a card loads only what the pick it is handed
// needs (framePlay).
// A file that cannot be fetched leaves its holidays out (they do not play,
// one console line); the sky and the everyday shows go on, and it is tried
// again with the show files' gaps (LOADER.waiting). A file of another
// version, or that is not a valid calendar file (not code, another
// calendar's, facts that cannot be read), is refused for the page's life,
// with one console line for each file. The facts that arrive are added to
// SEASONS, all of a file or none (addFacts: a holiday in two calendars
// once), and the page looks again (calendarsArrived, card/20-card.js).
// The one-file build (CALENDARS_INLINE, core/80-seasons.js) carries every
// fact itself: each calendar counts as in, and nothing is requested.
const calendarUrl = (moduleUrl, calendar, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.calendarFile}${calendar}.js`);
const CALENDARS = {
  facts: new Map(), // calendar → its facts, once its file is in
  gen: 0, // how many files were taken in (what is due is worked out again)
  st: (c) => LOADER.st(`calendar:${c}`),
  // Is this calendar's file in, or refused for good?
  done(c) { return CALENDARS_INLINE || this.facts.has(c) || !!this.st(c).off; },
  // The calendars whose file was asked for and did not come in (missing,
  // waiting for a retry, or refused), in CULTURES' order: their holidays
  // are not known (the editor says so).
  missing() { return CALENDARS_INLINE ? [] : Object.keys(CULTURES).filter((c) => !this.facts.has(c) && (this.st(c).off || this.st(c).fails > 0)); },
  // Load one calendar's file → Promise<true> once its facts are in SEASONS.
  load(c, now = Date.now()) {
    if (CALENDARS_INLINE || this.facts.has(c)) return Promise.resolve(true);
    if (!Object.prototype.hasOwnProperty.call(CULTURES, c)) return Promise.resolve(false);
    const st = this.st(c);
    if (st.off) return Promise.resolve(false);
    if (st.p) return st.p;
    if (LOADER.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.calendarFile}${c}.js`;
    const broken = (why) => {
      st.off = "broken";
      LOADER.once(`broken ${file}`, `${file} is not a valid calendar file (${why}); its holidays stay off until the page is reloaded`);
      return false;
    };
    st.p = LOADER.importFile(st, file, (n) => calendarUrl(LOADER.base, c, n), now, "its holidays are")
      .then((m) => {
        if (!m) return st.off === "broken" ? broken("not valid code") : false; // (missing: importFile said so)
        const want = VERSION + NAMES.stamp;
        if (m.version !== want) {
          st.off = "version";
          LOADER.once(`version ${file}`, `${file} is from version ${m.version}, this card is ${want}: its holidays stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
          return false;
        }
        if (m.calendar !== c) return broken(`it is the file of ${m.calendar}`);
        try {
          addFacts(m.default); // all or nothing
        } catch (e) {
          return broken(e && e.message);
        }
        this.facts.set(c, m.default);
        this.gen++;
        safely(calendarsArrived);
        return true;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  // Load these calendars' files → a Promise while one of them is loading,
  // else null (all in, refused, or waiting for a retry).
  need(list, now = Date.now()) {
    const ps = list.filter((c) => !this.done(c)).map((c) => this.load(c, now));
    return list.some((c) => !!this.st(c).p) ? Promise.all(ps) : null;
  },
  // Every calendar file (the editor, the self-test) → a Promise that
  // resolves once none is loading (never rejects).
  all() { return Promise.resolve(this.need(Object.keys(CULTURES))).then(() => undefined, () => undefined); },
  // Are all of them in (or refused)?
  complete() { return Object.keys(CULTURES).every((c) => this.done(c)); },
  // The calendar files a card's config needs (calendarsOf), then every one
  // when it, or the picks given, name a show still unknown (unknownIds) →
  // a Promise while some are loading, else null. Nothing for seasonal: false
  // unless a pick is given.
  forCfg(cfg, picks = []) {
    if (!cfg || (cfg.seasonal === false && !picks.length)) return null;
    const rest = () => (unknownIds(cfg, picks).length ? this.need(Object.keys(CULTURES)) : null);
    const first = this.need(calendarsOf(cfg));
    return first ? first.then(rest) : rest();
  },
  // For a Skyfolk card (o) when it may request files (LOADER.wanted), with
  // the shows the page address names that no loaded file knows (URLP_LATER);
  // in the editor's preview frame only for a pick it is handed (framePlay).
  card(o, picks = []) {
    const p = [...picks, ...URLP_LATER].filter(Boolean);
    return LOADER.wanted(o) && (p.length || !framedPage()) ? this.forCfg(o._config, p) : null;
  },
};

// ==== core/90-schedule.js ====
// ---------------------------------------------------------------- scheduler
// Page-wide scheduler, one active window at a time for all card instances
// (docs/DECISIONS.md, "Schedule"). Without breaks (`breaks`, the default
// false) the shows play continuously: a window of one minute, and the next
// window about 1.8 s after it ends. With breaks, sequences loop for
// play_minutes (the one in progress finishes), then a rest of
// break_minutes, and again. When nothing is due the scheduler looks again
// after the rest, or after 3 minutes without breaks. When the card appears
// or the tab comes back, a fresh window starts ~1.8 s later; with breaks at
// most once a minute after the last window ended (quick tab flicks do not
// replay it). While idle (no window, a look pending), a change of what is
// due (another show, another part or day of its story, its phase gate
// opening, a new phase of the day for the show due), seen on the card's
// state updates, brings the next look forward the same way (nudge), so a
// newly due show starts within seconds, not after the rest; a weather
// change that leaves the same show due keeps the rhythm. A window that ends
// with something else due than what it played is followed by a fresh look
// the same way.
const SHOW = {
  FIRST: 1800, // ms after the card appears
  COOL: 60000, // with breaks: no fresh window within a minute of the last one ending
  FACTS_WAIT: 8000, // ms a look waits at most for the card's calendar files (play)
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
  // Reduced motion as the device has it, without the editor preview's force:
  // that force is for the preview's own window (the show and its own
  // decorations), never for the weather's caps and puddles, the history
  // request or show files other than the preview's. The address switch
  // (sf_preview=…,force) and the self-test's force still count: they are the
  // developer's choice for the whole page.
  deviceReduced() {
    if (!this.force) return this.reduced();
    this.force = false;
    try { return this.reduced(); } finally { this.force = true; }
  },
  // One minute of play_minutes and break_minutes, in ms (the browser tests
  // shorten it through the test hook; nothing else changes it).
  MINUTE: 60000,
  // With breaks: whole minutes from 1 to 99 (wholeIn), whatever was stored.
  breaks: (cfg) => !!cfg && cfg.breaks === true,
  // How long one window lasts: play_minutes with breaks, else one minute.
  runMs(cfg) { return this.breaks(cfg) ? wholeIn(cfg.play_minutes, CONFIG_DEFAULTS.play_minutes) * this.MINUTE : this.MINUTE; },
  // The rest after a window: break_minutes with breaks, else none (the
  // next window comes at the usual start delay).
  pauseMs(cfg) { return this.breaks(cfg) ? wholeIn(cfg.break_minutes, CONFIG_DEFAULTS.break_minutes) * this.MINUTE : this.FIRST; },
  // When nothing could start: the next look after the rest, or after three
  // minutes without breaks (a change of what is due still nudges it).
  idleMs(cfg) { return this.breaks(cfg) ? this.pauseMs(cfg) : 3 * this.MINUTE; },
  // The cool-down after a window: COOL with breaks, none without.
  coolMs(cfg) { return this.breaks(cfg) ? this.COOL : 0; },
  // Schedule the next window (default: a fresh one soon, see COOL). No-op
  // while one is pending or playing, unless a delay is given.
  arm(delay) {
    const o = this.owner();
    if (this.run || document.hidden || !o || framedPage()) return; // the preview frame: only what the editor hands it
    if (delay == null) {
      if (this.timer) return;
      delay = this.soon(o._config);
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
  // changes nothing. Among shows that take turns, one that is off for the
  // page's life (it crashed, its file is broken) is passed over.
  due(o, b = seasonFor(o, undefined, (s) => !LOADER.st(s.show || s.id).off)) {
    if (!b) return "";
    const ctx = seasonCtx(o);
    return [b.id, b.part, b.dayIndex, phaseOk(b, ctx) ? "on" : "off", ctx.phase].join("|");
  },
  playable: (key) => !!key && key.split("|")[3] === "on",
  // The fresh-look delay: soon, but with breaks not within COOL of the last window.
  soon(cfg) { return Math.max(this.FIRST, this.last + this.coolMs(cfg) - Date.now()); },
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
    const delay = this.soon(o._config);
    if (Date.now() + delay < this.at) this.arm(delay);
  },
  rearm() {
    if (this.run) return;
    clearTimeout(this.timer);
    this.timer = 0;
    this.arm();
  },
  // One active window. Resolves true when it has played (or was stopped).
  // The card's calendar files and the show's file are loaded first (core/85-loader.js). A newer play() or
  // stop() while it loads wins (ticket); after a load everything is looked
  // at again (the card, its config, the date, the weather may have changed).
  // A show whose file is not here is skipped like a date without a show.
  async play(id, given) {
    const ticket = ++this.ticket, fresh = () => ticket === this.ticket;
    let owner = given || this.owner();
    if (!owner || !owner._config) return false;
    // Not started: an automatic look comes back later (idleMs: the date, the
    // weather or the time of day may change); after a playSeasonal(id) the
    // schedule goes on (arm() keeps a look that is already pending).
    const later = () => { if (fresh()) this.arm(id ? undefined : this.idleMs(owner._config)); return false; };
    // The calendar files the card needs, before anything is decided
    // (CALENDARS, core/85-loader.js): waited for while one is loading, also
    // one asked for meanwhile (a config change, the page address), looked
    // at again after each wait. One that failed leaves its holidays out; one
    // still loading after FACTS_WAIT is not waited for any longer: the sky
    // and the everyday shows go on, and its holidays join when it comes in
    // (calendarsArrived nudges the schedule).
    const until = Date.now() + this.FACTS_WAIT;
    for (let facts; (facts = CALENDARS.card(owner, [id, URLP && URLP.season])); ) {
      const left = until - Date.now();
      if (left <= 0) break;
      let t = 0;
      const late = await Promise.race([facts.then(() => false, () => false), new Promise((res) => { t = setTimeout(() => res(true), left); })]);
      clearTimeout(t);
      if (!fresh()) return false;
      owner = given || this.owner();
      if (!owner || !owner._config || (given && !SkyfolkCard._live.has(given))) return false;
      if (late) break;
    }
    if (!id && !framedPage()) LOADER.everyday(owner); // preloaded, not waited for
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
      // A show must never break the dashboard, nor be started again and
      // again: off until a reload. Not an error once the window was stopped or
      // its card left the page (there is nothing left to measure), nor a
      // scene's own stop.
      if (!run.dead && SkyfolkCard._live.has(owner) && e !== STOP) LOADER.crashed(pick.season, e);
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
    // after the whole rest. The turn passing on is not such a change: the
    // next show of a shared day comes after the rest, like any next window.
    const now = this.due(owner), changed = now !== this.seen && this.playable(now);
    if (turn) {
      TURN.at = turn;
      if (!changed) this.seen = this.due(owner);
    }
    this.arm(changed ? Math.min(this.soon(cfg), this.pauseMs(cfg)) : this.pauseMs(cfg));
    if (!framedPage()) LOADER.ahead(owner); // preload the next shows, release the others' art (never in the preview frame)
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
  // every calendar file first: the self-test may name any show (CALENDARS, core/85-loader.js)
  return (window[NAMES.selfTestGlobal] = Promise.all([import(selfTestUrl(import.meta.url)), CALENDARS.all()]).then(([m]) => m.run(card, __test, options || {})));
}

// ==== card/15-url-preview.js ====
// ---------------------------------------------------------------- preview from the page address
// ?sf_preview=… or #sf_preview=… (dev/DEVELOPER.md, "Preview from the page
// address"). Remembered in URLP for the page's lifetime (HA drops the query
// on view changes), never stored; ignored with sf_selftest.
let URLP = null; // { season, overrides, force, label } or null
const URLP_WARNED = new Set();
const URLP_PARAMS = { sf_season: "season", sf_weather: "condition", sf_phase: "phase", sf_band: "band", sf_temp: "temperature", sf_date: "date", sf_motion: "force", sf_puddles: "puddles", sf_rising: "rising", sf_noon: "noon", sf_last: "last_phase", sf_sky: "sky" };

// Pure: the address parts → null or { selftest, off, season, overrides,
// force, unknown, later, label }. Never throws. Without seasonIds (the
// shows SEASONS knows now) and while some calendar file is not in yet
// (CALENDARS.complete), a show-like token that names no known show is put
// in `later`, not in `unknown`: its calendar file may still bring it.
function parseUrlPreview(search, hash, seasonIds) {
  try {
    const ids = seasonIds || SEASONS.map((s) => s.id), open = !seasonIds && !CALENDARS.complete();
    const q = (s) => new URLSearchParams(String(s || "").replace(/^[?#]/, "").replace(/^[^?=&]*\?/, ""));
    const params = new Map([...q(search), ...q(hash)]); // the hash wins over the query, key by key
    if (params.has("sf_selftest")) return { selftest: true, off: false, season: null, overrides: {}, force: false, unknown: [], later: [], label: "" };
    if (!params.has("sf_preview") && !Object.keys(URLP_PARAMS).some((k) => params.has(k))) return null;
    const r = { selftest: false, off: false, season: null, overrides: {}, force: false, unknown: [], later: [], label: "" };
    const kind = (t) => {
      if (t === "force") return ["force", true];
      if (/^rising(:[01])?$/.test(t)) return ["rising", t.length > 6 ? t.slice(7) === "1" : true];
      if (/^noon(:[01])?$/.test(t)) return ["noon", t.length > 4 ? t.slice(5) === "1" : true];
      if (/^last:(night|dusk|afternoon)$/.test(t)) return ["last_phase", t.slice(5)];
      if (/^sky(:[01])?$/.test(t)) return ["sky", t.length > 3 ? t.slice(4) === "1" : true];
      if (/^puddles(:[0-4])?$/.test(t)) return ["puddles", t.length > 7 ? +t.slice(8) : 4];
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(t)) {
        const [y, m, d] = t.split("-").map(Number), dt = new Date(y, m - 1, d, 12);
        return dt.getMonth() === m - 1 && dt.getDate() === d ? ["date", `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`] : null;
      }
      if (/^[-+]?(\d+(\.\d*)?|\.\d+)°?$/.test(t)) return ["temperature", Number(t.replace("°", ""))];
      if (SF.FAMILY[t]) return ["condition", t];
      if (SF.PHASE[t]) return ["phase", t];
      if (SF.BAND[t]) return ["band", t];
      const p = parsePick(t), n = t.split(":"), id = showId(p.id); // an old id (SHOW_ALIASES) names its new show
      if (ids.includes(id) && p.part !== "?" && n.length <= 3 && Number.isInteger(p.index) && p.index >= 0 && (n.length < 3 || n[2] !== "")) return ["season", [id, ...n.slice(1)].join(":")];
      return null;
    };
    const seen = new Set();
    const take = (t, want, label) => {
      const k = want === "puddles" && /^[0-4]$/.test(t) ? ["puddles", +t] : (want === "rising" || want === "noon" || want === "sky") && /^[01]$/.test(t) ? [want, t === "1"] : want === "last_phase" ? kind(`last:${t}`) : kind(t);
      if (!k && open && (!want || want === "season") && /^[a-z][a-z0-9-]*(:|$)/.test(t)) return r.later.push(label);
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
    r.label = [r.season, o.condition, o.phase, o.band, o.temperature != null ? `${o.temperature}°` : null, o.date, o.puddles != null ? `puddles ${o.puddles}` : null, o.rising != null ? (o.rising ? "rising" : "rising 0") : null, o.noon != null ? (o.noon ? "noon" : "noon 0") : null, o.last_phase ? `last ${o.last_phase}` : null, o.sky != null ? `sky ${o.sky ? 1 : 0}` : null, r.force ? "force" : null].filter((v) => v != null).join(" · ");
    return r;
  } catch (e) {
    return null;
  }
}

// Read the address into URLP (none: keep it); true when it changed. The
// shows it names that no loaded calendar file knows (r.later) are kept in
// URLP_LATER: a Skyfolk card that may request files loads every calendar
// file for them (CALENDARS.card, with the show files' gates: not in a hidden
// tab, with reduced motion unless forced, or without a card), and the
// address is read again as each comes in (calendarsArrived); once every
// file is in, a name still unknown is ignored like any unknown token.
let URLP_LATER = [];
function urlPreviewRead() {
  const r = typeof location === "object" && location ? parseUrlPreview(location.search, location.hash) : null;
  URLP_LATER = r ? r.later : [];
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
// A new card's config, for the card picker (getStubConfig) and the editor's
// Reset all: a weather entity, written down so that the card keeps it when
// others are added (stubWeather; none: no entity, the card works without
// one). Nothing about the shows: a card without shows.cultures follows its
// home's calendar, or none where Skyfolk has none (defaultCultures).
function stubConfig(hass) {
  const entity = stubWeather(hass && hass.states);
  return entity ? { entity } : {};
}
// The weather entity a new card starts with: the first weather.* by id that
// is available (not "unavailable" or "unknown") and gives a temperature (a
// number, finiteOf); else the first weather.* by id; else null.
function stubWeather(states) {
  const ids = Object.keys(states || {}).filter((id) => id.startsWith("weather.")).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const good = ids.find((id) => {
    const s = states[id];
    return s && s.state !== "unavailable" && s.state !== "unknown" && Number.isFinite(finiteOf(s.attributes && s.attributes.temperature));
  });
  return good || ids[0] || null;
}

// The sun the card follows. With Home Assistant's config there but no
// usable location (SF.homePlace: latitude or longitude missing or not a
// number, or both exactly 0), the clock sun (SF.clockSunAt: a fixed day of
// 07:00 to 19:00), even when a sun entity is there: that entity would
// place the sun at 0° N 0° E, not at the home. With a location: its sun
// entity (`id`, default sun.sun) while that is there and available, else
// the sun computed in the browser for time `at` (SF.sunAt: elevation,
// rising, next_midnight; no request). With no config at all (not Home
// Assistant's hass): the entity as it is (unavailable or absent: the
// afternoon). → { sun, computed, clock }.
const finiteOf = (v) => (v == null || v === "" ? NaN : Number(v));
function sunOf(hass, id, at = Date.now()) {
  const s = hass && hass.states && id ? hass.states[id] : undefined;
  const c = hass && hass.config && typeof hass.config === "object" ? hass.config : null, place = SF.homePlace(c);
  if (s && s.state !== "unavailable" && s.state !== "unknown" && (!c || place)) return { sun: s, computed: false, clock: false };
  if (!c || !Number.isFinite(at)) return { sun: s, computed: false, clock: false };
  const a = place ? SF.sunAt(place.lat, place.lon, at) : SF.clockSunAt(at);
  return { sun: { entity_id: id, state: a.elevation < 0 ? "below_horizon" : "above_horizon", attributes: a }, computed: true, clock: !place };
}

// The phases a solar day can end in (SF.lastPhase).
const LAST_PHASES = ["night", "dusk", "afternoon"];

// Is this card the live preview of a suggestion in the card picker?
const inSuggestion = (card) => ancestors(card).some((n) => n.localName === "hui-suggestion-card");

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

// The variables the sky sets on <html>, each with the values a sky (this
// build's or the other's) gives it (_layer, _textVars, SF.shown).
const SKY_OWN = {
  "--lovelace-background": ["transparent"],
  "--ha-panel-background": ["transparent"],
  "--app-header-text-color": ["#f2f5f8"],
  "--app-header-background-color": ["rgba(10,16,26,.35)"],
  "--ha-heading-card-title-color": ["#f2f5f8", "#ffffff", "#000000"],
  "--ha-heading-card-subtitle-color": ["#e3e8ee", "#ffffff", "#000000"],
};

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config (stubConfig).
  static getStubConfig(hass) {
    return stubConfig(hass);
  }

  // The visual editor's shell (card/30-editor.js).
  static getConfigElement() {
    return document.createElement(NAMES.editorTag);
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    // The settings as the card plays them (core/75-settings.js): a value
    // stored under another version of its setting has no effect, the
    // defaults are filled in and the numbers checked again.
    const played = cardSettings(config);
    const bad = showsProblem(played);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = played;
    this._raw = config; // as stored: the today card's editor finds this card's entry by it
    this._key = null;
    this._band = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          ha-card{display:flex;align-items:center;gap:10px;padding:8px 14px;height:100%;box-sizing:border-box;cursor:pointer;
            background:rgba(255,255,255,.55);backdrop-filter:blur(6px);color:var(--primary-text-color)}
          :host-context(html[data-theme=dark]) ha-card,ha-card.dark{background:rgba(30,30,30,.55)}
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
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.shows, c.seasons, c.breaks, c.play_minutes, c.break_minutes, c.seasonal_preview, c.preview, c.puddles, c.sky]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
    if (this._connected && !this._off) CALENDARS.card(this); // another calendar followed: its file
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
    const now = at == null ? Date.now() : at, id = this._config && this._config.sun, sun = sunOf(this._hass, id, now).sun;
    const next = sun && sun.attributes && sun.attributes.next_midnight, d = solarDate(next, now);
    if (d) { this._mid = { id, next }; return d; }
    return (this._mid && this._mid.id === id && solarDate(this._mid.next, now)) || new Date(now);
  }

  // Everything the sky depends on; overrides go into the states first.
  _scene(hass) {
    const o = this._overrides() || {};
    const entity = (this._entity = weatherEntity(this._config.entity, hass.states));
    let w = entity ? hass.states[entity] : undefined;
    const found = sunOf(hass, this._config.sun);
    let sun = found.sun;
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
    let condition = w ? w.state : "unavailable";
    const a = (w && w.attributes) || {};
    // a value that is not there (null, "") is none, never 0: the "cool" band
    // and no degrees, 50% humidity, a calm wind (SF.feelsLike)
    const temp = finiteOf(a.temperature);
    const unitF = (a.temperature_unit || "°C").indexOf("F") >= 0;
    const tempC = Number.isFinite(temp) ? (unitF ? ((temp - 32) * 5) / 9 : temp) : NaN;
    const windMs = SF.windMs(finiteOf(a.wind_speed), a.wind_speed_unit);
    const feelsC = this._config.feels_like !== false ? SF.feelsLike(tempC, finiteOf(a.humidity), windMs) : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    // Where the phase came from: the sun (its entity, or a forced phase), or a guess from the weather.
    const phaseBy = SF.PHASE[o.phase] || sun ? "sun" : "weather";
    // A forced phase takes the sun's `rising` only when that is forced too.
    const rising = SF.rising(phase, SF.PHASE[o.phase] && o.rising == null ? null : sun);
    // The hour after solar noon (afterNoon): forced (preview noon), else
    // unknown with a forced phase or elevation, else from the sun entity.
    const sa = sun && sun.attributes;
    const noon = o.noon != null ? !!o.noon : SF.PHASE[o.phase] || o.elevation != null || !sa ? null : afterNoon(sa.next_noon, sa.next_midnight);
    // The phase this date ends in: forced (preview last_phase), else from the
    // home's location and the effective date (SF.lastPhase).
    const lastPhase = LAST_PHASES.includes(o.last_phase) ? o.last_phase : SF.lastPhase(SF.homePlace(hass.config), this._date());
    // No weather entity at all (none set, none found): a clear sky plays, and
    // the strip says what is missing (docs/DECISIONS.md, "The sky"). A set
    // entity that is missing or unavailable keeps the neutral sky.
    const noWeather = !entity && !w;
    if (noWeather) condition = phase === "night" ? "clear-night" : "sunny";
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, windMs, band, phase, phaseBy, rising, noon, lastPhase, sunComputed: found.computed, sunClock: !!found.clock, noWeather, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    homeFrom(hass); // the home's calendar: what a card without shows.cultures follows
    if (this._off === true) return this._notice();
    if (this._connected && !this._off) CALENDARS.card(this); // the calendar files it follows, once each (cheap when they are in)
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    // Only a flip of this card's own sky (on to off) looks at the layer: a
    // card with the sky off that checked on every update could take the
    // layer down while a card with the sky on is re-attached (the 300 ms of
    // disconnectedCallback). setConfig and a preview reach here as a flip.
    const on = skyOn(this), flipped = this._skyWas === true && !on;
    this._skyWas = on;
    if (on) {
      const existing = document.getElementById(LAYER_ID);
      // Repaint also when the layer is missing or stale (self-heal).
      if (this._key !== key || !existing || existing.dataset.key !== key) {
        this._key = key;
        this._paint(key);
      }
    } else {
      // The sky off (docs/DECISIONS.md, "Shows without the sky"): nothing
      // painted; the layer goes when no other live card wants it.
      this._key = key;
      if (flipped && this._connected) SkyfolkCard._skyCheck();
    }
    // strip
    const icon = this.shadowRoot.querySelector("ha-icon");
    const t = this.shadowRoot.querySelector(".t");
    const s = this.shadowRoot.querySelector(".s");
    icon.setAttribute("icon", (!sc.noWeather && ICONS[sc.condition]) || "mdi:weather-cloudy-alert");
    t.textContent = sc.noWeather ? "No weather entity" : LABELS[sc.condition] || (sc.w ? sc.condition : "Weather unavailable");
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
    VIEW_COVER.touch(); // the view background watched still on the page (core/78-view-background.js)
    if (this._connected) SHOW.nudge(this); // an idle card looks again soon when the date, weather or phase changed
    this._sunWatch();
    editorPanel(this); // in the edit dialog's preview: the editor's panel under the strip (card/30-editor.js)
  }

  // A sun computed in the browser (sunOf) moves without any state update:
  // while the card follows one, it looks again every minute and renders when
  // the phase or `rising` (and with it the solar date) has moved on. Timing
  // only: the time of day still comes from the sun's elevation and rising.
  _sunWatch() {
    const want = !!(this._connected && this._sc && this._sc.sunComputed);
    if (want === !!this._sunT) return;
    clearInterval(this._sunT);
    this._sunT = want ? setInterval(() => {
      if (!this._hass || this._off || document.hidden) return;
      const sc = this._scene(this._hass);
      if (sc.phase !== this._sc.phase || sc.rising !== this._sc.rising || !sc.sunComputed) this.hass = this._hass;
    }, 60000) : null;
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
    // Home Assistant's "By entity" picker shows the card it suggests live:
    // there only the strip is drawn, no sky and no shows behind the dialog.
    if (this._off === "picker") this._off = undefined;
    if (inSuggestion(this)) {
      this._connected = true;
      this._off = "picker";
      return;
    }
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
    CALENDARS.card(this); // its calendar files, before the first look (core/85-loader.js)
    if (this._key) this._paint(this._key);
    SHOW.arm();
    PUDDLES.note(this);
    DECOR.sync();
    this._sunWatch();
    VIEW_COVER.soon(); // does the view's own background cover the sky?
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
        else { SkyfolkCard._skyCheck(); SHOW.arm(); DECOR.sync(); }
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
    this._sunWatch();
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
      SkyfolkCard._skyCheck(); // the others may all have the sky off
      DECOR.sync();
    }, 300);
  }

  _paint(key) {
    if (!this._connected || this._off || !skyOn(this)) return;
    const [condition, phase, darkStr, band] = key.split("|");
    const dark = darkStr === "true";
    const layer = SkyfolkCard._layer();
    const family = SF.FAMILY[condition] || "cloudy";
    const cfg = this._config;
    // the sky's strengths: whole percents, already limited (cardSettings)
    const factor = (k) => wholeIn(cfg[k], CONFIG_DEFAULTS[k], ...SKY_PERCENT[k]) / 100;
    const sky = SF.shown(SF.sky(family, band, phase, { bandStrength: factor("band_strength"), phaseStrength: factor("phase_strength") }), dark);
    // tonight's moon: the phase from the date, its tilt from the home's place
    if (sky.night) sky.moon = SF.moonAt(this._date ? this._date().getTime() : Date.now(), SF.homePlace(this._hass && this._hass.config));
    layer.dataset.key = key;
    layer.className = `${sky.night ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
    SkyfolkCard._sky = { sky, condition, intensity: factor("intensity") };
    // Night and storm skies, and the dark theme's: light top bar text at
    // night; headings white or black, as the sky was held to (SF.shown).
    // While the sky is paused (VIEW_COVER), the theme's own.
    SkyfolkCard._text = [sky.night, sky.head];
    SkyfolkCard._cover();
  }

  // The sky of _sky drawn into the layer on the screen's size now. The same
  // sky on the same screen is left as it is, still moving, and what was
  // painted last is used again when the layer comes back with the same sky (a
  // view without the card, and back). Nothing is painted while the sky is
  // paused or the tab hidden: _cover and the tab coming back do it. A browser that
  // cannot paint (no canvas) keeps the plain gradient, with the night's stars.
  static _draw(layer) {
    if (!layer || !SkyfolkCard._sky || VIEW_COVER.on || document.hidden) return;
    const { sky, condition, intensity } = SkyfolkCard._sky, vw = innerWidth, vh = innerHeight, behind = nightHtml(sky);
    const same = JSON.stringify([condition, intensity, vw, vh, sky.css, sky.phase, sky.band, behind]);
    const was = SkyfolkCard._drawn;
    if (was && was.layer === layer && was.same === same) return;
    const els = was && was.same === same ? was.els : safely(() => SKY_PAINTER.paint({ sky, condition, intensity, vw, vh })) || [];
    SkyfolkCard._drawn = { layer, same, vw, vh, els };
    layer.style.background = sky.css;
    layer.innerHTML = behind;
    for (const el of els) layer.appendChild(el);
  }

  // The screen changed size (a phone turned, a window resized): the sky
  // painted again for it once the resizing has stopped for RESIZE_MS; until
  // then the picture stretches. A browser's bar sliding in or out (a few
  // px of height) repaints nothing. Listened to only while the layer is up
  // (_layer, _unsky).
  static _resized() {
    clearTimeout(SkyfolkCard._resizeT);
    SkyfolkCard._resizeT = setTimeout(() => {
      const layer = document.getElementById(LAYER_ID), was = SkyfolkCard._drawn;
      if (!SkyfolkCard._sky || !layer || !was) return;
      if (was.vw === innerWidth && Math.abs(was.vh - innerHeight) < 0.15 * was.vh) return;
      SkyfolkCard._draw(layer);
    }, SkyfolkCard.RESIZE_MS);
  }

  // The sky paused or going on (VIEW_COVER, core/78-view-background.js): the
  // layer not drawn while the view's own background covers it, and the
  // text colours the sky chose (_text) only while it is drawn. Nothing
  // when no layer is up (every card has the sky off).
  static _cover() {
    const el = document.getElementById(LAYER_ID);
    if (!el) return;
    el.hidden = VIEW_COVER.on;
    SkyfolkCard._draw(el);
    const [light, head] = (!VIEW_COVER.on && SkyfolkCard._text) || [false, null];
    SkyfolkCard._textVars(light, head);
  }

  // The text colours over the sky; one the sky leaves unset is the theme's
  // own again (SkyfolkCard._prior), or none.
  static _textVars(light, head, prior = SkyfolkCard._prior || {}) {
    const s = document.documentElement.style;
    // all cleared first, then set in one fixed order, so the same state is the same style
    const vars = {
      "--app-header-text-color": light && "#f2f5f8",
      // the top bar is solid white by default; make it a translucent dark band at night
      "--app-header-background-color": light && "rgba(10,16,26,.35)",
      "--ha-heading-card-title-color": head && head.title,
      "--ha-heading-card-subtitle-color": head && head.subtitle,
    };
    for (const k of Object.keys(vars)) s.removeProperty(k);
    for (const [k, v] of Object.entries(vars)) if (v || prior[k]) s.setProperty(k, v || prior[k]);
  }

  // The theme's own values of the variables the sky sets on <html> (Home
  // Assistant applies a theme as inline variables there), read once when
  // the layer is made, so that taking the sky away gives them back. A value
  // that is already a sky's own (this build's or the other's) is not one.
  static _record() {
    if (SkyfolkCard._prior) return;
    const s = document.documentElement.style, prior = {};
    for (const [k, own] of Object.entries(SKY_OWN)) {
      const v = s.getPropertyValue(k).trim();
      if (v && !own.includes(v.toLowerCase())) prior[k] = v;
    }
    SkyfolkCard._prior = prior;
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
      SkyfolkCard._record();
      window.addEventListener("resize", SkyfolkCard._resized);
    }
    el.hidden = VIEW_COVER.on;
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

  // The editor's preview frame only (framedPage; editor/45-frame.js): play
  // this pick's window with motion forced for it, as editorPreview does on
  // the dashboard (the weather's caps and puddles still follow the device,
  // SHOW.deviceReduced) → true once played, false if it could not play now.
  framePlay(id) {
    if (!framedPage() || this._off) return Promise.resolve(false);
    SHOW.force = true;
    const done = (v) => { SHOW.force = false; return v; };
    return SHOW.play(String(id), this).then(done, () => done(false));
  }

  // The live self-test (tests/README.md) → the JSON report.
  runSelfTest(options) {
    return selfTest(this, options);
  }

  static _remove() {
    SHOW.stop();
    DECOR.stop();
    VIEW_COVER.stop();
    SkyfolkCard._unsky();
  }

  // The sky layer, its style and the variables it set on <html> taken away:
  // each variable back to the theme's own value (_record), or none. Only
  // where this build's layer is on the page: a page whose cards all have the
  // sky off never had them, and the theme's own values stay.
  static _unsky() {
    const el = document.getElementById(LAYER_ID), st = document.getElementById(LAYER_ID + "-style");
    if (!el && !st) return;
    if (el) el.remove();
    if (st) st.remove();
    window.removeEventListener("resize", SkyfolkCard._resized);
    clearTimeout(SkyfolkCard._resizeT);
    const prior = SkyfolkCard._prior || {};
    SkyfolkCard._prior = null;
    SkyfolkCard._text = null;
    SkyfolkCard._sky = null;
    // The other build's sky is on the page: the <html> variables are its own.
    if (OTHER_LAYERS.some((id) => document.getElementById(id))) return;
    const s = document.documentElement.style;
    for (const k of ["--lovelace-background", "--ha-panel-background"]) {
      if (prior[k]) s.setProperty(k, prior[k]);
      else s.removeProperty(k);
    }
    SkyfolkCard._textVars(false, null, prior);
  }

  // Does a live card that is drawing have the sky on (skyOn)? The layer
  // lives while one does.
  static _skyWanted() {
    for (const c of SkyfolkCard._live) if (!c._off && c._connected && skyOn(c)) return true;
    return false;
  }

  // The sky turned off on a card, or a card with the sky on gone: the layer
  // and its variables go at once when no live card wants the sky any more;
  // a card with the sky off never takes away another card's.
  static _skyCheck() {
    if (!SkyfolkCard._skyWanted()) SkyfolkCard._unsky();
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
// The theme's own values of the sky's <html> variables while the layer is up (_record).
SkyfolkCard._prior = null;
// The text colours of the sky painted last ([light, head], _paint), set while it is not paused.
SkyfolkCard._text = null;
// The sky painted last ({ sky, condition, intensity }), for a resize (_resized), and what was painted of it, kept for the next layer (_draw).
SkyfolkCard._sky = null;
SkyfolkCard._drawn = null;
SkyfolkCard._resizeT = 0;
SkyfolkCard.RESIZE_MS = 300;
// Dev build: the cards running _check; the tab coming back checks them.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  SkyfolkCard._draw(document.getElementById(LAYER_ID));
  for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// A calendar file came in (CALENDARS, core/85-loader.js): its holidays are
// known now, so the page looks again at once: the page address (a show it
// names may be known now), the snow caps and puddles, an idle scheduler
// (nudge: a holiday due now starts within seconds), the "what's on today"
// cards and the visual editors (their lists).
function calendarsArrived() {
  if (URLP_LATER.length) urlPreviewChanged();
  DECOR.sync();
  for (const c of SkyfolkCard._live) if (c._connected) SHOW.nudge(c);
  for (const t of SkyfolkTodayCard._live) if (t._ui) t._ui.update();
  for (const e of EDITOR.shells) if (e._ed && e._ed.cfg && e._ed.render) safely(() => e._ed.render());
}

// The address changed: apply a new or cleared URL preview to every card,
// and look again at the view's own background (another view: VIEW_COVER).
function urlPreviewChanged() {
  if (SkyfolkCard._live.size) VIEW_COVER.soon();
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

// The card picker (only the new name is listed; none in the preview frame).
window.customCards = window.customCards || [];
if (!framedPage() && !window.customCards.some((c) => c && c.type === NAMES.tag)) {
  window.customCards.push({
    type: NAMES.tag,
    name: NAMES.title,
    description: NAMES.description,
    preview: false,
    documentationURL: "https://github.com/basile-done/skyfolk#configuration",
    // Add card, "By entity": the card is offered for a weather entity.
    getEntitySuggestion: (hass, id) => (String(id).startsWith("weather.") ? { config: { type: BACKGROUND_TYPES[0], entity: id } } : null),
  });
}
if (!framedPage()) console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

// ==== card/30-editor.js ====
// ---------------------------------------------------------------- visual editor: the shell
// Imports the editor file next to the card when first shown, once per page
// (dev/EDITOR.md, "Loading the editor file"), with every calendar file.
const editorUrl = (moduleUrl, attempt = 0) => showUrl(moduleUrl, null, attempt, NAMES.editorFile);
// The core's own address: the editor's preview frame loads it again, into
// the frame (editor/45-frame.js).
const CORE_URL = import.meta.url;
// The core names the editor uses (written by the build, as kit).
const editorKit = () => ({ $, ABOUT, BAND_KEYS, BAND_RANGE, CALENDARS, CALENDAR_ORDER, CONFIG_DEFAULTS, CORE_URL, CULTURES, DAY, DAY_PHASES, EDITOR, HALVES, NAMES, PARTS, SEASONS, SETTINGS, SF, SHOW_ALIASES, SKY_PERCENT, SkyfolkCard, SkyfolkTodayCard, agenda, bandsOf, bgCovers, blank, calendarsArrived, cardSettings, countryName, culturesOf, defaultCultures, diwali, editorPanel, editorPanels, editorPicked, editorPreview, follow, followedGroups, fr, grid, groupsText, hasOwn, holidayKind, homeFrom, isEveryday, isPlainMap, line, newIn, out, pageLovelace, parseGroup, preselected, px, rebuilt, resetSettings, resolveAll, rule, seasonOn, settingsGate, showById, showIds, shown, showsCanonical, showsClear, showsFollow, showsReadable, showsSet, stubConfig, sunOf, tint, uncoveredHome, versionsFor, viewBgEl, viewBgRoot, viewFromUrl, viewHasBackground, viewsOf, weatherEntity, wholeIn });

// A file of the release fetched only when needed (the editor; the "what's
// on today" card, card/40-today.js): next to the card, once per page, its
// version checked (the core refuses another); a failed load is tried again
// at the next call, at another address (sf_retry). kitOf: the core names
// handed to its default function.
const lazyModule = (file, kitOf) => ({
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  p: null, // the pending or loaded module's api
  tries: 0,
  load() {
    if (this.p) return this.p;
    const want = VERSION + NAMES.stamp, get = () => this.importer(showUrl(this.base, null, this.tries++, file));
    const p = (this.p = Promise.resolve().then(get)
      .then((m) => (m && m.version === want ? m : get()))
      .then((m) => {
        if (!m || m.version !== want) throw Object.assign(new Error(`${file} is from version ${m && m.version}, this card is ${want}`), { sfVersion: true });
        return m.default({ ...kitOf() });
      }));
    p.catch(() => { if (this.p === p) this.p = null; });
    return p;
  },
});

const EDITOR = {
  ...lazyModule(NAMES.editorFile, () => editorKit()), // { mount, pure }
  shells: new Set(), // the shells on the page now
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
    homeFrom(hass);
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
    // back on the page (the dialog's Visibility tab and back): its panel too
    if (this._ed) setTimeout(() => editorPanels(), 0);
    if (this._ed || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:120px}</style>";
    // Every calendar file first (CALENDARS.all, core/85-loader.js): the
    // editor lists every holiday. One that fails leaves its holidays out.
    Promise.all([EDITOR.load(), CALENDARS.all()]).then(([api]) => {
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
    setTimeout(() => editorPanels(), 0); // the panel under the card in the dialog's preview goes with its editor
  }
}
if (!customElements.get(NAMES.editorTag)) customElements.define(NAMES.editorTag, SkyfolkEditorShell);

// "With these settings" (docs/DECISIONS.md, "Visual editor"): a Skyfolk
// card (only it) draws the editor's panel under itself only in the edit
// dialog's preview, and fails closed: a Skyfolk editor is open on the
// page, the card sits inside Home Assistant's edit dialog (an ancestor,
// through the shadow roots, named DIALOG.EDIT_TAG) and has no dashboard
// above it (lovelaceOf; Home Assistant sets `preview` on every card in edit
// mode, so that alone does not tell). Anything else (the card picker's
// previews, a card on the dashboard) draws none. The card only gives it a
// place, a box after its own in its shadow root; the editor file draws it
// (Editor.panel) from its live settings, in memory. An editor that throws
// there leaves the card as it is (one console line).
const inEditDialog = (host) => ancestors(host).some((n) => n !== host && n.localName === DIALOG.EDIT_TAG);
let panelWarned = false;
function editorPanel(host) {
  const r = host && host.shadowRoot;
  let slot = host && host._sfWith;
  if (!r || (!slot && !EDITOR.shells.size)) return;
  let ed = null;
  if (host.isConnected && inEditDialog(host) && !lovelaceOf(host)) for (const s of EDITOR.shells) if (s._ed && typeof s._ed.panel === "function") ed = s._ed;
  if (!ed) {
    if (slot) slot.remove();
    host._sfWith = null;
    return;
  }
  if (!slot || slot.parentNode !== r) {
    slot = host._sfWith = document.createElement("div");
    slot.className = "sf-with";
    r.append(slot);
  }
  try {
    ed.panel(slot);
  } catch (e) {
    if (!panelWarned) console.warn(`${NAMES.log}: the editor's panel could not be drawn (${e && e.message})`);
    panelWarned = true;
  }
}
// Every card that may draw it: when the editor changed, or closed.
function editorPanels() {
  for (const c of SkyfolkCard._live) editorPanel(c);
}

// A preview picked in the editor ("mos-nicolae-ro:day"), in memory: played as
// playSeasonal(pick) once no dialog or editor is open (Home Assistant's card
// dialog counts until it has closed, also under its code editor: DIALOG.open
// stays true while it is, core/50-decor.js); tried again until it
// has played, for at most two minutes, or until a cancel (null). The two
// minutes count from the moment the last dialog and editor closed: while one
// is open the pick waits without expiring. Once a window has started nothing
// is looked at or expires until it ends (a long play_minutes, a dialog closed
// late): motion stays forced for the whole window, and the force goes when
// play() resolves. onEnd(pick), if given, is called once when that pick ends
// (played, expired, cancelled or replaced), so the editor can clear its line.
// gen counts the calls: a try started for an earlier call (even of the same
// pick) that resolves late is ignored, so it can never leave a timer behind.
const EDITOR_PICK = { pick: null, until: 0, timer: 0, next: 0, gen: 0, WAIT: 120000, AGAIN: 10000, onEnd: null };
function editorPreview(pick, onEnd = null) {
  const P = EDITOR_PICK, id = pick ? String(pick) : null, was = P.pick, end = P.onEnd, gen = ++P.gen;
  clearInterval(P.timer);
  SHOW.force = false;
  Object.assign(P, { pick: id, timer: 0, next: 0, until: Date.now() + P.WAIT, onEnd: id && typeof onEnd === "function" ? onEnd : null });
  if (end && was) {
    try {
      end(was);
    } catch (e) { /* an editor already gone */ }
  }
  if (!id) return;
  let until = P.until;
  const look = () => {
    if (P.gen !== gen) return;
    // the clock starts when they close (Home Assistant's card dialog under
    // its code editor, where ours is gone, counts: #58)
    if (DIALOG.open || EDITOR.shells.size) { until = P.until = Date.now() + P.WAIT; return; }
    if (Date.now() > P.until) return editorPreview(null);
    if (Date.now() < P.next || document.hidden || !SHOW.owner()) return;
    clearInterval(P.timer); // one try at a time, and no expiry while it runs
    Object.assign(P, { timer: 0, next: Infinity, until: Infinity });
    SHOW.force = true; // the viewer asked for it: plays even with reduced motion
    const again = () => { // it could not play now: tried again later, until the pick's own deadline
      if (P.gen !== gen) return;
      SHOW.force = false;
      Object.assign(P, { next: Date.now() + P.AGAIN, until, timer: setInterval(look, 400) });
    };
    SHOW.play(id).then((ok) => {
      if (P.gen !== gen) return;
      if (ok) editorPreview(null);
      else again();
    }, again);
  };
  P.timer = setInterval(look, 400);
}
// The pick waiting now, or null; a newly opened editor shows it in its row,
// and its onEnd replaces the one of the editor that picked it.
function editorPicked(onEnd) {
  const P = EDITOR_PICK;
  if (P.pick && typeof onEnd === "function") P.onEnd = onEnd;
  return P.pick;
}

// ==== card/40-today.js ====
// ---------------------------------------------------------------- "what's on today" card: the shell
// A second card (docs/DECISIONS.md, "The \"what's on today\" card"): no sky
// of its own; tapped, it explains what the Skyfolk card plays on the
// dashboard today, phase by phase. The core carries only this shell and the
// picker entry; the card's code is skyfolk-today.js next to the card,
// fetched once per page when the card is first placed (as the editor's).
// The core names the today file uses (written by the build, as kit).
const todayKit = () => ({ $, ABOUT, BACKGROUND_TYPES, CALENDARS, DAY, DAY_PHASES, LABELS, SEASONS, SHOW, agenda, beatOn, cell, countryName, dashReadOnly, dashTarget, defaultCultures, evening, follow, followedGroups, isEveryday, isPlainMap, line, out, ownDialog, pageLovelace, px, rule, seasonCtx, seasonOn, shown, skyOn, todaySource, uncoveredHome, viewFromUrl });
const TODAY = {
  ...lazyModule(NAMES.todayFile, () => todayKit()), // { mount, pointer, pure }
  failed: (e) => (e && e.sfVersion
    ? "This card is from another version: reload the page."
    : `This card could not be loaded (${NAMES.todayFile} should sit next to the Skyfolk card). Tap to try again.`),
};

// Where the card reads what plays: the first Skyfolk card drawing on the
// page (its config, its date, its weather and phase), else a stand-in made
// from this card's own config (the same keys: entity, sun, shows, seasonal)
// and hass, which draws nothing.
function todaySource(cfg, hass) {
  for (const c of SkyfolkCard._live) if (c._config && c._sc) return c;
  const o = Object.create(SkyfolkCard.prototype);
  o._config = cardSettings(cfg); // gated by version, defaults filled in, as the Skyfolk card's
  o._hass = hass || { states: {} };
  o._sc = o._scene(o._hass);
  return o;
}

class SkyfolkTodayCard extends HTMLElement {
  static getStubConfig() {
    return {};
  }

  // Its editor has no settings: it points to the Skyfolk card's editor
  // (SkyfolkTodayPointer, below).
  static getConfigElement() {
    return document.createElement(NAMES.todayEditorTag);
  }

  setConfig(config) {
    config = config || {};
    const bad = showsProblem(settingsGate(config).config);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = config;
    this._facts();
    if (this._ui) this._ui.update();
  }

  set hass(hass) {
    this._hass = hass;
    homeFrom(hass);
    this._facts();
    if (this._ui) this._ui.update();
  }

  // The calendar files of the card it reads (the settings todaySource
  // takes, without working out its scene): what plays there today is
  // worked out from them (CALENDARS, core/85-loader.js). It renders again
  // when one comes in (calendarsArrived); one that failed leaves its
  // holidays out. With reduced motion too (this card is text), never in a
  // hidden tab: the tab coming back asks (the listener below).
  _facts() {
    if (!this.isConnected || document.hidden) return;
    let cfg = null;
    for (const c of SkyfolkCard._live) if (c._config && c._sc) { cfg = c._config; break; }
    CALENDARS.forCfg(cfg || cardSettings(this._config || {}));
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 1;
  }

  connectedCallback() {
    SkyfolkTodayCard._live.add(this);
    this._facts();
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._ui || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:48px}</style>";
    TODAY.load().then((api) => {
      this._loading = false;
      if (!this._ui) this._ui = api.mount(this);
    }).catch((e) => {
      this._loading = false;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<ha-card style="display:block;padding:12px 16px;cursor:pointer">${TODAY.failed(e)}</ha-card>`;
      this.shadowRoot.firstChild.addEventListener("click", () => this.connectedCallback(), { once: true });
    });
  }

  disconnectedCallback() {
    SkyfolkTodayCard._live.delete(this);
    if (this._ui) this._ui.close();
  }
}
SkyfolkTodayCard._live = new Set(); // the today cards on the page
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const t of SkyfolkTodayCard._live) t._facts();
});
if (!customElements.get(NAMES.todayTag)) customElements.define(NAMES.todayTag, SkyfolkTodayCard);
// Its editor (docs/DECISIONS.md, "Its editor is a pointer"): a few lines in
// Home Assistant's dialog saying where Skyfolk's settings are, the Skyfolk
// card on this view or another one (read from the page's dashboard, read
// only). No controls: it never fires config-changed, so the dialog's Save
// stays off and Cancel asks nothing. Its words and code are in the today
// file (the dialog's preview card loads it anyway); the editor file is
// never fetched for it.
class SkyfolkTodayPointer extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._draw();
  }

  set hass(hass) {
    this._hass = hass;
  }

  get hass() {
    return this._hass;
  }

  // The dashboard's configuration, as Home Assistant hands it to a card
  // editor: where the Skyfolk card is when the page's own is not found.
  set lovelace(lovelace) {
    this._lovelace = lovelace;
    this._draw();
  }

  get lovelace() {
    return this._lovelace;
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._draw();
  }

  _draw() {
    if (!this.isConnected || !this.shadowRoot) return;
    TODAY.load().then((api) => { if (this.isConnected) api.pointer(this); }).catch((e) => {
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<p style="margin:8px 0;cursor:pointer;color:var(--primary-text-color)">${TODAY.failed(e)}</p>`;
      this.shadowRoot.firstChild.addEventListener("click", () => this._draw(), { once: true });
    });
  }
}
if (!customElements.get(NAMES.todayEditorTag)) customElements.define(NAMES.todayEditorTag, SkyfolkTodayPointer);
window.customCards = window.customCards || [];
if (!framedPage() && !window.customCards.some((c) => c && c.type === NAMES.todayTag)) {
  window.customCards.push({ type: NAMES.todayTag, name: NAMES.todayTitle, description: NAMES.todayDescription, preview: false });
}

// ==== card/41-about.js ====
// ---------------------------------------------------------------- "what's on today" card: the about files
// A show's "About today" text (docs/DECISIONS.md, "About files"):
// skyfolk-about-<id>.js (NAMES.aboutFile) next to this file like a show
// file, built from src/about/<id>.json; every show has one (the build fails
// otherwise). A module: `export const version`, `export const id` and the
// data as the default export. Asked for only by the today card's dialog when
// it opens, for the shows of that day, and by the visual editor when the
// user opens a holiday's row, for that holiday only (its summary); once per
// page per show, kept in memory. A failure (not fetched, another version or
// show) leaves the dialog's short view (the row: no text), says so once per
// show per page in the console, and is tried again, at another address, at
// the next opening. Nothing is stored.
// An about file's URL (as showUrl).
const aboutUrl = (moduleUrl, id, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.aboutFile}${id}.js`);
const ABOUT = {
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  // id → { data (once loaded), p (pending Promise), failed (the last try
  // failed), tries, said (a failure was logged) }
  state: new Map(),
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { data: null, p: null, failed: false, tries: 0, said: false });
    return this.state.get(id);
  },
  // The show's about data, if it is here (else null).
  get(id) { const st = this.state.get(id); return (st && st.data) || null; },
  // Did the last try for this show fail (and none is under way)?
  failed(id) { const st = this.state.get(id); return !!(st && st.failed && !st.p); },
  // Load one show's about file → Promise<the data>, or null (it failed).
  load(id) {
    const st = this.st(id);
    if (st.data) return Promise.resolve(st.data);
    if (st.p) return st.p;
    const file = `${NAMES.aboutFile}${id}.js`, want = VERSION + NAMES.stamp;
    st.p = Promise.resolve()
      .then(() => this.importer(aboutUrl(this.base, id, st.tries++)))
      .then((m) => {
        if (!m || m.version !== want) throw new Error(`${file} is from version ${m && m.version}, this card is ${want}`);
        if (m.id !== id || !m.default || typeof m.default !== "object") throw new Error(`${file} is not the about file of ${id}`);
        st.data = m.default;
        st.failed = false;
        return st.data;
      })
      .catch((e) => {
        st.failed = true;
        if (!st.said) st.said = true, console.warn(`${NAMES.log}: could not load ${file} (next to the card): ${e && e.message}; the "what's on today" card shows its short text (the editor's row, none) and tries again when it is next opened`);
        return null;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
};

// ==== card/50-dashboard.js ====
// ---------------------------------------------------------------- the Skyfolk dashboard
// A ready-made dashboard (docs/DECISIONS.md, "The Skyfolk dashboard"), listed
// by Home Assistant under Add dashboard, "Community dashboards". Home
// Assistant stores only its type and the settings; the views are worked out
// here each time it opens (a dashboard strategy): the Skyfolk card and the
// "what's on today" card on top, then a section of tiles per area. Nothing
// is requested and nothing is saved: Home Assistant does both.

// What gets a tile: the things of a home that somebody controls.
const ROOM_DOMAINS = Object.freeze(["light", "switch", "climate", "cover", "fan", "media_player", "lock", "humidifier", "water_heater", "vacuum", "lawn_mower", "valve", "alarm_control_panel"]);

// The rooms of the home → [{ name, badges, tiles }] in Home Assistant's own
// order of areas; an area with nothing to show is left out. The entities in
// no area come last, under `other`. Hidden, configuration and diagnostic
// entities, and those without a state, get no tile.
function dashboardRooms(hass, other = "Other") {
  const h = hass || {}, states = h.states || {}, reg = h.entities || {}, devices = h.devices || {}, areas = h.areas || {};
  const nameOf = (id) => String((states[id].attributes && states[id].attributes.friendly_name) || id);
  const lang = (h.locale && h.locale.language) || undefined;
  const by = new Map();
  for (const id of Object.keys(states)) {
    if (!ROOM_DOMAINS.includes(id.split(".")[0])) continue;
    const e = reg[id] || {};
    if (e.hidden || e.entity_category) continue;
    const a = e.area_id || (devices[e.device_id] || {}).area_id, key = areas[a] ? a : null;
    by.set(key, [...(by.get(key) || []), id]);
  }
  const tiles = (key) => (by.get(key) || []).sort((a, b) => nameOf(a).localeCompare(nameOf(b), lang) || (a < b ? -1 : 1));
  const out = [];
  for (const [id, a] of Object.entries(areas)) {
    const badges = [a.temperature_entity_id, a.humidity_entity_id].filter((x) => x && states[x]);
    if (by.has(id) || badges.length) out.push({ name: a.name, badges, tiles: tiles(id) });
  }
  if (by.has(null)) out.push({ name: other, badges: [], tiles: tiles(null) });
  return out;
}

// The dashboard's configuration for these settings (the Skyfolk card's own
// options, next to the strategy's `type`). Without an `entity` none is
// written: the card follows the first weather entity by id (weatherEntity),
// as the editor says, and the same one each time this is worked out. No view title: Home Assistant shows the dashboard's name.
function dashboardConfig(settings, hass) {
  const { type, ...own } = isPlainMap(settings) ? settings : {};
  const top = { type: "grid", column_span: 4, cards: [{ type: BACKGROUND_TYPES[0], ...own }, { type: TODAY_TYPE }] };
  const other = hass && typeof hass.localize === "function" ? hass.localize("ui.panel.lovelace.strategy.entities.other") : "";
  const rooms = dashboardRooms(hass, other || undefined).map((r) => ({
    type: "grid",
    cards: [
      { type: "heading", heading: r.name, ...(r.badges.length ? { badges: r.badges.map((entity) => ({ type: "entity", entity })) } : {}) },
      ...r.tiles.map((entity) => ({ type: "tile", entity })),
    ],
  }));
  return { views: [{ path: "home", type: "sections", max_columns: 4, sections: [top, ...rooms] }] };
}

class SkyfolkDashboard extends HTMLElement {
  static async generate(config, hass) {
    return dashboardConfig(config, hass);
  }

  // Edit dashboard: the Skyfolk card's own editor. Its settings are kept
  // next to the strategy's type, saved by Home Assistant's dialog.
  static getConfigElement() {
    return SkyfolkCard.getConfigElement();
  }

  static getCreateSuggestions() {
    return { title: NAMES.title, icon: "mdi:weather-partly-cloudy" };
  }
}
// Worked out again when one of these changes (a new device, a renamed area).
SkyfolkDashboard.registryDependencies = Object.freeze(["entities", "devices", "areas"]);

if (!customElements.get(NAMES.dashboardTag)) customElements.define(NAMES.dashboardTag, SkyfolkDashboard);
window.customStrategies = window.customStrategies || [];
if (!framedPage() && !window.customStrategies.some((s) => s && s.type === NAMES.dashboard)) {
  window.customStrategies.push({
    type: NAMES.dashboard,
    strategyType: "dashboard",
    name: NAMES.title,
    description: NAMES.dashboardDescription,
    documentationURL: "https://github.com/basile-done/skyfolk#a-ready-made-dashboard",
  });
}

// ==== card/99-test-hook.js ====
// ---------------------------------------------------------------- test hook
// For the tests and the self-test only (HA never imports it). Not an API.
export const __test = Object.freeze({
  VERSION, SELFTEST_API, selfTestUrl, showUrl, helperUrl, LOADER, kit, loadShow: (id) => LOADER.load(id), url: import.meta.url, ids: Object.freeze({ LAYER_ID, SHOW_ID, DECOR_ID }), names: NAMES,
  SF, ICONS, LABELS, nightHtml, SKY_PAINTER, SKY_COLOUR, CSS,
  PAL, fr, paint, lazyArt, UMBRELLA, SHARED_ART, LOOKS, looks: LOOKS.of, TOOLKIT,
  ancestors, viewRoot, rivalOnView, perches, cardsKey, route, PERCH_TOP, zoneBox, capShape, CAP_H,
  KEEP, keepClear, zoneHits, showRects, keepBelow, keepAbove, foldTranslates, axisMoves, scaleGrow, headroom, rigReach, turnsOf, platforms, PLATFORM_ROOM, KEEP_TOL, clearPath,
  CALENDAR, DAY, DATE, solarDate, afterNoon, resolveAll, forcedBeat, parsePick,
  SEASONS, season: (id) => showById(id), SHOW_ALIASES, showId, showIds, showById, makeSeason, defineSeason, factsOf, fromFacts, SHOW_FACTS, addFacts, CALENDARS, calendarUrl, calendarsOf, unknownIds, calendarsArrived, seasonOn, seasonFor, dueBeats, takeTurn, TURN, dueOwn, seasonCtx, beatCtx, phaseOk, beatNow, DAY_PHASES,
  parseUrlPreview, urlPreviewRead, urlPreview: () => URLP,
  PUDDLES, PUD, PUD_RAIN, PUD_FRAMES, PUD_PAL, pudArt, pudRate, pudReplay, pudSeen, pudFromHistory, pudLayout, pudStage, pudForced, footsteps, puddlesOn, skyOn,
  SHOW, DECOR, CAPS, DIALOG, dialogEvent, dialogReset, editDialogOpen, framedPage, ShowRun, SkyfolkCard, SkyfolkLegacyAlias, weatherEntity,
  CONFIG_DEFAULTS, CULTURES, CALENDAR_ORDER, CULTURE_COUNTRY, HOME_COUNTRY, homeFrom, calendarOf, defaultCultures, uncoveredHome, countryName, stubConfig, sunOf, culturesOf, preselected, showsProblem, isEveryday,
  SETTINGS, SHOWS_PARTS, settingsGate, versionsFor, storedVersion, wholeIn, bandsOf, BAND_KEYS, BAND_RANGE, cardSettings, SKY_PERCENT,
  HALVES, holidayKind, parseGroup, groupsOf, followedGroups, groupHas, showsReadable, groupsText, showsCanonical, withShows, showsFollow, showsSet, showsClear, newIn, releaseOf, RELEASE_RE,
  EDITOR, editorUrl, editorKit, editorPreview, editorPicked, EDITOR_PICK, SkyfolkEditorShell,
  lazyModule, TODAY, todayKit, todaySource, SkyfolkTodayCard, SkyfolkTodayPointer, ownDialog,
  ROOM_DOMAINS, dashboardRooms, dashboardConfig, SkyfolkDashboard, inSuggestion,
  ABOUT, aboutUrl,
  BACKGROUND_TYPES, TODAY_TYPE, HA_CARD_KEYS, viewCards, dashTarget, viewFromUrl, resetSettings, lovelaceOf, pageLovelace, dashReadOnly, VIEW_WALK,
  NO_PAINT, bgPaints, bgTextCovers, fullOpacity, viewHasBackground, bgCovers, viewBgRoot, viewBgEl, pageViewBackground, VIEW_BG, VIEW_COVER,
});
