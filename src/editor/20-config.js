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
