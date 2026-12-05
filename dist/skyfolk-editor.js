// Skyfolk 0.2.6, the visual editor: built from src/editor/ by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when somebody opens the card's editor, never for a dashboard (dev/EDITOR.md).
export const version = "0.2.6";
export default function (K) {
"use strict";
const { $, CONFIG_DEFAULTS, CULTURES, DAY, DAY_PHASES, DEFAULT_CULTURES, EDITOR, NAMES, SEASONS, SHOW_FACTS, SkyfolkCard, agenda, blank, culturesOf, editorPreview, fr, grid, isEveryday, isPlainMap, line, nationwide, out, preselected, px, resolveAll, seasonOn, shown, showsProblem, weatherEntity } = K;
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
  "label.cultures": "Calendars",
  "label.seasonal_run": "Play for (min)",
  "label.seasonal_pause": "Rest for (min)",
  "label.intensity": "Animation strength",
  "label.band_strength": "Temperature colour strength",
  "label.phase_strength": "Dawn and dusk tint",
  "label.sun": "Sun entity",
  "help.entityAuto": "Empty: follows the first weather entity (now {id})",
  "help.entityNone": "Empty: follows the first weather entity (there is none now)",
  "help.feels_like": "Off: the plain temperature",
  "help.seasonal": "Off: no shows; the sky stays",
  "help.seasonal_run": "Minutes a show keeps playing in one go, 0.25 to 10",
  "help.seasonal_pause": "Minutes of rest between two runs, 0.5 to 240",
  "help.intensity": "Speed and strength of the sky's animation, 0.3 to 1.5",
  "help.band_strength": "How far the temperature pushes the colours, 0.5 to 1.6",
  "help.phase_strength": "Strength of the dawn and dusk tint, 0.3 to 1.5",
  "help.sun": "Its elevation sets the time of day; empty: sun.sun",
  "help.cultures": "Each calendar ticks its nationwide holidays in the list below; tick a regional one yourself",
  // the label line under "Shows"
  custom: "custom",
  customOf: "{name} (custom)",
  countHolidays: "{on} of {all} holidays",
  countEveryday1: "1 everyday show",
  countEveryday: "{n} everyday shows",
  // the lists
  search: "Search holidays…",
  searchLabel: "Search holidays",
  sort: "Sort",
  sortDate: "next date",
  sortName: "name",
  regions: "Region",
  regionAll: "All",
  regionNationwide: "Nationwide",
  checkAll: "Check all {n}",
  uncheckAll: "Uncheck all {n}",
  checkAllHint: "Ticks the holidays of this release.",
  backTo: "Back to {name}",
  backToNone: "Back to the calendars",
  shown: "{n} of {all} shown",
  changed: "changed",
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
// Which shows are on comes from the core (seasonOn, preselected), so the
// card and the editor cannot disagree.

// The README's order of the options.
const KEY_ORDER = ["type", "entity", "sun", "intensity", "feels_like", "band_strength", "phase_strength", "bands", "seasonal", "shows", "seasons", "seasonal_run", "seasonal_pause", "seasonal_preview", "preview"];
// Skyfolk's own options without a control ("Also set in YAML"); other keys
// (Home Assistant's, other tools' such as card_mod) are kept silently.
const UNCONTROLLED = ["bands", "preview", "seasonal_preview"];
// The number fields: [lowest, highest, step], the card's own ranges.
const NUMBERS = {
  intensity: [0.3, 1.5, 0.05], band_strength: [0.5, 1.6, 0.05], phase_strength: [0.3, 1.5, 0.05],
  seasonal_run: [0.25, 10, 0.25], seasonal_pause: [0.5, 240, 0.5],
};

const holidaysOf = () => SEASONS.filter((s) => !isEveryday(s));
const everydayOf = () => SEASONS.filter(isEveryday);
const byId = (id) => SEASONS.find((s) => s.id === id) || null;
// Is id a show this map switches (holidays: a known holiday; everyday: a known everyday show)?
const inMap = (id, map) => { const s = byId(id); return !!s && isEveryday(s) === (map === "everyday"); };
const sortedMap = (m) => Object.fromEntries(Object.keys(m).sort().map((k) => [k, m[k]]));
const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x)) && b.every((x) => a.includes(x));
// Calendars in a fixed order: the core's list first, then any other id (a
// calendar of a newer release, kept), alphabetically; each once.
function sortCultures(list) {
  const ids = Object.keys(CULTURES), rank = (c) => (ids.includes(c) ? ids.indexOf(c) : ids.length);
  return [...new Set(list)].sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : a > b ? 1 : 0));
}

