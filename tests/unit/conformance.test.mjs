// Conformance, unit layer: runs against EVERY registered season, shipped or
// test-only, with no per-season code (the browser layer is
// tests/browser/conformance.test.mjs). It loads the fixtures build
// (tests/.build/fixtures/skyfolk.js = the shipped seasons + those
// in tests/fixtures/seasons/), so it also proves that a season file is
// picked up with no edit anywhere else.
//   SF_SEASON=<id>   only that season (faster while working on one); a
//                    comma-separated list selects several; an unknown id
//                    is an error
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { seasonFiles, entryFiles, testBuilds, FIXTURE_SEASONS, FIXTURE_ENTRIES, ENTRIES_SRC } from "../../dev/build.mjs";
import { pickSeasons } from "../browser/lib/conformance.mjs";
import { FAMILIES, BANDS, PHASES as ALL_PHASES, BAND_TEMP, CONDITIONS_OF, weatherRuns } from "../browser/lib/matrix.mjs";

process.env.SF_MODULE = testBuilds().fixtures;
const { T, card } = await import("./env.mjs");
const { DAY, resolveDate, resolveAll, SF } = T;
const files = new Map(seasonFiles([FIXTURE_SEASONS]).map((f) => [f.id, f]));
// the entries (docs/DECISIONS.md, "Entries"): checked here like a show, with
// their show's code (an entry has no file of its own)
const entries = entryFiles([ENTRIES_SRC, FIXTURE_ENTRIES]).map((e) => e.id);
// the same selection as the browser suites: an unknown id is an error, so a
// typo cannot pass by checking nothing
const picked = pickSeasons(T.SEASONS.map((s) => s.id), process.env.SF_SEASON);
const SEASONS = T.SEASONS.filter((s) => picked.includes(s.id));
const PHASES = new Set(SF.PHASES), PARTS = ["lead", "day", "after"];
const YEARS = Array.from({ length: 10 }, (_, i) => 2026 + i);

// (SEASONS is sorted: the shows by id, then the entries by id, whichever
// calendar file brought them; core/80-seasons.js addFacts)
test("the fixtures build registers every season file (and the test-only season), then every entry", () => {
  const byId = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  assert.deepEqual(T.SEASONS.map((s) => s.id), [...[...files.keys()].sort(byId), ...[...entries].sort(byId)]);
  assert.ok(files.has("test-hello"), "tests/fixtures/seasons/test-hello.js is picked up");
  assert.ok(entries.includes("test-sundays-rs"), "tests/fixtures/entries/test-sundays-rs.json is picked up");
});

