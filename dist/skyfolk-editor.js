// Skyfolk 0.3.5, the visual editor: built from src/editor/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when somebody opens the card's editor, never for a dashboard (dev/EDITOR.md).
export const version = "0.3.5";
export default function (K) {
"use strict";
const { $, ABOUT, BAND_KEYS, BAND_RANGE, CALENDARS, CALENDAR_ORDER, CONFIG_DEFAULTS, CORE_URL, CULTURES, DAY, DAY_PHASES, EDITOR, HALVES, NAMES, PARTS, SEASONS, SETTINGS, SF, SHOW_ALIASES, SKY_PERCENT, SkyfolkCard, SkyfolkTodayCard, agenda, bandsOf, bgCovers, blank, calendarsArrived, cardSettings, countryName, culturesOf, defaultCultures, diwali, editorPanel, editorPanels, editorPicked, editorPreview, follow, followedGroups, fr, grid, groupsText, hasOwn, holidayKind, homeFrom, isEveryday, isPlainMap, line, newIn, out, pageLovelace, parseGroup, preselected, px, rebuilt, resetSettings, resolveAll, rule, seasonOn, settingsGate, showById, showIds, shown, showsCanonical, showsClear, showsFollow, showsReadable, showsSet, stubConfig, sunOf, tint, uncoveredHome, versionsFor, viewBgEl, viewBgRoot, viewFromUrl, viewHasBackground, viewsOf, weatherEntity, wholeIn } = K;
{ // the editor's own code
// ==== editor/10-text.js ====
// The visual editor of the card (dev/EDITOR.md). This file is built into
// skyfolk-editor.js, which the card's editor shell (card/30-editor.js) loads
// only when somebody opens the card's editor (or Edit dashboard on the
// ready-made dashboard, card/50-dashboard.js). The editor reads only the
// `hass` object it is handed, makes no request and stores nothing; the only
// thing that persists is the configuration Home Assistant saves.
//
// ---------------------------------------------------------------- text
// Every string the editor shows, by key; {name} is a placeholder. English
// only for now, like the card: translating is a second table, not a rewrite.
// Show names stay as each show's facts write them.
const TEXT = {
  weather: "Weather",
  shows: "Shows",
  countries: "Calendars",
  holidays: "Holidays",
  everydayShows: "Everyday shows",
  rhythm: "Rhythm",
  sky: "Sky",
  advanced: "Advanced",
  // form fields
  "label.entity": "Weather entity",
  "label.feels_like": "Colour the sky by the \"feels like\" temperature",
  "label.seasonal": "Shows on",
  "label.breaks": "Take breaks",
  "label.play_minutes": "Play for (minutes)",
  "label.break_minutes": "Rest for (minutes)",
  "label.intensity": "Animation strength",
  "label.band_strength": "Temperature colour strength",
  "label.phase_strength": "Dawn and dusk tint",
  "label.sun": "Sun entity",
  "label.sky": "Sky and weather",
  "help.entityAuto": "Empty: follows the first weather entity (now {id})",
  "help.entityNone": "Empty: follows the first weather entity (there is none now)",
  "help.feels_like": "Off: the plain temperature",
  "help.seasonal": "Off: no shows; the sky stays",
  "help.breaks": "Off: the shows play without a pause",
  "help.play_minutes": "Minutes a show plays in one go, 1 to 99",
  "help.break_minutes": "Minutes of rest between two runs, 1 to 99",
  "help.intensity": "Speed and strength of the sky's animation, in percent: 30 to 150",
  "help.band_strength": "How far the temperature pushes the colours, in percent: 50 to 160",
  "help.phase_strength": "Strength of the dawn and dusk tint, in percent: 30 to 150",
  "help.sun": "Its elevation sets the time of day; empty: sun.sun",
  "help.sky": "Off: no sky behind the dashboard and no puddles. The dashboard keeps its own background. The weather strip stays, and the shows still play and still follow the real weather.",
  // with the sky off (sky: false), these say the same without the sky (skyTr)
  "label.feels_likeNoSky": "Use the \"feels like\" temperature",
  "help.seasonalNoSky": "Off: no shows; the weather strip stays",
  skyBothOff: "The sky and the shows are both off: only the weather strip shows.",
  weatherNoSky: "The strip and the shows follow this weather.",
  // the view has a background of its own, which wins over the sky (docs/DECISIONS.md, "The sky")
  viewBackground: "This view has its own background image, which covers the sky.",
  // its tooltip: the two ways out (the steps use Home Assistant's own words)
  "vbTip.open": "What can I do?",
  "vbTip.sky": "Keep the image and turn the sky off. The shows and the weather strip stay.",
  "vbTip.off": "Turn off the sky",
  "vbTip.done": "The sky is off. Press Save to keep it.",
  "vbTip.remove": "Or remove the view's background image to see the sky:",
  "vbTip.step1": "Close this dialog (Save keeps your changes here). If the dashboard is no longer in edit mode, select Edit dashboard at the top right.",
  "vbTip.step2": "Next to the view's name, select Edit view (the pencil).",
  "vbTip.step3": "Open the Background tab.",
  "vbTip.step4": "Under Background image, select Clear picture, or lower Background opacity to let the sky show through (not to 0: Home Assistant then shows the picture in full).",
  "vbTip.step5": "Select Save, then Done.",
  "label.bands": "Temperature bands (°C, the upper bound of each)",
  "band.freezing": "Freezing up to",
  "band.cold": "Cold up to",
  "band.cool": "Cool up to",
  "band.mild": "Mild up to",
  "band.warm": "Warm up to (hot above)",
  "help.bands": "Whole degrees from -60 to 60, on the \"feels like\" temperature",
  "help.whole": "A whole number from {lo} to {hi}",
  bandsOrder: "These bounds are out of order: each should be above the one before it. The card still works, but a band whose bound is not above the one before it is never used.",
  // the summary line under "Shows"
  calNational: "{name} national",
  calRegional: "{name} regional",
  noCountry: "No calendar chosen",
  noCountryHint: "Add a calendar below to play its holidays; the everyday shows play meanwhile.",
  // the same when the home's country has no calendar yet; "0": when the
  // browser cannot name the country
  noHome: "No calendar for {name} yet",
  noHome0: "No calendar for this home yet",
  noHomeHint: "Skyfolk has no calendar for {name} yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile.",
  noHome0Hint: "Skyfolk has no calendar for this home yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile.",
  added: "{n} added",
  offByYou: "{n} off",
  holidaysOn: "{n} holidays on",
  holidaysOn1: "1 holiday on",
  // the calendars
  addCountryLabel: "Add a calendar",
  "half.national": "National {n}",
  "half.regional": "Regional {n}",
  // a calendar's toggle button, said: its own words first, then the calendar's name
  "halfLabel.national": "National {n}, {name}",
  "halfLabel.regional": "Regional {n}, {name}",
  removeCountry: "Remove {name}",
  notHere: "Not in this version",
  calMissing: "The holidays of {list} could not be loaded: they are not listed here, and your choices for them are kept.",
  notHereHint: "Written by a newer release, or by hand: the card ignores it. Kept until you remove it.",
  remove: "Remove",
  "unknown.cultures": "calendar {key}",
  "unknown.holidays": "holiday {key}",
  "unknown.everyday": "everyday show {key}",
  "unknown.seasons": "show {key} (old seasons:)",
  // the holiday list
  search: "Search holidays, calendars, regions…",
  searchLabel: "Search holidays",
  sort: "Sort",
  sortDate: "By next date",
  sortName: "By name",
  country: "Calendar",
  kind: "Kind",
  state: "State",
  all: "All",
  followed: "Followed calendars",
  allCountries: "All calendars",
  anyKind: "Any kind",
  onAndOff: "On and off",
  kindNational: "National",
  kindRegional: "Regional",
  kindRegionalOf: "Regional · {regions}",
  stateOn: "On",
  stateOff: "Off",
  "follow.all": "Follow every holiday of {name} ({n}), also those added later",
  "follow.national": "Follow every national holiday of {name} ({n}), also those added later",
  "follow.regional": "Follow every regional holiday of {name} ({n}), also those added later",
  countNext: "The next {n} of {all} holidays",
  countFirst: "The first {n} of {all} holidays",
  countAll: "{n} holidays",
  countAll1: "1 holiday",
  countNone: "No holiday",
  countAndPicked: "{count}, and the preview you picked",
  countPickedOnly: "Only the preview you picked",
  showAll: "Show all {n}",
  showFewer: "Show fewer",
  noMatch: "No holiday matches.",
  noMatchFollowed: "No holiday you follow matches. Choose All calendars to look in every calendar.",
  noOtherMatch: "No other holiday matches.",
  noOtherMatchFollowed: "No other holiday you follow matches. Choose All calendars to look in every calendar.",
  noneFollowed: "No holiday followed yet. Add a calendar above, or choose All calendars.",
  offTag: "switched off by you",
  addedTag: "added by you",
  newIn: "New in {release}",
  clearN: "Clear my {n} changes",
  clear1: "Clear my change",
  clearAsk: "Clear {n} changes made by hand?",
  clearAsk1: "Clear 1 change made by hand?",
  clearYes: "Clear",
  keep: "Keep",
  onNow: "ON NOW",
  preview: "Preview {name}",
  previewWord: "Preview",
  more: "More about {name}",
  "date.lead": "Lead-up: {when}",
  "date.day": "The day: {when}",
  "date.after": "Afterglow: {when}",
  "date.days": "{when} ({days})",
  "date.phases": "{when}, {phases} only",
  "part.lead": "Lead-up",
  "part.day": "The day",
  "part.after": "Afterglow",
  copyLink: "Copy preview link",
  days1: "1 day",
  days: "{n} days",
  phasesFrom: "{part}: from {phase}",
  phasesOnly: "{part}: {phases} only",
  "partWord.lead": "the lead-up",
  "partWord.day": "the day",
  "partWord.after": "the afterglow",
  everydayWhen: "{when}, on days without a holiday",
  turns: "shares its day with {names}: they take turns",
  turnsIf: "would share its day with {names}",
  and: "{list} and {last}",
  // "With these settings": the panel under the card in the dialog's preview
  withThese: "With these settings",
  editOnly: "shown only while you edit",
  comingUp: "Coming up, the next {n} days",
  upNone: "No holiday in the next {n} days.",
  upEveryday: "Everyday shows ({list}) can play on the {n} days left free, when their weather comes.",
  upEveryday1: "Everyday shows ({list}) can play on the 1 day left free, when their weather comes.",
  upEverydayNone: "No day is left free for the everyday shows.",
  upNoEveryday: "No everyday show is on: the {n} days left free have the sky alone.",
  upOff: "Shows are switched off. The sky stays.",
  upNoEverydayNoSky: "No everyday show is on: the {n} days left free have no show.",
  upOffNoSky: "Shows are switched off. The weather strip stays.",
  "up.lead": "lead-up",
  "up.day": "the day",
  "up.after": "afterglow",
  upTurns: "takes turns",
  upHidden: "behind another show",
  upRun: "{when} {part}",
  "key.day": "the day",
  "key.near": "lead-up or afterglow",
  "key.turns": "takes turns",
  "key.hidden": "behind another show",
  // the conditions of an everyday show, in words (its weather facts)
  "family.clear": "under a clear sky",
  "family.partly": "under a partly cloudy sky",
  "family.cloudy": "under a cloudy sky",
  "family.rain": "while it rains",
  "family.storm": "in a storm",
  "family.snow": "while it snows",
  "family.fog": "in fog",
  "family.exceptional": "in exceptional weather",
  "band.any": "when it feels {band}",
  "phase.any": "at {phase}",
  "condition.any": "while the weather is {condition}",
  whenever: "whenever the weather fits",
  or: "{list} or {last}",
  // weather states in words (Home Assistant's own names otherwise, "-" as a blank)
  "state.clear-night": "clear",
  "state.partlycloudy": "partly cloudy",
  "state.lightning-rainy": "stormy with rain",
  "state.snowy-rainy": "sleet",
  // the preview
  pending: "{name}, {part}, plays on the dashboard when you close this dialog.",
  pendingEveryday: "{name} plays on the dashboard when you close this dialog.",
  pendingRow: "Plays {part} on the dashboard when you close this dialog.",
  pendingRowEveryday: "Plays on the dashboard when you close this dialog.",
  cancelPreview: "Cancel preview",
  cancelPreviewOf: "Cancel preview: {name}",
  cancelled: "Preview cancelled.",
  playing: "{name}, {part}, is playing in the preview.",
  playingEveryday: "{name} is playing in the preview.",
  playingRow: "Playing in the preview.",
  stop: "Stop",
  stopOf: "Stop the preview: {name}",
  stopped: "Preview stopped.",
  copied: "Preview link copied.",
  copyHere: "Copying did not work here. Copy the link from this field:",
  linkLabel: "Preview link of {name}",
  showsOff: "Shows are switched off.",
  reducedNote: "Animations are turned off on this device (reduced motion), so the card plays no shows here and the sky stays still. The ▶ preview still plays, with motion forced, for one window. Other devices are not affected.",
  reducedNoteNoSky: "Animations are turned off on this device (reduced motion), so the card plays no shows here. The ▶ preview still plays, with motion forced, for one window. Other devices are not affected.",
  // what the card needs and does not find (Home Assistant's own menu names)
  noSun: "No sun entity ({id}) found: the Sun integration is missing. The card works out the time of day from the home's location instead (Settings, System, General). To add it: Settings, Devices & services, Add integration, Sun.",
  sunOff: "The sun entity ({id}) is unavailable right now. Until it is back, the card works out the time of day from the home's location (Settings, System, General).",
  noSunId: "The sun entity ({id}) was not found. Check the sun option (Advanced). Until it is right, the card works out the time of day from the home's location (Settings, System, General).",
  noSunNoSky: "No sun entity ({id}) found: the Sun integration is missing. The card works out the time of day from the home's location instead (Settings, System, General). To add it: Settings, Devices & services, Add integration, Sun.",
  // ...and no location set in Home Assistant either: the clock sun (SF.clockSunAt)
  noSunClock: "No sun entity ({id}) found: the Sun integration is missing, and no location is set in Home Assistant, so the sky follows a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General. To add the Sun integration: Settings, Devices & services, Add integration, Sun.",
  noSunClockNoSky: "No sun entity ({id}) found: the Sun integration is missing, and no location is set in Home Assistant, so the shows follow a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General. To add the Sun integration: Settings, Devices & services, Add integration, Sun.",
  sunOffClock: "The sun entity ({id}) is unavailable right now, and no location is set in Home Assistant, so until it is back the sky follows a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  sunOffClockNoSky: "The sun entity ({id}) is unavailable right now, and no location is set in Home Assistant, so until it is back the shows follow a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  noSunIdClock: "The sun entity ({id}) was not found. Check the sun option (Advanced). No location is set in Home Assistant either, so until it is right the sky follows a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  noSunIdClockNoSky: "The sun entity ({id}) was not found. Check the sun option (Advanced). No location is set in Home Assistant either, so until it is right the shows follow a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  // a sun entity there, but no location set in Home Assistant: the clock sun
  // too (the entity would place the sun at 0° N 0° E)
  noPlaceClock: "No location is set in Home Assistant, so the sky follows a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  noPlaceClockNoSky: "No location is set in Home Assistant, so the shows follow a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.",
  noWeatherId: "The weather entity {id} was not found, so the card shows \"Weather unavailable\" and the sky stays neutral. Pick another weather entity or remove the option.",
  noWeatherIdNoSky: "The weather entity {id} was not found, so the strip shows \"Weather unavailable\" and the shows play in a neutral weather (cloudy, cool). Pick another weather entity or remove the option.",
  // what a weather entity does not give (the card's fallbacks, card/20-card.js _scene, SF.feelsLike)
  capTemp: "{id} gives no temperature, so the sky's colours stay on the \"cool\" band and the weather strip shows no temperature.",
  capTempNoSky: "{id} gives no temperature, so the shows take the \"cool\" band and the weather strip shows no temperature.",
  capFeels: "{id} gives no {what}, so \"feels like\" uses an estimate for it: {guess}.",
  andNo: "and no",
  "cap.humidity": "humidity",
  "cap.wind": "wind speed",
  "guess.humidity": "50% humidity",
  "guess.wind": "a calm wind",
  // the closed headers of the fold-away sections
  "val.noBreaks": "Plays without a pause",
  "val.breaks": "Plays {play} min, rests {rest} min",
  "val.auto": "First weather entity, now {who}",
  "val.noEntity": "No weather entity",
  "val.feelsOn": "feels-like colours on",
  "val.feelsOff": "feels-like colours off",
  "val.feelsOnNoSky": "\"feels like\" on",
  "val.feelsOffNoSky": "\"feels like\" off",
  "val.skyDefault": "Default strengths",
  "val.skyOff": "Off: the dashboard keeps its own background",
  "val.viewBackground": "Covered by the view's background image",
  "short.intensity": "Animation",
  "short.band_strength": "Temperature colour",
  "short.phase_strength": "Dawn and dusk",
  "val.bandsDefault": "default temperature bands",
  "val.bandsCustom": "own temperature bands",
  "warn.noWeather": "No weather entity found",
  "warn.noWeatherId": "{id} not found",
  "warn.capTemp": "No temperature from {id}",
  "warn.capFeels": "\"Feels like\" estimated",
  "warn.noSun": "No sun entity found",
  "warn.sunOff": "{id} unavailable",
  "warn.noPlace": "No location set",
  noWeather: "No weather entity found. The card plays a clear sky and its strip says \"No weather entity\". To add one: Settings, Devices & services, Add integration, then a weather integration (for example Met.no or Open-Meteo).",
  noWeatherNoSky: "No weather entity found. The shows play as under a clear sky and the strip says \"No weather entity\". To add one: Settings, Devices & services, Add integration, then a weather integration (for example Met.no or Open-Meteo).",
  // reset by an update, Reset all
  resetByUpdate: "Reset by an update: {list}. The value stored before has no effect now; it is dropped when you change any setting and save.",
  "setting.shows.cultures": "the calendars followed",
  "setting.shows.holidays": "the holidays ticked by hand",
  "setting.shows.everyday": "the everyday shows",
  resetAll: "Reset all",
  resetAsk: "Every setting of the card goes back to its default. Nothing is stored until you press Save.",
  resetYes: "Reset all settings",
  // what the editor cannot show
  unreadable: "This part was written by hand in a form the editor does not know; edit it in YAML.",
  alsoYaml: "Also set in YAML: {keys}",
};
// The text for key, with {name} placeholders filled in from vars.
const tr = (key, vars = {}) => String(TEXT[key] == null ? key : TEXT[key]).replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));
// The same with the sky off (noSky: sky: false): the key's "NoSky" text
// where it has one (docs/DECISIONS.md, "Shows without the sky").
const skyTr = (key, vars = {}, noSky = false) => tr(noSky && TEXT[`${key}NoSky`] != null ? `${key}NoSky` : key, vars);