// Can the editor read the shows part (shows and the old seasons)?
const readable = (cfg) => !showsProblem(cfg) && (cfg.seasons == null || isPlainMap(cfg.seasons));

// The shows part in its canonical form → { shows, seasons } (null: no key).
function writeShows(cfg) {
  const sh = isPlainMap(cfg.shows) ? cfg.shows : {}, old = isPlainMap(cfg.seasons) ? cfg.seasons : {};
  const cultures = sortCultures(culturesOf(cfg));
  const holidays = {}, everyday = {};
  for (const s of SEASONS) {
    const on = seasonOn(s, cfg);
    if (on !== preselected(s, cultures)) (isEveryday(s) ? everyday : holidays)[s.id] = on;
  }
  // ids the build does not know, or a known id in the other map: kept where they were
  for (const [k, m] of [["holidays", holidays], ["everyday", everyday]]) if (isPlainMap(sh[k])) for (const id of Object.keys(sh[k])) if (!inMap(id, k)) m[id] = sh[k][id];
  const rest = {};
  for (const id of Object.keys(old)) if (!byId(id)) rest[id] = old[id];
  const shows = {};
  if (!sameSet(cultures, DEFAULT_CULTURES)) shows.cultures = cultures;
  if (Object.keys(holidays).length) shows.holidays = sortedMap(holidays);
  if (Object.keys(everyday).length) shows.everyday = sortedMap(everyday);
  for (const k of Object.keys(sh)) if (!["cultures", "holidays", "everyday"].includes(k)) shows[k] = sh[k]; // a key of a newer release
  return { shows: Object.keys(shows).length ? shows : null, seasons: Object.keys(rest).length ? rest : null };
}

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
// before the change (their order is kept).
function canonical(cfg, had) {
  const src = isPlainMap(cfg) ? cfg : {};
  const out = {};
  for (const [k, v] of Object.entries(src)) {
    if (Object.prototype.hasOwnProperty.call(CONFIG_DEFAULTS, k) && v === CONFIG_DEFAULTS[k]) continue;
    if (k === "entity" && (v == null || v === "")) continue;
    out[k] = v;
  }
  if (readable(src)) {
    const w = writeShows(src);
    delete out.shows;
    delete out.seasons;
    if (w.shows) out.shows = w.shows;
    if (w.seasons) out.seasons = w.seasons;
  }
  return ordered(out, had || Object.keys(src));
}

// A number field's value as typed, when it is a number in its range; else
// null: the field is being typed into (empty, "0." on the way to "0.5", out
// of range) and the configuration does not change. Nothing is clamped or
// snapped (the card clamps what it reads), so a field is never rewritten
// under the typist's fingers.
function fit(key, v) {
  const r = NUMBERS[key];
  if (!r) return v;
  const n = typeof v === "number" ? v : v === "" || v == null ? NaN : Number(v);
  return Number.isFinite(n) && n >= r[0] && n <= r[1] ? n : null;
}

