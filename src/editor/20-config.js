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