// ==== editor/20-config.js ====
// ---------------------------------------------------------------- the configuration (pure)
// The editor keeps the configuration Home Assistant gave it and applies each
// change to it. What it hands back is always the canonical form, the
// smallest YAML that says what the user chose (dev/EDITOR.md, "The stored
// YAML"):
//   - a value equal to its default (CONFIG_DEFAULTS, the card's own table)
//     is left out, and so is an empty entity;
//   - shows.holidays holds only the holidays whose switch differs from what
//     the calendars in force preselect, shows.everyday only the everyday
//     shows that differ from their default; shows.cultures is left out
//     when the card names no calendar and nothing by hand (an empty list is
//     written: none); pinned() writes it down in any case, and the editor
//     hands every change but "Reset all" to Home Assistant pinned;
//   - the old seasons: is moved into shows on the first write, where both
//     name a show shows wins; ids the build does not know stay where they are;
//   - keys the configuration had keep their place, a new key goes where the
//     README's table puts it; ids are sorted. The same choices give the same
//     text;
//   - everything the editor has no control for is kept as it is, and so is a
//     shows part it cannot read (the card refuses it; the editor says so).
// Which shows are on, and the smallest form of the shows part, come from the
// core (seasonOn, preselected, showsCanonical, showsFollow, showsSet,
// showsClear), so the card and the editor cannot disagree. A value stored
// under another version of its setting is dropped on the first write
// (settingsGate), and `versions` is written for settings above version 1
// (versionsFor).

// The README's order of the options.
const KEY_ORDER = ["type", "entity", "sun", "sky", "intensity", "feels_like", "band_strength", "phase_strength", "bands", "seasonal", "shows", "seasons", "breaks", "play_minutes", "break_minutes", "puddles", "seasonal_preview", "preview", "versions"];
// Skyfolk's own options without a control ("Also set in YAML"); other keys
// (Home Assistant's, other tools' such as card_mod) are kept silently.
const UNCONTROLLED = ["puddles", "preview", "seasonal_preview"];
// Options no longer read (docs/DECISIONS.md, "Schedule"): dropped on Save.
const DROPPED = ["seasonal_run", "seasonal_pause"];
// The sliders: [lowest, highest, step], the card's own ranges: the sky's
// three strengths in whole percents (SKY_PERCENT, version 2 of each).
const NUMBERS = Object.fromEntries(Object.entries(SKY_PERCENT).map(([k, [lo, hi]]) => [k, [lo, hi, 1]]));
// The whole-number fields (docs/DECISIONS.md, "Visual editor", "Number
// fields"): [lowest, highest]; two digits, a minus sign only where the range
// goes below 0.
const WHOLE = { play_minutes: [1, 99], break_minutes: [1, 99] };
const BAND_FIELD = BAND_RANGE;
// The search is the only free text: never stored, at most this long.
const SEARCH_MAX = 64;

const holidaysOf = () => SEASONS.filter((s) => !isEveryday(s));
const everydayOf = () => SEASONS.filter(isEveryday);
// A show by id; an old id (SHOW_ALIASES) gives its new show, so a config that names one shows it ticked.
const byId = (id) => showById(id);
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));
// Calendars in the order the editor shows them: the order people are
// offered them in (CALENDAR_ORDER), then any other id (a calendar of a newer
// release, kept), alphabetically; each once. (The stored list keeps its own
// order: core's groupsText.)
function sortCultures(list) {
  const ids = CALENDAR_ORDER, rank = (c) => (ids.includes(c) ? ids.indexOf(c) : ids.length);
  return [...new Set(list)].sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : a > b ? 1 : 0));
}
// The configuration as the card plays it (a value stored under another
// version of its setting taken out): what every row, count and switch reads.
const gated = (cfg) => settingsGate(isPlainMap(cfg) ? cfg : {}).config;
// The settings an update reset (their stored value has no effect; dropped on Save).
const resetBy = (cfg) => settingsGate(isPlainMap(cfg) ? cfg : {}).reset;
// The calendars this version knows that a card follows at least half of.
const followedCalendars = (cfg) => sortCultures(Object.entries(followedGroups(gated(cfg))).filter(([c, g]) => CULTURES[c] && (g.national || g.regional)).map(([c]) => c));

// Can the editor read the shows part (shows and the old seasons)?
const readable = (cfg) => showsReadable(gated(cfg));

// The keys in their places: those of `had` keep their order; each new one
// goes before the first known key that the README's table puts after it.
function ordered(out, had) {
  const rank = (k) => (KEY_ORDER.includes(k) ? KEY_ORDER.indexOf(k) : KEY_ORDER.length);
  const keys = had.filter((k) => Object.prototype.hasOwnProperty.call(out, k));
  for (const k of Object.keys(out).filter((x) => !had.includes(x)).sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1))) {
    const i = keys.findIndex((x) => KEY_ORDER.includes(x) && rank(x) > rank(k));
    keys.splice(i < 0 ? keys.length : i, 0, k);
  }
  return Object.fromEntries(keys.map((k) => [k, out[k]]));
}

// The canonical form of a configuration. had: the keys of the configuration
// before the change (their order is kept); pin: write shows.cultures down
// even when the card names no calendar (pinned). A value stored under another
// version of its setting, and the options no longer read, are dropped.
function canonical(cfg, had, pin = false) {
  const src = gated(cfg);
  const out = {};
  for (const [k, raw] of Object.entries(src)) {
    if (DROPPED.includes(k)) continue;
    const v = numbersAsRead(k, raw);
    if (Object.prototype.hasOwnProperty.call(CONFIG_DEFAULTS, k) && v === CONFIG_DEFAULTS[k]) continue;
    if (k === "entity" && (v == null || v === "")) continue;
    if (k === "bands" && isPlainMap(v) && !Object.keys(v).length) continue;
    out[k] = v;
  }
  if (showsReadable(src)) {
    const w = showsCanonical(src, pin);
    delete out.shows;
    delete out.seasons;
    if (w.shows) out.shows = w.shows;
    if (w.seasons) out.seasons = w.seasons;
  }
  const v = { ...keptVersions(src.versions, out), ...(versionsFor(out) || {}) };
  if (Object.keys(v).length) out.versions = Object.fromEntries(Object.keys(v).sort().map((n) => [n, v[n]]));
  else delete out.versions;
  return ordered(out, had || Object.keys(src));
}
// The configuration the editor hands Home Assistant on a change: canonical,
// with shows.cultures written down, the calendars in force (on a card
// without them its home's calendar, or [] when Skyfolk has none or no
// country is set), so that a saved card no longer depends on the home.
// Only "Reset all" (and the card picker's stub) leave a card bare.
const pinned = (cfg) => (isPlainMap(cfg) ? canonical(cfg, Object.keys(cfg), true) : cfg);
// A stored number as the card reads it, so the text says what plays: the
// rhythm's minutes whole from 1 to 99 and the sky's strengths whole percents
// in their ranges (wholeIn; what is not a number gives the default, which is
// left out), the bands whole degrees in BAND_RANGE
// (bandsOf; a band at its default, or not a number, is left out). Keys of
// bands that are not bands are kept as they are. Other values unchanged.
function numbersAsRead(k, v) {
  if (hasOwn(WHOLE, k)) return wholeIn(v, CONFIG_DEFAULTS[k], ...WHOLE[k]);
  if (hasOwn(SKY_PERCENT, k)) return wholeIn(v, CONFIG_DEFAULTS[k], ...SKY_PERCENT[k]);
  if (k !== "bands" || !isPlainMap(v)) return v;
  const known = bandsOf(v), out = {};
  for (const [b, x] of Object.entries(v)) {
    if (!BAND_KEYS.includes(b)) out[b] = x;
    else if (hasOwn(known, b) && known[b] !== SF.BANDS_DEFAULT[b]) out[b] = known[b];
  }
  return out;
}
// The `versions` entries of settings this build does not know (a newer
// release's, after a downgrade), kept while their key is still there:
// "name" a key of the card, "part.name" a key of that map ("shows.x").
function keptVersions(stored, out) {
  if (!isPlainMap(stored)) return {};
  const there = (name) => {
    const i = name.indexOf(".");
    if (i < 0) return hasOwn(out, name);
    const m = out[name.slice(0, i)];
    return isPlainMap(m) && hasOwn(m, name.slice(i + 1));
  };
  return Object.fromEntries(Object.entries(stored).filter(([n]) => !hasOwn(SETTINGS, n) && n !== "versions" && there(n)));
}

// ---- the whole-number fields (docs/DECISIONS.md, "Visual editor", "Number fields")
// What a field keeps of what was typed or pasted: digits only, two at most,
// and a leading minus sign where the field allows one (neg; the hyphen or
// the true minus sign U+2212, kept as a hyphen). Anything else is dropped as
// it arrives.
function digits(text, neg = false) {
  const s = String(text == null ? "" : text);
  return (neg && /^\s*[-\u2212]/.test(s) ? "-" : "") + s.replace(/\D/g, "").slice(0, 2);
}
// Are the temperature bands' bounds out of order (a bound not above the one
// before it, so its band is never used)? The card copes; the editor says so.
function bandsOutOfOrder(cfg) {
  const b = effective(cfg).bands;
  return BAND_KEYS.some((k, i) => i > 0 && !(b[k] > b[BAND_KEYS[i - 1]]));
}
// The number a field's text gives, when it is a whole number in [lo, hi];
// else null (empty, "-", out of range): nothing is written, and the field
// shows the last good value again when it is left.
function wholeOf(text, lo, hi) {
  const s = digits(text, lo < 0);
  if (!/^-?\d+$/.test(s)) return null;
  const n = Number(s);
  return Number.isInteger(n) && n >= lo && n <= hi ? n : null;
}
// A slider's value, when it is a whole number in its range (whatever the
// slider's number box was given: a decimal is not taken); else null.
function fit(key, v) {
  const r = NUMBERS[key];
  if (!r) return v;
  const n = typeof v === "number" ? v : v === "" || v == null ? NaN : Number(v);
  return Number.isInteger(n) && n >= r[0] && n <= r[1] ? n : null;
}

// A holiday's state in the list (the four checkbox states of the plan):
// "inherited" (on because a followed group contains it: a grey tick),
// "excluded" (a followed group contains it, unticked by hand: empty, "switched
// off by you"), "added" (ticked by hand, no followed group contains it: a
// coloured tick), "off" (empty).
function rowState(s, cfg) {
  const g = gated(cfg), on = seasonOn(s, g), pre = preselected(s, culturesOf(g));
  return on ? (pre ? "inherited" : "added") : pre ? "excluded" : "off";
}

// A value the editor writes is chosen under the installed version of its
// setting: its `versions` entry says so before the configuration is gated
// (canonical then keeps an entry only for a version above 1).
function chosen(c, key) {
  if (hasOwn(SETTINGS, key)) c.versions = { ...(isPlainMap(c.versions) ? c.versions : {}), [key]: SETTINGS[key] };
  return c;
}

// The changes the editor makes: each takes the configuration and returns
// the new one in canonical form.
const CHANGE = {
  // One option: a value, or empty (undefined, null, "") to remove it.
  option(cfg, key, value) {
    const c = { ...cfg }, v = fit(key, value);
    if (v === null) return cfg; // a number not (yet) usable: nothing changes
    if (v === undefined || v === "") delete c[key];
    else chosen(c, key)[key] = v;
    return canonical(c, Object.keys(cfg));
  },
  // A whole-number field's text (play_minutes, break_minutes): written as a
  // number when it is one in range, else nothing changes.
  whole(cfg, key, text) {
    const r = WHOLE[key], n = r ? wholeOf(text, r[0], r[1]) : null;
    return n === null ? cfg : CHANGE.option(cfg, key, n);
  },
  // A temperature band's upper bound (whole degrees in BAND_RANGE): written
  // only where it differs from the default; other keys of bands are kept.
  band(cfg, key, text) {
    const n = BAND_KEYS.includes(key) ? wholeOf(text, ...BAND_FIELD) : null;
    if (n === null) return cfg;
    const b = { ...(isPlainMap(cfg.bands) ? cfg.bands : {}) };
    if (n === SF.BANDS_DEFAULT[key]) delete b[key];
    else b[key] = n;
    const c = chosen({ ...cfg, bands: b }, "bands");
    if (!Object.keys(b).length) delete c.bands;
    return canonical(c, Object.keys(cfg));
  },
  // Switches by id: { "rusalii-ro": false, snowman: true }. Unknown ids are ignored.
  shows(cfg, set) {
    if (!readable(cfg)) return cfg;
    return canonical(showsSet(gated(cfg), set), Object.keys(cfg));
  },
  // A click on a holiday's checkbox: the plan's table (a grey tick unticks
  // it, "switched off by you" goes back to the grey tick, a coloured tick
  // unticks it, an empty box ticks it, coloured).
  toggle(cfg, id) {
    const s = byId(id);
    if (!s || !readable(cfg)) return cfg;
    return CHANGE.shows(cfg, { [id]: !seasonOn(s, gated(cfg)) });
  },
  // Follow a group or stop following it: calendar, half ("national",
  // "regional", or null for the whole country), on (core: showsFollow).
  follow(cfg, calendar, half, on) {
    if (!readable(cfg) || !CULTURES[calendar]) return cfg;
    return canonical(showsFollow(gated(cfg), calendar, half, on), Object.keys(cfg));
  },
  // "Clear my changes": every holiday as the followed groups say.
  clear(cfg) {
    if (!readable(cfg)) return cfg;
    return canonical(showsClear(gated(cfg)), Object.keys(cfg));
  },
  // "Reset all": every setting back to what a new card gets: `type` and
  // Home Assistant's own keys (where the card sits, when it shows) stay; the
  // rest is the card picker's stub (stubConfig): the first weather entity by
  // id that is available and gives a temperature, else the first by id; no
  // shows.cultures, so the card follows its home's calendar (or none where
  // Skyfolk has none: defaultCultures).
  reset(cfg, hass) {
    return canonical({ ...resetSettings(cfg), ...stubConfig(hass) }, Object.keys(isPlainMap(cfg) ? cfg : {}));
  },
  // Remove an entry this version does not know ("not in this version"):
  // kind "cultures" (an entry), "holidays", "everyday" or "seasons" (an id).
  drop(cfg, kind, key) {
    const c = { ...cfg };
    if (kind === "seasons" && isPlainMap(c.seasons)) {
      const { [key]: gone, ...rest } = c.seasons;
      if (Object.keys(rest).length) c.seasons = rest;
      else delete c.seasons;
    } else if (isPlainMap(c.shows)) {
      const sh = { ...c.shows };
      if (kind === "cultures" && Array.isArray(sh.cultures)) sh.cultures = sh.cultures.filter((e) => e !== key);
      else if (isPlainMap(sh[kind])) { const { [key]: gone, ...rest } = sh[kind]; sh[kind] = rest; }
      c.shows = sh;
    }
    return canonical(c, Object.keys(cfg));
  },
};

// The values the forms show: every option as the card plays it, with its
// default filled in (gated by version, whole numbers checked).
function effective(cfg) {
  const d = cardSettings(isPlainMap(cfg) ? cfg : {});
  return { ...d, entity: typeof d.entity === "string" ? d.entity : "", bands: { ...SF.BANDS_DEFAULT, ...(isPlainMap(d.bands) ? d.bands : {}) } };
}
// Is the sky off (sky: false)? The texts that speak of the sky then say
// the same without it (skyTr).
const noSky = (cfg) => effective(cfg).sky === false;

// The number of holidays of a calendar's half ("national", "regional").
const halfCount = (calendar, half) => holidaysOf().filter((s) => (s.cultures || []).includes(calendar) && holidayKind(s) === half).length;
// The country blocks: one per calendar followed (this version's), in order,
// with its two halves (the toggle buttons "National n", "Regional n") and their counts.
function calendarBlocks(cfg) {
  const g = followedGroups(gated(cfg));
  return followedCalendars(cfg).map((c) => ({
    calendar: c, name: CULTURES[c],
    national: { on: !!g[c].national, n: halfCount(c, "national") },
    regional: { on: !!g[c].regional, n: halfCount(c, "regional") },
  }));
}
// The calendars that can be added: this version's calendars not followed,
// in the order people are offered them (CALENDAR_ORDER).
const addable = (cfg) => CALENDAR_ORDER.filter((c) => !followedCalendars(cfg).includes(c)).map((value) => ({ value, label: CULTURES[value] }));
// The entries this version does not know, kept and listed "not in this
// version" with a remove button: [{ kind, key }]. While a calendar's file
// did not load (CALENDARS.missing), a holiday or show id that is not known
// may be one of its holidays: it is not listed (missingCalendars says so).
function unknowns(cfg) {
  const c = isPlainMap(cfg) ? cfg : {}, sh = isPlainMap(c.shows) ? c.shows : {}, out = [], gaps = CALENDARS.missing().length > 0;
  for (const e of Array.isArray(sh.cultures) ? sh.cultures : []) { const p = parseGroup(e); if (!p || !CULTURES[p.calendar]) out.push({ kind: "cultures", key: e }); }
  for (const k of ["holidays", "everyday"]) for (const id of Object.keys(isPlainMap(sh[k]) ? sh[k] : {})) if (!byId(id) && !(gaps && k === "holidays")) out.push({ kind: k, key: id });
  if (!gaps) for (const id of Object.keys(isPlainMap(c.seasons) ? c.seasons : {})) if (!byId(id)) out.push({ kind: "seasons", key: id });
  return out;
}
// The note on calendars whose file did not load: their holidays are not
// listed and the choices made for them are kept → "" when there is none.
function missingCalendars() {
  const miss = CALENDARS.missing();
  return miss.length ? tr("calMissing", { list: andList(miss.map((k) => CULTURES[k])) }) : "";
}

// With no calendar followed, which words (the summary's first part and the
// hint under it): "No calendar chosen", or, when Skyfolk has no calendar
// for the home's country (uncoveredHome), "No calendar for Czechia yet"
// (named in the language of locale), or "No calendar for this home yet" when
// the country cannot be named or the home has none → { label, hint }.
function noneText(locale) {
  const c = uncoveredHome();
  if (!c) return { label: tr("noCountry"), hint: tr("noCountryHint") };
  const country = countryName(c, locale);
  return country ? { label: tr("noHome", { name: country }), hint: tr("noHomeHint", { name: country }) } : { label: tr("noHome0"), hint: tr("noHome0Hint") };
}
// The summary line: "Romania · Serbia regional · 2 added · 1 off · 27
// holidays on"; with no calendar followed it says so (noneText), and the
// hint under it invites the user to add one.
// null when the shows part cannot be read.
function summary(cfg, locale) {
  if (!readable(cfg)) return null;
  const g = gated(cfg), groups = followedGroups(g), hol = holidaysOf();
  const cals = sortCultures(Object.keys(groups)).filter((c) => CULTURES[c] && (groups[c].national || groups[c].regional)).map((c) => {
    const name = CULTURES[c] || c, x = groups[c];
    return x.national && x.regional ? name : tr(x.national ? "calNational" : "calRegional", { name });
  });
  const states = hol.map((s) => rowState(s, g));
  const added = states.filter((x) => x === "added").length, off = states.filter((x) => x === "excluded").length;
  const on = g.seasonal === false ? 0 : states.filter((x) => x === "inherited" || x === "added").length;
  const parts = cals.length ? [...cals] : [noneText(locale).label];
  if (added) parts.push(tr("added", { n: added }));
  if (off) parts.push(tr("offByYou", { n: off }));
  parts.push(on === 1 ? tr("holidaysOn1") : tr("holidaysOn", { n: on }));
  return { text: parts.join(" · "), calendars: cals, added, off, on, none: !cals.length, changed: added + off };
}
// The options present in the YAML that the editor has no control for.
const alsoYaml = (cfg) => Object.keys(cfg).filter((k) => UNCONTROLLED.includes(k));