// The changes the editor makes: each takes the configuration and returns
// the new one in canonical form.
const CHANGE = {
  // One option: a value, or empty (undefined, null, "") to remove it.
  option(cfg, key, value) {
    const c = { ...cfg }, v = fit(key, value);
    if (v === null) return cfg; // a number not (yet) usable: nothing changes
    if (v === undefined || v === "") delete c[key];
    else c[key] = v;
    return canonical(c, Object.keys(cfg));
  },
  // Switches by id: { rusalii: false, snowman: true }. Unknown ids are ignored.
  shows(cfg, set) {
    if (!readable(cfg)) return cfg;
    const sh = { ...(isPlainMap(cfg.shows) ? cfg.shows : {}) }, holidays = { ...(sh.holidays || {}) }, everyday = { ...(sh.everyday || {}) };
    for (const [id, on] of Object.entries(set)) {
      const s = byId(id);
      if (s) (isEveryday(s) ? everyday : holidays)[id] = !!on;
    }
    sh.holidays = holidays;
    sh.everyday = everyday;
    return canonical({ ...cfg, shows: sh }, Object.keys(cfg));
  },
  // The calendars in force. Changes made by hand that still differ from the
  // new preselection stay; those that no longer differ go.
  cultures(cfg, list) {
    if (!readable(cfg)) return cfg;
    const before = Object.fromEntries(holidaysOf().map((s) => [s.id, seasonOn(s, cfg)]));
    const pre = Object.fromEntries(holidaysOf().map((s) => [s.id, preselected(s, culturesOf(cfg))]));
    // a holiday the user had not changed follows the new calendars
    const sh = { ...(isPlainMap(cfg.shows) ? cfg.shows : {}), cultures: sortCultures(list.map(String)) };
    const holidays = {};
    for (const s of holidaysOf()) if (before[s.id] !== pre[s.id]) holidays[s.id] = before[s.id];
    for (const [id, v] of Object.entries(isPlainMap(sh.holidays) ? sh.holidays : {})) if (!inMap(id, "holidays")) holidays[id] = v;
    sh.holidays = holidays;
    const c = { ...cfg, shows: sh };
    if (isPlainMap(cfg.seasons)) c.seasons = Object.fromEntries(Object.entries(cfg.seasons).filter(([id]) => !byId(id) || isEveryday(byId(id))));
    return canonical(c, Object.keys(cfg));
  },
  // "Back to <calendar>": every holiday as the calendars preselect it.
  back(cfg) {
    if (!readable(cfg)) return cfg;
    const keep = ([id]) => !inMap(id, "holidays");
    const sh = { ...(isPlainMap(cfg.shows) ? cfg.shows : {}) };
    if (isPlainMap(sh.holidays)) sh.holidays = Object.fromEntries(Object.entries(sh.holidays).filter(keep));
    const c = { ...cfg, shows: sh };
    if (isPlainMap(cfg.seasons)) c.seasons = Object.fromEntries(Object.entries(cfg.seasons).filter(keep));
    return canonical(c, Object.keys(cfg));
  },
};

// The values the forms show: every option with its default filled in.
function effective(cfg) {
  const d = { ...CONFIG_DEFAULTS, ...cfg };
  return { ...d, entity: typeof cfg.entity === "string" ? cfg.entity : "", cultures: readable(cfg) ? sortCultures(culturesOf(cfg)) : [] };
}

// The label line under "Shows": "Romania", "Romania (custom)" or "custom",
// and the counts. null when the shows part cannot be read.
function summary(cfg) {
  if (!readable(cfg)) return null;
  const cult = culturesOf(cfg), hol = holidaysOf(), ev = everydayOf();
  const changed = hol.filter((s) => seasonOn(s, cfg) !== preselected(s, cult)).length;
  const name = cult.length === 1 ? CULTURES[cult[0]] || cult[0] : null;
  const label = name == null ? tr("custom") : changed ? tr("customOf", { name }) : name;
  const on = hol.filter((s) => seasonOn(s, cfg)).length, evOn = ev.filter((s) => seasonOn(s, cfg)).length;
  const counts = [tr("countHolidays", { on, all: hol.length })];
  if (ev.length) counts.push(evOn === 1 ? tr("countEveryday1") : tr("countEveryday", { n: evOn }));
  return { label, changed, on, all: hol.length, everyday: evOn, text: [label, ...counts].join(" · ") };
}

// The options present in the YAML that the editor has no control for.
const alsoYaml = (cfg) => Object.keys(cfg).filter((k) => UNCONTROLLED.includes(k));

