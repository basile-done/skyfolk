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
const SHOW_FACTS = [];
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
const CULTURES = withHolidays({ romania: "Romania", france: "France", germany: "Germany", netherlands: "Netherlands", portugal: "Portugal", serbia: "Serbia", usa: "United States", uk: "United Kingdom", sweden: "Sweden", mexico: "Mexico" });
// The order people are offered the calendars in (the editor's "Add a
// calendar"; the README's calendar table follows it): every key of
// CULTURES, once.
const CALENDAR_ORDER = Object.freeze(["netherlands", "germany", "usa", "romania", "france", "portugal", "serbia", "uk", "sweden", "mexico"].filter((c) => !EMPTY_CALENDARS.includes(c)));
// The country (Home Assistant's hass.config.country, an ISO 3166 code) each
// calendar belongs to.
const CULTURE_COUNTRY = withHolidays({ romania: "RO", france: "FR", germany: "DE", netherlands: "NL", portugal: "PT", serbia: "RS", usa: "US", uk: "GB", sweden: "SE", mexico: "MX" });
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
// else every weather moment whose condition holds (they take turns too),
// else [].
function dueBeats(o) {
  const cfg = o._config || {}, n = DAY.of(o._date());
  const on = SEASONS.filter((s) => seasonOn(s, cfg));
  const list = resolveAll(n, on);
  if (list.length) return list;
  const moments = on.filter((s) => s.kind === "weather").sort((a, b) => (a.id < b.id ? -1 : 1));
  if (!moments.length) return [];
  const ctx = seasonCtx(o);
  return moments.filter((m) => safely(() => m.weather(ctx))).map((m) => forcedBeat(m, n));
}
// Shows that take turns (docs/DECISIONS.md, "Calendar"): whose turn it
// is, page-wide and in memory only (nothing stored): the first id at or
// after TURN.at, round to the start. Null (a page just opened): a random one
// of them (TURN.rng, Math.random; the tests give their own), kept in
// TURN.at, so short visits see each show and then they go round in a fixed
// order. The scheduler moves it on after each window that played one of
// them. The everyday shows whose weather holds take turns the same way, on a
// date without a holiday; who is among them changes with the weather.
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