// What the card needs and the hass it is handed does not have: { weather:
// "none" when there is no weather.* entity and none is set (the card plays a
// clear sky), "entity" when the set `entity` is not there (the card shows
// "Weather unavailable"; weatherId names it), else null; sun: the sun
// entity's id when that is absent or unavailable (sunWhy: "absent" or
// "unavailable"), else null; clock: true when Home Assistant's config is
// there without a usable location (SF.homePlace), so the card follows the
// clock sun, a sun entity or not }. Nothing before hass arrives.
function missing(raw, h) {
  const st = h && h.states, cfg = gated(raw);
  if (!st) return { weather: null, weatherId: null, sun: null, sunWhy: null, clock: false };
  const id = typeof cfg.sun === "string" && cfg.sun ? cfg.sun : CONFIG_DEFAULTS.sun, s = st[id];
  const wid = typeof cfg.entity === "string" && cfg.entity ? cfg.entity : null;
  const weather = wid ? (st[wid] ? null : "entity") : Object.keys(st).some((k) => k.startsWith("weather.")) ? null : "none";
  const off = !s ? "absent" : s.state === "unavailable" || s.state === "unknown" ? "unavailable" : null;
  // without a location, the card follows the clock sun (card/20-card.js
  // sunOf, SF.clockSunAt): a fixed day, even with a sun entity
  const clock = !!h.config && typeof h.config === "object" && !SF.homePlace(h.config);
  return { weather, weatherId: weather === "entity" ? wid : null, sun: off ? id : null, sunWhy: off, clock };
}

// What the weather entity the card follows does not give, and how the
// card copes (card/20-card.js _scene, SF.feelsLike), each value a number
// as the card reads it (null and "" are none, never 0): no temperature: the
// sky's colours stay on the "cool" band and the strip shows none; with
// "feels like" on, no humidity or no wind speed: 50% humidity and a calm
// wind are assumed for what is missing. → the notes, in words ([] before hass, for an entity that is
// missing or unavailable: missing() says so).
const hasNumber = (v) => v != null && v !== "" && Number.isFinite(Number(v));
function weatherNotes(raw, h) {
  const st = h && h.states, e = effective(raw);
  const id = st ? weatherEntity(e.entity || undefined, st) : null, w = id ? st[id] : null;
  if (!w || w.state === "unavailable" || w.state === "unknown") return [];
  const a = w.attributes || {};
  if (!hasNumber(a.temperature)) return [{ key: "capTemp", text: skyTr("capTemp", { id }, !e.sky), short: tr("warn.capTemp", { id }) }];
  if (!e.feels_like) return [];
  const gone = ["humidity", "wind"].filter((k) => !hasNumber(a[k === "wind" ? "wind_speed" : k]));
  if (!gone.length) return [];
  const no = (k) => tr(`cap.${k}`);
  return [{ key: "capFeels", text: tr("capFeels", { id, what: gone.map(no).join(` ${tr("andNo")} `), guess: andList(gone.map((k) => tr(`guess.${k}`))) }), short: tr("warn.capFeels") }];
}
// The view's own background (viewHasBackground, bgCovers, viewBgEl,
// viewBgRoot): core/78-view-background.js, shared with the card.

// What the closed header of each fold-away section says is set.
function rhythmValue(cfg) {
  const e = effective(cfg);
  return e.breaks ? tr("val.breaks", { play: e.play_minutes, rest: e.break_minutes }) : tr("val.noBreaks");
}
function weatherValue(cfg, h) {
  const e = effective(cfg), st = (h && h.states) || {}, id = e.entity || weatherEntity(undefined, st);
  const name = id && st[id] && st[id].attributes && st[id].attributes.friendly_name;
  const who = !id ? tr("val.noEntity") : name ? `${name} (${id})` : id;
  return `${!e.entity && id ? tr("val.auto", { who }) : who} · ${skyTr(e.feels_like ? "val.feelsOn" : "val.feelsOff", {}, !e.sky)}`;
}
function skyValue(cfg) {
  const e = effective(cfg);
  if (!e.sky) return tr("val.skyOff");
  const changed = Object.keys(SKY_PERCENT).filter((k) => e[k] !== CONFIG_DEFAULTS[k]);
  return changed.length ? changed.map((k) => `${tr(`short.${k}`)} ${e[k]}%`).join(" · ") : tr("val.skyDefault");
}
function advancedValue(cfg) {
  const e = effective(cfg), own = BAND_KEYS.some((k) => e.bands[k] !== SF.BANDS_DEFAULT[k]);
  return `${e.sun} · ${tr(own ? "val.bandsCustom" : "val.bandsDefault")}`;
}

