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
