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
//               these phases of the day (e.g. ["dusk", "night"]); a phase
//               that does not come that day (polar day or night) means the
//               part does not play: nothing waits for it (phaseOk)
//   cultures    a holiday's calendars, ["romania"]: a card with one of them
//               in force (shows.cultures, else DEFAULT_CULTURES) switches it
//               on unless it says otherwise; a key of CULTURES. Everyday
//               shows have none
//   defaultOn   true or false: whether an everyday show (or a holiday that
//               names no culture) is on when the card says nothing of it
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
const WHEN_KEYS = ["family", "condition", "band", "phase"];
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
    s.weather = (ctx) => Object.entries(when).every(([k, v]) => v.includes(ctx[k]));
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
  if (s.snowCaps === undefined) s.snowCaps = true;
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
  if (typeof s.snowCaps !== "boolean") throw new Error(`${NAMES.log}: show ${s.id}: snowCaps must be true or false`);
  for (const c of s.cultures || []) if (!Object.prototype.hasOwnProperty.call(CULTURES, c)) throw new Error(`${NAMES.log}: show ${s.id}: unknown culture ${c} (CULTURES in core/80-seasons.js lists them)`);
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: JSON.parse(JSON.stringify(s.when)) }),
    ...(s.cultures ? { cultures: [...s.cultures] } : {}),
    parts: { lead: part(s.parts.lead, true), day: part(s.parts.day), after: part(s.parts.after, true) },
    defaultOn: s.defaultOn, snowCaps: s.snowCaps,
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
const SHOW_FACTS = [];
for (const f of SHOW_FACTS) SEASONS.push(fromFacts(f));
// ---- which shows are on (docs/DECISIONS.md, "Choosing shows"): the YAML
// `shows: { cultures: [..], holidays: { id: bool }, everyday: { id: bool } }`
// holds the calendars in force and the changes to what they preselect; the
// older `seasons: { id: bool }` counts as changes. One function for the
// scheduler, the loader and the visual editor (seasonOn).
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
// What a show is when the card names it nowhere: a holiday that names
// cultures is on when one of them is in force; an everyday show, or a
// holiday that names none, follows its defaultOn.
const preselected = (s, cultures) => (!isEveryday(s) && s.cultures ? s.cultures.some((c) => cultures.includes(c)) : s.defaultOn !== false);
// Is a show switched on for this card? shows.holidays / shows.everyday
// (true or false) first, then the old seasons: (anything but false is on),
// then the preselection. seasonal: false is the scheduler's (showsOn).
function seasonOn(s, cfg) {
  const sh = cfg && isPlainMap(cfg.shows) ? cfg.shows : null, m = sh && sh[isEveryday(s) ? "everyday" : "holidays"];
  if (hasOwn(m, s.id) && typeof m[s.id] === "boolean") return m[s.id];
  if (hasOwn(cfg && cfg.seasons, s.id)) return cfg.seasons[s.id] !== false;
  return preselected(s, culturesOf(cfg));
}
// The ids of the shows on for a card config (none with seasonal: false).
const showsOn = (cfg, list = SEASONS) => (cfg && cfg.seasonal === false ? [] : list.filter((s) => seasonOn(s, cfg)).map((s) => s.id));
// What is wrong with a card's shows: (a message), or null. setConfig refuses
// it; the editor leaves such a value alone.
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
// May this beat play now? A part limited to some phases of the day
// (parts.<part>.phases) plays only while the sun is in one of them. The rule
// for a phase that may never come (polar day, polar night, a day without a
// dawn or a dusk): that part does not play, and nothing waits or stalls for
// it; the show's other parts, and anything not tied to that phase, play as
// usual. The phase is read from the sun as always; there is no solar
// calculation and no stand-in phase (docs/DECISIONS.md).
const phaseOk = (b, ctx) => !b.phases || b.phases.includes(ctx.phase);
// The beat that may play now for a card (id: as for seasonFor), or null.
function beatNow(o, id) {
  const b = seasonFor(o, id);
  return b && phaseOk(b, seasonCtx(o)) ? b : null;
}
// The weather side of the context: the effective inputs, overrides applied.
function seasonCtx(o) {
  const sc = o._sc || {};
  return {
    date: o._date(), condition: sc.condition, family: SF.FAMILY[sc.condition] || "cloudy", band: sc.band, phase: sc.phase,
    rising: sc.rising === undefined ? null : sc.rising, temperature: sc.tempC, feelsLike: sc.feelsC, dark: !!sc.dark,
  };
}
// What play() and decorations get: the weather context plus the beat.
function beatCtx(o, b) {
  const c = seasonCtx(o);
  if (!b) return c;
  return { ...c, season: b.id, kind: b.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay };
}