// ---- rows of the lists
// The other names of each show in the language of its own country
// ({ "paste-ro": ["Paști"] }), which the search finds: each
// show file's `aka` (dev/SEASONS.md), written here by the build.
const SHOW_AKA = {"advent-de":["Adventszeit","Adventssonntag"],"anul-nou-ro":["Revelion"],"arbor-day-us":["National Arbor Day"],"barbaratag-de":["Barbarazweige"],"bele-poklade-rs":["Proštene poklade","Proćke","Bela nedelja"],"biikebrennen-de":["Biike"],"boboteaza-ro":["Botezul Domnului"],"bogojavljenje-rs":["Богојављење","Krstovdan"],"bonfires-on-the-levee-us":["Christmas Eve Bonfires"],"boys-day-us":["Children's Day","Tango no Sekku"],"bozic-rs":["Божић"],"braderie-de-lille-fr":["la Grande Braderie"],"braemar-gathering-gb":["Braemar Royal Highland Gathering"],"brunnenfest-de":["Wunsiedler Brunnenfest"],"calennig-gb":["Hel Calennig"],"carnaval-de-dunkerque-fr":["Les Trois Joyeuses","Bande des Pêcheurs","Visschersbende"],"carnaval-nl":["Vastelaovend"],"dan-primirja-rs":["Дан примирја","Dan primirja u Prvom svetskom ratu"],"dia-di-rincon-nl":["Rincon Day"],"diwali-us":["Festival of Lights"],"djurdjevdan-rs":["Ђурђевдан","Djurdjevdan"],"duzijanca-rs":["Дужијанца","Dan Dužijance"],"edinburgh-fringe-gb":["Edinburgh Festival Fringe"],"epiphanie-fr":["galette des rois","fête des Rois","jour des Rois"],"epiphany-us":["Greek Orthodox Epiphany cross dive"],"erntedank-de":["Erntedankfest","Erntekrone"],"erster-mai-de":["Tanz in den Mai","Maibaum","Tag der Arbeit"],"espirito-santo-pt":["Festas do Espírito Santo","Festas do Divino Espírito Santo"],"farolitos-us":["Luminarias"],"fastnacht-de":["Schwäbisch-alemannische Fastnacht","Fasnacht"],"festa-dos-rapazes-pt":["Festa de Natal","Festa dos Caretos"],"fet-kaf-fr":["20 désanm","Fête réunionnaise de la liberté"],"fete-des-lumieres-fr":["Fête des Lumières","Les Illuminations","lumignons"],"flamme-du-canigou-fr":["Flamme du Canigou","Focs de Sant Joan","Feux de la Saint-Jean"],"florii-ro":["Duminica Floriilor"],"friedensfest-de":["Friedenstafel"],"fronleichnam-de":["Prangertag","Blumenteppich"],"funkenfeuer-de":["Funkensonntag","Funken"],"gayant-fr":["Gayant","faire Gayant"],"geissbock-de":["Geißbock","Pfingstdienstag","Tributbock"],"georgiritt-de":["Traunsteiner Georgiritt"],"groningens-ontzet-nl":["Bommen Berend","Gronings Ontzet"],"guadalupe-us":["Día de la Virgen de Guadalupe","Feast of Our Lady of Guadalupe","Fiesta de Nuestra Señora de Guadalupe"],"independence-day-us":["Fourth of July","July 4th"],"ivanjdan-rs":["Ивањдан"],"johannistag-de":["Johannisfeuer","Johanni","Johannisnacht"],"jour-de-l-an-fr":["Nouvel An"],"juneteenth-us":["Juneteenth National Independence Day","Jubilee Day","Emancipation Day"],"karneval-de":["Fasching","Fastnacht"],"kerst-nl":["Kerstmis"],"keti-koti-nl":["Ketikoti","Dag der Vrijheden"],"kirchweih-de":["Kirta","Kirwa","Kerwa","Kerwe","Kirmes"],"korindjanje-rs":["korinđaši"],"labor-day-carnival-us":["West Indian Day Parade","West Indian American Day Carnival"],"lambertusfest-de":["Lambertussingen","Käskenspiel"],"lazarice-rs":["Лазарице","Lazareva subota"],"leonhardifahrt-de":["Leonhardiritt","Leonhardi"],"lilanje-rs":["Лилање","Petrovdanske lile"],"lunar-new-year-us":["Chinese New Year","Tết","Seollal"],"maine-maple-sunday-us":["Maine Maple Weekend"],"mardi-gras-us":["Fat Tuesday"],"mariae-himmelfahrt-de":["Kräuterbuschen","Kräuterbüschel","Kräuterstrauß","Kräuterweihe"],"martinisingen-de":["Sünnematten","Mattenherrn","Matten Matten Mären"],"martinstag-de":["Sankt Martin","Sint-Maarten"],"martisor-ro":["1 Martie"],"matarii-i-nia-fr":["Te Tau 'Auhune","la fête de l'Abondance"],"materice-rs":["Материце","Detinjci","Детињци","Oci","Оци","Očevi"],"meierblis-nl":["Meierblissen"],"memorial-day-us":["Decoration Day"],"mid-autumn-us":["Moon Festival","Tết Trung Thu"],"mladenci-rs":["Младенци","Mladenčići"],"mos-nicolae-ro":["Sfântul Nicolae"],"nikolaus-de":["Nikolaustag","Nikolausstiefel"],"nikoljdan-rs":["Никољдан","Sveti Nikola","Свети Никола"],"noche-de-san-juan-us":["Víspera de San Juan"],"noel-provencal-fr":["fêtes calendales","lou gros soupa"],"nova-godina-rs":["Нова година"],"olentzero-fr":["Olentzaro","Orentzaro","Onentzaro"],"omelette-de-bessieres-fr":["The giant Easter omelette of Bessières"],"opt-martie-ro":["Ziua Femeii"],"osmi-mart-rs":["Dan žena"],"osterbrunnen-de":["Osterkrone"],"osterraederlauf-de":["Osterrad"],"oud-en-nieuw-nl":["Oudejaarsavond","Nieuwjaar"],"ouwe-sunderklaas-nl":["Ouwe Sunder"],"palmsonntag-de":["Palmbuschen","Palmbesen"],"pancake-day-gb":["Shrove Tuesday","Pancake Tuesday"],"pascha-us":["Pascha","Greek Orthodox Easter"],"passagem-de-ano-pt":["Ano Novo"],"paste-ro":["Paști"],"patriots-day-us":["Patriot's Day","Marathon Monday"],"pfingsten-de":["Pfingstbaum","Pfingstbirke","Pfingstmaien"],"pfingstritt-de":["Kötztinger Pfingstritt","Pfingsthochzeit"],"premier-mai-fr":["Fête du Travail"],"procka-rs":["Прочка","Bele poklade"],"prvi-maj-rs":["Praznik rada","Први мај","Празник рада"],"quatorze-juillet-fr":["Fête nationale"],"ramazanski-bajram-novi-pazar-rs":["Рамазански бајрам (новопазарски таквим)","Ramazanski bajram (novopazarski takvim)"],"rosh-hashanah-us":["Rosh HaShanah"],"rummelpottlaufen-de":["Rummelpott","Maskenlaap","Hulken"],"rusalii-ro":["Cincizecimea"],"saint-jean-fr":["la Saint-Jean","feu de la Saint-Jean"],"saint-martin-fr":["Sint-Maarten"],"saint-medard-fr":["Saint-Barnabé"],"saint-nicolas-fr":["La Saint-Nicolas","Nikloos"],"sainte-catherine-fr":["Les Catherinettes","Coiffer sainte Catherine"],"sanziene-ro":["Drăgaica"],"sao-martinho-pt":["Magusto"],"sao-pedro-pt":["Noitada de São Pedro","Festas de São Pedro"],"schieweschlawe-fr":["Schiewackefier","Schieweschlauje","Schiebeschlàga"],"schwoermontag-de":["Nabada"],"sf-maria-ro":["Adormirea Maicii Domnului"],"sint-piter-nl":["Sint Piterfeest","Sint-Piter"],"sinterklaas-nl":["Pakjesavond"],"sommertagszug-de":["Sommertag","Stabaus"],"sretenje-rs":["Dan državnosti","Сретење","Дан државности"],"srpska-nova-godina-rs":["Српска нова година","Mali Božić","Vasiljevdan"],"st-lucia-day-us":["Santa Lucia"],"st-nicholas-day-us":["St. Nicholas Day"],"st-urhos-day-us":["St. Urho Days","Pyhän Urhon päivä"],"sternsinger-de":["Dreikönigssingen","Heilige Drei Könige"],"strao-nl":["strao rijden","straô-rieën","strarijden"],"sveti-sava-rs":["Savindan","Свети Сава","Савиндан"],"sveti-trifun-rs":["Свети Трифун","Trifundan","Трифундан"],"three-kings-day-us":["Día de Reyes"],"touloulou-fr":["bal paré-masqué"],"toussaint-fr":["Jour des Morts","Fête des morts"],"tucanijada-rs":["Туцанијада"],"unu-iunie-ro":["Ziua Copilului"],"unu-mai-ro":["Ziua Muncii"],"vaskrs-rs":["Uskrs","Васкрс","Ускрс"],"vatertag-de":["Christi Himmelfahrt","Herrentag","Männertag"],"vinte-e-cinco-de-abril-pt":["Dia da Liberdade"],"vloggeln-nl":["Poaskearls"],"vodeni-ponedeljak-rs":["Водени понедељак","Vodeni ponedjeljak","Polivači"],"vogelhochzeit-de":["Ptači kwas","Ptaškowa swajźba"],"vrbica-rs":["Lazareva subota","Врбица","Лазарева субота"],"wassail-gb":["Old Twelfth Night","Orchard wassail"],"weihnachten-de":["Heiligabend"],"wolfauslassen-de":["Wolfausläuten"],"ziua-nationala-ro":["Ziua Națională"],"eisheilige-de":["Eismänner","Kalte Sophie"],"kindertag-de":["Internationaler Kindertag"],"ramazanski-bajram-beograd-rs":["Рамазански бајрам (београдски таквим)","Ramazanski bajram (beogradski takvim)"],"saints-de-glace-fr":["Saint Mamert","Saint Pancrace","Saint Servais"],"weltkindertag-de":["Kindertag"]};
// Text folded for the search: lower case, accents dropped, a hyphen read as
// a space, the ʻokina and apostrophes dropped ("Sânziene" → "sanziene",
// "Oud-en-Nieuw" → "oud en nieuw", "Hawaiʻi" → "hawaii", "d'Agonia" → "dagonia").
const fold = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[\u02BB\u02BC'\u2018\u2019]/g, "").replace(/-/g, " ").toLowerCase();
// A holiday's regions (the calendar fact `region`: "nationwide", or the
// regions by name; a name or a list), or [] for a show without one. Plain
// text for people: a region is never selected, filtered by or stored.
const NATIONWIDE = "nationwide";
const regionOf = (id) => {
  const f = showById(id);
  return f ? [].concat(f.region || []).filter((r) => typeof r === "string" && r) : [];
};
// "National", or "Regional · Maramureș" (the regions as plain text).
function kindText(s) {
  const k = holidayKind(s), r = regionOf(s.id).filter((x) => x !== NATIONWIDE);
  return k === "regional" ? (r.length ? tr("kindRegionalOf", { regions: r.join(", ") }) : tr("kindRegional")) : tr("kindNational");
}
// The occurrence of a holiday whose main day(s) end on day n or later, the nearest.
function nextOcc(s, n) {
  const y = DAY.ymd(n)[0];
  let best = null;
  for (const yy of [y - 1, y, y + 1, y + 2]) for (const o of s.date.occ(yy)) if (o.end >= n && (!best || o.start < best.start)) best = o;
  return best;
}
// The language for dates: Home Assistant's, else English.
function localeOf(hass) {
  const l = (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([l]).length ? l : "en";
  } catch (e) {
    return "en";
  }
}
// The date format of a language (made once per list).
const dateFormat = (locale) => new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
// "Sun 6 Dec 2026", or a range for a day part longer than one day.
function dateText(o, locale, f = dateFormat(locale)) {
  const a = DAY.date(o.start), b = DAY.date(o.end);
  if (o.end === o.start) return f.format(a);
  return typeof f.formatRange === "function" ? f.formatRange(a, b) : `${f.format(a)} – ${f.format(b)}`;
}
const daysText = (k) => (k === 1 ? tr("days1") : tr("days", { n: k }));
// The phases a part is limited to, in words: "from dusk" for a run that ends
// with the night, else "dusk only".
function phasesText(part, phases) {
  const i = DAY_PHASES.indexOf(phases[0]), tail = DAY_PHASES.slice(i);
  const word = tr(`partWord.${part}`);
  if (phases.length > 1 && i >= 0 && sameSet(phases, tail)) return tr("phasesFrom", { part: word, phase: phases[0] });
  return tr("phasesOnly", { part: word, phases: phases.join(", ") });
}
// The parts a show has (a part of no days has no preview).
const partsOf = (s) => (isEveryday(s) ? ["day"] : ["lead", "day", "after"].filter((p) => p === "day" || s.parts[p].days > 0));
// The holidays that play on day n for this card: the core's resolver over
// the holidays switched on (none with seasonal: false); several when they
// take turns that day.
function playingOn(raw, n) {
  const cfg = gated(raw);
  if (cfg.seasonal === false) return [];
  return resolveAll(n, holidaysOf().filter((s) => seasonOn(s, cfg))).map((b) => b.id);
}
// Why a part cannot play now (it is limited to phases of the day that are
// not now), or null. phase: the card's phase now, if known.
const partOff = (s, p, phase) => (phase && s.parts[p] && s.parts[p].phases && !s.parts[p].phases.includes(phase) ? phasesText(p, s.parts[p].phases) : null);
// "a, b and c"
const andList = (xs) => (xs.length < 2 ? xs.join("") : tr("and", { list: xs.slice(0, -1).join(", "), last: xs[xs.length - 1] }));
const nameOf = (id) => (byId(id) && byId(id).name) || id;
// The holidays switched on for this card (none with seasonal: false).
const onHolidays = (raw) => { const cfg = gated(raw); return cfg.seasonal === false ? [] : holidaysOf().filter((s) => seasonOn(s, cfg)); };
// The ids of the shows switched on that take turns with s on the main
// day(s) of occurrence o (as if s were on too).
function turnMates(s, o, on) {
  const list = on.includes(s) ? on : [...on, s], mates = new Set();
  if (o) for (let d = o.start; d <= o.end; d++) {
    const top = resolveAll(d, list);
    if (top.length > 1 && top.some((b) => b.id === s.id)) for (const b of top) if (b.id !== s.id) mates.add(b.id);
  }
  return [...mates];
}
// "6 Dec", or "24 Dec – 26 Dec" for days a to b (the row's short date).
const shortFormat = (locale) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" });
function shortDate(a, b, locale, f = shortFormat(locale)) {
  return a === b ? f.format(DAY.date(a)) : `${f.format(DAY.date(a))} – ${f.format(DAY.date(b))}`;
}
// The full dates of occurrence o, one line per part with days: "Lead-up:
// Fri 4 – Sat 5 Dec 2026 (2 days)", "The day: Sun 6 Dec 2026", "Afterglow:
// …"; a part limited to some phases says so ("dusk, night only").
function datesOf(s, o, locale, fmt = dateFormat(locale)) {
  if (!o) return [];
  const span = { lead: [o.start - s.parts.lead.days, o.start - 1], day: [o.start, o.end], after: [o.end + 1, o.end + s.parts.after.days] };
  return PARTS.filter((p) => p === "day" || s.parts[p].days > 0).map((p) => {
    const [a, b] = span[p];
    let when = dateText({ start: a, end: b }, locale, fmt);
    if (p !== "day") when = tr("date.days", { when, days: daysText(b - a + 1) });
    if (s.parts[p].phases) when = tr("date.phases", { when, phases: s.parts[p].phases.join(", ") });
    return tr(`date.${p}`, { when });
  });
}
// What a holiday's row shows on day n: its state (rowState), the second
// line (its countries, its kind as plain text, "switched off by you" or
// "added by you"), the next main day(s) short, ON NOW, "New in <release>";
// opened: the full dates, the "take turns" note and
// the preview's parts (what it is comes from its about file, loaded by the
// list when the row opens: SfShowList._opened); hay: what the search looks in (the name, the id,
// the countries, the region names, its other names in its own language,
// its ids from before 0.3.0 (christmas for craciun-ro: SHOW_ALIASES)),
// folded.
function holidayRow(s, cfg, n, locale, fmt = dateFormat(locale), playing = playingOn(cfg, n), phase = null, onList = onHolidays(cfg), sfmt = shortFormat(locale)) {
  const state = rowState(s, cfg), o = nextOcc(s, n), regions = regionOf(s.id).filter((r) => r !== NATIONWIDE), turns = turnMates(s, o, onList);
  const countries = sortCultures((s.cultures || []).filter((c) => CULTURES[c]));
  const tags = countries.map((c) => CULTURES[c]), on = state === "inherited" || state === "added";
  const sub = [tags.join(", "), kindText(s), state === "excluded" ? tr("offTag") : state === "added" ? tr("addedTag") : ""].filter(Boolean).join(" · ");
  return {
    id: s.id, name: s.name || s.id, state, on, countries, tags, kind: holidayKind(s), kindText: kindText(s), sub,
    now: playing.includes(s.id), turns, fresh: newIn(s), next: o ? o.start : null, short: o ? shortDate(o.start, o.end, locale, sfmt) : "",
    dates: datesOf(s, o, locale, fmt),
    // a row that is not on does not take turns yet: what ticking it would share
    turnsText: turns.length ? tr(on ? "turns" : "turnsIf", { names: andList(turns.map(nameOf)) }) : "",
    parts: partsOf(s),
    off: Object.fromEntries(partsOf(s).map((p) => [p, partOff(s, p, phase)]).filter((x) => x[1])),
    hay: fold([s.name, s.id, ...tags, ...regions, ...(SHOW_AKA[s.id] || []), ...showIds(s.id).slice(1)].join(" ")),
  };
}
function holidayRows(cfg, n, locale, phase = null) {
  const fmt = dateFormat(locale), playing = playingOn(cfg, n), on = onHolidays(cfg), sfmt = shortFormat(locale);
  return holidaysOf().map((s) => holidayRow(s, cfg, n, locale, fmt, playing, phase, on, sfmt));
}
// The rows the search and the dropdowns leave: f = { q, country, kind,
// state } (q: at most SEARCH_MAX characters, case and accents ignored;
// country: a calendar, or FOLLOWED: the holidays of the followed groups and
// those ticked by hand, "switched off by you" included so that they stay
// findable (every row whose state is not "off"); kind: "national" or
// "regional"; state: "on" or "off"; empty: all).
const FOLLOWED = "followed";
const countryHas = (x, c) => !c || (c === FOLLOWED ? x.state !== "off" : x.countries.includes(c));
function filterRows(rows, f = {}) {
  const q = fold(String(f.q || "").slice(0, SEARCH_MAX)).trim();
  return rows.filter((x) => (!q || x.hay.includes(q)) && countryHas(x, f.country) && (!f.kind || x.kind === f.kind) && (!f.state || (f.state === "on") === x.on));
}
// The group the filters name, when they name exactly one: a country (the
// whole country) or a country and a kind (its half) → { calendar, half,
// on, text }; else null (also for FOLLOWED, which is no group).
function filterGroup(cfg, f = {}) {
  if (!f.country || f.country === FOLLOWED || !CULTURES[f.country]) return null;
  const half = f.kind === "national" || f.kind === "regional" ? f.kind : null, g = followedGroups(gated(cfg))[f.country] || {};
  const on = half ? !!g[half] : !!(g.national && g.regional), name = CULTURES[f.country];
  return { calendar: f.country, half, on, text: tr(half ? `follow.${half}` : "follow.all", { name, n: half ? halfCount(f.country, half) : halfCount(f.country, "national") + halfCount(f.country, "regional") }) };
}
// "Coming up" (the panel under the card in the dialog's preview): the next
// `days` days from day n for this card, from the core's agenda (the
// resolver the card plays by). One row per holiday on that touches the
// period, in order of its first day: { id, name, cells, text }, cells one
// per day, null or { kind, part } (kind "day": its main day; "near": its
// lead-up or afterglow; "turns": it takes turns that day; "hidden": behind
// another show that day); text: the same in words, runs of days ("Fri 4 –
// Sat 5 Dec lead-up · Sun 6 Dec the day"). → { days: [day numbers], rows,
// free (days without a holiday), everyday (the everyday shows on), off,
// sky (false with the sky off) }.
const UPCOMING = 30;
function strip(raw, n, locale, days = UPCOMING) {
  const cfg = gated(raw), off = cfg.seasonal === false, ag = agenda(n, days, onHolidays(raw)), rows = new Map();
  const row = (id) => rows.get(id) || rows.set(id, { id, name: nameOf(id), cells: Array(days).fill(null) }).get(id);
  ag.forEach((d, i) => {
    for (const x of d.shows) row(x.id).cells[i] = { kind: d.turns ? "turns" : x.part === "day" ? "day" : "near", part: x.part };
    for (const x of d.hidden) row(x.id).cells[i] = { kind: "hidden", part: x.part };
  });
  const f = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" });
  const words = (c) => [tr(`up.${c.part}`), ...(c.kind === "turns" ? [tr("upTurns")] : c.kind === "hidden" ? [tr("upHidden")] : [])].join(", ");
  for (const r of rows.values()) {
    const runs = [];
    r.cells.forEach((c, i) => {
      const last = runs[runs.length - 1], w = c && words(c);
      if (!c) return;
      if (last && last.w === w && last.end === i - 1) last.end = i;
      else runs.push({ w, start: i, end: i });
    });
    r.text = `${r.name}: ${runs.map((x) => tr("upRun", { when: dateText({ start: ag[x.start].day, end: ag[x.end].day }, locale, f), part: x.w })).join(" · ")}`;
  }
  const first = (r) => r.cells.findIndex(Boolean);
  return {
    days: ag.map((d) => d.day), rows: [...rows.values()].sort((a, b) => first(a) - first(b) || a.name.localeCompare(b.name)),
    free: ag.filter((d) => !d.shows.length).length, everyday: off ? [] : everydayOf().filter((s) => seasonOn(s, cfg)).map((s) => s.name || s.id), off, sky: !noSky(raw),
  };
}
// The panel's line on the everyday shows and the free days.
function everydayLine(st) {
  const ns = st.sky === false;
  if (st.off) return skyTr("upOff", {}, ns);
  if (!st.everyday.length) return skyTr("upNoEveryday", { n: st.free }, ns);
  if (!st.free) return tr("upEverydayNone");
  return tr(st.free === 1 ? "upEveryday1" : "upEveryday", { list: andList(st.everyday), n: st.free });
}
// An everyday show's weather condition in words (its weather facts).
function conditionWords(when) {
  const w = when || {}, out = [];
  // one phrase per kind, its values joined with "or" ("clear, sunny or partly cloudy")
  const list = (xs) => {
    const v = [...new Set(xs)];
    return v.length < 2 ? v.join("") : tr("or", { list: v.slice(0, -1).join(", "), last: v[v.length - 1] });
  };
  const state = (c) => (TEXT[`state.${c}`] ? tr(`state.${c}`) : String(c).replace(/-/g, " "));
  const fams = w.family || [], conds = w.condition || [], bands = w.band || [], phases = w.phase || [];
  if (fams.length) out.push(list(fams.map((f) => tr(`family.${f}`))));
  if (conds.length) out.push(tr("condition.any", { condition: list(conds.map(state)) }));
  if (bands.length) out.push(tr("band.any", { band: list(bands) }));
  if (phases.length) out.push(tr("phase.any", { phase: list(phases) }));
  return tr("everydayWhen", { when: out.length ? out.join(", ") : tr("whenever") });
}
const everydayRows = (cfg) => everydayOf().map((s) => {
  const on = seasonOn(s, gated(cfg));
  return { id: s.id, name: s.name || s.id, state: on ? "inherited" : "off", on, countries: [], tags: [], kind: null, kindText: "", sub: conditionWords(s.when), now: false, fresh: newIn(s), next: null, short: "", dates: [], turnsText: "", parts: [], off: {}, hay: fold(`${s.name} ${s.id}`) };
});

// Today's day number: the effective date of a Skyfolk card on the page
// (solar midnight, a preview date), else the clock's date.
function today() {
  for (const c of SkyfolkCard._live) {
    try {
      return DAY.of(c._date());
    } catch (e) { /* the next card */ }
  }
  return DAY.of(new Date());
}

// The phase of the day of a Skyfolk card on the page, or null.
function phaseNow() {
  for (const c of SkyfolkCard._live) if (c._sc && c._sc.phase) return c._sc.phase;
  return null;
}

// The dashboard's address with #sf_preview=<pick> (the developer switch of
// dev/DEVELOPER.md), for trying a show on another device.
function previewLink(href, pick) {
  const u = new URL(href);
  u.searchParams.delete("edit");
  u.hash = `sf_preview=${pick}`;
  return u.href;
}

// ==== editor/30-form.js ====
// ---------------------------------------------------------------- the editor's own small form
// Home Assistant's form (ha-form) is an internal component that it loads on
// demand; a custom editor cannot count on it. When it is not there, the
// editor draws the same schema with this form (NAMES.editorForm): a <select>
// of the matching entities from hass.states for an entity field, a checkbox
// for a boolean, a range or number input for a number, checkboxes for a
// multiple select. It takes the same properties (hass, data, schema,
// computeLabel, computeHelper, disabled) and fires the same value-changed
// ({ value }: the whole data). Native controls, theme colours.
const FORM_CSS = `
:host{display:block}
.f{margin:0 0 12px}
.f>label:not(.c),.f>legend{display:block;font-weight:500;margin:0 0 4px}
fieldset{border:0;margin:0 0 12px;padding:0}
.h{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin-top:2px}
.c{display:flex;align-items:center;gap:8px;font-weight:400;margin:4px 0}
select,input[type=number]{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px;min-width:12em}
input[type=range]{width:min(100%,320px);accent-color:var(--primary-color,AccentColor);vertical-align:middle}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
output{margin-left:8px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(var(--sf-col,160px),1fr));gap:0 16px}
`;
// The fields of a schema, groups flattened: [{ field, group }].
const fieldsOf = (schema) => (schema || []).flatMap((f) => (f.type === "grid" || f.type === "expandable" ? fieldsOf(f.schema) : [f]));

class SfForm extends HTMLElement {
  constructor() {
    super();
    this._data = {};
    this._schema = [];
    this._key = null;
  }
  set hass(h) { this._hass = h; this._draw(); }
  get hass() { return this._hass; }
  set schema(s) { this._schema = s || []; this._draw(); }
  get schema() { return this._schema; }
  set data(d) { this._data = d || {}; this._sync(); }
  get data() { return this._data; }
  // new label or help functions: drawn again when their texts changed
  set computeLabel(f) { this._label = f; this._draw(); }
  get computeLabel() { return this._label; }
  set computeHelper(f) { this._help = f; this._draw(); }
  get computeHelper() { return this._help; }
  set disabled(v) { this._disabled = !!v; this._sync(); }
  get disabled() { return !!this._disabled; }
  connectedCallback() { this._draw(); }
  // The entities of a domain in hass.states, sorted (and the value, kept when missing).
  _entities(domain, value) {
    const ids = Object.keys((this._hass && this._hass.states) || {}).filter((id) => !domain || id.startsWith(`${domain}.`)).sort();
    if (value && !ids.includes(value)) ids.unshift(value);
    return ids;
  }
  _draw() {
    if (!this.isConnected) return;
    const fields = fieldsOf(this._schema);
    const label = (f) => (this.computeLabel ? this.computeLabel(f) : f.name) || f.name;
    const help = (f) => (this.computeHelper ? this.computeHelper(f) : "") || "";
    // redraw only when the schema, its labels and help, or the entity lists change
    const key = JSON.stringify([this._schema, fields.map((f) => [label(f), help(f)]), fields.filter((f) => f.selector && f.selector.entity).map((f) => this._entities(f.selector.entity.domain, this._data[f.name]))]);
    if (key === this._key) return this._sync();
    this._key = key;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const root = this.shadowRoot;
    const style = document.createElement("style");
    style.textContent = FORM_CSS;
    const draw = (schema, into) => {
      for (const f of schema || []) {
        if (f.type === "grid" || f.type === "expandable") {
          const g = document.createElement("div");
          g.className = "g";
          if (f.column_min_width) g.style.setProperty("--sf-col", f.column_min_width);
          draw(f.schema, g);
          into.append(g);
          continue;
        }
        into.append(this._field(f, label(f), help(f)));
      }
    };
    root.replaceChildren(style);
    draw(this._schema, root);
    this._sync();
  }
  // One field's markup and its listener.
  _field(f, text, helper) {
    const sel = f.selector || {}, id = `sf-f-${f.name}`, wrap = document.createElement(sel.select && sel.select.multiple ? "fieldset" : "div");
    wrap.className = "f";
    wrap.dataset.name = f.name;
    const h = document.createElement("div");
    h.className = "h";
    h.id = `${id}-h`;
    h.textContent = helper;
    const send = (v) => this._send(f.name, v);
    if (sel.boolean) {
      const l = document.createElement("label"), c = document.createElement("input");
      l.className = "c";
      c.type = "checkbox";
      c.addEventListener("change", () => send(c.checked));
      l.append(c, document.createTextNode(text));
      wrap.append(l);
    } else if (sel.select && sel.select.multiple) {
      const lg = document.createElement("legend");
      lg.textContent = text;
      wrap.append(lg);
      for (const o of sel.select.options || []) {
        const l = document.createElement("label"), c = document.createElement("input");
        l.className = "c";
        c.type = "checkbox";
        c.value = o.value;
        c.addEventListener("change", () => send([...wrap.querySelectorAll("input:checked")].map((x) => x.value)));
        l.append(c, document.createTextNode(o.label));
        wrap.append(l);
      }
    } else {
      const l = document.createElement("label");
      l.htmlFor = id;
      l.textContent = text;
      let c;
      if (sel.entity) {
        c = document.createElement("select");
        c.append(new Option("", ""));
        for (const e of this._entities(sel.entity.domain, this._data[f.name])) {
          const st = this._hass && this._hass.states[e], name = st && st.attributes && st.attributes.friendly_name;
          c.append(new Option(name ? `${name} (${e})` : e, e));
        }
        c.addEventListener("change", () => send(c.value));
      } else if (sel.number) {
        const n = sel.number;
        c = document.createElement("input");
        c.type = n.mode === "slider" ? "range" : "number";
        c.min = n.min;
        c.max = n.max;
        c.step = n.step;
        c.addEventListener("change", () => send(c.value === "" ? undefined : Number(c.value)));
        if (c.type === "range") c.addEventListener("input", () => { const o = c.nextElementSibling; if (o) o.textContent = c.value; });
      } else {
        c = document.createElement("input");
        c.addEventListener("change", () => send(c.value));
      }
      c.id = id;
      c.dataset.name = f.name;
      wrap.append(l, c);
      if (c.type === "range") wrap.append(Object.assign(document.createElement("output"), { htmlFor: id }));
    }
    for (const c of wrap.querySelectorAll("input,select")) if (helper) c.setAttribute("aria-describedby", h.id);
    if (helper) wrap.append(h);
    return wrap;
  }
  // The controls show the data.
  _sync() {
    const root = this.shadowRoot;
    if (!root) return;
    for (const f of fieldsOf(this._schema)) {
      const wrap = root.querySelector(`[data-name="${f.name}"]`), v = this._data[f.name];
      if (!wrap) continue;
      for (const c of wrap.querySelectorAll("input,select")) {
        c.disabled = this.disabled;
        if (c.type === "checkbox") c.checked = wrap.tagName === "FIELDSET" ? Array.isArray(v) && v.includes(c.value) : !!v;
        else c.value = v == null ? "" : String(v);
      }
      const o = wrap.querySelector("output");
      if (o) o.textContent = v == null ? "" : String(v);
    }
  }
  _send(name, value) {
    const data = { ...this._data };
    if (value === undefined || value === "") delete data[name];
    else data[name] = value;
    this._data = data;
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: data }, bubbles: true, composed: true }));
  }
}

