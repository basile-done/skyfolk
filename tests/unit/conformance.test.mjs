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
import { seasonFiles, writeTestBuilds, FIXTURE_SEASONS } from "../../dev/build.mjs";
import { pickSeasons } from "../browser/lib/conformance.mjs";
import { FAMILIES, BANDS, PHASES as ALL_PHASES, BAND_TEMP, CONDITIONS_OF, weatherRuns } from "../browser/lib/matrix.mjs";

process.env.SF_MODULE = writeTestBuilds().fixtures;
const { T, card } = await import("./env.mjs");
const { DAY, resolveDate, SF } = T;
const files = new Map(seasonFiles([FIXTURE_SEASONS]).map((f) => [f.id, f]));
// the same selection as the browser suites: an unknown id is an error, so a
// typo cannot pass by checking nothing
const picked = pickSeasons(T.SEASONS.map((s) => s.id), process.env.SF_SEASON);
const SEASONS = T.SEASONS.filter((s) => picked.includes(s.id));
const PHASES = new Set(SF.PHASES), PARTS = ["lead", "day", "after"];
const YEARS = Array.from({ length: 10 }, (_, i) => 2026 + i);

test("the fixtures build registers every season file, in build order (and the test-only season)", () => {
  assert.deepEqual(T.SEASONS.map((s) => s.id), [...files.keys()]);
  assert.ok(files.has("test-hello"), "tests/fixtures/seasons/test-hello.js is picked up");
});

test("the browser suite's weather runs: every part meets every family once and every band, by day and by night; the same every time", () => {
  for (const s of SEASONS) {
    const f = T.factsOf(s);
    for (const part of s.kind === "weather" ? ["day"] : PARTS.filter((p) => p === "day" || s.parts[p].days)) {
      const runs = weatherRuns(f, part), at = `${s.id}:${part}`;
      assert.deepEqual(weatherRuns(JSON.parse(JSON.stringify(f)), part), runs, `${at}: deterministic`);
      const fams = s.when && s.when.family ? FAMILIES.filter((x) => s.when.family.includes(x)) : FAMILIES;
      assert.deepEqual([...new Set(runs.map((r) => r.family))].sort(), [...fams].sort(), `${at}: every family`);
      assert.equal(runs.length, Math.max(fams.length, BANDS.length), `${at}: as few runs as the families or bands need`);
      assert.deepEqual([...new Set(runs.map((r) => r.band))].sort(), [...BANDS].sort(), `${at}: every band`);
      const allowed = s.parts[part].phases;
      if (!allowed || (allowed.includes("night") && allowed.some((p) => p !== "night"))) {
        assert.ok(runs.some((r) => r.phase === "night") && runs.some((r) => r.phase !== "night"), `${at}: by day and by night`);
      }
      for (const r of runs) {
        assert.equal(SF.FAMILY[r.condition], r.family, `${at}: ${r.condition} is ${r.family}`);
        assert.equal(SF.band(r.temperature), r.band, `${at}: ${r.temperature} °C is ${r.band}`);
        if (allowed) assert.ok(allowed.includes(r.phase), `${at}: ${r.phase} is a phase the part plays in`);
      }
    }
  }
  // a part that may play only at dusk and night meets both, never another
  const only = weatherRuns({ id: "x", parts: { lead: { days: 2 }, day: { phases: ["dusk", "night"] }, after: { days: 2 } } }, "day");
  assert.deepEqual([...new Set(only.map((r) => r.phase))].sort(), ["dusk", "night"]);
});

for (const s of SEASONS) describe(`season ${s.id}`, () => {
  const src = fs.readFileSync(files.get(s.id).file, "utf8");

  test("shape: id = file name, kind, parts, defaultOn, snowCaps, play (no priority)", () => {
    assert.match(s.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(files.has(s.id), `defined in seasons/${s.id}.js`);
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
    const known = new Set(["id", "name", "date", "weather", "parts", "defaultOn", "snowCaps", "play", "art", "selftest", "internals", "kind", "caps", "loaded"]);
    for (const k of Object.keys(s)) assert.ok(known.has(k), `unknown field "${k}" (typo?)`);
  });

  if (s.kind === "date") {
    test("date rule: occurrences for 1950–2100, each starting in its year, 1–31 days long", () => {
      for (let y = 1950; y <= 2100; y++) {
        const occ = s.date.occ(y);
        assert.ok(Array.isArray(occ) && occ.length >= 1, `${y}`);
        for (const o of occ) {
          assert.ok(Number.isInteger(o.start) && Number.isInteger(o.end) && o.end >= o.start && o.end - o.start <= 30, `${y}: ${JSON.stringify(o)}`);
          assert.equal(DAY.ymd(o.start)[0], y, `${y}: starts in its year`);
        }
      }
    });
    // The overlap rule: a holiday never loses its only main day (when two main
    // days meet, the one with more main days yields), so every occurrence
    // keeps at least one of its main days.
    test("the resolver returns it on its day (2026–2035), and its whole window resolves to it or to a higher-ranked beat", () => {
      const all = T.SEASONS.filter((x) => T.seasonOn(x, {}));
      for (const y of YEARS) for (const o of s.date.occ(y)) {
        let won = 0;
        for (let n = o.start; n <= o.end; n++) {
          const b = resolveDate(n, all);
          assert.equal(b && b.part, "day", `${DAY.iso(n)}: a day, never less`);
          if (b.id === s.id) won++;
        }
        assert.ok(won > 0, `${s.id} loses every main day from ${DAY.iso(o.start)} (to ${resolveDate(o.start, all).id}): the overlap rule says a holiday never loses its only main day, and the one with more main days yields; here the dates cannot go round, so move a date`);
        for (let n = o.start - s.parts.lead.days; n <= o.end + s.parts.after.days; n++) {
          const b = resolveDate(n, all), mine = T.CALENDAR.beatOn(s, n);
          assert.ok(b && (b.id === s.id || T.CALENDAR.better(b, mine)), `${DAY.iso(n)}: resolved ${b && b.id}`);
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
      assert.match(st[k].select, /^\[data-sf-actor="[a-z0-9-]+"\]$/, `${k}.select`);
      assert.ok(src.includes(`name: "${/"([a-z0-9-]+)"/.exec(st[k].select)[1]}"`), `${k}: the season names an actor "${st[k].select}"`);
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