// The looks a run shows (core LOOKS.of, the same for every character) and
// the weathers that define them: each part's runs must meet every one its
// families, bands and phases allow at all (docs/DECISIONS.md, "A deliberate
// look in every weather").
const LOOKS = T.TOOLKIT.LOOKS;
const SEEN = {
  "an umbrella (rain, storm)": (l) => l.acc === "umbrella",
  "snow on the head": (l) => l.acc === "snow",
  "sunglasses and sweat (hot and dry)": (l) => l.acc === "shades" && l.sweat,
  "a hurry": (l) => l.hurry,
  "a slip on ice, dry (freezing without snow or rain)": (l) => l.slip && !l.acc,
  "breath in a frost": (l) => l.breath,
  "snow at night": (l, ph) => l.acc === "snow" && ph === "night",
  "a dry night (a glow, no umbrella, no snow)": (l, ph) => ph === "night" && l.acc !== "umbrella" && l.acc !== "snow",
  "a glow by day (fog)": (l, ph) => l.glow && ph !== "night",
};
const looksMet = (triples) => Object.keys(SEEN).filter((k) => triples.some(([family, band, phase]) => SEEN[k](LOOKS.of({ family, band, phase }), phase)));
// The browser suite's weather runs for facts f and a part, checked: the
// same every time, every family, every band and every phase it may play
// in, as many runs as the families or bands need (plus extra, where a look
// needs one more; "maybe": where the show's own weather may), each run a weather
// the card reads as asked, and every look it can meet at all.
function checkRuns(f, part, at, extra = 0) {
  const runs = weatherRuns(f, part), when = f.weather || {};
  assert.deepEqual(weatherRuns(JSON.parse(JSON.stringify(f)), part), runs, `${at}: deterministic`);
  const allowed = f.parts[part].phases;
  // a moment that names weather states meets only their families (the card's own mapping)
  const fams = FAMILIES.filter((x) => (!when.family || when.family.includes(x)) && (!when.condition || when.condition.some((c) => SF.FAMILY[c] === x)));
  const bands = BANDS.filter((x) => !when.band || when.band.includes(x));
  const phases = ALL_PHASES.filter((x) => (!when.phase || when.phase.includes(x)) && (!allowed || allowed.includes(x)));
  assert.deepEqual([...new Set(runs.map((r) => r.family))].sort(), [...fams].sort(), `${at}: every family`);
  const least = Math.max(fams.length, bands.length);
  if (extra === "maybe") assert.ok(runs.length === least || runs.length === least + 1, `${at}: as few runs as the families or bands need, or one more for a look`);
  else assert.equal(runs.length, least + extra, `${at}: as few runs as the families or bands need${extra ? ` and ${extra} more` : ""}`);
  assert.deepEqual([...new Set(runs.map((r) => r.band))].sort(), [...bands].sort(), `${at}: every band`);
  if (runs.length >= phases.length) assert.deepEqual([...new Set(runs.map((r) => r.phase))].sort(), [...phases].sort(), `${at}: every phase it may play in`);
  for (const r of runs) {
    assert.equal(SF.FAMILY[r.condition], r.family, `${at}: ${r.condition} is ${r.family}`);
    if (when.condition) assert.ok(when.condition.includes(r.condition), `${at}: ${r.condition} is a state the moment names`);
    assert.equal(SF.band(r.temperature), r.band, `${at}: ${r.temperature} °C is ${r.band}`);
    assert.ok(phases.includes(r.phase), `${at}: ${r.phase} is a phase the part plays in`);
  }
  const all = fams.flatMap((fa) => bands.flatMap((b) => phases.map((p) => [fa, b, p])));
  const met = looksMet(runs.map((r) => [r.family, r.band, r.phase]));
  assert.deepEqual(looksMet(all).filter((k) => !met.includes(k)), [], `${at}: every look it can meet (${runs.map((r) => `${r.family}/${r.band}/${r.phase}`).join(", ")})`);
  return runs;
}

test("the browser suite's weather runs: every part meets every family once, every band and phase, and every look-defining weather (hot and dry, freezing and dry, snow at night, a dry night, rain and storm, fog by day); the same every time", () => {
  for (const s of SEASONS) {
    const f = T.factsOf(s);
    for (const part of s.kind === "weather" ? ["day"] : PARTS.filter((p) => p === "day" || s.parts[p].days)) checkRuns(f, part, `${s.id}:${part}`, s.kind === "weather" ? "maybe" : 0);
  }
  // the looks the check asks for are the looks there are: every part of a
  // show of every weather meets all of them
  assert.deepEqual(looksMet(FAMILIES.flatMap((fa) => BANDS.flatMap((b) => ALL_PHASES.map((p) => [fa, b, p])))), Object.keys(SEEN));
  // parts tied to phases, and weather moments: only what they allow, every
  // look they can meet all the same
  const parts = (day) => ({ lead: { days: 2 }, day, after: { days: 2 } });
  const only = checkRuns({ id: "x", parts: parts({ phases: ["dusk", "night"] }) }, "day", "dusk and night");
  assert.deepEqual([...new Set(only.map((r) => r.phase))].sort(), ["dusk", "night"]);
  for (const ph of [["morning"], ["night"], ["dawn", "dusk"]]) for (const id of ["x", "y", "z"]) checkRuns({ id, parts: parts({ phases: ph }) }, "day", `${id} ${ph}`);
  checkRuns({ id: "w", weather: { family: ["snow"] }, parts: parts({}) }, "day", "snow only");
  // one more run: the one dry family, fog, meets the day and the night
  checkRuns({ id: "w", weather: { family: ["fog", "rain"], band: ["freezing", "cold"] }, parts: parts({}) }, "day", "fog or rain, freezing or cold", 1);
  checkRuns({ id: "w", weather: { family: ["clear", "snow"], phase: ["night"] }, parts: parts({}) }, "day", "clear or snow at night");
  // a moment that names weather states: only their families, each run in one of them
  const named = checkRuns({ id: "w", weather: { condition: ["clear-night", "sunny", "partlycloudy"], band: ["mild", "warm", "hot"], phase: ["night"] }, parts: parts({}) }, "day", "named conditions");
  assert.deepEqual([...new Set(named.map((r) => r.condition))].sort(), ["clear-night", "partlycloudy"], "clear-night at night; partlycloudy, never windy");
});