// ==== editor/40-list.js ====
// ---------------------------------------------------------------- the show list
// One element (NAMES.editorList) for both lists: the holidays (dated: a
// search field and the Country, Kind and State dropdowns in a block that
// sticks to the top of the dialog's column while the list scrolls by, the
// switch of the one group the filters name, the count line with "Clear my
// changes" and the sort, a short list with "Show all") and the everyday
// shows (a short list of switches). Native controls: every checkbox has a
// <label> with the show's name and is described by its second line; the
// list is a <ul>; the count of matches is announced politely. The search
// filters rows already in memory as the user types, ignoring case and
// accents; it is never stored. Above about 300 rows only the visible ones
// are drawn. Nothing animates. No box scrolls inside the dialog's column
// (docs/DECISIONS.md, "Visual editor"): with more than OVER rows matching,
// the first CAP show and "Show all n" opens the rest ("Show fewer" closes
// them); the choice lasts while the editor is open and is never stored.
// The Country filter opens on "Followed countries" (the holidays of the
// followed groups, those ticked by hand and those "switched off by you");
// "All countries" lists every holiday of every calendar. A row the user
// ticked or unticked stays in view until the filters or any other setting
// change (forget(), which the editor calls), so that a mis-click can be
// undone where it was made. The row of the preview picked is always shown
// (beyond the short list, or outside the filters), so its line and Cancel
// stay in reach. No row left: one line says so.
// A holiday's checkbox has four states (docs/DECISIONS.md, "Visual
// editor"): a grey tick (on with its followed group), empty and tagged
// "switched off by you", a coloured tick (ticked by hand), empty.
// A row, closed, is a grid of four cells: the checkbox; the name with its
// second line (countries, kind and region, "switched off by you" or "added
// by you"; an everyday show: the weather it needs); the next date, short,
// with ON NOW and "New in" over it; ▶, fixed at the right (a long name
// wraps, ▶ never does). ▶ opens the row in place, one at a time: what the
// holiday is, its full dates, the "take turns" note, "Preview" with its
// parts, and "Copy preview link" (an everyday show has no parts: ▶ picks
// it at once). Nothing floats over the list, so nothing is clipped. A pick
// closes the row, which then says what plays, with "Cancel preview", its ▶
// filled. Escape closes an open row and stays in it.
// Properties: rows (see holidayRows), dated, disabled, previewOff (why
// previews are off, or null), countries ([{ value, label }]), group (the
// group the filters name: { text, on }, or null), changes (hand-made changes,
// for "Clear my changes"), picked (the preview picked: { id, text }, drawn in
// its row with "Cancel preview", its ▶ filled), copied (the copy of a
// preview link: { id, text, link }, drawn in its row; link: a read-only
// field holding the link, when copying did not work).
// Events (on the element): sf-toggle { id }, sf-follow {} (the group line's
// switch), sf-filter { f } (the filters changed), sf-clear, sf-preview { id,
// part }, sf-copy { id, part }, sf-cancel { id } (Cancel preview).
const LIST_CSS = `
:host{display:block}
.flt{position:sticky;top:0;z-index:1;display:flex;flex-direction:column;gap:6px;padding:6px 0;margin:0 0 4px;background:var(--ha-dialog-surface-background,var(--mdc-theme-surface,var(--card-background-color,Canvas)))}
.bar{display:flex;flex-wrap:wrap;gap:6px}
input[type=search]{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px;max-width:100%}
.bar select{flex:1 1 9em;min-width:0}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.grp{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:6px 10px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.cnt{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:0 0 6px}
.count{flex:1 1 auto;margin:0;color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px)}
.ask{display:inline-flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:var(--ha-font-size-s,12px)}
.srt{font-size:var(--ha-font-size-s,12px)}
ul,.empty{border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
ul{list-style:none;margin:0;padding:0}
.empty{margin:0;padding:8px 10px;color:var(--secondary-text-color,GrayText)}
.empty.note{border:0;padding:6px 2px 0;font-size:var(--ha-font-size-s,12px)}
li{padding:8px 10px;border-top:1px solid var(--divider-color,GrayText)}
li,.pk,.op,.cp{scroll-margin-top:var(--sf-flt-h,0px)}
li:first-child{border-top:0}
.top{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:2px 10px;align-items:start}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:2px 0 0}
input.inh{accent-color:var(--disabled-text-color,GrayText)}
.who{min-width:0}
.nm{display:block;font-weight:500;overflow-wrap:anywhere;cursor:pointer}
.sub,.dt,.why,.pk,.cp,.op{font-size:var(--ha-font-size-s,12px)}
.sub,.dt,.why{color:var(--secondary-text-color,GrayText)}
.sub{display:block;overflow-wrap:anywhere}
.dt{display:flex;flex-direction:column;align-items:flex-end;gap:2px;white-space:nowrap;text-align:right}
.flags{display:flex;gap:4px}
.now,.new{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.new{font-weight:500;letter-spacing:0}
.pv{min-width:34px;min-height:30px;padding:0 8px}
.pv.on{background:var(--primary-color,Highlight);border-color:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText)}
.pv[aria-expanded=true]{border-color:var(--primary-color,Highlight)}
.why{margin:4px 0 0 28px}
.op{margin:8px 0 2px 28px;padding:8px 10px;border-left:3px solid var(--primary-color,Highlight);background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,6px);color:var(--primary-text-color,CanvasText)}
.op p,.op .ds{margin:0 0 6px}
.op .ds p{margin:0}
.pp{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 6px}
.pl{font-weight:500;margin-right:2px}
.pp button,.cl,.cx{min-height:28px}
.pk,.cp{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:6px 0 2px 28px;color:var(--primary-text-color,CanvasText)}
.lk{flex:1 1 16em;min-width:0;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
.more{display:block;width:100%;margin:8px 0 0;min-height:34px;border-radius:var(--ha-border-radius-md,8px)}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn
const CAP = 8; // the short list: the first rows shown …
const OVER = 10; // … when more than this many match
const FILTERS = ["country", "kind", "state"];
// Is el wholly inside the visible area of every box that scrolls around it
// (across shadow roots: the list, Home Assistant's dialog) and of the window?
const wholly = (el) => {
  const r = el.getBoundingClientRect(), inside = (b) => r.top >= b.top - 0.5 && r.bottom <= b.bottom + 0.5;
  if (el.hidden || (!r.width && !r.height)) return false;
  for (let n = el.parentNode || el.host; n; n = n.parentNode || n.host) {
    if (n.nodeType !== 1) continue;
    if (/auto|scroll|hidden/.test(getComputedStyle(n).overflowY) && !inside(n.getBoundingClientRect())) return false;
  }
  return inside({ top: 0, bottom: window.innerHeight || 0 });
};

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._countries = [];
    this.f = { q: "", country: FOLLOWED, kind: "", state: "" };
    this.sort = "date";
    this.open = null; // the row opened by its ▶
    this._ab = null; // the row whose about file this opening asked for
    this.all = false; // "Show all": the whole list, not the first CAP rows
    this.asking = false; // "Clear my changes" waits for its confirm
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
    this._kept = new Set(); // rows ticked or unticked since the filters last changed: kept in view
    this._picked = null;
    this._copied = null;
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  set dated(v) { this._dated = !!v; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  // The Country dropdown's choices; a chosen country no longer among them goes back to All.
  set countries(c) { this._countries = c || []; if (this.f.country && this.f.country !== FOLLOWED && !this._countries.some((x) => x.value === this.f.country)) this._set({ country: "" }); this._draw(); }
  set group(g) { this._group = g || null; this._draw(); }
  set changes(n) { this._changes = n || 0; if (!n) this.asking = false; this._draw(); }
  // The preview picked ({ id, text }) and the last copy of a link ({ id,
  // text, link }), each drawn in its row; a new one is scrolled into view.
  set picked(v) { const was = this._picked; if (v === was) return; this._picked = v || null; this._draw(); if (v) this._reveal(v.id, ".pk"); }
  get picked() { return this._picked; }
  set copied(v) { const was = this._copied; if (v === was) return; this._copied = v || null; this._draw(); if (v) this._reveal(v.id, v.link ? ".cp" : ".cl"); }
  get copied() { return this._copied; }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  _reveal(id, sel) {
    const li = this._li.get(id), el = li && li.querySelector(sel);
    if (el && !el.hidden && el.offsetParent !== null && el.scrollIntoView) this._into(el);
  }
  // Scrolled into sight, clear of the search and filters that stick to the
  // top (their height, as scroll-margin-top of the rows and their lines).
  _into(el) {
    const flt = this.shadowRoot && this.shadowRoot.querySelector(".flt");
    this.style.setProperty("--sf-flt-h", `${flt && !flt.hidden ? flt.offsetHeight + 4 : 0}px`);
    el.scrollIntoView({ block: "nearest" });
  }
  // The link field of a row whose copy did not work, focused and selected.
  selectLink(id) {
    const li = this._li.get(id), f = li && li.querySelector(".lk");
    if (!f || f.hidden) return;
    f.focus({ preventScroll: true });
    f.select();
  }
  // The rows kept in view after a click go: the editor calls it for every
  // change that is not a row's own tick (a country followed or removed,
  // Clear my changes, Reset all, an entry dropped, the group's switch).
  forget() {
    if (!this._kept.size) return;
    this._kept.clear();
    this._draw();
  }
  // New filter values: the controls follow, the editor hears of it; the
  // rows kept in view after a click go.
  _set(part) {
    this.f = { ...this.f, ...part };
    this._kept.clear();
    this._fire("sf-filter", { f: { ...this.f } });
  }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="flt"><input type="search"><div class="bar"><select data-f="country"></select><select data-f="kind"></select><select data-f="state"></select></div></div>
      <label class="grp" hidden><input type="checkbox" role="switch"><span></span></label>
      <div class="cnt"><p class="count" aria-live="polite"></p><button type="button" class="clr"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span>
        <select class="srt"><option value="date"></option><option value="name"></option></select></div>
      <ul></ul><p class="empty" hidden></p><button type="button" class="more" hidden></button>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.maxLength = SEARCH_MAX;
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this._set({ q: search.value.slice(0, SEARCH_MAX) }); this._draw(true); });
    // the dropdowns name themselves; aria-label keeps what they choose
    for (const k of FILTERS) $(`[data-f="${k}"]`).setAttribute("aria-label", tr(k));
    $(".srt").setAttribute("aria-label", tr("sort"));
    const opts = (sel, list) => sel.replaceChildren(...list.map(([v, l]) => new Option(l, v)));
    opts($('[data-f="kind"]'), [["", tr("anyKind")], ["national", tr("kindNational")], ["regional", tr("kindRegional")]]);
    opts($('[data-f="state"]'), [["", tr("onAndOff")], ["on", tr("stateOn")], ["off", tr("stateOff")]]);
    for (const k of FILTERS) $(`[data-f="${k}"]`).addEventListener("change", (e) => { this._set({ [k]: e.target.value }); this._draw(true); });
    const so = $(".srt");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".grp input").addEventListener("change", () => this._fire("sf-follow", {}));
    $(".clr").addEventListener("click", () => { this.asking = true; this._draw(); $(".no").focus(); });
    $(".yes").textContent = tr("clearYes");
    $(".no").textContent = tr("keep");
    $(".yes").addEventListener("click", () => { this.asking = false; this._fire("sf-clear", {}); this._draw(); });
    $(".no").addEventListener("click", () => { this.asking = false; this._draw(); $(".clr").focus(); });
    $(".more").addEventListener("click", () => {
      this.all = !this.all;
      this._draw();
      const m = $(".more");
      if (!m.hidden && m.scrollIntoView) m.scrollIntoView({ block: "nearest" });
    });
  }
  // The rows the filters leave (and those kept in view after a click), sorted.
  _visible() {
    const match = this._dated ? new Set(filterRows(this._rows, this.f).map((x) => x.id)) : null;
    const rows = this._dated ? this._rows.filter((x) => match.has(x.id) || this._kept.has(x.id)) : [...this._rows];
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  // The line shown when no row is left: none followed at all, none of those
  // followed matches, or nothing matches. other: only the picked row is
  // shown, outside the filters, so the line speaks of the other holidays.
  _emptyText(other = false) {
    if (this.f.country !== FOLLOWED) return tr(other ? "noOtherMatch" : "noMatch");
    if (!this._rows.some((x) => x.state !== "off")) return tr("noneFollowed");
    return tr(other ? "noOtherMatchFollowed" : "noMatchFollowed");
  }
  // The count line: "The next 8 of 16 holidays" while the list is short, else "16 holidays".
  _countText(shown, all) {
    if (shown < all) return tr(this.sort === "name" ? "countFirst" : "countNext", { n: shown, all });
    return all === 0 ? tr("countNone") : all === 1 ? tr("countAll1") : tr("countAll", { n: all });
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".flt", ".cnt"]) $(s).hidden = !dated;
    // the controls show the filters
    const search = $("input[type=search]");
    if (search.value !== this.f.q) search.value = this.f.q;
    const cs = $('[data-f="country"]'), want = [[FOLLOWED, tr("followed")], ["", tr("allCountries")], ...this._countries.map((c) => [c.value, c.label])];
    if (cs.options.length !== want.length || want.some(([v], i) => cs.options[i].value !== v)) cs.replaceChildren(...want.map(([v, l]) => new Option(l, v)));
    for (const k of FILTERS) $(`[data-f="${k}"]`).value = this.f[k];
    const vis = this._visible(), capped = dated && !this.all && vis.length > OVER, first = capped ? vis.slice(0, CAP) : vis;
    // the row of the preview picked, always among them (its line and Cancel in reach)
    const pr = this._picked && !first.some((x) => x.id === this._picked.id) ? this._rows.find((x) => x.id === this._picked.id) : null;
    const shown = pr ? [...first, pr] : first;
    // the one group the filters name
    const grp = $(".grp"), g = dated ? this._group : null;
    grp.hidden = !g;
    if (g) { grp.querySelector("span").textContent = g.text; grp.querySelector("input").checked = !!g.on; grp.querySelector("input").disabled = !!this._disabled; }
    // "Clear my changes", with an inline confirm
    const n = this._changes || 0, clr = $(".clr"), ask = $(".ask");
    clr.hidden = !n || this.asking;
    clr.disabled = !!this._disabled;
    clr.textContent = n === 1 ? tr("clear1") : tr("clearN", { n });
    ask.hidden = !n || !this.asking;
    ask.firstElementChild.textContent = n === 1 ? tr("clearAsk1") : tr("clearAsk", { n });
    // the picked row shown although the filters leave it out (#78): the
    // count line says so, and the line for no match reads as a note under it
    // (also when it is among the matches but after the first 8: one row more)
    const outside = !!pr && !vis.some((x) => x.id === pr.id);
    const count = $(".count"), text = pr ? (vis.length ? tr("countAndPicked", { count: this._countText(first.length, vis.length) }) : tr("countPickedOnly")) : this._countText(first.length, vis.length);
    if (searched || count.textContent !== text) count.textContent = text;
    // "Show all n" / "Show fewer"
    const more = $(".more");
    more.hidden = !dated || vis.length <= OVER;
    more.textContent = this.all ? tr("showFewer") : tr("showAll", { n: vis.length });
    more.setAttribute("aria-expanded", String(!!this.all));
    // no row left: one line instead of an empty box
    const ul = $("ul"), empty = $(".empty"), none = dated && !vis.length;
    ul.hidden = !shown.length;
    empty.hidden = !none;
    empty.classList.toggle("note", none && outside);
    empty.textContent = none ? this._emptyText(outside) : "";
    // the rows: kept by id, updated in place, in order
    const many = this._rows.length > MANY, show = new Set(shown.map((x) => x.id));
    for (const [id, li] of this._li) if (!this._rows.some((x) => x.id === id) || (many && !show.has(id))) { li.remove(); this._li.delete(id); }
    if (this.open && !show.has(this.open)) this.open = null;
    let prev = null;
    for (const row of (many ? shown : [...shown, ...this._rows.filter((x) => !show.has(x.id))])) {
      const li = this._row(row);
      li.hidden = !show.has(row.id);
      if (show.has(row.id)) {
        if ((prev ? prev.nextElementSibling : ul.firstElementChild) !== li) ul.insertBefore(li, prev ? prev.nextElementSibling : ul.firstElementChild);
        prev = li;
      } else if (!li.parentNode) ul.append(li);
    }
  }
  // One row's <li>, made once and updated.
  _row(row) {
    let li = this._li.get(row.id);
    if (!li) {
      li = document.createElement("li");
      li.dataset.id = row.id;
      li.innerHTML = `<div class="top"><input type="checkbox"><div class="who"><label class="nm"></label><span class="sub"></span></div><span class="dt"><span class="flags"><span class="now"></span><span class="new"></span></span><span class="nx"></span></span><button type="button" class="pv">▶</button></div><p class="why" hidden></p><div class="op" role="group" hidden><p class="ab"></p><div class="ds"></div><p class="tn"></p><div class="pp"><span class="pl"></span></div><button type="button" class="cl"></button></div><p class="pk" hidden><span></span><button type="button" class="cx"></button></p><p class="cp" hidden><span></span><input type="text" class="lk" readonly hidden></p>`;
      const box = li.querySelector("input"), pv = li.querySelector(".pv"), key = this._dated ? "h" : "e";
      box.id = `sf-c${key}-${row.id}`;
      li.querySelector(".nm").htmlFor = box.id;
      li.querySelector(".sub").id = `sf-d${key}-${row.id}`;
      box.setAttribute("aria-describedby", li.querySelector(".sub").id);
      if (!this._dated) box.setAttribute("role", "switch");
      li.querySelector(".why").id = `sf-w${key}-${row.id}`;
      li.querySelector(".op").id = `sf-o${key}-${row.id}`;
      li.querySelector(".pl").textContent = tr("previewWord");
      li.querySelector(".cx").textContent = tr("cancelPreview");
      box.addEventListener("change", () => { this._kept.add(row.id); this._fire("sf-toggle", { id: row.id, on: box.checked }); });
      pv.addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (!r) return;
        if (!this._dated || !r.parts.length) return this._fire("sf-preview", { id: r.id, part: "day" }); // an everyday show: picked at once
        this.open = this.open === r.id ? null : r.id;
        this._ab = null; // an opening asks for its about file again if it is not here
        for (const [id, x] of this._li) this._opened(x, this._rows.find((y) => y.id === id));
        const op = li.querySelector(".op");
        if (this.open && !op.hidden && op.scrollIntoView) this._into(op); // the opened row in sight in the dialog
      });
      // Escape closes the open row, here: it never reaches the dialog (which would close)
      li.addEventListener("keydown", (e) => {
        if (e.key !== "Escape" || this.open !== row.id) return;
        e.preventDefault();
        e.stopPropagation();
        this.open = null;
        this._opened(li, this._rows.find((y) => y.id === row.id));
        pv.focus();
      });
      li.querySelector(".cl").addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (r) this._fire("sf-copy", { id: r.id, part: r.parts.includes("day") ? "day" : r.parts[0] });
      });
      li.querySelector(".cx").addEventListener("click", () => { pv.focus(); this._fire("sf-cancel", { id: row.id }); });
      this._li.set(row.id, li);
    }
    li.dataset.state = row.state;
    li.querySelector(".nm").textContent = row.name;
    li.querySelector(".sub").textContent = row.sub || "";
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.classList.toggle("inh", this._dated && row.state === "inherited");
    box.disabled = !!this._disabled;
    const set = (cls, text) => { const el = li.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    set(".nx", row.short);
    set(".new", row.fresh ? tr("newIn", { release: row.fresh }) : "");
    set(".now", row.now ? tr("onNow") : "");
    li.querySelector(".flags").hidden = !row.fresh && !row.now;
    const pv = li.querySelector(".pv");
    // a disabled ▶ says why in words under it, not only in a tooltip
    pv.disabled = !!(this._pvOff || this._disabled);
    const why = li.querySelector(".why"), reason = pv.disabled ? this._pvOff || "" : "";
    why.textContent = reason;
    why.hidden = !reason;
    if (reason) pv.setAttribute("aria-describedby", why.id);
    else pv.removeAttribute("aria-describedby");
    pv.setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".op").setAttribute("aria-label", tr("more", { name: row.name }));
    // the preview picked in this row: its line with Cancel preview, ▶ filled
    const pk = this._picked && this._picked.id === row.id ? this._picked : null;
    pv.classList.toggle("on", !!pk);
    set(".pk > span", pk && pk.text);
    li.querySelector(".pk").hidden = !pk;
    li.querySelector(".cx").textContent = tr(pk && pk.here ? "stop" : "cancelPreview");
    li.querySelector(".cx").setAttribute("aria-label", tr(pk && pk.here ? "stopOf" : "cancelPreviewOf", { name: row.name }));
    // the copy of its link: "copied" on the button, or a field to copy it from by hand
    const cp = this._copied && this._copied.id === row.id ? this._copied : null, lk = li.querySelector(".lk");
    li.querySelector(".cl").textContent = cp && !cp.link ? cp.text : tr("copyLink");
    set(".cp > span", cp && cp.link ? cp.text : "");
    li.querySelector(".cp").hidden = !(cp && cp.link);
    lk.hidden = !(cp && cp.link);
    if (cp && cp.link && lk.value !== cp.link) lk.value = cp.link;
    lk.setAttribute("aria-label", tr("linkLabel", { name: row.name }));
    this._opened(li, row);
    return li;
  }
  // A row opened by its ▶: what it is, its dates, the "take turns" note,
  // one button per part, and the link. Closed: none of it.
  _opened(li, row) {
    const op = li.querySelector(".op"), pv = li.querySelector(".pv"), dated = this._dated && row && row.parts.length;
    const open = !!dated && this.open === row.id && !pv.disabled;
    op.hidden = !open;
    if (dated) { pv.setAttribute("aria-expanded", String(open)); pv.setAttribute("aria-controls", op.id); }
    else { pv.removeAttribute("aria-expanded"); pv.removeAttribute("aria-controls"); }
    if (!open) return;
    const set = (cls, text) => { const el = op.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    // what it is: the summary of its about file (docs/DECISIONS.md, "About
    // files"), asked for when the row opens, for this holiday only, once per
    // page (the core's ABOUT keeps it); nothing in its place while it loads
    // or when it cannot be loaded (tried again at the row's next opening)
    const ab = ABOUT.get(row.id);
    set(".ab", ab && ab.summary);
    if (!ab && this._ab !== row.id) {
      this._ab = row.id;
      // the summary arriving makes the opened row taller: kept wholly in
      // sight while some of it is on screen (it was just opened in sight)
      ABOUT.load(row.id).then((d) => {
        if (!d || this.open !== row.id || !li.isConnected) return;
        const seen = wholly(op);
        set(".ab", d.summary);
        if (seen && op.scrollIntoView) this._into(op);
      });
    }
    set(".tn", row.turnsText);
    const ds = op.querySelector(".ds");
    ds.replaceChildren(...row.dates.map((d) => Object.assign(document.createElement("p"), { textContent: d })));
    ds.hidden = !row.dates.length;
    const pp = op.querySelector(".pp"), off = row.off || {};
    pp.setAttribute("aria-label", tr("preview", { name: row.name }));
    const have = [...pp.querySelectorAll("button")].map((b) => `${b.dataset.part}:${b.disabled}`).join();
    if (have !== row.parts.map((p) => `${p}:${!!off[p]}`).join()) {
      pp.replaceChildren(pp.querySelector(".pl"), ...row.parts.map((part) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = off[part] ? `${tr(`part.${part}`)} (${off[part]})` : tr(`part.${part}`);
        b.disabled = !!off[part];
        b.dataset.part = part;
        // a pick closes the row; the focus goes back to its ▶
        b.addEventListener("click", () => { pv.focus(); this.open = null; this._opened(li, row); this._fire("sf-preview", { id: row.id, part }); });
        return b;
      }));
    }
  }
}

// ==== editor/45-frame.js ====
// The preview frame (docs/DECISIONS.md, "Visual editor"; dev/EDITOR.md,
// "The preview frame"): where the dialog has two columns, ▶ plays the pick
// in the dialog's preview half, on a model dashboard of its own: an iframe
// made from text (srcdoc) in the panel "With these settings", holding a top
// bar, a place for the strip and five plain cards (data-sf-perch), with the
// theme's card colour, radius and font copied in as values. The core is
// loaded into it again from its own address (CORE_URL; normally from the
// browser's cache), and through it the pick's show and helper files; the
// frame's <html> carries NAMES.frame, so its core plays only what it is
// handed (SkyfolkCard.framePlay). Its card gets the editor's settings and a
// cut-down hass (the weather entity's and the sun's states, the home's
// location, dark mode; no connection, no callWS: no request to Home
// Assistant). Inside it the sky and the stage are full-screen layers as
// they are built to be: the frame is the screen.
// Read-only: taps pass through, no focus, a screen reader skips it. It goes
// when the window ends, on Stop, when the editor leaves the page, when the
// tab is hidden, or when it did not come up within FRAME.WAIT (the editor
// then falls back to the pick waiting for the dialog to close).
const FRAME = { WAIT: 4000, LOOK: 500, MIN_H: 400, MAX_H: 560, MAX_W: 500, ONE: 440, HEAD: 56, CHROME: 208 };
// The theme's values the model dashboard takes, read where the frame sits.
const FRAME_VARS = ["--primary-text-color", "--secondary-text-color", "--primary-background-color", "--secondary-background-color",
  "--card-background-color", "--ha-card-background", "--ha-card-border-radius", "--ha-card-box-shadow", "--primary-color",
  "--state-icon-color", "--divider-color", "--app-header-background-color", "--app-header-text-color"];
const FRAME_FONTS = ["--ha-font-family-body", "--paper-font-body1_-_font-family"];

// Pure: the frame's page. vars: [[name, value]] (only those set), font, one
// (one column), h (the frame's height): five cards under the strip.
function framePage(vars, font, one, h) {
  const rows = one ? 5 : 3, top = FRAME.HEAD + 8 + 44 + 8, gap = 8;
  const card = Math.max(40, Math.min(110, Math.floor((h - top - 8 - gap * (rows - 1)) / rows)));
  // a value cannot leave its rule or the style, nor fetch anything (url())
  const css = (v) => (/url\s*\(|image-set|@import/i.test(String(v)) ? "" : String(v).replace(/[<>{};]/g, ""));
  const root = vars.map(([k, v]) => [k, css(v)]).filter(([, v]) => v).map(([k, v]) => `${k}:${v}`).join(";");
  const cards = `<div class="c" data-sf-perch><i></i><i></i></div>`.repeat(5);
  return `<!DOCTYPE html><html ${NAMES.frame}><head><meta charset="utf-8"><style>
