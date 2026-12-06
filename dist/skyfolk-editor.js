// Skyfolk 0.2.6, the visual editor: built from src/editor/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when somebody opens the card's editor, never for a dashboard (dev/EDITOR.md).
export const version = "0.2.6";
export default function (K) {
"use strict";
const { $, BAND_KEYS, BAND_RANGE, CONFIG_DEFAULTS, CULTURES, DASH, DAY, DAY_PHASES, EDITOR, HALVES, NAMES, PENDING_KEY, SEASONS, SETTINGS, SF, SHOW_FACTS, SKY_PERCENT, SkyfolkCard, agenda, bandsOf, blank, cardSettings, culturesOf, dashId, dashReadOnly, dashTarget, editorPreview, follow, followedGroups, fr, grid, hasOwn, holidayKind, isEveryday, isPlainMap, line, newIn, out, pageLovelace, parseGroup, pendingOf, preselected, px, resetSettings, resolveAll, rule, seasonOn, settingsGate, shown, showsCanonical, showsClear, showsFollow, showsReadable, showsSet, versionsFor, viewFromUrl, weatherEntity, wholeIn } = K;
{ // the editor's own code
// ==== editor/10-text.js ====
// The visual editor of the card (dev/EDITOR.md). This file is built into
// skyfolk-editor.js, which the card's editor shell (card/30-editor.js) loads
// only when somebody opens the card's editor. The editor reads only the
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
  calendars: "Calendars",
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
  noCountry: "No country chosen",
  noCountryHint: "Add a country below to play its holidays; the everyday shows play meanwhile.",
  added: "{n} added",
  offByYou: "{n} off",
  holidaysOn: "{n} holidays on",
  holidaysOn1: "1 holiday on",
  // the countries
  addCountry: "Add a country…",
  addCountryLabel: "Add a country",
  "half.national": "National holidays ({n})",
  "half.regional": "Regional holidays ({n})",
  showInList: "Show in list",
  notHere: "Not in this version",
  notHereHint: "Written by a newer release, or by hand: the card ignores it. Kept until you remove it.",
  remove: "Remove",
  "unknown.cultures": "country {key}",
  "unknown.holidays": "holiday {key}",
  "unknown.everyday": "everyday show {key}",
  "unknown.seasons": "show {key} (old seasons:)",
  // the holiday list
  search: "Search holidays, countries, regions…",
  searchLabel: "Search holidays",
  sort: "Sort",
  sortDate: "next date",
  sortName: "name",
  country: "Country",
  kind: "Kind",
  state: "State",
  all: "All",
  kindNational: "National",
  kindRegional: "Regional",
  kindRegionalOf: "Regional · {regions}",
  stateOn: "On",
  stateOff: "Off",
  "follow.all": "Follow every holiday of {name} ({n}), also those added later",
  "follow.national": "Follow every national holiday of {name} ({n}), also those added later",
  "follow.regional": "Follow every regional holiday of {name} ({n}), also those added later",
  shown: "{n} of {all} shown",
  offTag: "switched off by you",
  newIn: "New in {release}",
  clear: "Clear my changes",
  clearAsk: "Clear {n} changes made by hand?",
  clearAsk1: "Clear 1 change made by hand?",
  clearYes: "Clear",
  keep: "Keep",
  onNow: "ON NOW",
  preview: "Preview {name}",
  "part.lead": "Lead-up",
  "part.day": "The day",
  "part.after": "Afterglow",
  copyLink: "Copy preview link",
  daysAround: "{lead} before, {after} after",
  days1: "1 day",
  days: "{n} days",
  phasesFrom: "{part}: from {phase}",
  phasesOnly: "{part}: {phases} only",
  "partWord.lead": "the lead-up",
  "partWord.day": "the day",
  "partWord.after": "the afterglow",
  everydayWhen: "{when}, on days without a holiday",
  turns: "shares its day with {names}: they take turns",
  and: "{list} and {last}",
  // "Coming up": the next days, from the core's agenda
  comingUp: "Coming up (the next {n} days)",
  upNone: "No holiday in the next {n} days.",
  upHint: "Everyday shows play on the days left free, when their weather comes.",
  "up.lead": "lead-up",
  "up.after": "afterglow",
  upTurns: "{list} take turns",
  upHidden: "behind it: {list}",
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
  cancel: "Cancel",
  copied: "Preview link copied.",
  showsOff: "Shows are switched off.",
  reducedNote: "Animations are turned off on this device (reduced motion), so the card plays no shows here and the sky stays still. The ▶ preview still plays, with motion forced, for one window. Other devices are not affected.",
  // what the card needs and does not find (Home Assistant's own menu names)
  noSun: "No sun entity ({id}) found: the Sun integration is missing. The card works out the time of day from the home's location instead (Settings, System, General); without a location the sky stays in the afternoon. To add it: Settings, Devices & services, Add integration, Sun.",
  sunOff: "The sun entity ({id}) is unavailable right now. Until it is back, the card works out the time of day from the home's location (Settings, System, General).",
  noSunId: "The sun entity ({id}) was not found. Check the sun option (Advanced). Until it is right, the card works out the time of day from the home's location (Settings, System, General).",
  noWeatherId: "The weather entity {id} was not found, so the card shows \"Weather unavailable\" and the sky stays neutral. Pick another weather entity or remove the option.",
  noWeather: "No weather entity found. The card plays a clear sky and its strip says \"No weather entity\". To add one: Settings, Devices & services, Add integration, then a weather integration (for example Met.no or Open-Meteo).",
  // reset by an update, Reset all
  resetByUpdate: "Reset by an update: {list}. The value stored before has no effect now; it is dropped when you change any setting and save.",
  "setting.shows.cultures": "the countries followed",
  "setting.shows.holidays": "the holidays ticked by hand",
  "setting.shows.everyday": "the everyday shows",
  resetAll: "Reset all",
  resetAsk: "Every setting of the card goes back to its default. Nothing is stored until you press Save.",
  resetYes: "Reset all settings",
  // the "what's on today" card's editor: where the settings go
  "target.ok": "These are the settings of the Skyfolk card on this view. Save writes them into that card; this card stores nothing of its own.",
  "target.many": "This view has {n} Skyfolk cards: you are editing the first one that draws the sky. Remove the others, or edit them with their own editor.",
  "target.other": "This view has no Skyfolk card; you are editing the one on the view \"{view}\". The sky and the shows play only on views that have one.",
  "target.none": "There is no Skyfolk card on this dashboard yet, so there is nothing to set up. Add one first: Edit dashboard, Add card, search for \"Skyfolk\". It draws the sky behind the whole view and shows no box of its own. Then open this editor again.",
  "target.strategy": "This dashboard is made by a strategy, so its cards cannot be changed here. Take control of it first (Edit dashboard, then Take control), or set Skyfolk up in YAML.",
  "target.generated": "This dashboard is made by Home Assistant until you take control of it (Edit dashboard, then Take control). Nothing can be saved here until then.",
  "target.yaml": "This dashboard is kept in YAML, so the editor cannot save it. Change the settings here and copy the YAML below into the Skyfolk card's entry.",
  "target.pending": "Settings from an earlier Save are waiting in this card; they are shown here. Change any setting (changing it back is fine) and press Save to write them into the Skyfolk card.",
  yamlFor: "YAML of the Skyfolk card",
  // what the editor cannot show
  unreadable: "This part was written by hand in a form the editor does not know; edit it in YAML.",
  alsoYaml: "Also set in YAML: {keys}",
};
// The text for key, with {name} placeholders filled in from vars.
const tr = (key, vars = {}) => String(TEXT[key] == null ? key : TEXT[key]).replace(/\{(\w+)\}/g, (m, k) => (vars[k] == null ? m : String(vars[k])));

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
//     shows that differ from their default; shows.cultures is left out when
//     it is the default calendars (an empty list is written: none);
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
const KEY_ORDER = ["type", "entity", "sun", "intensity", "feels_like", "band_strength", "phase_strength", "bands", "seasonal", "shows", "seasons", "breaks", "play_minutes", "break_minutes", "puddles", "seasonal_preview", "preview", "versions"];
// Skyfolk's own options without a control ("Also set in YAML"); other keys
// (Home Assistant's, other tools' such as card_mod) are kept silently.
const UNCONTROLLED = ["preview", "seasonal_preview"];
// Options no longer read (docs/DECISIONS.md, "Schedule"): dropped on Save.
const DROPPED = ["seasonal_run", "seasonal_pause"];
// The sliders: [lowest, highest, step], the card's own ranges: the sky's
// three strengths in whole percents (SKY_PERCENT, version 2 of each).
const NUMBERS = Object.fromEntries(Object.entries(SKY_PERCENT).map(([k, [lo, hi]]) => [k, [lo, hi, 1]]));
// The whole-number fields (docs/DECISIONS.md, "Input rules"): [lowest,
// highest]; two digits, a minus sign only where the range goes below 0.
const WHOLE = { play_minutes: [1, 99], break_minutes: [1, 99] };
const BAND_FIELD = BAND_RANGE;
// The search is the only free text: never stored, at most this long.
const SEARCH_MAX = 64;

const holidaysOf = () => SEASONS.filter((s) => !isEveryday(s));
const everydayOf = () => SEASONS.filter(isEveryday);
const byId = (id) => SEASONS.find((s) => s.id === id) || null;
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));
// Calendars in a fixed order: the core's list first, then any other id (a
// calendar of a newer release, kept), alphabetically; each once.
function sortCultures(list) {
  const ids = Object.keys(CULTURES), rank = (c) => (ids.includes(c) ? ids.indexOf(c) : ids.length);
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
// before the change (their order is kept). A value stored under another
// version of its setting, and the options no longer read, are dropped.
function canonical(cfg, had) {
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
    const w = showsCanonical(src);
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

// ---- the whole-number fields (docs/DECISIONS.md, "Input rules")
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
  // Switches by id: { rusalii: false, snowman: true }. Unknown ids are ignored.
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
  // "Reset all": every setting back to its default; only `type` and Home
  // Assistant's own keys (where the card sits, when it shows) stay.
  reset(cfg) {
    return resetSettings(cfg);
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

// The number of holidays of a calendar's half ("national", "regional").
const halfCount = (calendar, half) => holidaysOf().filter((s) => (s.cultures || []).includes(calendar) && holidayKind(s) === half).length;
// The country blocks: one per calendar followed (this version's), in order,
// with its two switches and their counts.
function calendarBlocks(cfg) {
  const g = followedGroups(gated(cfg));
  return followedCalendars(cfg).map((c) => ({
    calendar: c, name: CULTURES[c],
    national: { on: !!g[c].national, n: halfCount(c, "national") },
    regional: { on: !!g[c].regional, n: halfCount(c, "regional") },
  }));
}
// The countries that can be added: this version's calendars not followed.
const addable = (cfg) => Object.keys(CULTURES).filter((c) => !followedCalendars(cfg).includes(c)).map((value) => ({ value, label: CULTURES[value] }));
// The entries this version does not know, kept and listed "not in this
// version" with a remove button: [{ kind, key }].
function unknowns(cfg) {
  const c = isPlainMap(cfg) ? cfg : {}, sh = isPlainMap(c.shows) ? c.shows : {}, out = [];
  for (const e of Array.isArray(sh.cultures) ? sh.cultures : []) { const p = parseGroup(e); if (!p || !CULTURES[p.calendar]) out.push({ kind: "cultures", key: e }); }
  for (const k of ["holidays", "everyday"]) for (const id of Object.keys(isPlainMap(sh[k]) ? sh[k] : {})) if (!byId(id)) out.push({ kind: k, key: id });
  for (const id of Object.keys(isPlainMap(c.seasons) ? c.seasons : {})) if (!byId(id)) out.push({ kind: "seasons", key: id });
  return out;
}

// The summary line: "Romania · Serbia regional · 2 added · 1 off · 27
// holidays on"; with no country followed it invites the user to add one.
// null when the shows part cannot be read.
function summary(cfg) {
  if (!readable(cfg)) return null;
  const g = gated(cfg), groups = followedGroups(g), hol = holidaysOf();
  const cals = sortCultures(Object.keys(groups)).filter((c) => CULTURES[c] && (groups[c].national || groups[c].regional)).map((c) => {
    const name = CULTURES[c] || c, x = groups[c];
    return x.national && x.regional ? name : tr(x.national ? "calNational" : "calRegional", { name });
  });
  const states = hol.map((s) => rowState(s, g));
  const added = states.filter((x) => x === "added").length, off = states.filter((x) => x === "excluded").length;
  const on = g.seasonal === false ? 0 : states.filter((x) => x === "inherited" || x === "added").length;
  const parts = cals.length ? [...cals] : [tr("noCountry")];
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
// "unavailable"), else null }. Nothing before hass arrives.
function missing(raw, h) {
  const st = h && h.states, cfg = gated(raw);
  if (!st) return { weather: null, weatherId: null, sun: null, sunWhy: null };
  const id = typeof cfg.sun === "string" && cfg.sun ? cfg.sun : CONFIG_DEFAULTS.sun, s = st[id];
  const wid = typeof cfg.entity === "string" && cfg.entity ? cfg.entity : null;
  const weather = wid ? (st[wid] ? null : "entity") : Object.keys(st).some((k) => k.startsWith("weather.")) ? null : "none";
  const off = !s ? "absent" : s.state === "unavailable" || s.state === "unknown" ? "unavailable" : null;
  return { weather, weatherId: weather === "entity" ? wid : null, sun: off ? id : null, sunWhy: off };
}

// ---- rows of the lists
// Text folded for the search: lower case, accents dropped ("Sânziene" → "sanziene").
const fold = (t) => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
// A holiday's regions (the calendar fact `region`: "nationwide", or the
// regions by name; a name or a list), or [] for a show without one. Plain
// text for people: a region is never selected, filtered by or stored.
const NATIONWIDE = "nationwide";
const regionOf = (id) => {
  const f = SHOW_FACTS.find((x) => x.id === id);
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
// What a holiday's row shows on day n: its state (rowState), its countries
// and kind as plain text, the next date with lead-up and afterglow, ON NOW,
// "New in <release>", the preview's parts; hay: what the search looks in
// (the name, the countries, the region names), folded.
function holidayRow(s, cfg, n, locale, fmt = dateFormat(locale), playing = playingOn(cfg, n), phase = null, onList = onHolidays(cfg)) {
  const state = rowState(s, cfg), o = nextOcc(s, n), regions = regionOf(s.id).filter((r) => r !== NATIONWIDE), turns = turnMates(s, o, onList);
  const bits = [];
  if (o) bits.push(dateText(o, locale, fmt));
  if (s.parts.lead.days || s.parts.after.days) bits.push(tr("daysAround", { lead: daysText(s.parts.lead.days), after: s.parts.after.days }));
  for (const p of ["lead", "day", "after"]) if (s.parts[p].phases) bits.push(phasesText(p, s.parts[p].phases));
  if (turns.length) bits.push(tr("turns", { names: andList(turns.map(nameOf)) }));
  const countries = (s.cultures || []).filter((c) => CULTURES[c]);
  const tags = countries.map((c) => CULTURES[c]);
  return {
    id: s.id, name: s.name || s.id, state, on: state === "inherited" || state === "added", countries, tags, kind: holidayKind(s), kindText: kindText(s),
    now: playing.includes(s.id), turns, fresh: newIn(s), next: o ? o.start : null, line: bits.join(" · "), parts: partsOf(s),
    off: Object.fromEntries(partsOf(s).map((p) => [p, partOff(s, p, phase)]).filter((x) => x[1])),
    hay: fold([s.name, s.id, ...tags, ...regions].join(" ")),
  };
}
function holidayRows(cfg, n, locale, phase = null) {
  const fmt = dateFormat(locale), playing = playingOn(cfg, n), on = onHolidays(cfg);
  return holidaysOf().map((s) => holidayRow(s, cfg, n, locale, fmt, playing, phase, on));
}
// The rows the search and the dropdowns leave: f = { q, country, kind,
// state } (q: at most SEARCH_MAX characters, case and accents ignored;
// country: a calendar; kind: "national" or "regional"; state: "on" or
// "off"; empty: all).
function filterRows(rows, f = {}) {
  const q = fold(String(f.q || "").slice(0, SEARCH_MAX).trim());
  return rows.filter((x) => (!q || x.hay.includes(q)) && (!f.country || x.countries.includes(f.country)) && (!f.kind || x.kind === f.kind) && (!f.state || (f.state === "on") === x.on));
}
// The group the filters name, when they name exactly one: a country (the
// whole country) or a country and a kind (its half) → { calendar, half,
// on, text }; else null.
function filterGroup(cfg, f = {}) {
  if (!f.country || !CULTURES[f.country]) return null;
  const half = f.kind === "national" || f.kind === "regional" ? f.kind : null, g = followedGroups(gated(cfg))[f.country] || {};
  const on = half ? !!g[half] : !!(g.national && g.regional), name = CULTURES[f.country];
  return { calendar: f.country, half, on, text: tr(half ? `follow.${half}` : "follow.all", { name, n: half ? halfCount(f.country, half) : halfCount(f.country, "national") + halfCount(f.country, "regional") }) };
}
// "Coming up": the next `days` days from day n for this card, from the
// core's agenda: runs of days with the same shows, [{ start, end, when,
// text }] ("Sat 5 – Sun 6 Dec", "Moș Nicolae (lead-up)"); free days left out.
const UPCOMING = 30;
function comingUp(cfg, n, locale, days = UPCOMING) {
  const f = new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "short" }), out = [];
  const what = (x) => (x.part === "day" ? nameOf(x.id) : `${nameOf(x.id)} (${tr(`up.${x.part}`)})`);
  for (const d of agenda(n, days, onHolidays(cfg))) {
    if (!d.shows.length) continue;
    let text = d.turns ? tr("upTurns", { list: andList(d.shows.map(what)) }) : what(d.shows[0]);
    if (d.hidden.length) text += ` · ${tr("upHidden", { list: andList(d.hidden.map(what)) })}`;
    const last = out[out.length - 1];
    if (last && last.text === text && last.end === d.day - 1) last.end = d.day;
    else out.push({ start: d.day, end: d.day, text });
  }
  return out.map((x) => ({ ...x, when: dateText(x, locale, f) }));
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
  return { id: s.id, name: s.name || s.id, state: on ? "inherited" : "off", on, countries: [], tags: [], kind: null, kindText: "", now: false, fresh: newIn(s), next: null, line: conditionWords(s.when), parts: [], off: {}, hay: fold(`${s.name} ${s.id}`) };
});

// ---- the "what's on today" card's editor
// The today card's config the editor hands Home Assistant's dialog: the
// today card's own keys (without any transient key) and, while the options
// differ from what the Skyfolk card has (target, dashTarget), the transient
// key carrying them (core/77-dashboard.js). The dialog's Save is enabled
// only while it differs from what was stored, so that is exactly when the
// key is there; Cancel discards it with the rest.
function todayConfig(today, id, target, cfg) {
  const { [PENDING_KEY]: gone, ...own } = isPlainMap(today) ? today : {};
  if (!target || target.state !== "ok" || JSON.stringify(cfg) === JSON.stringify(target.config)) return own;
  return { ...own, [PENDING_KEY]: { id, path: target.path, config: cfg } };
}
// A configuration as YAML, to copy by hand where the editor cannot save
// (a YAML-mode dashboard): maps in block style, lists in flow style.
// A text is written plain only when YAML cannot read it as anything else:
// it starts with a letter or "_" (not a number, not an indicator such as
// "-", "?", "&", "*", "!", "|", ">", "%", "@", "`", "#", quotes or
// brackets), holds only letters, digits and . - / : _, does not end with ":"
// (nor hold ": ", which the characters already rule out), and is not a word
// YAML reads as a boolean or null (true, no, on, ~ ...). Anything else is
// quoted, keys included.
const Y_PLAIN = /^[A-Za-z_][\w.\-/:]*$/, Y_WORD = /^(true|false|null|yes|no|on|off|y|n|~)$/i;
const yPlain = (v) => Y_PLAIN.test(v) && !/:$/.test(v) && !/: /.test(v) && !Y_WORD.test(v);
const yScalar = (v) => (typeof v === "string" ? (yPlain(v) ? v : JSON.stringify(v)) : v === null || v === undefined ? "null" : String(v));
const yFlow = (v) => (isPlainMap(v) || Array.isArray(v) ? JSON.stringify(v) : yScalar(v));
function yamlText(m, ind = "") {
  return Object.entries(isPlainMap(m) ? m : {}).map(([k, v]) => {
    const key = `${ind}${yPlain(k) ? k : JSON.stringify(k)}:`;
    if (isPlainMap(v)) return Object.keys(v).length ? `${key}\n${yamlText(v, `${ind}  `)}` : `${key} {}`;
    if (Array.isArray(v)) return `${key} [${v.map(yFlow).join(", ")}]`;
    return `${key} ${yScalar(v)}`;
  }).join("\n");
}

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
    // redraw only when the schema or the entity lists change
    const key = JSON.stringify([this._schema, fields.filter((f) => f.selector && f.selector.entity).map((f) => this._entities(f.selector.entity.domain, this._data[f.name]))]);
    if (key === this._key) return this._sync();
    this._key = key;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    const root = this.shadowRoot, label = (f) => (this.computeLabel ? this.computeLabel(f) : f.name) || f.name;
    const help = (f) => (this.computeHelper ? this.computeHelper(f) : "") || "";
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
// search field, the Country, Kind and State dropdowns, the switch of the one
// group the filters name, "Clear my changes") and the everyday shows (a
// short list of switches). Native controls: every checkbox sits in a <label>
// with the show's name and is described by its second line; the list is a
// <ul>; the count of matches is announced politely. The search filters rows
// already in memory as the user types, ignoring case and accents; it is
// never stored. Above about 300 rows only the visible ones are drawn.
// Nothing animates.
// A holiday's checkbox has four states (docs/DECISIONS.md, "Visual
// editor"): a grey tick (on with its followed group), empty and tagged
// "switched off by you", a coloured tick (ticked by hand), empty.
// Properties: rows (see holidayRows), dated, disabled, previewOff (why
// previews are off, or null), countries ([{ value, label }]), group (the
// group the filters name: { text, on }, or null), changes (hand-made changes,
// for "Clear my changes").
// Events (on the element): sf-toggle { id }, sf-follow {} (the group line's
// switch), sf-filter { f } (the filters changed), sf-clear, sf-preview { id,
// part }, sf-copy { id, part }.
const LIST_CSS = `
:host{display:block}
.bar,.acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
input[type=search]{flex:1 1 14em;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px}
.bar label{display:flex;gap:4px;align-items:center}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.grp{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:6px 10px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.count,.ask{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:0 0 6px}
.ask{display:inline-flex;gap:8px;align-items:center;color:var(--primary-text-color,CanvasText)}
ul{list-style:none;margin:0;padding:0;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px);max-height:420px;overflow:auto}
li{padding:6px 10px;border-top:1px solid var(--divider-color,GrayText)}
li:first-child{border-top:0}
.top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.top label{display:flex;align-items:center;gap:8px;font-weight:500;flex:1 1 auto;min-width:8em;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
input.inh{accent-color:var(--disabled-text-color,GrayText)}
.tag,.kd{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.tag{border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:0 6px}
.by{font-size:var(--ha-font-size-s,12px);font-style:italic;color:var(--secondary-text-color,GrayText)}
.now,.new{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.new{font-weight:500;letter-spacing:0}
.pv{min-width:32px;min-height:28px;padding:0 8px}
.why{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.line{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:2px 0 0 26px}
.menu{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px 26px}
.menu button{min-height:28px}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn
const FILTERS = ["country", "kind", "state"];

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._countries = [];
    this.f = { q: "", country: "", kind: "", state: "" };
    this.sort = "date";
    this.open = null; // the row whose preview menu is open
    this.asking = false; // "Clear my changes" waits for its confirm
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  set dated(v) { this._dated = !!v; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  // The Country dropdown's choices; a chosen country no longer among them goes back to All.
  set countries(c) { this._countries = c || []; if (this.f.country && !this._countries.some((x) => x.value === this.f.country)) this._set({ country: "" }); this._draw(); }
  set group(g) { this._group = g || null; this._draw(); }
  set changes(n) { this._changes = n || 0; if (!n) this.asking = false; this._draw(); }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  // New filter values: the controls follow, the editor hears of it.
  _set(part) {
    this.f = { ...this.f, ...part };
    this._fire("sf-filter", { f: { ...this.f } });
  }
  // "Show in list" of a country block: that country alone, the other filters cleared.
  showCountry(c) {
    this._set({ q: "", country: c, kind: "", state: "" });
    this._draw(true);
    const r = this.shadowRoot;
    if (r && r.querySelector(".bar") && r.querySelector(".bar").scrollIntoView) r.querySelector(".bar").scrollIntoView({ block: "nearest" });
  }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="bar"><input type="search">
        <label class="fc"><span></span> <select data-f="country"></select></label>
        <label class="fk"><span></span> <select data-f="kind"></select></label>
        <label class="fs"><span></span> <select data-f="state"></select></label>
        <label class="srt"><span></span> <select><option value="date"></option><option value="name"></option></select></label></div>
      <label class="grp" hidden><input type="checkbox" role="switch"><span></span></label>
      <div class="acts"><button type="button" class="clr"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div>
      <p class="count" aria-live="polite"></p><ul></ul>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.maxLength = SEARCH_MAX;
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this._set({ q: search.value.slice(0, SEARCH_MAX) }); this._draw(true); });
    for (const [cls, key] of [[".fc", "country"], [".fk", "kind"], [".fs", "state"], [".srt", "sort"]]) { $(`${cls} span`).textContent = tr(key); $(`${cls} select`).setAttribute("aria-label", tr(key)); }
    const opts = (sel, list) => sel.replaceChildren(...list.map(([v, l]) => new Option(l, v)));
    opts($('[data-f="kind"]'), [["", tr("all")], ["national", tr("kindNational")], ["regional", tr("kindRegional")]]);
    opts($('[data-f="state"]'), [["", tr("all")], ["on", tr("stateOn")], ["off", tr("stateOff")]]);
    for (const k of FILTERS) $(`[data-f="${k}"]`).addEventListener("change", (e) => { this._set({ [k]: e.target.value }); this._draw(true); });
    const so = $(".srt select");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".grp input").addEventListener("change", () => this._fire("sf-follow", {}));
    $(".clr").textContent = tr("clear");
    $(".clr").addEventListener("click", () => { this.asking = true; this._draw(); $(".no").focus(); });
    $(".yes").textContent = tr("clearYes");
    $(".no").textContent = tr("keep");
    $(".yes").addEventListener("click", () => { this.asking = false; this._fire("sf-clear", {}); this._draw(); });
    $(".no").addEventListener("click", () => { this.asking = false; this._draw(); $(".clr").focus(); });
  }
  // The rows the filters leave, sorted.
  _visible() {
    const rows = this._dated ? filterRows(this._rows, this.f) : [...this._rows];
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".bar", ".acts", ".count"]) $(s).hidden = !dated;
    // the controls show the filters
    const search = $("input[type=search]");
    if (search.value !== this.f.q) search.value = this.f.q;
    const cs = $('[data-f="country"]'), want = [["", tr("all")], ...this._countries.map((c) => [c.value, c.label])];
    if (cs.options.length !== want.length || want.some(([v], i) => cs.options[i].value !== v)) cs.replaceChildren(...want.map(([v, l]) => new Option(l, v)));
    for (const k of FILTERS) $(`[data-f="${k}"]`).value = this.f[k];
    const vis = this._visible();
    // the one group the filters name
    const grp = $(".grp"), g = dated ? this._group : null;
    grp.hidden = !g;
    if (g) { grp.querySelector("span").textContent = g.text; grp.querySelector("input").checked = !!g.on; grp.querySelector("input").disabled = !!this._disabled; }
    // "Clear my changes", with an inline confirm
    const n = this._changes || 0, clr = $(".clr"), ask = $(".ask");
    clr.hidden = !n || this.asking;
    clr.disabled = !!this._disabled;
    ask.hidden = !n || !this.asking;
    ask.firstElementChild.textContent = n === 1 ? tr("clearAsk1") : tr("clearAsk", { n });
    const count = $(".count"), text = tr("shown", { n: vis.length, all: this._rows.length });
    if (searched || count.textContent !== text) count.textContent = text;
    // the rows: kept by id, updated in place, in order
    const ul = $("ul"), many = this._rows.length > MANY, show = new Set(vis.map((x) => x.id));
    for (const [id, li] of this._li) if (!this._rows.some((x) => x.id === id) || (many && !show.has(id))) { li.remove(); this._li.delete(id); }
    let prev = null;
    for (const row of (many ? vis : this._rows.slice().sort((a, b) => vis.indexOf(a) - vis.indexOf(b)))) {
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
      li.innerHTML = `<div class="top"><label><input type="checkbox"><span class="nm"></span></label><span class="tags"></span><span class="kd"></span><span class="by"></span><span class="new"></span><span class="now"></span><button type="button" class="pv" aria-expanded="false">▶</button><span class="why" hidden></span></div><div class="line"></div><div class="menu" role="group" hidden></div>`;
      const box = li.querySelector("input"), line = li.querySelector(".line"), pv = li.querySelector(".pv");
      line.id = `sf-d-${row.id}`;
      box.setAttribute("aria-describedby", line.id);
      if (!this._dated) box.setAttribute("role", "switch");
      li.querySelector(".why").id = `sf-w-${row.id}`;
      box.addEventListener("change", () => this._fire("sf-toggle", { id: row.id, on: box.checked }));
      pv.addEventListener("click", () => {
        const r = this._rows.find((x) => x.id === row.id);
        if (!r) return;
        if (!this._dated || !r.parts.length) return this._fire("sf-preview", { id: r.id, part: "day" }); // an everyday show: no menu
        this.open = this.open === r.id ? null : r.id;
        for (const [id, x] of this._li) this._menu(x, this._rows.find((y) => y.id === id));
      });
      this._li.set(row.id, li);
    }
    li.dataset.state = row.state;
    li.querySelector(".nm").textContent = row.name;
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.classList.toggle("inh", this._dated && row.state === "inherited");
    box.disabled = !!this._disabled;
    li.querySelector(".tags").replaceChildren(...row.tags.map((t) => Object.assign(document.createElement("span"), { className: "tag", textContent: t })));
    const set = (cls, text) => { const el = li.querySelector(cls); el.textContent = text || ""; el.hidden = !text; };
    set(".kd", row.kindText);
    set(".by", this._dated && row.state === "excluded" ? tr("offTag") : "");
    set(".new", row.fresh ? tr("newIn", { release: row.fresh }) : "");
    set(".now", row.now ? tr("onNow") : "");
    const pv = li.querySelector(".pv");
    // a disabled ▶ says why in words beside it, not only in a tooltip
    pv.disabled = !!(this._pvOff || this._disabled);
    const why = li.querySelector(".why"), reason = pv.disabled ? this._pvOff || "" : "";
    why.textContent = reason;
    why.hidden = !reason;
    if (reason) pv.setAttribute("aria-describedby", why.id);
    else pv.removeAttribute("aria-describedby");
    pv.setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".menu").setAttribute("aria-label", tr("preview", { name: row.name }));
    li.querySelector(".line").textContent = row.line;
    this._menu(li, row);
    return li;
  }
  // A row's preview menu: one button per part, and the link.
  _menu(li, row) {
    const m = li.querySelector(".menu"), pv = li.querySelector(".pv"), open = !!row && this.open === row.id && !pv.disabled;
    m.hidden = !open;
    pv.setAttribute("aria-expanded", String(open));
    if (!open) return m.replaceChildren();
    if (m.childElementCount) return;
    const btn = (text, type, part, off) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = off ? `${text} (${off})` : text;
      b.disabled = !!off;
      b.dataset.part = part;
      b.addEventListener("click", () => { pv.focus(); this.open = null; this._menu(li, row); this._fire(type, { id: row.id, part }); });
      return b;
    };
    const off = row.off || {};
    m.replaceChildren(...row.parts.map((p) => btn(tr(`part.${p}`), "sf-preview", p, off[p])), btn(tr("copyLink"), "sf-copy", row.parts.includes("day") ? "day" : row.parts[0]));
  }
}

// ==== editor/50-editor.js ====
// ---------------------------------------------------------------- the editor
// Mounted by the shell (card/30-editor.js) into its shadow root: one column
// of sections (Weather, Shows with the calendars, the holiday list, the
// everyday shows and the rhythm, Sky, Advanced) and a note for a device that
// asks for reduced motion. The plain options are Home Assistant's form
// (ha-form) with selector schemas, or the editor's own form when ha-form is
// not there after 2 seconds; the lists are the editor's own. Every change is
// one config-changed event with the whole configuration in canonical form
// (20-config.js); opening the editor and closing it without a change writes
// nothing.

// The forms' schemas (Home Assistant's selector language). The whole-number
// fields (the rhythm's minutes, the temperature bands) are the editor's own
// (docs/DECISIONS.md, "Input rules": two digits, anything else dropped as it
// arrives), and so are the countries and the lists.
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider", "%") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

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
h3{margin:0 0 8px;font-size:var(--ha-font-size-l,16px);font-weight:500}
.hd{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
h4{margin:12px 0 6px;font-size:inherit;font-weight:500}
.agenda{list-style:none;margin:0 0 6px;padding:0}
.agenda li{padding:2px 0}
.agenda b{font-weight:500;margin-right:8px}
.warn{margin:0 0 8px;padding:8px 12px;border-left:4px solid var(--warning-color,GrayText);border-radius:var(--ha-border-radius-sm,4px);background:var(--secondary-background-color,Canvas)}
.info{border-left-color:var(--primary-color,Highlight)}
.lbl,.also,.note,.bad,.pend,.upn,.hint,.h{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.h{font-size:var(--ha-font-size-s,12px);margin:2px 0 8px}
.lbl{color:var(--primary-text-color,CanvasText);font-weight:500}
.pend{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--primary-text-color,CanvasText)}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
button:disabled{opacity:.5;cursor:default}
.cal{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:8px 10px;margin:0 0 6px;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px)}
.cal b{font-weight:500;min-width:7em}
.sw{display:inline-flex;align-items:center;gap:8px;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
select,input.n{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px 6px}
input.n{width:4em}
.add{display:flex;gap:8px;align-items:center;margin:6px 0}
.flds{display:flex;flex-wrap:wrap;gap:8px 16px;margin:8px 0 0}
.flds label{display:flex;flex-direction:column;gap:2px}
fieldset{border:0;margin:8px 0 0;padding:0}
legend{font-weight:500;padding:0;margin:0 0 4px}
.unk ul{margin:0 0 8px;padding-left:18px}
.unk li{display:flex;gap:8px;align-items:center;margin:2px 0}
.ask{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}
pre{margin:0 0 8px;padding:8px 12px;overflow:auto;background:var(--secondary-background-color,Canvas);border-radius:var(--ha-border-radius-sm,4px);font-family:var(--ha-font-family-code,monospace);font-size:var(--ha-font-size-s,12px);user-select:all}
details>summary{cursor:pointer;font-weight:500;padding:6px 0}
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

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.today = shell._today ? {} : null; // the "what's on today" card's own config (its editor), else null
    this.token = this.today ? dashId() : null; // this editor's transient key (core/77-dashboard.js)
    this.target = null; // the Skyfolk card it edits (the today card's editor)
    this.ro = null; // why it cannot save: "yaml", "generated", "strategy", "none"
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.f = {}; // the holiday list's filters, as it reports them
    this.pending = null; // { name, part } of a preview picked here
    this.status = "";
    this.key = null;
    this.asking = false; // "Reset all" waits for its confirm
    this.started = false;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <section class="target" hidden><p class="warn info tg" role="status"></p><p class="warn tp" role="status" hidden></p><p class="yl" hidden></p><pre class="yaml" hidden></pre></section>
      <p class="warn rs" role="status" hidden></p>
      <section class="weather"><h3></h3><p class="warn nw" role="status" hidden></p><p class="warn ns" role="status" hidden></p><div data-slot="weather"></div></section>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="hint" hidden></p><p class="bad" hidden></p>
        <div class="lists"><h4 class="tc"></h4><div class="cals"></div>
          <label class="add"><span></span><select class="addsel"></select></label>
          <div class="unk" hidden><h4></h4><p class="h"></p><ul></ul></div>
          <h4 class="th"></h4><h4 class="te"></h4><p class="pend" role="status" hidden><span></span><button type="button"></button></p>
          <details class="up"><summary></summary><ul class="agenda"></ul><p class="upn"></p></details></div>
        <details class="rh"><summary></summary><label class="sw"><input type="checkbox" role="switch" class="brk"><span></span></label><p class="h hb"></p><div class="flds mins"></div><p class="h hm"></p></details>
      </section>
      <details class="sky"><summary></summary><div data-slot="sky"></div></details>
      <details class="adv"><summary></summary><div data-slot="advanced"></div><fieldset class="bands"><legend></legend><div class="flds"></div><p class="h"></p><p class="warn bo" role="status" hidden></p></fieldset><p class="also" hidden></p></details>
      <div class="rst"><button type="button" class="ra"></button><span class="ask" role="group" hidden><span></span><button type="button" class="yes"></button><button type="button" class="no"></button></span></div>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".weather h3").textContent = tr("weather");
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    $(".tc").textContent = tr("calendars");
    $(".add span").textContent = tr("addCountryLabel");
    $(".addsel").setAttribute("aria-label", tr("addCountryLabel"));
    $(".unk h4").textContent = tr("notHere");
    $(".unk .h").textContent = tr("notHereHint");
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    $(".rh summary").textContent = tr("rhythm");
    $(".rh .sw span").textContent = tr("label.breaks");
    $(".hb").textContent = tr("help.breaks");
    $(".hm").textContent = tr("help.whole", { lo: 1, hi: 99 });
    $(".up summary").textContent = tr("comingUp", { n: UPCOMING });
    $(".sky summary").textContent = tr("sky");
    $(".adv summary").textContent = tr("advanced");
    $(".bands legend").textContent = tr("label.bands");
    $(".bands .h").textContent = tr("help.bands");
    $(".bo").textContent = tr("bandsOrder");
    $(".bad").textContent = tr("unreadable");
    $(".hint").textContent = tr("noCountryHint");
    $(".note").textContent = tr("reducedNote");
    $(".yl").textContent = tr("yamlFor");
    $(".ra").textContent = tr("resetAll");
    $(".rst .ask > span").textContent = tr("resetAsk");
    $(".rst .yes").textContent = tr("resetYes");
    $(".rst .no").textContent = tr("keep");
    $(".pend button").textContent = tr("cancel");
    $(".pend button").addEventListener("click", () => { editorPreview(null); this.pending = null; this.status = ""; this.render(); });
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
    $(".rst .yes").addEventListener("click", () => { this.asking = false; this.wasReset = []; this.commit(CHANGE.reset(this.cfg)); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    this.hol.addEventListener("sf-toggle", (e) => this.commit(CHANGE.toggle(this.cfg, e.detail.id)));
    this.evd.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: !!e.detail.on })));
    this.hol.addEventListener("sf-filter", (e) => { this.f = e.detail.f; this.render(); });
    this.hol.addEventListener("sf-follow", () => { const g = filterGroup(this.cfg, this.f); if (g) this.commit(CHANGE.follow(this.cfg, g.calendar, g.half, !g.on)); });
    this.hol.addEventListener("sf-clear", () => this.commit(CHANGE.clear(this.cfg)));
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  setConfig(cfg) {
    cfg = isPlainMap(cfg) ? cfg : {};
    if (this.today) return this.setToday(cfg);
    this.cfg = cfg;
    this.render();
    this.start();
  }

  // The "what's on today" card's editor: its own config is the today card's;
  // the settings it edits are the Skyfolk card's (dashTarget), or those
  // waiting in the today card's transient key from an earlier Save.
  setToday(cfg) {
    this.today = cfg;
    const p = pendingOf(cfg);
    if (p && p.id === this.token) { this.cfg = p.config; return this.render(); } // its own config handed back
    this.locate();
    this.carried = !!p && !this.ro;
    this.cfg = p ? p.config : this.target && this.target.state === "ok" ? this.target.config : {};
    this.render();
    // Settings waiting from an earlier Save are shown (with a note), not
    // handed to the dialog yet: the first change hands them on with this
    // editor's key, so that Cancel right away asks nothing.
    this.start();
  }

  // Where the settings are: the dashboard of the page (Home Assistant's
  // Lovelace object, found from a card on it) or the configuration the
  // dialog hands the editor; the view shown now; the Skyfolk card drawing.
  locate() {
    const found = pageLovelace(), dash = found ? found.lovelace.config : this.ll;
    const view = found && found.view != null ? found.view : viewFromUrl(dash);
    const drawing = [...SkyfolkCard._live].find((c) => c._sc && c._raw);
    this.target = dashTarget(dash, view, drawing ? drawing._raw : null);
    this.ro = dashReadOnly(found && found.lovelace) || (this.target.state === "ok" ? null : this.target.state);
  }

  // Settings an update reset: shown at their new default with a note, and
  // dropped from the editor's text at once; that text reaches the dialog
  // with the first change (opening the editor hands the dialog nothing, so
  // Cancel right away asks nothing), and Save then drops them.
  start() {
    if (this.started) return;
    this.started = true;
    this.wasReset = resetBy(this.cfg);
    if (this.wasReset.length && !this.ro) { this.cfg = canonical(this.cfg, Object.keys(this.cfg)); this.render(); }
  }

  set hass(h) {
    this.h = h;
    for (const f of Object.values(this.forms)) f.hass = h;
    // the lists depend on the locale, the date and the entities only
    const ids = Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join();
    const key = [localeOf(h), today(), ids].join("|");
    if (key !== this.key) this.render();
  }

  set lovelace(l) {
    this.ll = l;
  }

  // One form per slot, of the chosen kind.
  makeForms(tag) {
    for (const slot of Object.keys(SLOTS)) {
      const el = document.createElement(tag);
      el.computeLabel = (s) => tr(`label.${s.name}`);
      el.computeHelper = (s) => this.helper(s.name);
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
    this.render();
  }

  helper(name) {
    if (name === "entity") {
      const id = weatherEntity(undefined, this.h && this.h.states);
      return id ? tr("help.entityAuto", { id }) : tr("help.entityNone");
    }
    return TEXT[`help.${name}`] || "";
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
  // typed into is not redrawn (render leaves the focused field alone).
  commit(next) {
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.send();
    this.render();
  }

  // One config-changed: the Skyfolk card's config, or, from the today
  // card's editor, the today card's config with the transient key. Nothing
  // where the dashboard cannot be saved.
  send() {
    let out = this.cfg;
    if (this.today) {
      if (this.ro) return;
      out = todayConfig(this.today, this.token, this.target, this.cfg);
      if (pendingOf(out)) DASH.ids.add(this.token);
      this.today = out;
    }
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: out } }));
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (gated(this.cfg).seasonal === false) return tr("showsOff");
    return null;
  }

  preview(id, part) {
    const s = byId(id);
    if (!s || this.previewOff()) return;
    editorPreview(isEveryday(s) ? id : `${id}:${part}`);
    this.pending = { name: s.name || id, part };
    this.status = "";
    this.render();
  }

  copy(id, part) {
    const s = byId(id);
    if (!s) return;
    const link = previewLink(location.href, isEveryday(s) ? id : `${id}:${part}`);
    const done = (text) => { this.status = text; this.render(); };
    try {
      navigator.clipboard.writeText(link).then(() => done(tr("copied")), () => done(link));
    } catch (e) {
      done(link); // no clipboard here: the link to copy by hand
    }
  }

  render() {
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h, g = gated(cfg);
    this.key = [localeOf(h), today(), Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join()].join("|");
    // the today card's editor: where the settings go
    const tgt = $(".target"), ro = this.ro, none = this.today && (!this.target || ro === "none" || ro === "strategy" || ro === "generated");
    tgt.hidden = !this.today;
    if (this.today) {
      const t = this.target || { state: "none" };
      $(".tg").textContent = ro ? tr(`target.${ro}`) : t.state !== "ok" ? tr("target.none") : t.count > 1 ? tr("target.many", { n: t.count }) : !t.here ? tr("target.other", { view: t.view.title }) : tr("target.ok");
      $(".tp").hidden = !this.carried;
      $(".tp").textContent = tr("target.pending");
      $(".yaml").hidden = $(".yl").hidden = ro !== "yaml";
      if (ro === "yaml") $(".yaml").textContent = yamlText(canonical(cfg, Object.keys(cfg)));
    }
    for (const s of [".weather", ".shows", ".sky", ".adv", ".rst"]) $(s).hidden = !!none;
    if (none) return;
    // settings an update reset
    // (named from the first configuration: the note stays after they are dropped)
    const reset = [...new Set([...(this.wasReset || []), ...resetBy(cfg)])].sort();
    $(".rs").hidden = !reset.length;
    $(".rs").textContent = reset.length ? tr("resetByUpdate", { list: andList(reset.map((n) => (TEXT[`setting.${n}`] ? tr(`setting.${n}`) : TEXT[`label.${n}`] ? tr(`label.${n}`) : n))) }) : "";
    const sum = summary(cfg), off = g.seasonal === false;
    for (const [slot, el] of Object.entries(this.forms)) {
      if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".hint").hidden = !(sum && sum.none);
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), pvOff = this.previewOff();
      // the country blocks
      $(".cals").replaceChildren(...calendarBlocks(cfg).map((b) => this.block(b, off)));
      const add = $(".addsel"), opts = addable(cfg);
      add.replaceChildren(new Option(tr("addCountry"), ""), ...opts.map((o) => new Option(o.label, o.value)));
      add.disabled = off || !opts.length;
      $(".add").hidden = !opts.length;
      // what this version does not know
      const unk = unknowns(cfg);
      $(".unk").hidden = !unk.length;
      $(".unk ul").replaceChildren(...unk.map((u) => {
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
      this.hol.countries = Object.keys(CULTURES).map((value) => ({ value, label: CULTURES[value] }));
      this.hol.rows = rows;
      this.hol.group = filterGroup(cfg, this.f);
      this.hol.changes = sum.changed;
      this.evd.rows = everydayRows(cfg);
      for (const l of [this.hol, this.evd]) { l.disabled = off; l.previewOff = pvOff; }
      // "Coming up": read-only, recomputed on every change
      const up = comingUp(cfg, n, localeOf(h));
      $(".agenda").replaceChildren(...up.map((x) => {
        const li = document.createElement("li"), b = document.createElement("b");
        b.textContent = x.when;
        li.append(b, x.text);
        return li;
      }));
      $(".upn").textContent = off ? tr("showsOff") : up.length ? tr("upHint") : tr("upNone", { n: UPCOMING });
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
    const pend = $(".pend"), text = this.status || (this.pending ? tr("pending", { name: this.pending.name, part: tr(`partWord.${this.pending.part}`) }) : "");
    pend.hidden = !text;
    pend.querySelector("span").textContent = text;
    pend.querySelector("button").hidden = !this.pending || !!this.status;
    const also = alsoYaml(cfg);
    $(".also").hidden = !also.length;
    $(".also").textContent = also.length ? tr("alsoYaml", { keys: also.join(", ") }) : "";
    $(".note").hidden = !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    // what the card needs and Home Assistant does not have (only once hass is here)
    const miss = missing(cfg, h);
    $(".nw").hidden = !miss.weather;
    $(".nw").textContent = miss.weather === "entity" ? tr("noWeatherId", { id: miss.weatherId }) : miss.weather ? tr("noWeather") : "";
    $(".ns").hidden = !miss.sun;
    const sunKey = miss.sunWhy === "unavailable" ? "sunOff" : miss.sun === CONFIG_DEFAULTS.sun ? "noSun" : "noSunId";
    $(".ns").textContent = miss.sun ? tr(sunKey, { id: miss.sun }) : "";
  }

  // One country block: its name, the two switches, "Show in list".
  block(b, off) {
    const d = document.createElement("div"), name = document.createElement("b"), show = document.createElement("button");
    d.className = "cal";
    d.dataset.calendar = b.calendar;
    name.textContent = b.name;
    d.append(name);
    for (const half of HALVES) {
      const l = document.createElement("label"), c = document.createElement("input");
      l.className = "sw";
      c.type = "checkbox";
      c.setAttribute("role", "switch");
      c.dataset.half = half;
      c.checked = b[half].on;
      c.disabled = off;
      c.setAttribute("aria-label", `${b.name}: ${tr(`half.${half}`, { n: b[half].n })}`);
      c.addEventListener("change", () => this.commit(CHANGE.follow(this.cfg, b.calendar, half, c.checked)));
      l.append(c, tr(`half.${half}`, { n: b[half].n }));
      d.append(l);
    }
    show.type = "button";
    show.textContent = tr("showInList");
    show.setAttribute("aria-label", `${tr("showInList")}: ${b.name}`);
    show.addEventListener("click", () => this.hol.showCountry(b.calendar));
    d.append(show);
    return d;
  }
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, KEY_ORDER, NUMBERS, WHOLE, SCHEMA, SLOTS, FORM_WAIT, SEARCH_MAX, DROPPED,
    readable, gated, resetBy, canonical, CHANGE, fit, digits, wholeOf, bandsOutOfOrder, rowState, effective, summary, alsoYaml, UNCONTROLLED, calendarBlocks, addable, unknowns, filterRows, filterGroup, todayConfig, yamlText,
    missing, fold, regionOf, kindText, nextOcc, localeOf, dateFormat, dateText, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, comingUp, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
return EDITOR_API;
} // end of the editor's own code
}