// Shows that take turns: on every date of 2026–2035 where several shows are
// due (the shows on by default, and every pair of them alone), in every
// phase of the day, window after window as the scheduler passes the turn
// on, every one of them that may play in that phase gets a window: none is
// starved, whatever the lengths of their main days, the alphabet or their
// phase gates.
test("shows that take turns: none is starved, in any phase of the day (2026–2035)", () => {
  const on = T.SEASONS.filter((x) => x.kind === "date" && T.seasonOn(x, {}) && picked.includes(x.id));
  const pairs = on.flatMap((a, i) => on.slice(i + 1).map((b) => [a, b]));
  const at0 = T.TURN.at, met = new Set();
  try {
    for (const list of [on, ...pairs]) {
      const ids = new Set(list.map((x) => x.id)), cfg = { seasons: Object.fromEntries(T.SEASONS.map((x) => [x.id, ids.has(x.id)])) };
      for (let n = DAY.num(YEARS[0], 1, 1); n <= DAY.num(YEARS[YEARS.length - 1], 12, 31); n++) {
        const due = resolveAll(n, list);
        if (due.length < 2) continue;
        met.add(due.map((b) => b.id).join("+"));
        for (const phase of ALL_PHASES) {
          const el = card({ ...cfg, preview: { date: DAY.iso(n) } });
          el._sc = { condition: "cloudy", band: "cool", phase };
          const may = due.filter((b) => T.phaseOk(b, { phase })).map((b) => b.id), played = new Set();
          T.TURN.at = null;
          for (let w = 0; w < 2 * due.length; w++) {
            const b = T.seasonFor(el);
            assert.deepEqual(b.turns, due.map((x) => x.id), `${DAY.iso(n)}: the beat names the shows taking turns`);
            if (T.phaseOk(b, { phase })) played.add(b.id);
            T.TURN.at = T.CALENDAR.nextTurn(b.turns, b.id);
          }
          assert.deepEqual([...played].sort(), may, `${DAY.iso(n)} at ${phase}: every show that may play gets a window`);
        }
      }
    }
  } finally {
    T.TURN.at = at0;
  }
  if (!process.env.SF_SEASON) assert.ok(met.has("martisor-ro+opt-martie-ro") && met.has("rusalii-ro+unu-iunie-ro"), "the shipped shows that meet are seen");
});

