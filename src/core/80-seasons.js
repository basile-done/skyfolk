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
//   defaultOn   true or false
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
  if (s.region !== undefined) s.region = regionOf(s);
  if (s.snowCaps === undefined) s.snowCaps = true;
  s.caps = (ctx) => !!s.snowCaps && ctx.family === "snow";
  return s;
}
// A season's region as a list of names (see the fields above), checked.
const REGION_MAX = 6;
function regionOf(s) {
  const list = [].concat(s.region), bad = (why) => new Error(`${NAMES.log}: season ${s.id}: region: ${why}`);
  if (s.weather) throw bad("an everyday show has none (it plays wherever the weather holds)");
  if (!list.length || list.length > REGION_MAX) throw bad(`"nationwide", or 1 to ${REGION_MAX} region names`);
  for (const r of list) if (typeof r !== "string" || r !== r.trim() || !r || r.length > 40) throw bad(`a name of 1 to 40 characters without spaces around it, not ${JSON.stringify(r)}`);
  if (new Set(list).size !== list.length) throw bad("a name given twice");
  if (list.includes("nationwide") && list.length > 1) throw bad('"nationwide" stands alone');
  return list;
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
  return {
    id: s.id, name: s.name, ...(s.kind === "date" ? { date: [...s.date.how] } : { weather: JSON.parse(JSON.stringify(s.when)) }),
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
const SHOW_FACTS = [];
for (const f of SHOW_FACTS) SEASONS.push(fromFacts(f));
// Is a season switched on for this card? seasons: { id: true|false } wins over defaultOn.
function seasonOn(s, cfg) {
  const m = cfg && cfg.seasons;
  if (m && typeof m === "object" && Object.prototype.hasOwnProperty.call(m, s.id)) return m[s.id] !== false;
  return s.defaultOn !== false;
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
// TURN.at, round to the start; null (a page just opened): the first id. The
// scheduler moves it on after each window that played one of them.
const TURN = { at: null };
// The beat whose turn it is among `list` (dueBeats), for card o: from
// TURN.at on, the first that may play now (its phase gate open; ok(season):
// the scheduler's "its file is here"), else the first whose file is here,
// else the turn itself. With several, the beat carries `turns`: their ids.
function takeTurn(list, o, ok = () => true) {
  if (list.length < 2) return list[0] || null;
  const first = list.indexOf(turnOf(list, TURN.at)), order = [...list.slice(first), ...list.slice(0, first)], ctx = seasonCtx(o);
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
// What is on today for a card, in plain data (for people: the "what's on
// today" card, #29, will read it; nothing else does): the effective date,
// every show due on it (dueBeats: one, several taking turns, or none),
// each with its part of the story, and the one whose turn it is now.
// Forced previews are left out: this is the calendar's answer.
function whatsOn(o) {
  const list = dueBeats(o), now = takeTurn(list, o);
  return {
    date: DAY.iso(DAY.of(o._date())),
    shows: list.map((b) => ({ id: b.id, name: b.season.name, region: b.season.region ? [...b.season.region] : null, kind: b.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, phases: b.phases ? [...b.phases] : null })),
    takingTurns: list.length > 1,
    now: now ? now.id : null,
  };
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