// What the card needs and the hass it is handed does not have: { weather:
// "none" when there is no weather.* entity and none is set (the card plays a
// clear sky), "entity" when the set `entity` is not there (the card shows
// "Weather unavailable"; weatherId names it), else null; sun: the sun
// entity's id when that is absent or unavailable (sunWhy: "absent" or
// "unavailable"), else null }. Nothing before hass arrives.
function missing(cfg, h) {
  const st = h && h.states;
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
// regions by name; a name or a list), or [] for a show without one.
const NATIONWIDE = "nationwide";
const regionOf = (id) => {
  const f = SHOW_FACTS.find((x) => x.id === id);
  return f ? [].concat(f.region || []).filter((r) => typeof r === "string" && r) : [];
};
// A region for people: "nationwide" in the editor's words, else its name.
const regionName = (r) => (r === NATIONWIDE ? tr("regionNationwide") : r);
// The regions named by the holidays of the given calendars (every holiday of
// this build when none is given or none is ticked): "nationwide" first, the
// others sorted; [] hides the chips.
const regionsOf = (cultures = []) => {
  const pick = holidaysOf().filter((s) => !cultures.length || (s.cultures || []).some((c) => cultures.includes(c)));
  const all = new Set(pick.flatMap((s) => regionOf(s.id)));
  return [...(all.has(NATIONWIDE) ? [NATIONWIDE] : []), ...[...all].filter((r) => r !== NATIONWIDE).sort((a, b) => a.localeCompare(b))];
};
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
function playingOn(cfg, n) {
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
const onHolidays = (cfg) => (cfg.seasonal === false ? [] : holidaysOf().filter((s) => seasonOn(s, cfg)));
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
// What a holiday's row shows on day n.
function holidayRow(s, cfg, n, locale, cultures, fmt = dateFormat(locale), playing = playingOn(cfg, n), phase = null, onList = onHolidays(cfg)) {
  const on = seasonOn(s, cfg), o = nextOcc(s, n), regions = regionOf(s.id), turns = turnMates(s, o, onList);
  const bits = [];
  if (o) bits.push(dateText(o, locale, fmt));
  if (s.parts.lead.days || s.parts.after.days) bits.push(tr("daysAround", { lead: daysText(s.parts.lead.days), after: s.parts.after.days }));
  for (const p of ["lead", "day", "after"]) if (s.parts[p].phases) bits.push(phasesText(p, s.parts[p].phases));
  if (turns.length) bits.push(tr("turns", { names: andList(turns.map(nameOf)) }));
  const tags = [...(s.cultures || []).map((c) => CULTURES[c] || c), ...regions.filter((r) => r !== NATIONWIDE)];
  return {
    id: s.id, name: s.name || s.id, tags, regions, on, changed: on !== preselected(s, cultures), now: playing.includes(s.id), turns,
    next: o ? o.start : null, line: bits.join(" · "), parts: partsOf(s), off: Object.fromEntries(partsOf(s).map((p) => [p, partOff(s, p, phase)]).filter((x) => x[1])),
    hay: fold([s.name, s.id, ...tags, ...regions.map(regionName)].join(" ")),
  };
}
function holidayRows(cfg, n, locale, phase = null) {
  const fmt = dateFormat(locale), playing = playingOn(cfg, n), cult = culturesOf(cfg), on = onHolidays(cfg);
  return holidaysOf().map((s) => holidayRow(s, cfg, n, locale, cult, fmt, playing, phase, on));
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
  const on = seasonOn(s, cfg);
  return { id: s.id, name: s.name || s.id, tags: [], regions: [], on, changed: on !== preselected(s, []), now: false, next: null, line: conditionWords(s.when), parts: [], off: {}, hay: fold(`${s.name} ${s.id}`) };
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
// search field, region chips, sort, check all) and the everyday shows. Native
// controls: every checkbox sits in a <label> with the show's name and is
// described by its second line; the list is a <ul>; the count of matches is
// announced politely. The search filters rows already in memory as the user
// types, ignoring case and accents. Above about 300 rows only the visible
// ones are drawn. Nothing animates.
// Properties: rows (see holidayRows), dated, regions, back (the "Back to …"
// text, or null), disabled, previewOff (why previews are off, or null).
// Events (on the element): sf-toggle { id, on }, sf-all { ids, on }, sf-back,
// sf-preview { id, part }, sf-copy { id, part }.
const LIST_CSS = `
:host{display:block}
.bar,.acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 8px}
input[type=search]{flex:1 1 12em;font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:6px 8px}
select{font:inherit;color:inherit;background:var(--card-background-color,Canvas);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:4px}
button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:3px 10px;cursor:pointer}
button[aria-pressed=true]{background:var(--primary-color,Highlight);color:var(--text-primary-color,HighlightText);border-color:transparent}
button:disabled{opacity:.5;cursor:default}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.hint,.count{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:0 0 6px}
ul{list-style:none;margin:0;padding:0;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-md,8px);max-height:420px;overflow:auto}
li{padding:6px 10px;border-top:1px solid var(--divider-color,GrayText)}
li:first-child{border-top:0}
.top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.top label{display:flex;align-items:center;gap:8px;font-weight:500;flex:1 1 auto;min-width:8em;cursor:pointer}
input[type=checkbox]{accent-color:var(--primary-color,AccentColor);width:18px;height:18px;margin:0}
.tag{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText);border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-sm,6px);padding:0 6px}
.chg{font-size:var(--ha-font-size-s,12px);font-style:italic;color:var(--secondary-text-color,GrayText)}
.now{font-size:var(--ha-font-size-xs,10px);font-weight:700;letter-spacing:.05em;color:var(--primary-color,Highlight);border:1px solid currentColor;border-radius:var(--ha-border-radius-sm,6px);padding:0 4px}
.pv{min-width:32px;min-height:28px;padding:0 8px}
.why{font-size:var(--ha-font-size-s,12px);color:var(--secondary-text-color,GrayText)}
.line{color:var(--secondary-text-color,GrayText);font-size:var(--ha-font-size-s,12px);margin:2px 0 0 26px}
.menu{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px 26px}
.menu button{min-height:28px}
[hidden]{display:none!important}
:host([disabled]) ul{opacity:.6}
`;
const MANY = 300; // above this, only the visible rows are drawn

class SfShowList extends HTMLElement {
  constructor() {
    super();
    this._rows = [];
    this._regions = [];
    this.q = "";
    this.region = "";
    this.sort = "date";
    this.open = null; // the row whose preview menu is open
    this._li = new Map(); // id → its <li>, kept between draws (focus stays)
  }
  set rows(r) { this._rows = r || []; this._draw(); }
  get rows() { return this._rows; }
  // The chips; a chosen region no longer among them (another calendar) goes back to All.
  set regions(r) { this._regions = r || []; if (this.region && !this._regions.includes(this.region)) this.region = ""; this._draw(); }
  set dated(v) { this._dated = !!v; this._draw(); }
  set back(v) { this._back = v || null; this._draw(); }
  set disabled(v) { this._disabled = !!v; this.toggleAttribute("disabled", !!v); this._draw(); }
  set previewOff(v) { this._pvOff = v || null; this._draw(); }
  set label(v) { this._label = v; this._draw(); }
  connectedCallback() { this._build(); this._draw(); }
  _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  // The skeleton, once.
  _build() {
    if (this.shadowRoot) return;
    const r = this.attachShadow({ mode: "open" });
    r.innerHTML = `<style>${LIST_CSS}</style>
      <div class="bar"><input type="search"><label class="srt"><span></span> <select><option value="date"></option><option value="name"></option></select></label></div>
      <div class="chips" role="group"></div>
      <div class="acts"><button type="button" class="all"></button><button type="button" class="none"></button><button type="button" class="back"></button></div>
      <p class="hint"></p><p class="count" aria-live="polite"></p><ul></ul>`;
    const $ = (s) => r.querySelector(s);
    const search = $("input[type=search]");
    search.placeholder = tr("search");
    search.setAttribute("aria-label", tr("searchLabel"));
    search.addEventListener("input", () => { this.q = search.value; this._draw(true); });
    $(".srt span").textContent = tr("sort");
    const so = $(".srt select");
    so.options[0].textContent = tr("sortDate");
    so.options[1].textContent = tr("sortName");
    so.addEventListener("change", () => { this.sort = so.value; this._draw(); });
    $(".chips").setAttribute("aria-label", tr("regions"));
    $(".all").addEventListener("click", () => this._fire("sf-all", { ids: this._visible().map((x) => x.id), on: true }));
    $(".none").addEventListener("click", () => this._fire("sf-all", { ids: this._visible().map((x) => x.id), on: false }));
    $(".back").addEventListener("click", () => this._fire("sf-back", {}));
    $(".hint").textContent = tr("checkAllHint");
  }
  // The rows the search and the chip leave, sorted.
  _visible() {
    const q = fold(this.q.trim());
    const rows = this._rows.filter((x) => (!q || x.hay.includes(q)) && (!this.region || x.regions.includes(this.region)));
    const byName = (a, b) => a.name.localeCompare(b.name);
    return rows.sort(this.sort === "name" || !this._dated ? byName : (a, b) => (a.next == null) - (b.next == null) || a.next - b.next || byName(a, b));
  }
  _draw(searched) {
    const r = this.shadowRoot;
    if (!r) return;
    const $ = (s) => r.querySelector(s), dated = !!this._dated;
    for (const s of [".bar", ".acts", ".hint"]) $(s).hidden = !dated;
    const vis = this._visible();
    // region chips
    const chips = $(".chips");
    chips.hidden = !dated || !this._regions.length;
    const want = ["", ...this._regions];
    if (chips.childElementCount !== want.length || [...chips.children].some((b, i) => b.dataset.r !== want[i])) {
      chips.replaceChildren(...want.map((g) => {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.r = g;
        b.textContent = g ? regionName(g) : tr("regionAll");
        b.addEventListener("click", () => { this.region = g; this._draw(true); });
        return b;
      }));
    }
    for (const b of chips.children) b.setAttribute("aria-pressed", String(b.dataset.r === this.region));
    const all = $(".all"), none = $(".none"), back = $(".back");
    all.textContent = tr("checkAll", { n: vis.length });
    none.textContent = tr("uncheckAll", { n: vis.length });
    all.disabled = none.disabled = this._disabled || !vis.length;
    back.hidden = !this._back;
    back.textContent = this._back || "";
    back.disabled = !!this._disabled;
    const count = $(".count");
    count.hidden = !dated;
    const text = tr("shown", { n: vis.length, all: this._rows.length });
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
      li.innerHTML = `<div class="top"><label><input type="checkbox"><span class="nm"></span></label><span class="tags"></span><span class="chg"></span><span class="now"></span><button type="button" class="pv" aria-expanded="false">▶</button><span class="why" hidden></span></div><div class="line"></div><div class="menu" role="group" hidden></div>`;
      const box = li.querySelector("input"), line = li.querySelector(".line"), pv = li.querySelector(".pv");
      line.id = `sf-d-${row.id}`;
      box.setAttribute("aria-describedby", line.id);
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
    li.querySelector(".nm").textContent = row.name;
    const box = li.querySelector("input");
    box.checked = !!row.on;
    box.disabled = !!this._disabled;
    li.querySelector(".tags").replaceChildren(...row.tags.map((t) => Object.assign(document.createElement("span"), { className: "tag", textContent: t })));
    const chg = li.querySelector(".chg"), now = li.querySelector(".now"), pv = li.querySelector(".pv");
    chg.textContent = row.changed ? tr("changed") : "";
    chg.hidden = !row.changed;
    now.textContent = row.now ? tr("onNow") : "";
    now.hidden = !row.now;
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

// The forms' schemas (Home Assistant's selector language).
const NUM = (min, max, step, mode, unit) => ({ number: { min, max, step, mode, ...(unit ? { unit_of_measurement: unit } : {}) } });
const SCHEMA = {
  weather: [
    { name: "entity", selector: { entity: { domain: "weather" } } },
    { name: "feels_like", selector: { boolean: {} } },
  ],
  seasonal: [{ name: "seasonal", selector: { boolean: {} } }],
  // the calendars: a list while there are few, a dropdown from seven
  cultures: (extra = []) => {
    const options = [...Object.entries(CULTURES).map(([value, label]) => ({ value, label })), ...extra.filter((c) => !CULTURES[c]).map((c) => ({ value: c, label: c }))];
    return [{ name: "cultures", selector: { select: { multiple: true, mode: options.length >= 7 ? "dropdown" : "list", options } } }];
  },
  // until the rhythm option (#10) is built: today's two timers
  rhythm: [{ type: "grid", name: "", column_min_width: "160px", schema: [
    { name: "seasonal_run", selector: NUM(...NUMBERS.seasonal_run, "box", "min") },
    { name: "seasonal_pause", selector: NUM(...NUMBERS.seasonal_pause, "box", "min") },
  ] }],
  sky: ["intensity", "band_strength", "phase_strength"].map((name) => ({ name, selector: NUM(...NUMBERS[name], "slider") })),
  advanced: [{ name: "sun", selector: { entity: { domain: "sun" } } }],
};
// The option keys each form holds.
const SLOTS = { weather: ["entity", "feels_like"], seasonal: ["seasonal"], cultures: ["cultures"], rhythm: ["seasonal_run", "seasonal_pause"], sky: ["intensity", "band_strength", "phase_strength"], advanced: ["sun"] };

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
.lbl,.also,.note,.bad,.pend,.upn{color:var(--secondary-text-color,GrayText);margin:0 0 8px}
.pend{display:flex;gap:8px;align-items:center;flex-wrap:wrap;color:var(--primary-text-color,CanvasText)}
.pend button{font:inherit;color:var(--primary-color,LinkText);background:none;border:1px solid var(--divider-color,GrayText);border-radius:var(--ha-border-radius-pill,999px);padding:2px 10px;min-height:28px;cursor:pointer}
details>summary{cursor:pointer;font-weight:500;padding:6px 0}
[hidden]{display:none!important}
`;

class Editor {
  constructor(shell) {
    this.shell = shell;
    this.cfg = {};
    this.h = null;
    this.forms = {};
    this.pending = null; // { name, part } of a preview picked here
    this.status = "";
    this.key = null;
    const r = (this.root = shell.shadowRoot);
    r.innerHTML = `<style>${EDITOR_CSS}</style><div class="ed">
      <section class="weather"><h3></h3><p class="warn nw" role="status" hidden></p><p class="warn ns" role="status" hidden></p><div data-slot="weather"></div></section>
      <section class="shows"><div class="hd"><h3 class="t"></h3><div data-slot="seasonal"></div></div>
        <p class="lbl" aria-live="polite"></p><p class="bad" hidden></p>
        <div class="lists"><div data-slot="cultures"></div><h4 class="th"></h4><h4 class="te"></h4><p class="pend" role="status" hidden><span></span><button type="button"></button></p>
          <details class="up"><summary></summary><ul class="agenda"></ul><p class="upn"></p></details></div>
        <details class="rh"><summary></summary><div data-slot="rhythm"></div></details>
      </section>
      <details class="sky"><summary></summary><div data-slot="sky"></div></details>
      <details class="adv"><summary></summary><div data-slot="advanced"></div><p class="also" hidden></p></details>
      <p class="note" hidden></p></div>`;
    const $ = (s) => r.querySelector(s);
    $(".weather h3").textContent = tr("weather");
    $(".shows .t").textContent = tr("shows");
    this.editing = new Set(); // the forms being typed into: not handed their data back meanwhile
    $(".th").textContent = tr("holidays");
    $(".te").textContent = tr("everydayShows");
    $(".rh summary").textContent = tr("rhythm");
    $(".up summary").textContent = tr("comingUp", { n: UPCOMING });
    $(".sky summary").textContent = tr("sky");
    $(".adv summary").textContent = tr("advanced");
    $(".bad").textContent = tr("unreadable");
    $(".note").textContent = tr("reducedNote");
    $(".pend button").textContent = tr("cancel");
    $(".pend button").addEventListener("click", () => { editorPreview(null); this.pending = null; this.status = ""; this.render(); });
    this.hol = document.createElement(NAMES.editorList);
    this.hol.dated = true;
    this.evd = document.createElement(NAMES.editorList);
    $(".th").after(this.hol);
    $(".te").after(this.evd);
    for (const l of [this.hol, this.evd]) {
      l.addEventListener("sf-toggle", (e) => this.commit(CHANGE.shows(this.cfg, { [e.detail.id]: e.detail.on })));
      l.addEventListener("sf-all", (e) => this.commit(CHANGE.shows(this.cfg, Object.fromEntries(e.detail.ids.map((id) => [id, e.detail.on])))));
      l.addEventListener("sf-back", () => this.commit(CHANGE.back(this.cfg)));
      l.addEventListener("sf-preview", (e) => this.preview(e.detail.id, e.detail.part));
      l.addEventListener("sf-copy", (e) => this.copy(e.detail.id, e.detail.part));
    }
    formTag().then((tag) => this.makeForms(tag));
  }

  setConfig(cfg) {
    this.cfg = isPlainMap(cfg) ? cfg : {};
    this.render();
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
      cfg = k === "cultures" ? CHANGE.cultures(cfg, Array.isArray(value[k]) ? value[k] : []) : CHANGE.option(cfg, k, value[k]);
    }
    this.commit(cfg);
  }

  data(slot) {
    const eff = effective(this.cfg);
    return Object.fromEntries(SLOTS[slot].map((k) => [k, eff[k]]));
  }

  commit(next) {
    if (JSON.stringify(next) === JSON.stringify(this.cfg)) return this.render();
    this.cfg = next;
    this.shell.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config: next } }));
    this.render();
  }

  // Why previews are off on this device or card, or null.
  previewOff() {
    if (this.cfg.seasonal === false) return tr("showsOff");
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
    const r = this.root, $ = (s) => r.querySelector(s), cfg = this.cfg, h = this.h;
    this.key = [localeOf(h), today(), Object.keys((h && h.states) || {}).filter((id) => /^(weather|sun)\./.test(id)).sort().join()].join("|");
    const sum = summary(cfg), off = cfg.seasonal === false;
    for (const [slot, el] of Object.entries(this.forms)) {
      if (slot === "cultures") {
        const extra = readable(cfg) ? culturesOf(cfg) : [];
        const key = JSON.stringify(extra.filter((c) => !CULTURES[c]));
        if (el.sfKey !== key) { el.sfKey = key; el.schema = SCHEMA.cultures(extra); }
        el.disabled = off;
      } else if (!el.schema || el.schema !== SCHEMA[slot]) el.schema = SCHEMA[slot];
      if (!this.editing.has(slot)) el.data = this.data(slot);
    }
    $(".shows").classList.toggle("off", off);
    $(".lbl").textContent = sum ? sum.text : "";
    $(".bad").hidden = !!sum;
    $(".lists").hidden = !sum;
    if (sum) {
      const n = today(), cult = culturesOf(cfg), pvOff = this.previewOff();
      this.hol.rows = holidayRows(cfg, n, localeOf(h), phaseNow());
      this.hol.regions = regionsOf(cult); // the chips of the calendars ticked
      this.hol.back = sum.changed ? (cult.length === 1 ? tr("backTo", { name: CULTURES[cult[0]] || cult[0] }) : tr("backToNone")) : null;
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
}

// The editor's elements, once per page (the dev build has its own names).
for (const [tag, cls] of [[NAMES.editorForm, SfForm], [NAMES.editorList, SfShowList]]) if (!customElements.get(tag)) customElements.define(tag, cls);

// What the shell gets: mount(shell) → the editor ({ setConfig, hass,
// lovelace }); pure: the functions the unit tests call.
const EDITOR_API = {
  mount: (shell) => new Editor(shell),
  pure: {
    TEXT, tr, KEY_ORDER, NUMBERS, SCHEMA, SLOTS, FORM_WAIT,
    readable, canonical, CHANGE, fit, effective, summary, alsoYaml, UNCONTROLLED,
    missing, fold, regionOf, regionName, regionsOf, nextOcc, localeOf, dateFormat, dateText, phasesText, partsOf, playingOn, partOff, holidayRows, everydayRows, turnMates, comingUp, UPCOMING, conditionWords, today, phaseNow, previewLink,
  },
};
return EDITOR_API;
} // end of the editor's own code
}