for (const s of SEASONS) describe(`season ${s.id}`, () => {
  const src = fs.readFileSync(files.get(s.show || s.id).file, "utf8"); // an entry: its show's

  test("shape: id = file name, kind, region, since, parts, defaultOn, snowCaps, play (no priority)", () => {
    assert.match(s.id, /^[a-z][a-z0-9-]*$/);
    if (s.show) assert.ok(entries.includes(s.id) && files.has(s.show) && !T.season(s.show).show, `an entry (entries/${s.id}.json) of a show (seasons/${s.show}.js)`);
    else assert.ok(files.has(s.id), `defined in seasons/${s.id}.js`);
    assert.equal(typeof s.name, "string", "a name for people");
    assert.ok(["date", "weather"].includes(s.kind));
    assert.equal(typeof s.play, "function");
    assert.ok(!("priority" in s), "no priority field: overlaps follow the overlap rule");
    assert.equal(typeof s.defaultOn, "boolean");
    if (s.kind === "weather") assert.ok(s.when && Object.keys(s.when).length, "a weather moment's condition is data (the core knows it without the show file)");
    assert.equal(typeof s.snowCaps, "boolean");
    for (const p of PARTS) {
      const part = s.parts[p];
      assert.ok(part, p);
      if (p !== "day") assert.ok(Number.isInteger(part.days) && part.days >= 0 && part.days <= 14, `${p}.days ${part.days} (0–14)`);
      if (part.phases) for (const ph of part.phases) assert.ok(PHASES.has(ph), `${p}.phases: ${ph}`);
    }
    if (s.kind === "date") assert.ok(Array.isArray(s.region) && s.region.length, `a region for the editor's tags: region: "nationwide", or the regions where it is kept`);
    else assert.equal(s.region, undefined, "an everyday show has no region");
    assert.match(String(s.since), /^\d+\.\d+\.\d+$/, "since: the release the show first shipped in");
    if (s.version !== undefined) assert.ok(Number.isInteger(s.version) && s.version >= 1, "version: the show's own, a whole number (no line: 1)");
    if (s.aka !== undefined) assert.ok(Array.isArray(s.aka) && s.aka.length >= 1 && s.aka.length <= 6 && s.aka.every((a) => typeof a === "string" && a.length >= 2 && a.length <= 40 && a !== s.name), "aka: 1 to 6 other names in the holiday's own language");
    const known = new Set(["id", "name", "date", "weather", "cultures", "region", "since", "version", "aka", "parts", "defaultOn", "snowCaps", "play", "art", "selftest", "internals", "kind", "caps", "loaded", ...(s.show ? ["show", "variant"] : [])]);
    for (const k of Object.keys(s)) assert.ok(known.has(k), `unknown field "${k}" (typo?)`);
  });

  if (s.kind === "date") {
    // Each rule over the years it declares (rule.years: DATE.diwali's table,
    // 1990–2100), else 1950–2100 (the maintainer, 24 December 2026).
    test("date rule: occurrences for 1950–2100 (or the years the rule declares), each starting in its year, 1–31 days long", () => {
      const [from, to] = s.date.years || [1950, 2100];
      assert.ok(from <= 2026 && to >= 2100, `declared years ${from}–${to}: from this year to 2100 at least`);
      for (let y = from; y <= to; y++) {
        const occ = s.date.occ(y);
        assert.ok(Array.isArray(occ) && occ.length >= 1, `${y}`);
        for (const o of occ) {
          assert.ok(Number.isInteger(o.start) && Number.isInteger(o.end) && o.end >= o.start && o.end - o.start <= 30, `${y}: ${JSON.stringify(o)}`);
          assert.equal(DAY.ymd(o.start)[0], y, `${y}: starts in its year`);
        }
      }
    });
    // The overlap rule: a main day is never lost; shows whose main days meet
    // take turns (resolveAll lists them all), so every main day of every
    // occurrence plays. A lead-up or afterglow day yields to another show's
    // main day, or to a nearer one, or takes turns with one as near.
    test("the resolver returns it on every main day (2026–2035), alone or taking turns, and its whole window resolves to it, to a show it takes turns with, or to a higher-ranked beat", () => {
      // Every calendar picked and every holiday switched on (a regional one
      // waits to be): the most shows that can meet this one.
      const every = { shows: { cultures: Object.keys(T.CULTURES), holidays: Object.fromEntries(T.SEASONS.filter((x) => !T.isEveryday(x)).map((x) => [x.id, true])) } };
      const all = T.SEASONS.filter((x) => T.seasonOn(x, every));
      for (const y of YEARS) for (const o of s.date.occ(y)) {
        for (let n = o.start; n <= o.end; n++) {
          const due = resolveAll(n, all);
          assert.ok(due.length && due.every((b) => b.part === "day"), `${DAY.iso(n)}: a day, never less`);
          assert.ok(due.some((b) => b.id === s.id), `${DAY.iso(n)}: ${s.id} loses its main day to ${due.map((b) => b.id).join(", ")}: the overlap rule says shows whose main days meet take turns`);
        }
        for (let n = o.start - s.parts.lead.days; n <= o.end + s.parts.after.days; n++) {
          const due = resolveAll(n, all), mine = T.CALENDAR.beatOn(s, n);
          assert.ok(due.length && (due.some((b) => b.id === s.id) || T.CALENDAR.better(due[0], mine)), `${DAY.iso(n)}: resolved ${due.map((b) => b.id).join(", ")}`);
        }
      }
    });
    test("seasonal_preview <id>, <id>:lead|day|after[:i] force each beat whatever the date", () => {
      for (const p of PARTS) {
        const days = p === "day" ? 1 : s.parts[p].days;
        const b = T.seasonFor(card({ seasonal_preview: `${s.id}:${p}`, preview: { date: "2026-08-15" } }));
        if (!days) { assert.equal(b, null, `${p}: 0 days, nothing`); continue; }
        assert.deepEqual([b.id, b.part, b.dayIndex], [s.id, p, 0], p);
        const last = T.seasonFor(card({ seasonal_preview: `${s.id}:${p}:99` }));
        assert.equal(last.dayIndex, last.partDays - 1, `${p}: index clamped`);
      }
      assert.equal(T.seasonFor(card({ seasonal_preview: s.id })).id, s.id);
    });
    test("seasons: { id: false } switches it off: never resolved then", () => {
      const off = T.SEASONS.filter((x) => x.id !== s.id && T.seasonOn(x, {}));
      const o = s.date.occ(2027)[0];
      for (let n = o.start - s.parts.lead.days; n <= o.end + s.parts.after.days; n++) { const b = resolveDate(n, off); assert.ok(!b || b.id !== s.id); }
      const c = card({ seasons: { [s.id]: false }, preview: { date: DAY.iso(o.start) } });
      const b = T.seasonFor(c);
      assert.ok(!b || b.id !== s.id);
    });
  } else {
    test("weather moment: a predicate of ctx that never throws; plays only on dates without a dated season", () => {
      assert.equal(typeof s.weather, "function");
      for (const family of Object.keys(SF.BASE)) for (const phase of SF.PHASES) for (const band of SF.ORDER) {
        assert.equal(typeof s.weather({ family, phase, band, condition: "x", temperature: 0, feelsLike: 0, dark: false, date: new Date() }), "boolean");
      }
      assert.equal(s.parts.lead.days + s.parts.after.days, 0);
      const ctx = Object.keys(SF.FAMILY).map((c) => ({ c, on: s.weather({ family: SF.FAMILY[c], phase: "afternoon", band: "cool", condition: c }) })).find((x) => x.on);
      if (ctx) {
        const dated = T.SEASONS.find((x) => x.kind === "date");
        const sc = { condition: ctx.c, band: "cool", phase: "afternoon" };
        const on = (date) => { const el = card({ preview: { date } }); el._sc = sc; const b = T.seasonFor(el); return b && b.id; };
        if (dated) assert.notEqual(on(DAY.iso(dated.date.occ(2026)[0].start)), s.id, `not while ${dated.id} is on`);
      }
    });
  }

  test("sprite data: every frame of a sprite the same size, only palette characters, hex colours", () => {
    assert.ok(s.art && typeof s.art === "object" && Object.keys(s.art).length, "art: { name: { frames } }");
    for (const [name, d] of Object.entries(s.art)) {
      const pal = d.pal || T.PAL, ok = new Set([".", ...Object.keys(pal)]);
      for (const [k, v] of Object.entries(pal)) { assert.equal(k.length, 1, `${name}: palette key ${k}`); assert.match(v, /^#[0-9a-f]{6}$/i, `${name}: ${k}`); }
      assert.ok(Array.isArray(d.frames) && d.frames.length >= 1, `${name}: frames`);
      const rows = d.frames[0].length, cols = d.frames[0][0].length;
      assert.ok(rows >= 2 && rows <= 80 && cols >= 2 && cols <= 120, `${name}: ${cols} × ${rows}`);
      d.frames.forEach((f, i) => {
        assert.equal(f.length, rows, `${name}[${i}]: ${rows} rows`);
        f.forEach((row, j) => {
          assert.equal(row.length, cols, `${name}[${i}] row ${j}: ${cols} wide`);
          for (const ch of row) assert.ok(ok.has(ch), `${name}[${i}] row ${j}: "${ch}" not in the palette`);
        });
      });
      if (d.scale != null) assert.ok([1, 2, 3, 4].includes(d.scale), `${name}: scale ${d.scale}`);
    }
  });

  test("self-test descriptor: known keys, valid selectors, weather and part", () => {
    const st = s.selftest;
    assert.ok(st && typeof st === "object", "selftest: { … } (what the live self-test looks for)");
    for (const k of Object.keys(st)) assert.ok(["weather", "part", "caps", "actor", "flyby", "decor"].includes(k), `unknown selftest key ${k}`);
    if (st.part) assert.ok(PARTS.includes(st.part));
    if (st.weather) for (const [k, v] of Object.entries(st.weather)) {
      assert.ok(["condition", "phase", "band", "temperature", "humidity", "wind_speed", "elevation", "rising"].includes(k), `weather.${k}`);
      if (k === "condition") assert.ok(SF.FAMILY[v], `condition ${v}`);
    }
    for (const k of ["actor", "flyby"]) if (st[k]) {
      assert.equal(typeof st[k].name, "string");
      // a flyby may be the fireworks family's rocket (fixed to the screen, on the show's stage)
      if (k === "flyby" && st[k].select === '[data-fw="rocket"]') { assert.ok(/\bfw(Rocket|Volley)\(/.test(src), "flyby: the season sends up the fireworks family's rockets"); continue; }
      assert.match(st[k].select, /^\[data-sf-actor="[a-z0-9-]+"\]$/, `${k}.select`);
      const actor = /"([a-z0-9-]+)"/.exec(st[k].select)[1]; // named in an actor's options, or as the second argument of a small act's S.add
      assert.ok(src.includes(`name: "${actor}"`) || new RegExp(`\\bS\\.add\\([^;]*?, "${actor}"`).test(src), `${k}: the season names an actor "${st[k].select}"`);
    }
    if (st.decor) { assert.match(st.decor.id, /^[a-z0-9-]+$/); assert.ok(src.includes(`id: "${st.decor.id}"`), `decor: the season registers "${st.decor.id}"`); }
    if (st.caps) assert.ok(s.snowCaps && st.weather && SF.FAMILY[st.weather.condition] === "snow", "caps: needs snowCaps and snowy weather");
    assert.ok(st.actor || st.flyby || st.decor, "at least one thing for the live self-test to look for");
  });

  test("every weather: its planning functions of the context work for every condition, band and phase, in every part and day", () => {
    // the internals whose first parameter is the context (plan, weatherOf,
    // windOf, …), called for every family (each of its conditions) × band ×
    // phase × rising, on every day of every part; a second argument (a pass,
    // a step) gets 1 and 2. They must return without throwing. The browser
    // layer plays every part in every family and band (conformance-parts).
    const takesCtx = (f) => typeof f === "function" && /^(?:async\s*)?(?:function\b[^(]*)?\(?\s*ctx\s*[,)=]/.test(f.toString());
    const fns = Object.entries(s.internals || {}).filter(([, f]) => takesCtx(f));
    if (!fns.length) return;
    const n = DAY.num(2027, 6, 15), bad = new Set();
    for (const part of PARTS) {
      if (part !== "day" && !s.parts[part].days) continue;
      if (s.kind === "weather" && part !== "day") continue;
      const days = part === "day" ? 1 : s.parts[part].days;
      for (let i = 0; i < days; i++) {
        const b = T.forcedBeat(s, n, part, i);
        const date = new Date(2027, 5, 15, 12);
        for (const family of FAMILIES) for (const condition of CONDITIONS_OF[family].concat(family === "clear" ? ["clear-night"] : [])) for (const band of BANDS) for (const phase of ALL_PHASES) for (const rising of [true, false, null]) {
          const ctx = { date, condition, family, band, phase, rising, temperature: BAND_TEMP[band], feelsLike: BAND_TEMP[band], dark: false,
            season: s.id, kind: s.kind, part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay };
          for (const [name, f] of fns) for (const extra of [[], [1], [2]]) {
            try { f(ctx, ...extra); } catch (e) { bad.add(`${name}(${[part + ":" + i, condition, band, phase, ...extra].join(", ")}): ${e.message}`); }
          }
        }
      }
    }
    assert.deepEqual([...bad].slice(0, 10), [], `${bad.size} failures`);
  });
  test("source rules: the host stays idle (no network, storage, HA calls, own timers or listeners)", () => {
    const code = src.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
    for (const [re, why] of [
      [/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource/, "network"], [/localStorage|sessionStorage|indexedDB|document\.cookie|\bcaches\b/, "storage"],
      [/callService|callWS|callApi|\.connection\b|hass\b/, "Home Assistant calls (only the ctx the card gives)"], [/\bimport\s*\(|^\s*import\s/m, "imports"],
      [/\bsetTimeout\s*\(|\bsetInterval\s*\(|requestAnimationFrame/, "own timers (use run.sleep / run.later)"], [/addEventListener/, "own listeners (run.watch already follows scroll, resize and dialogs)"],
      [/\beval\s*\(|new Function/, "eval"], [/https?:\/\//, "URLs"],
    ]) assert.doesNotMatch(code, re, why);
  });
});