:root{${root}}
html,body{margin:0;height:100%;overflow:hidden}
html{background:var(--primary-background-color,Canvas)}
body{font-family:${css(font) || "Roboto,Noto,sans-serif"};font-size:14px;color:var(--primary-text-color,CanvasText)}
.hd{height:${FRAME.HEAD}px;background:var(--app-header-background-color,var(--primary-color,Highlight))}
.v{display:grid;grid-template-columns:${one ? "1fr" : "1fr 1fr"};gap:${gap}px;padding:8px}
.s{grid-column:1/-1;height:44px}
.c{height:${card}px;box-sizing:border-box;padding:10px 12px;background:var(--ha-card-background,var(--card-background-color,Canvas));border-radius:var(--ha-card-border-radius,12px);box-shadow:var(--ha-card-box-shadow,none)}
.c i{display:block;height:8px;width:55%;border-radius:4px;background:currentColor;opacity:.18}
.c i+i{margin-top:8px;width:35%;opacity:.12}
</style></head><body><div class="hd"></div><div class="v"><div class="s"></div>${cards}</div></body></html>`;
}

// Pure: the cut-down hass the frame's card gets: the weather entity's and
// the sun's states (as the card would pick them), the home's location and
// time zone, dark mode, the language. Nothing to call or subscribe with. A
// config only when the hass has one, so that the frame's card picks the
// same sun as the cards on the page (card/20-card.js sunOf).
function frameHass(h, cfg) {
  const states = (h && h.states) || {}, c = h && h.config && typeof h.config === "object" ? h.config : null, out = {};
  for (const id of [weatherEntity(cfg && cfg.entity, states), (cfg && typeof cfg.sun === "string" && cfg.sun) || CONFIG_DEFAULTS.sun]) {
    if (id && states[id]) out[id] = states[id];
  }
  const config = c ? {} : undefined;
  if (c) for (const k of ["latitude", "longitude", "elevation", "time_zone", "country", "unit_system"]) if (c[k] !== undefined) config[k] = c[k];
  return { states: out, ...(config ? { config } : {}), themes: { darkMode: !!(h && h.themes && h.themes.darkMode) }, language: (h && h.language) || "en", locale: (h && h.locale) || undefined };
}

class PreviewFrame {
  constructor(ed) {
    this.ed = ed;
    this.f = null; // the iframe while it is up
    this.card = null; // the Skyfolk card in it
    this.key = null; // the pick it plays
    this.onEnd = null;
    this.gen = 0;
    this.timer = 0;
    this.sent = null; // the states last handed to its card
    this.vis = () => { if (document.hidden) this.stop(); };
  }

  // Can ▶ play here: the panel drawn and on the page, beside the editor
  // (two columns: measured, no breakpoint read), wide enough.
  usable() {
    const slot = this.ed.slot, shell = this.ed.shell;
    if (!slot || !slot.isConnected || !shell || !shell.isConnected || !slot.shadowRoot || !slot.shadowRoot.querySelector(".fr")) return false;
    const a = shell.getBoundingClientRect(), b = slot.getBoundingClientRect();
    return a.width > 0 && b.width >= 280 && (b.left >= a.right - 1 || b.right <= a.left + 1);
  }

  get playing() {
    return !!this.f;
  }

  // Bring the frame up and play key in it → Promise: true once it plays,
  // false if it could not come up (nothing is left behind; onEnd is not
  // called). onEnd(key) once when it ends after that; failed() instead
  // when its window could not play (the show's file not loaded in it, the
  // part not playable now): the frame goes and the caller falls back.
  start(key, cfg, h, onEnd, failed = null) {
    this.stop();
    const gen = this.gen, at = this.usable() && this.ed.slot.shadowRoot.querySelector(".fr");
    if (!at) return Promise.resolve(false);
    const cs = getComputedStyle(at), vars = FRAME_VARS.map((k) => [k, cs.getPropertyValue(k).trim()]).filter(([, v]) => v);
    const font = FRAME_FONTS.map((k) => cs.getPropertyValue(k).trim()).find(Boolean) || cs.fontFamily;
    const w = Math.min(FRAME.MAX_W, at.getBoundingClientRect().width), hgt = Math.max(FRAME.MIN_H, Math.min(FRAME.MAX_H, innerHeight - FRAME.CHROME));
    const f = (this.f = document.createElement("iframe"));
    f.className = "frame";
    f.title = "";
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.setAttribute("inert", "");
    f.style.height = `${hgt}px`;
    f.srcdoc = framePage(vars, font, w < FRAME.ONE, hgt);
    Object.assign(this, { key, onEnd, cfg: { ...cfg, type: `custom:${NAMES.tag}` }, sent: null });
    const up = new Promise((done) => {
      const t = (this.wait = setTimeout(() => done(false), FRAME.WAIT));
      const ok = (v) => { clearTimeout(t); done(v); };
      f.addEventListener("load", () => {
        const win = f.contentWindow, d = f.contentDocument;
        if (gen !== this.gen || !win || !d) return ok(false);
        const s = d.createElement("script");
        s.type = "module";
        s.src = CORE_URL;
        s.onerror = () => ok(false);
        s.onload = () => {
          if (gen !== this.gen) return ok(false);
          try {
            if (!win.customElements.get(NAMES.tag)) return ok(false);
            const card = d.createElement(NAMES.tag);
            card.setConfig(win.JSON.parse(JSON.stringify(this.cfg)));
            this.card = card;
            this.hass(h);
            d.querySelector(".s").append(card);
            ok(true);
          } catch (e) {
            ok(false);
          }
        };
        d.head.append(s);
      }, { once: true });
    });
    at.append(f);
    return up.then((ok) => {
      if (gen !== this.gen) return false;
      if (!ok) {
        this.onEnd = null; // the caller falls back
        this.stop();
        return false;
      }
      document.addEventListener("visibilitychange", this.vis);
      this.timer = setInterval(() => this.look(), FRAME.LOOK);
      const ended = (played) => {
        if (gen !== this.gen) return;
        if (played === false && failed) this.onEnd = null; // not played: the caller falls back, no "ended"
        this.stop();
        if (played === false && failed) failed(key);
      };
      Promise.resolve(this.card.framePlay(key)).then(ended, () => ended(false));
      return true;
    });
  }

  // While it plays: gone with the panel or the editor, or a hidden tab.
  look() {
    if (!this.f) return;
    if (!this.f.isConnected || !this.ed.shell.isConnected || document.hidden) this.stop();
  }

  // New states from Home Assistant: the weather's and the sun's handed on
  // when they changed.
  hass(h) {
    const card = this.card, win = this.f && this.f.contentWindow;
    if (!card || !win || !h) return;
    const m = frameHass(h, this.cfg), ids = Object.keys(m.states).sort(), was = this.sent;
    const same = was && was.ids.join() === ids.join() && ids.every((id) => was.states[id] === m.states[id]) && was.dark === m.themes.darkMode;
    if (same) return;
    this.sent = { ids, states: m.states, dark: m.themes.darkMode };
    try {
      card.hass = win.JSON.parse(JSON.stringify(m));
    } catch (e) { /* a frame going away */ }
  }

  // Take it away (its realm and everything in it go with it); onEnd(key)
  // once, if it was playing.
  stop() {
    this.gen++;
    clearTimeout(this.wait);
    clearInterval(this.timer);
    this.timer = 0;
    document.removeEventListener("visibilitychange", this.vis);
    const f = this.f, end = this.onEnd, key = this.key;
    Object.assign(this, { f: null, card: null, key: null, onEnd: null, sent: null });
    if (f) f.remove();
    if (f && end && key) {
      try {
        end(key);
      } catch (e) { /* an editor already gone */ }
    }
  }
}

// ==== editor/50-editor.js ====
// ---------------------------------------------------------------- the editor
// Mounted by the shell (card/30-editor.js) into its shadow root: one column,
// the most used first (docs/DECISIONS.md, "Visual editor"): Shows with its
// switch and summary, the countries, the holiday list, the everyday shows;
// then four fold-away sections (Rhythm, Weather, Sky, Advanced with Reset
// all at its end), each saying in its closed header what is set, and
// opening by itself when it holds a warning; a note for a device that asks
// for reduced motion. The answer to a click appears where the click was;
// the card in the dialog's preview repeats it under itself ("With these
// settings", the panel below, drawn from this editor's live settings). The plain options are Home Assistant's form
// (ha-form) with selector schemas, or the editor's own form when ha-form is
// not there after 2 seconds; the lists are the editor's own. Every change is
// one config-changed event with the whole configuration in canonical form
// (20-config.js); opening the editor and closing it without a change writes
// nothing.

// The forms' schemas (Home Assistant's selector language). The whole-number
// fields (the rhythm's minutes, the temperature bands) are the editor's own
// (docs/DECISIONS.md, "Visual editor", "Number fields": two digits,
// anything else dropped as it arrives), and so are the countries and the
// lists.
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  // "Sky and weather" (sky: false turns the sky off), leading the Sky section
  skyon: [{ name: "sky", selector: { boolean: {} } }],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider", "%") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], skyon: ["sky"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

// Which form draws the plain options: Home Assistant's when it is defined
// (now, or within 2 seconds), else the editor's own. One console line says
// which.
const FORM_WAIT = 2000;
let formChoice = null;
function formTag() {
  if (customElements.get("ha-form")) return Promise.resolve("ha-form");
  if (!formChoice) {
    formChoice = Promise.race([
      customElements.whenDefined("ha-form").then(() => "ha-form"),
      new Promise((r) => setTimeout(() => r(NAMES.editorForm), FORM_WAIT)),
    ]).then((tag) => {
      console.info(`${NAMES.log}: the editor draws its forms with ${tag === "ha-form" ? "Home Assistant's form (ha-form)" : "its own form (Home Assistant's was not there)"}`);
      if (tag !== "ha-form") formChoice = null; // the next opening looks again
      return tag;
    });
  }
  return formChoice;
}

const EDITOR_CSS = `
.ed{display:flex;flex-direction:column;gap:12px;color:var(--primary-text-color,CanvasText);font-size:var(--ha-font-size-m,14px)}
section{border-bottom:1px solid var(--divider-color,GrayText);padding-bottom:12px}
h3{margin:0 0 4px;font-size:var(--ha-font-size-l,16px);font-weight:500}
.hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
h4{margin:14px 0 6px;font-size:inherit;font-weight:500}
.warn{margin:0 0 8px;padding:8px 12px;border-left:4px solid var(--warning-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--secondary-background-color,Canvas)}
.info{border-left-color:var(--primary-color,Highlight)}
.vb p{margin:0}
.vb .vq{margin:6px 0 0;padding:0 10px}
.tip{margin:8px 0 0;padding:8px 12px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--card-background-color,Canvas)}
.tip ol{margin:4px 0 0;padding-left:22px}
.tip .skyoff{margin:6px 0 10px}
.lbl,.also,.note,.bad,.hint,.h{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.h{font-size:var(--ha-font-size-s,12px);margin:2px 0 8px}
.say{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.cal{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:6px;padding:6px 0;border-bottom:1px solid var(--divider-color,GrayText)}
.cal b{font-weight:500;overflow-wrap:anywhere}
.cal .tg{padding:0 10px}
.cal .tg[aria-pressed=true]{background:var(--primary-color,Highlight);border-color:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText)}
.cal .rm{min-width:30px;padding:0 8px;color:var(--secondary-text-color,GrayText)}
.sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
select,input.n{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
input.n{width:4em}
.add{display:block;margin:8px 0 0}
.add select{color:var(--primary-color,LinkText);background:none;border:1px dashed var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:4px 12px;cursor:pointer}
.flds{display:flex;flex-wrap:wrap;gap:8px 16px;margin:8px 0 0}
.flds label{display:flex;flex-direction:column;gap:2px}
fieldset{border:0;margin:8px 0 0;padding:0}
legend{font-weight:500;padding:0;margin:0 0 4px}
.unk ul{margin:0 0 8px;padding-left:18px}
.unk li{display:flex;gap:8px;align-items:center;margin:2px 0}
.ask{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}
.rst{margin:12px 0 0;padding:12px 0 0;border-top:1px solid var(--divider-color,GrayText)}
pre{margin:0 0 8px;padding:8px 12px;overflow:auto;background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,4px);font-family:var(--ha-font-family-code,monospace);font-size:var(--ha-font-size-s,12px);user-select:all}
details{border-bottom:1px solid var(--divider-color,GrayText);padding:0 0 4px}
details>summary{cursor:pointer;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 12px;padding:8px 0;list-style:none}
details>summary::-webkit-details-marker{display:none}
details>summary::before{content:"";flex:none;align-self:center;width:6px;height:6px;margin:0 2px 0 4px;border:solid var(--secondary-text-color,GrayText);border-width:0 2px 2px 0;transform:rotate(-45deg)}
details[open]>summary::before{transform:rotate(45deg)}
.st{font-weight:500}
.sv{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);min-width:0;overflow-wrap:anywhere}
.warned .sv{color:var(--warning-color,CanvasText);font-weight:500}
details[open]>summary{margin-bottom:4px}
[hidden]{display:none!important}
`;

// A whole-number field of the editor's own (the rhythm's minutes, a band):
// <label>text <input inputmode=numeric></label>, keeping only what digits()
// keeps as it arrives (typed or pasted); a usable number is written at
// once (as a number), anything else writes nothing, and on leaving the
// field it shows the last good value again (render).
function wholeField(key, text, neg, onText) {
  const l = document.createElement("label"), i = document.createElement("input");
  i.className = "n";
  i.type = "text";
  i.inputMode = "numeric";
  i.maxLength = neg ? 3 : 2;
  i.autocomplete = "off";
  i.dataset.k = key;
  i.addEventListener("input", () => {
    const d = digits(i.value, neg);
    if (d !== i.value) i.value = d;
    onText(d);
  });
  l.append(text, i);
  return l;
}

// The panel "With these settings" (Editor.panel), under the card in the
// dialog's preview: the card's look, a strip of the next 30 days (solid: the
// day; pale: lead-up or afterglow; striped: takes turns; outlined: behind
// another show), theme variables only.
const PANEL_CSS = `
:host{display:block;margin-top:8px}
.wp{padding:12px 14px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-card-border-radius,12px);background:var(--ha-card-background,var(--card-background-color,Canvas));color:var(--primary-text-color,CanvasText);font-size:var(--ha-font-size-s,13px)}
h3{margin:0;font-size:var(--ha-font-size-m,15px);font-weight:500}
h4{margin:12px 0 6px;font-size:inherit;font-weight:500}
p{margin:6px 0 0}
.mk,.ev,.none,.key,.ax{color:var(--secondary-text-color,GrayText)}
.mk{margin:0;font-size:var(--ha-font-size-xs,11px)}
.pk{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;margin:10px 0 0;padding:6px 10px;border-left:3px solid var(--primary-color,Highlight);background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,6px)}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
.ax,.cells{display:grid;grid-template-columns:repeat(30,minmax(0,1fr));gap:1px}
.ax{margin:0 0 2px 38%;font-size:var(--ha-font-size-xs,10px);white-space:nowrap}
ul{list-style:none;margin:0;padding:0}
li{display:flex;align-items:center;gap:8px;padding:2px 0}
.nm{flex:0 0 37%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cells{flex:1 1 auto;min-width:0;background:var(--secondary-background-color,Canvas);border-radius:2px}
.c{display:block;height:12px;border-radius:2px;box-sizing:border-box}
.c.day{background:var(--primary-color,Highlight)}
.c.near{background:var(--primary-color,Highlight);opacity:.35}
.c.turns{background:repeating-linear-gradient(135deg,var(--primary-color,Highlight) 0 3px,transparent 3px 6px)}
.c.behind{border:1px solid var(--primary-color,Highlight)}
.key{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:var(--ha-font-size-xs,11px)}
.key span{display:inline-flex;align-items:center;gap:4px}
.key .c{width:14px;height:10px}
.fr iframe{display:block;width:100%;max-width:${FRAME.MAX_W}px;margin:10px auto 0;border:0;border-radius:var(--ha-card-border-radius,12px);pointer-events:none;background:transparent}
.say{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
[hidden]{display:none!important}
`;

// How long "Preview link copied." stays in its row.
const COPIED_FOR = 4000;

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.covered = false; // the view's own background covers the sky (look)
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.f = {}; // the holiday list's filters, as it reports them
    this.pick = null; // the preview picked: { id, key, text, said, here }, drawn in its row (here: playing in the preview frame)
    this.slot = null; // the panel's place under the card in the dialog's preview, last drawn (panel)
    this.frame = new PreviewFrame(this);
    this.copied = null; // the last copy of a preview link: { id, text, link }, drawn in its row
    this.copyTimer = 0;
    // the pick ended (played, expired, cancelled, replaced): its line goes;
    // an editor no longer on the page only clears the line in its lists
    // (a full draw would reach the cards' panels for nothing)
    this.ended = (key) => {
      if (!this.pick || this.pick.key !== key) return;
      this.pick = null;
      if (this.shell.isConnected) this.render();
      else for (const l of [this.hol, this.evd]) l.picked = null;
    };
    this.key = null;
    this.asking = false; // "Reset all" waits for its confirm
    this.started = false;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <p class="warn rs" role="status" hidden></p>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="hint" hidden></p><p class="bad" hidden></p>
        <div class="lists"><h4 class="tc"></h4><div class="cals"></div>
          <label class="add"><select class="addsel"></select></label>
          <p class="h cmiss" role="status" hidden></p>
          <div class="unk" hidden><h4></h4><p class="h"></p><ul></ul></div>
          <h4 class="th"></h4><h4 class="te"></h4><p class="say" role="status"></p></div>
      </section>
      <details class="rh"><summary><span class="st"></span><span class="sv"></span></summary><label class="sw"><input type="checkbox" role="switch" class="brk"><span></span></label><p class="h hb"></p><div class="flds mins"></div><p class="h hm"></p></details>
      <details class="weather"><summary><span class="st"></span><span class="sv"></span></summary><p class="warn nw" role="status" hidden></p><div class="caps"></div><div data-slot="weather"></div><p class="h wl" hidden></p></details>
      <details class="sky"><summary><span class="st"></span><span class="sv"></span></summary><div data-slot="skyon"></div><div class="warn info vb" hidden><p class="vt" role="status"></p><div class="tipw"><button type="button" class="vq" aria-expanded="false" aria-controls="sf-vbtip"></button><div class="tip" id="sf-vbtip" hidden><p class="t1"></p><button type="button" class="skyoff"></button><p class="t2"></p><ol></ol></div></div></div><p class="h sb" role="status" hidden></p><div data-slot="sky"></div></details>
      <details class="adv"><summary><span class="st"></span><span class="sv"></span></summary><p class="warn ns" role="status" hidden></p><div data-slot="advanced"></div><fieldset class="bands"><legend></legend><div class="flds"></div><p class="h"></p><p class="warn bo" role="status" hidden></p></fieldset><p class="also" hidden></p>
        <div class="rst"><button type="button" class="ra"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div></details>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    this.opened = new Set(); // the warnings that opened their section once (it stays as the user leaves it)
    $(".tc").textContent = tr("countries");
    $(".addsel").setAttribute("aria-label", tr("addCountryLabel"));
    $(".unk h4").textContent = tr("notHere");
    $(".unk .h").textContent = tr("notHereHint");
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    for (const [cls, key] of [[".rh", "rhythm"], [".weather", "weather"], [".sky", "sky"], [".adv", "advanced"]]) $(`${cls} .st`).textContent = tr(key);
    $(".rh .sw span").textContent = tr("label.breaks");
    $(".hb").textContent = tr("help.breaks");
    $(".hm").textContent = tr("help.whole", { lo: 1, hi: 99 });
    $(".bands legend").textContent = tr("label.bands");
    $(".bands .h").textContent = tr("help.bands");
    $(".bo").textContent = tr("bandsOrder");
    $(".bad").textContent = tr("unreadable");
    $(".sb").textContent = tr("skyBothOff");
    $(".wl").textContent = tr("weatherNoSky");
    $(".vt").textContent = tr("viewBackground");
    $(".vq").textContent = tr("vbTip.open");
    $(".tip .t1").textContent = tr("vbTip.sky");
    $(".tip .skyoff").textContent = tr("vbTip.off");
    $(".tip .t2").textContent = tr("vbTip.remove");
    $(".tip ol").replaceChildren(...[1, 2, 3, 4, 5].map((i) => Object.assign(document.createElement("li"), { textContent: tr(`vbTip.step${i}`) })));
    this.viewTip($);
    $(".ra").textContent = tr("resetAll");
    $(".rst .ask > span").textContent = tr("resetAsk");
    $(".rst .yes").textContent = tr("resetYes");
    $(".rst .no").textContent = tr("keep");
    // the countries: "Add a country" (a native dropdown: typing a name finds it)
    const add = $(".addsel");
    add.addEventListener("change", () => { const c = add.value; add.value = ""; if (c) this.commit(CHANGE.follow(this.cfg, c, null, true)); });
    // the rhythm: the switch, and the two fields while it is on
    $(".brk").addEventListener("change", (e) => this.commit(CHANGE.option(this.cfg, "breaks", e.target.checked)));
    for (const k of Object.keys(WHOLE)) $(".mins").append(wholeField(k, tr(`label.${k}`), false, (d) => this.commit(CHANGE.whole(this.cfg, k, d))));
    for (const k of BAND_KEYS) $(".bands .flds").append(wholeField(k, tr(`band.${k}`), true, (d) => this.commit(CHANGE.band(this.cfg, k, d))));
    r.addEventListener("focusout", (e) => { if (e.target && e.target.classList && e.target.classList.contains("n")) setTimeout(() => this.render(), 0); });
    // Reset all, with an inline confirm; stored only on Save
    $(".ra").addEventListener("click", () => { this.asking = true; this.render(); $(".rst .no").focus(); });
    $(".rst .no").addEventListener("click", () => { this.asking = false; this.render(); $(".ra").focus(); });
    $(".rst .yes").addEventListener("click", () => { this.asking = false; this.wasReset = []; this.commit(CHANGE.reset(this.cfg, this.h), false, true); $(".ra").focus(); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    this.hol.addEventListener("sf-toggle", (e) => this.commit(CHANGE.toggle(this.cfg, e.detail.id), true));
    this.evd.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: !!e.detail.on }), true));
    this.hol.addEventListener("sf-filter", (e) => { this.f = e.detail.f; this.render(); });
    this.hol.addEventListener("sf-follow", () => { const g = filterGroup(this.cfg, this.f); if (g) this.commit(CHANGE.follow(this.cfg, g.calendar, g.half, !g.on)); });
    this.hol.addEventListener("sf-clear", () => this.commit(CHANGE.clear(this.cfg)));
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
      l.addEventListener("sf-cancel", () => this.cancel());
    }
    // a pick made before this editor opened (the dialog opened again before it played): shown in its row
    const live = editorPicked(this.ended);
    if (live) {
      const [id, part = "day"] = live.split(":"), s = byId(id);
      if (s) this.pick = { id: s.id, key: live, ...this.pickText(s, part) };
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  // The view background's tooltip (docs/DECISIONS.md, "The sky"): the two
  // ways out, in a disclosure (a button with aria-expanded and
  // aria-controls; the panel it opens holds a button, so it is no
  // role="tooltip"). Hover opens it and leaving closes it; a click or a
  // tap pins it open or closes it; by the keyboard, Enter or Space on the
  // button opens it at the first press (the focus alone opens nothing) and
  // closes it at the next; Escape closes it and puts the focus back on the
  // button; the focus leaving it closes it. "Turn off the sky" is the only
  // thing in it that changes anything, and only when it is clicked:
  // sky: false, as the switch writes it.
  viewTip($) {
    const w = $(".tipw"), q = $(".vq");
    this.tip = false;
    this.tipPinned = false;
    const set = (on, pin = false) => {
      this.tip = on;
      this.tipPinned = on && pin;
      q.setAttribute("aria-expanded", String(on));
      $(".tip").hidden = !on;
    };
    this.setTip = set;
    const inside = () => w.contains(this.root.activeElement);
    w.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !this.tip) set(true); });
    w.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !this.tipPinned && !inside()) set(false); });
    w.addEventListener("focusout", (e) => { if (!e.relatedTarget || !w.contains(e.relatedTarget)) set(false); });
    // a click by mouse pins it (hover had opened it) or closes it; a tap,
    // Enter or Space (no pointer: detail 0) toggles it
    let pinned = null;
    q.addEventListener("pointerdown", (e) => { pinned = e.pointerType === "mouse" ? this.tipPinned : null; });
    q.addEventListener("click", (e) => {
      const on = e.detail !== 0 && pinned !== null ? !pinned : !this.tip;
      pinned = null;
      set(on, on);
    });
    w.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !this.tip) return;
      e.preventDefault(); // a native <dialog> would close on it
      e.stopPropagation(); // the tooltip closes, not the dialog
      set(false);
      q.focus();
    });
    $(".tip .skyoff").addEventListener("click", () => {
      set(false);
      this.commit(CHANGE.option(this.cfg, "sky", false));
      const sum = $(".sky summary");
      if (sum) sum.focus();
      this.say(tr("vbTip.done"));
    });
  }

  setConfig(cfg) {
    cfg = isPlainMap(cfg) ? cfg : {};
    this.cfg = cfg;
    this.look();
    this.render();
    this.start();
  }

  // Settings an update reset: shown at their new default with a note, and
  // dropped from the editor's text at once; that text reaches the dialog
  // with the first change (opening the editor hands the dialog nothing, so
  // Cancel right away asks nothing), and Save then drops them.
  start() {
    if (this.started) return;
    this.started = true;
    this.look();
    this.wasReset = resetBy(this.cfg);
    if (this.wasReset.length) { this.cfg = canonical(this.cfg, Object.keys(this.cfg)); this.render(); }
  }

  set hass(h) {
    this.h = h;
    homeFrom(h);
    this.frame.hass(h);
    for (const f of Object.values(this.forms)) f.hass = h;
    if (this.keyOf(h) !== this.key) this.render();
  }

  // What a new hass redraws for: the locale, the date, the home (its country,
  // and whether Skyfolk has its calendar), the entities (the lists), what
  // the weather entity gives (the Weather section's notes and header), and
  // the sun warning (the sun entity missing or unavailable, with or without
  // a location: missing). Other state changes redraw nothing.
  keyOf(h) {
    const ids = Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join();
    const cfg = this.cfg || {};
    return [localeOf(h), today(), homeFrom(h), uncoveredHome(), ids, (({ sunWhy, clock }) => `${sunWhy}${clock}`)(missing(cfg, h)), weatherNotes(cfg, h).map((n) => n.text).join(), weatherValue(cfg, h)].join("|");
  }

  set lovelace(l) {
    this.ll = l;
    this.look();
    if (this.started) this.render();
  }

  // Does the view's own background cover the sky? (docs/DECISIONS.md, "The
  // sky": it wins, the card never overrides it and pauses the sky under it;
  // the same rule as the card's, core/78-view-background.js.) As the card
  // decides it: from the page's hui-view-background when there is one (the
  // view shown now), and only from the dashboard's configuration of the
  // card's view when the page has none (the dialog's preview without a
  // dashboard behind it). Read only; looked at when the configuration or
  // the dashboard arrives (setConfig, lovelace, start), not on every draw:
  // render reads this.covered.
  look() {
    const el = viewBgEl(viewBgRoot([...SkyfolkCard._live, ...SkyfolkTodayCard._live]));
    if (el) { this.covered = bgCovers(el); return; }
    const found = pageLovelace(), dash = found ? found.lovelace.config : this.ll;
    const view = found && found.view != null ? found.view : viewFromUrl(dash);
    this.covered = viewHasBackground(viewsOf(dash)[view]);
  }

  // One form per slot, of the chosen kind.
  makeForms(tag) {
    for (const slot of Object.keys(SLOTS)) {
      const el = document.createElement(tag);
      el.addEventListener("value-changed", (e) => {
        e.stopPropagation();
        this.fromForm(slot, (e.detail && e.detail.value) || {});
      });
      el.addEventListener("focusin", () => this.editing.add(slot));
      el.addEventListener("focusout", () => { this.editing.delete(slot); this.render(); });
      this.forms[slot] = el;
      if (this.h) el.hass = this.h;
      this.root.querySelector(`[data-slot="${slot}"]`).append(el);
    }
    this.labels();
    this.render();
  }

  // The forms' labels and help, new functions each time, so that a form
  // draws them again: they follow the sky (skyTr), switched on or off.
  labels() {
    for (const el of Object.values(this.forms)) {
      el.computeLabel = (s) => skyTr(`label.${s.name}`, {}, noSky(this.cfg));
      el.computeHelper = (s) => this.helper(s.name);
    }
  }

  helper(name) {
    if (name === "entity") {
      const id = weatherEntity(undefined, this.h && this.h.states);
      return id ? tr("help.entityAuto", { id }) : tr("help.entityNone");
    }
    return TEXT[`help.${name}`] == null ? "" : skyTr(`help.${name}`, {}, noSky(this.cfg));
  }

  // A form's new data → the changes it makes, as one config-changed.
  fromForm(slot, value) {
    const was = this.data(slot);
    let cfg = this.cfg;
    for (const k of SLOTS[slot]) {
      if (JSON.stringify(value[k]) === JSON.stringify(was[k])) continue;
      cfg = CHANGE.option(cfg, k, value[k]);
    }
    this.commit(cfg);
  }

  data(slot) {
    const eff = effective(this.cfg);
    return Object.fromEntries(SLOTS[slot].map((k) => [k, eff[k]]));
  }

  // A new configuration: kept, and handed to Home Assistant. A field being
  // typed into is not redrawn (render leaves the focused field alone). Any
  // change but a row's own tick (toggle) lets the holiday list forget the
  // rows it kept in view after a tick: they belonged to the settings before.
  // Every change writes the calendars down (pinned), except "Reset all"
  // (bare), which leaves the card following its home's calendar; what
  // changes nothing writes nothing.
  commit(next, toggle = false, bare = false) {
    if (!toggle) this.hol.forget();
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    if (!bare) next = pinned(next);
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.send();
    this.render();
  }

  // One config-changed with the Skyfolk card's own config: Home Assistant's
  // dialog keeps it and saves it when the user presses Save. The editor
  // writes nothing itself.
  send() {
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: this.cfg } }));
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (gated(this.cfg).seasonal === false) return tr("showsOff");
    return null;
  }

  // What a pick says until the dialog closes (here: while it plays in the
  // preview frame): in its row (text: the name is on the row's line
  // already), and in the announcement and the preview's panel (said: with
  // the name).
  pickText(s, part, here = false) {
    const name = s.name || s.id, ev = isEveryday(s), word = tr(`partWord.${part}`);
    if (here) return { here: true, text: tr("playingRow"), said: ev ? tr("playingEveryday", { name }) : tr("playing", { name, part: word }) };
    return { here: false, text: ev ? tr("pendingRowEveryday") : tr("pendingRow", { part: word }), said: ev ? tr("pendingEveryday", { name }) : tr("pending", { name, part: word }) };
  }

  // The one polite announcement of the pick and the copy (the row shows them).
  say(text) {
    const el = this.root.querySelector(".say");
    if (el) el.textContent = text;
  }

  // A preview picked, its line in the row that was clicked (the one picked
  // before goes): played in the preview frame where the dialog has two
  // columns (PreviewFrame), else, or when the frame does not come up, kept
  // by the core until the dialog closes (editorPreview). A pick played in
  // the frame is spent: it does not play on the dashboard afterwards.
  preview(id, part) {
    const s = byId(id);
    if (!s || this.previewOff()) return;
    const key = isEveryday(s) ? id : `${id}:${part}`;
    const wait = () => {
      editorPreview(key, this.ended);
      this.pick = { id, key, ...this.pickText(s, part) };
      this.say(this.pick.said);
      this.render();
    };
    this.frame.stop();
    if (!this.frame.usable()) return wait();
    editorPreview(null); // a pick waiting for the dialog to close goes
    this.pick = { id, key, ...this.pickText(s, part, true) };
    this.say(this.pick.said);
    this.render();
    const mine = this.pick;
    const back = () => { if (this.pick === mine) wait(); };
    this.frame.start(key, this.cfg, this.h, this.ended, back).then((up) => { if (!up) back(); });
  }

  cancel() {
    const here = !!(this.pick && this.pick.here);
    this.pick = null;
    if (here) this.frame.stop();
    else editorPreview(null);
    this.say(tr(here ? "stopped" : "cancelled"));
    this.render();
  }

  // "Copy preview link": the clipboard where the page has one (https or
  // localhost), else, still inside the click, a hidden text field and the
  // browser's copy command (plain http, where most homes run). If neither
  // works, the row shows the link in a field, selected, to copy by hand.
  // Nothing is stored and nothing is requested.
  copy(id, part) {
    const s = byId(id);
    if (!s) return;
    const link = previewLink(location.href, isEveryday(s) ? id : `${id}:${part}`);
    const shown = (ok) => {
      clearTimeout(this.copyTimer);
      const c = (this.copied = ok ? { id, text: tr("copied") } : { id, text: tr("copyHere"), link });
      this.say(c.text);
      if (ok) this.copyTimer = setTimeout(() => { if (this.copied === c) { this.copied = null; this.render(); } }, COPIED_FOR);
      this.render();
      if (!ok) for (const l of [this.hol, this.evd]) l.selectLink(id);
    };
    const clip = navigator.clipboard;
    if (clip && typeof clip.writeText === "function") {
      let p;
      try {
        p = Promise.resolve(clip.writeText(link));
      } catch (e) {
        p = Promise.reject(e);
      }
      p.then(() => shown(true), () => shown(this.copyByHand(link)));
    } else shown(this.copyByHand(link));
  }

  // The copy without the clipboard: a text field out of sight holding the
  // link, selected, document.execCommand("copy"), then removed; the focus
  // goes back where it was. True when the browser says it copied.
  copyByHand(link) {
    let back = document.activeElement;
    while (back && back.shadowRoot && back.shadowRoot.activeElement) back = back.shadowRoot.activeElement;
    const t = document.createElement("textarea");
    t.value = link;
    t.readOnly = true;
    t.tabIndex = -1;
    t.setAttribute("aria-hidden", "true");
    t.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;border:0;padding:0;margin:0";
    this.root.append(t);
    let ok = false;
    try {
      t.focus({ preventScroll: true });
      t.select();
      t.setSelectionRange(0, link.length);
      // After a clipboard that refused (copy() above), some browsers refuse
      // execCommand too: the click's gesture is over by then. It answers
      // false, and the row shows the link in a field to copy by hand.
      ok = document.execCommand("copy") === true;
    } catch (e) {
      ok = false;
    }
    t.remove();
    if (back && back.focus) back.focus({ preventScroll: true });
    return ok;
  }

  render() {
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h, g = gated(cfg);
    this.key = this.keyOf(h);
    // settings an update reset
    // (named from the first configuration: the note stays after they are dropped)
    const reset = [...new Set([...(this.wasReset || []), ...resetBy(cfg)])].sort();
    $(".rs").hidden = !reset.length;
    $(".rs").textContent = reset.length ? tr("resetByUpdate", { list: andList(reset.map((n) => (TEXT[`setting.${n}`] ? tr(`setting.${n}`) : TEXT[`label.${n}`] ? tr(`label.${n}`) : n))) }) : "";
    const sum = summary(cfg, localeOf(h)), off = g.seasonal === false, ns = noSky(cfg);
    // the sky off: the sliders hidden (their values kept), the texts without the sky
    if (this.skyWas !== ns) { this.skyWas = ns; this.labels(); }
    $('[data-slot="sky"]').hidden = ns;
    $(".sb").hidden = !(ns && off);
    $(".wl").hidden = !ns;
    // the view's own background covers the sky: said under the switch, and
    // in the closed header, in the plain look (a state the user chose, not
    // a warning); it opens the section once
    const covered = !ns && !!this.covered;
    $(".vb").hidden = !covered;
    if (!covered && this.tip) this.setTip(false);
    for (const [slot, el] of Object.entries(this.forms)) {
      if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".hint").hidden = !(sum && sum.none);
    $(".hint").textContent = noneText(localeOf(h)).hint;
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), pvOff = this.previewOff();
      // the countries: one compact row each; the focus stays on the button it was on
      const cals = $(".cals"), had = r.activeElement && cals.contains(r.activeElement) ? r.activeElement : null, row = had && had.closest("[data-calendar]"), was = had && { calendar: row && row.dataset.calendar, half: had.dataset.half };
      // rebuilt only when they changed: a render while the browser moves the
      // focus into them (Tab out of the form, its focusout) must not replace
      // the button about to get it (#107)
      const blocks = calendarBlocks(cfg), key = JSON.stringify([blocks, off]);
      if (key !== this.calsKey || cals.childElementCount !== blocks.length) {
        this.calsKey = key;
        cals.replaceChildren(...blocks.map((b) => this.block(b, off)));
      }
      const add = $(".addsel"), opts = addable(cfg);
      add.replaceChildren(new Option(tr("addCountryLabel"), ""), ...opts.map((o) => new Option(o.label, o.value)));
      add.disabled = off || !opts.length;
      $(".add").hidden = !opts.length;
      if (was) {
        const back = cals.querySelector(`[data-calendar="${was.calendar}"] [data-half="${was.half}"]`) || (add.hidden ? null : add);
        if (back) back.focus();
      }
      // calendars whose file did not load (the page tries again; calendarsArrived draws again)
      const miss = missingCalendars();
      $(".cmiss").hidden = !miss;
      $(".cmiss").textContent = miss;
      if (miss) CALENDARS.need(Object.keys(CULTURES));
      // what this version does not know
      const unk = unknowns(cfg);
      $(".unk").hidden = !unk.length;
      const unkKey = JSON.stringify(unk); // rebuilt only when changed (#107, as the countries)
      if (unkKey !== this.unkKey) this.unkKey = unkKey, $(".unk ul").replaceChildren(...unk.map((u) => {
        const li = document.createElement("li"), b = document.createElement("button");
        b.type = "button";
        b.textContent = tr("remove");
        b.setAttribute("aria-label", `${tr("remove")} ${tr(`unknown.${u.kind}`, { key: u.key })}`);
        b.addEventListener("click", () => this.commit(CHANGE.drop(this.cfg, u.kind, u.key)));
        li.append(tr(`unknown.${u.kind}`, { key: String(u.key) }), b);
        return li;
      }));
      // the lists
      const rows = holidayRows(cfg, n, localeOf(h), phaseNow());
      this.hol.countries = CALENDAR_ORDER.map((value) => ({ value, label: CULTURES[value] }));
      this.hol.rows = rows;
      this.hol.group = filterGroup(cfg, this.f);
      this.hol.changes = sum.changed;
      this.evd.rows = everydayRows(cfg);
      for (const l of [this.hol, this.evd]) { l.disabled = off; l.previewOff = pvOff; l.picked = this.pick; l.copied = this.copied; }
    }
    // the rhythm: the switch, and its two fields only while it is on
    const eff = effective(cfg), focused = r.activeElement;
    $(".brk").checked = eff.breaks;
    $(".mins").hidden = $(".hm").hidden = !eff.breaks;
    for (const i of r.querySelectorAll("input.n")) {
      const v = i.closest(".bands") ? eff.bands[i.dataset.k] : eff[i.dataset.k];
      if (i !== focused) i.value = String(v);
    }
    $(".bo").hidden = !bandsOutOfOrder(cfg);
    // Reset all
    $(".ra").hidden = this.asking;
    $(".rst .ask").hidden = !this.asking;
    const also = alsoYaml(cfg);
    $(".also").hidden = !also.length;
    $(".also").textContent = also.length ? tr("alsoYaml", { keys: also.join(", ") }) : "";
    $(".note").hidden = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    $(".note").textContent = skyTr("reducedNote", {}, ns);
    // what the card needs and Home Assistant does not have (only once hass
    // is here), and what the weather entity does not give
    const miss = missing(cfg, h), notes = miss.weather ? [] : weatherNotes(cfg, h);
    $(".nw").hidden = !miss.weather;
    $(".nw").textContent = miss.weather === "entity" ? skyTr("noWeatherId", { id: miss.weatherId }, ns) : miss.weather ? skyTr("noWeather", {}, ns) : "";
    const caps = $(".caps"), capText = notes.map((x) => x.text).join("|");
    if (caps.dataset.t !== capText) {
      caps.dataset.t = capText;
      caps.replaceChildren(...notes.map((x) => Object.assign(document.createElement("p"), { className: "warn cap", textContent: x.text })));
    }
    // the sun: a missing or unavailable entity, and (a location never set)
    // the clock sun, which the card follows then even with a sun entity
    $(".ns").hidden = !miss.sun && !miss.clock;
    const sunKey = !miss.sun ? "noPlace" : miss.sunWhy === "unavailable" ? "sunOff" : miss.sun === CONFIG_DEFAULTS.sun ? "noSun" : "noSunId";
    $(".ns").textContent = miss.sun || miss.clock ? skyTr(miss.clock ? `${sunKey}Clock` : sunKey, { id: miss.sun }, ns) : "";
    // the fold-away sections: what is set, in the closed header; a warning
    // there instead, and the section opens by itself (once per warning)
    const weatherWarn = miss.weather === "entity" ? tr("warn.noWeatherId", { id: miss.weatherId }) : miss.weather ? tr("warn.noWeather") : notes.length ? notes[0].short : "";
    const sunWarn = miss.sun ? (miss.sunWhy === "unavailable" ? tr("warn.sunOff", { id: miss.sun }) : tr("warn.noSun")) : miss.clock ? tr("warn.noPlace") : "";
    this.fold(".rh", rhythmValue(cfg), "");
    this.fold(".weather", weatherValue(cfg, h), weatherWarn);
    this.fold(".sky", skyValue(cfg), "", covered ? tr("val.viewBackground") : "");
    this.fold(".adv", advancedValue(cfg), sunWarn);
    editorPanels(); // the card in the dialog's preview follows
  }

  // A fold-away section's closed header: its value, or its warning (⚠),
  // which opens the section the first time it appears; or a note (a state
  // worth knowing, in the plain look) instead of the value, which opens it
  // once the same way.
  fold(sel, value, warn, note = "") {
    const d = this.root.querySelector(sel), sv = d.querySelector(".sv"), why = warn || note;
    sv.textContent = warn ? `⚠ ${warn}` : note || value;
    d.classList.toggle("warned", !!warn);
    if (why && !this.opened.has(`${sel} ${why}`)) {
      this.opened.add(`${sel} ${why}`);
      d.open = true;
    }
  }

  // One country's compact row: its name, the two halves as toggle buttons
  // ("National 6", pressed: followed; both off removes the country, as the
  // core's showsFollow does), and a remove button.
  block(b, off) {
    const d = document.createElement("div"), name = document.createElement("b"), rm = document.createElement("button");
    d.className = "cal";
    d.dataset.calendar = b.calendar;
    name.textContent = b.name;
    d.append(name);
    for (const half of HALVES) {
      const t = document.createElement("button"), text = tr(`half.${half}`, { n: b[half].n });
      t.type = "button";
      t.className = "tg";
      t.dataset.half = half;
      t.textContent = text;
      t.setAttribute("aria-pressed", String(!!b[half].on));
      t.setAttribute("aria-label", tr(`halfLabel.${half}`, { n: b[half].n, name: b.name }));
      t.disabled = off;
      t.addEventListener("click", () => this.commit(CHANGE.follow(this.cfg, b.calendar, half, !b[half].on)));
      d.append(t);
    }
    rm.type = "button";
    rm.className = "rm";
    rm.dataset.half = "all";
    rm.textContent = "✕";
    rm.setAttribute("aria-label", tr("removeCountry", { name: b.name }));
    rm.disabled = off;
    rm.addEventListener("click", () => this.commit(CHANGE.follow(this.cfg, b.calendar, null, false)));
    d.append(rm);
    return d;
  }

  // "With these settings": drawn by the card in the dialog's preview into
  // slot (core: editorPanel), from this editor's live settings and pick, in
  // memory; read-only but for Cancel preview. Under it: the card itself.
  // Nothing is stored and nothing is requested; worked out again only when
  // the settings, the pick, the day or the language changed.
  panel(slot) {
    const r = slot.shadowRoot || slot.attachShadow({ mode: "open" });
    if (!r.firstChild) {
      r.innerHTML = `<style>${PANEL_CSS}</style><section class="wp"><h3></h3><p class="mk"></p><p class="pk" hidden><span></span><button type="button"></button></p><div class="fr"></div><h4></h4><div class="ax" aria-hidden="true"></div><ul class="st"></ul><p class="none" hidden></p><p class="ev"></p><p class="key" aria-hidden="true"></p></section>`;
      r.querySelector("h3").textContent = tr("withThese");
      r.querySelector(".mk").textContent = tr("editOnly");
      r.querySelector("h4").textContent = tr("comingUp", { n: UPCOMING });
      r.querySelector(".wp").setAttribute("aria-label", tr("withThese"));
      const cx = r.querySelector(".pk button");
      cx.addEventListener("click", (e) => { e.stopPropagation(); this.cancel(); });
      r.querySelector(".key").replaceChildren(...["day", "near", "turns", "behind"].map((k) => {
        const x = document.createElement("span"), c = document.createElement("i");
        c.className = `c ${k}`;
        x.append(c, tr(`key.${k === "behind" ? "hidden" : k}`));
        return x;
      }));
    }
    this.slot = slot;
    const n = today(), locale = localeOf(this.h), readable = !!summary(this.cfg), here = !!(this.pick && this.pick.here);
    const key = JSON.stringify([this.cfg, this.pick && this.pick.key, here, n, locale, readable]);
    if (slot.dataset.k === key) return;
    slot.dataset.k = key;
    const pk = r.querySelector(".pk");
    pk.hidden = !this.pick;
    pk.querySelector("span").textContent = this.pick ? this.pick.said : "";
    pk.querySelector("button").textContent = tr(here ? "stop" : "cancelPreview");
    const st = readable ? strip(this.cfg, n, locale) : { days: [], rows: [], free: 0, everyday: [], off: false };
    const cells = (list) => list.map((c) => { const i = document.createElement("i"); i.className = c ? `c ${c.kind === "hidden" ? "behind" : c.kind}` : "c"; return i; });
    // the days: a date every week over the strip
    const f = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" });
    r.querySelector(".ax").replaceChildren(...st.days.filter((d, i) => i % 7 === 0).map((d, i) => {
      const x = document.createElement("span");
      x.textContent = f.format(DAY.date(d));
      x.style.gridColumn = `${i * 7 + 1} / span 7`;
      return x;
    }));
    r.querySelector(".st").replaceChildren(...st.rows.map((row) => {
      const li = document.createElement("li"), nm = document.createElement("span"), strip1 = document.createElement("span"), say = document.createElement("span");
      li.dataset.id = row.id;
      nm.className = "nm";
      nm.textContent = row.name;
      nm.setAttribute("aria-hidden", "true");
      strip1.className = "cells";
      strip1.setAttribute("aria-hidden", "true");
      strip1.append(...cells(row.cells));
      say.className = "say";
      say.textContent = row.text;
      li.append(nm, strip1, say);
      return li;
    }));
    const none = r.querySelector(".none");
    none.hidden = st.off || !!st.rows.length || !readable;
    none.textContent = tr("upNone", { n: UPCOMING });
    r.querySelector(".ev").textContent = readable ? everydayLine(st) : "";
    r.querySelector(".ax").hidden = r.querySelector(".key").hidden = !st.rows.length;
  }
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, skyTr, noSky, KEY_ORDER, NUMBERS, WHOLE, SCHEMA, SLOTS, FORM_WAIT, SEARCH_MAX, DROPPED, LIST_SIZES: { CAP, OVER },
    readable, gated, resetBy, canonical, pinned, CHANGE, fit, digits, wholeOf, bandsOutOfOrder, rowState, effective, summary, noneText, alsoYaml, UNCONTROLLED, calendarBlocks, addable, unknowns, missingCalendars, filterRows, filterGroup, 
    framePage, frameHass, FRAME, missing, weatherNotes, rhythmValue, weatherValue, skyValue, advancedValue, fold, SHOW_AKA, regionOf, kindText, nextOcc, localeOf, dateFormat, dateText, shortDate, datesOf, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, strip, everydayLine, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
return EDITOR_API;
} // end of the editor's own code
}
