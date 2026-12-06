// The about files (docs/DECISIONS.md, "About files"; dev/SEASONS.md, "The
// about file"): each src/about/<id>.json checked (its keys, lengths, plain
// text, scenes named and used, every day and phase of the show's date rule
// covered) and held against the show's own code (the guard against drift);
// the shows still without one (listed, not failing); the build of the
// files and the core's loader; and what the today card's dialog makes of
// them (matching, merged phases, before dawn and night, shows taking turns,
// shows hidden behind, the weather sentence, the closing note, the short
// view when a file is missing or of another version).
import { test, describe, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { T } from "./env.mjs";
import { aboutFiles, aboutProblems, buildFiles, seasonFiles, ABOUT_PREFIX, ABOUT_RULES, ABOUT_WARN_KB, isAboutFile, isShowFile, isHelperFile } from "../../dev/build.mjs";

const { DAY, makeSeason, DATE, ABOUT } = T;
const api = await T.TODAY.load();
const P = api.pure;
const FILES = aboutFiles();
const BUILT = buildFiles(), BUILT_DEV = buildFiles({ dev: true, stamp: "+abc" });
const IDS = seasonFiles().map((s) => s.id);
const CELLS = [["small", "night", true], ["dawn", "dawn", true], ["morning", "morning", true], ["afternoon", "afternoon", false], ["dusk", "dusk", false], ["night", "night", false]];
const list = (v) => (v == null ? v : [].concat(v));

// Every beat a show's date rule gives in these years (an even and an odd
// year at least; four, so moving dates such as Easter fall differently):
// [{ n, y, beat }], one per part, day and year parity.
function beatsOf(s, years = [2027, 2028, 2029, 2030]) {
  const out = [], seen = new Set();
  for (const y of years) for (let n = DAY.num(y, 1, 1); n < DAY.num(y + 1, 1, 1); n++) {
    const [b] = T.resolveAll(n, [s]);
    if (!b) continue;
    const key = [b.part, b.dayIndex, b.daysToDay, b.daysFromDay, y % 2].join(",");
    if (!seen.has(key)) { seen.add(key); out.push({ n, y, beat: b }); }
  }
  return out;
}
// A show's context on a day and in a cell, as the card hands it (seasonCtx
// and the beat), in mild, clear weather.
const ctxOf = (n, b, phase, rising) => ({
  date: DAY.date(n), condition: "sunny", family: "clear", band: "mild", phase, phaseBy: "sun", rising, noon: false, wet: 0, temperature: 18, feelsLike: 18, dark: phase === "night",
  part: b.part, dayIndex: b.dayIndex, partDays: b.partDays, daysToDay: b.daysToDay, daysFromDay: b.daysFromDay,
});

// The guard against drift: which scene the show's code plays in a context,
// as a list (the first opens, the others follow). By default from the
// show's pure choices: plan(ctx) with a `scene` (and an `opener`, which
// plays first), else sceneOf(ctx). A show whose choices have another shape
// gets an adapter here; the seven shows without a pure plan or sceneOf
// (boboteaza, ignat, junii-brasovului, quatorze-juillet-fr, sf-andrei,
// snowman, ziua-nationala) are mapped by hand here, from their code, when
// their about files come: HAND[id](ctx) → the scene or list.
const HAND = Object.freeze({});
const ADAPT = Object.freeze({});
const NO_PLAN = ["boboteaza", "ignat", "junii-brasovului", "quatorze-juillet-fr", "sf-andrei", "snowman", "ziua-nationala"];
function codeScene(id) {
  if (HAND[id]) return (ctx) => list(HAND[id](ctx));
  if (ADAPT[id]) return (ctx) => list(ADAPT[id](ctx));
  const I = T.season(id).internals || {};
  if (typeof I.plan === "function") return (ctx) => { const p = I.plan(ctx); return p && typeof p.scene === "string" ? [...(p.opener ? [p.opener] : []), p.scene] : undefined; };
  if (typeof I.sceneOf === "function") return (ctx) => list(I.sceneOf(ctx));
  return null;
}

describe("the about files", () => {
  test("there are some, and each names a show", () => {
    assert.ok(FILES.length >= 1);
    for (const a of FILES) assert.ok(IDS.includes(a.id), a.id);
  });
  for (const a of FILES) {
    describe(a.id, () => {
      const s = T.season(a.id);
      test("its keys, lengths and plain text; every scene named in days exists and every scene is used", () => {
        assert.deepEqual(aboutProblems(a.data, a.id, IDS), []);
        const { summary, scenes, weather = {} } = a.data;
        assert.ok(summary.length >= ABOUT_RULES.summary[0] && summary.length <= ABOUT_RULES.summary[1], `summary: ${summary.length}`);
        for (const [k, t] of Object.entries(scenes)) assert.ok(t.length >= ABOUT_RULES.scene[0] && t.length <= ABOUT_RULES.scene[1], `${k}: ${t.length}`);
        for (const [k, t] of Object.entries(weather)) assert.ok(t.length <= ABOUT_RULES.weather, k);
        for (const t of [summary, ...Object.values(scenes), ...Object.values(weather), ...a.data.days.map((d) => d.title || "x")]) assert.doesNotMatch(t, /[\n\r\t<>]|https?:|\*\*|__/, t);
        const used = new Set(a.data.days.flatMap((d) => Object.values(d.phases).flatMap((v) => list(v) || [])));
        assert.deepEqual([...used].filter((k) => !(k in scenes)), [], "named but not written");
        assert.deepEqual(Object.keys(scenes).filter((k) => !used.has(k)), [], "written but never played");
      });
      test("the weather keys are the card's weather families and feel bands", () => {
        const families = Object.keys(P.TODAY_TEXT).filter((k) => k.startsWith("family.")).map((k) => k.slice(7));
        assert.deepEqual(ABOUT_RULES.weatherKeys, [...families, ...T.SF.ORDER]);
        for (const k of Object.keys(a.data.weather || {})) assert.ok(ABOUT_RULES.weatherKeys.includes(k), k);
      });
      test("every part, day and phase its date rule gives resolves to an entry (or to null on purpose)", () => {
        const beats = beatsOf(s);
        assert.ok(beats.length > 0);
        for (const { y, beat: b } of beats) {
          const d = P.aboutDay(a.data, b, y), at = `${b.part} ${b.dayIndex} (${y})`;
          assert.ok(d, `no entry for ${at}`);
          const cells = P.aboutCells(d);
          for (const [c, phase] of CELLS) if (!b.phases || b.phases.includes(phase)) assert.notEqual(cells[c], undefined, `${at}: ${c}`);
        }
      });
      test("the guard against drift: days gives the scene the show's code plays, for every part, day and phase, in even and odd years", () => {
        const scene = codeScene(a.id);
        assert.ok(scene, NO_PLAN.includes(a.id) ? `${a.id} has no pure plan or sceneOf: map it by hand in HAND` : `${a.id}: give it an adapter in ADAPT`);
        for (const { n, y, beat: b } of beatsOf(s)) {
          const cells = P.aboutCells(P.aboutDay(a.data, b, y));
          for (const [c, phase, rising] of CELLS) {
            if (b.phases && !b.phases.includes(phase)) continue;
            const want = scene(ctxOf(n, b, phase, rising));
            assert.deepEqual(list(cells[c]), want, `${b.part} ${b.dayIndex} ${c} (${y}): the text says ${JSON.stringify(cells[c])}, the code plays ${JSON.stringify(want)}`);
          }
        }
      });
      test("its scene names are the show code's", () => {
        const I = s.internals || {};
        if (!Array.isArray(I.SCENES)) return;
        for (const k of Object.keys(a.data.scenes)) assert.ok(I.SCENES.includes(k), k);
      });
    });
  }
  test("the shows still without an about file (listed for the writers; not a failure while the texts are written)", (t) => {
    const missing = IDS.filter((id) => !FILES.some((a) => a.id === id));
    t.diagnostic(`${missing.length} of ${IDS.length} shows have no about file yet: ${missing.join(", ")}`);
    for (const id of missing) assert.ok(T.season(id).about, `${id}: without an about file the card shows its short about`);
  });
  test("a show without a pure plan is in the hand-mapped list, so its about file needs a hand map", () => {
    for (const id of NO_PLAN) {
      const I = T.season(id).internals || {};
      assert.ok(typeof I.plan !== "function" && typeof I.sceneOf !== "function", `${id} has a plan or sceneOf now: drop it from NO_PLAN`);
    }
  });
});

describe("the about files' build", () => {
  const files = BUILT, dev = BUILT_DEV;
  test("one module per about file, after the helper files, stating the version and id, the data its default export", async () => {
    const got = files.filter((f) => f.about);
    assert.deepEqual(got.map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.release}${a.id}.js`));
    assert.deepEqual(dev.filter((f) => f.about).map((f) => f.name), FILES.map((a) => `${ABOUT_PREFIX.dev}${a.id}.js`));
    assert.equal(ABOUT_PREFIX.release, T.names.aboutFile, "the build and the core agree on the name");
    assert.deepEqual(files.slice(-got.length), got, "last");
    for (const f of got) {
      assert.ok(isAboutFile(f.name) && !isShowFile(f.name) && !isHelperFile(f.name), f.name);
      assert.equal(f.id, undefined, "not a show file");
      assert.deepEqual(f.text.match(/^export /gm), ["export ", "export ", "export "]);
      assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}";\\nexport const id = "${f.about}";\\nexport default \\{`, "m"));
      const m = await import(`data:text/javascript,${encodeURIComponent(f.text)}`);
      assert.deepEqual(m.default, FILES.find((a) => a.id === f.about).data);
      assert.ok(Buffer.byteLength(f.text) <= ABOUT_WARN_KB * 1024, `${f.name}: ${Buffer.byteLength(f.text)} bytes (the build warns above ${ABOUT_WARN_KB} KB)`);
    }
    for (const f of dev.filter((x) => x.about)) assert.match(f.text, new RegExp(`^export const version = "${T.VERSION}\\+abc";$`, "m"));
  });
  test("the core knows which shows have one (ABOUT_FILES, written by the build), so it never asks for a file that does not exist", () => {
    assert.deepEqual([...T.ABOUT_FILES], FILES.map((a) => a.id));
    assert.match(files[0].text, new RegExp(`^const ABOUT_FILES = ${JSON.stringify(FILES.map((a) => a.id)).replace(/[[\]]/g, "\\$&")};$`, "m"));
  });
  test("the build fails on a file whose id is not a show, and on a file that breaks the rules", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sf-about-"));
    try {
      const good = FILES[0].data;
      fs.writeFileSync(path.join(dir, "no-such-show.json"), JSON.stringify({ ...good, id: "no-such-show" }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /no-such-show is not a show of this build/);
      fs.rmSync(path.join(dir, "no-such-show.json"));
      fs.writeFileSync(path.join(dir, `${good.id}.json`), "{ not json");
      assert.throws(() => buildFiles({ aboutDir: dir }), /not valid JSON/);
      fs.writeFileSync(path.join(dir, `${good.id}.json`), JSON.stringify({ ...good, summary: "Too short." }));
      assert.throws(() => buildFiles({ aboutDir: dir }), /summary: plain text of 120 to 600 characters/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  test("aboutProblems names each broken rule", () => {
    const sc = "x".repeat(80), base = { id: "t", summary: "s".repeat(120), days: [{ match: {}, phases: { all: "a" } }], scenes: { a: sc } };
    assert.deepEqual(aboutProblems(base, "t", ["t"]), []);
    const bad = (d, re) => assert.ok(aboutProblems({ ...base, ...d }, "t", ["t"]).some((m) => re.test(m)), String(re));
    bad({ id: "u" }, /id is "u", the file is t/);
    bad({ extra: 1 }, /unknown key extra/);
    bad({ summary: `${"s".repeat(120)}<b>` }, /summary: plain text/);
    bad({ summary: "s".repeat(601) }, /summary/);
    bad({ scenes: { a: "short" } }, /scenes\.a: plain text of 80 to 500/);
    bad({ scenes: { a: sc, b: sc } }, /scenes\.b: not used in days/);
    bad({ days: [{ match: {}, phases: { all: "zz" } }] }, /no scene zz/);
    bad({ days: [{ match: {}, phases: { noon: "a" } }] }, /unknown phase noon/);
    bad({ days: [{ match: { part: "eve" }, phases: { all: "a" } }] }, /match\.part/);
    bad({ days: [{ match: { part: "day", day: [3, 1] }, phases: { all: "a" } }] }, /match\.day/);
    bad({ days: [{ match: { part: "lead", day: 1 }, phases: { all: "a" } }] }, /day goes with part "day"/);
    bad({ days: [{ match: { year: "leap" }, phases: { all: "a" } }] }, /match\.year/);
    bad({ days: [{ match: {}, phases: { all: [] } }] }, /a scene name, a list of them, or null/);
    bad({ weather: { drizzle: "Wet." } }, /weather: unknown key drizzle/);
    bad({ weather: { rain: "r".repeat(201) } }, /weather\.rain/);
    assert.ok(aboutProblems(base, "t", ["u"]).some((m) => /t is not a show/.test(m)));
    assert.deepEqual(aboutProblems({ ...base, days: [{ match: { part: "day", day: [0, 2], year: "odd" }, title: "A day", phases: { small: null, night: ["a", "a"] } }], weather: { rain: "Wet.", hot: "Hot." } }, "t", ["t"]), []);
  });
});

describe("the core's loader of about files (ABOUT)", () => {
  const real = { base: ABOUT.base, importer: ABOUT.importer };
  const warn = console.warn;
  afterEach(() => { Object.assign(ABOUT, real); ABOUT.state.clear(); console.warn = warn; });
  const ID = FILES[0].id, mod = (o = {}) => ({ version: T.VERSION, id: ID, default: FILES[0].data, ...o });
  test("found next to the card with its query string; loaded once per page and kept; a show without a file is never asked for", async () => {
    const calls = [];
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3#x";
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    const [a, b] = await Promise.all([ABOUT.load(ID), ABOUT.load(ID)]);
    assert.equal(a, FILES[0].data);
    assert.equal(b, a);
    assert.equal(await ABOUT.load(ID), a);
    assert.equal(ABOUT.get(ID), a);
    assert.deepEqual(calls, [`http://ha/local/skyfolk/skyfolk-about-${ID}.js?v=3`]);
    const without = IDS.find((id) => !ABOUT.has(id));
    assert.equal(await ABOUT.load(without), null);
    assert.equal(calls.length, 1, "no request for a show without a file");
  });
  test("a file that cannot be fetched: null, one console line, and tried again (at another address) at the next call", async () => {
    const calls = [], lines = [];
    console.warn = (l) => lines.push(l);
    ABOUT.base = "http://ha/local/skyfolk/skyfolk.js?v=3";
    ABOUT.importer = (url) => { calls.push(url); return Promise.reject(new TypeError("Failed to fetch")); };
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    assert.equal(lines.length, 1);
    assert.match(lines[0], new RegExp(`could not load skyfolk-about-${ID}\\.js`));
    ABOUT.importer = (url) => { calls.push(url); return Promise.resolve(mod()); };
    assert.equal(await ABOUT.load(ID), FILES[0].data);
    assert.equal(ABOUT.failed(ID), false);
    assert.match(calls[1], /\?v=3&sf_retry=1$/);
  });
  test("a file of another version, or of another show, is refused (and tried again next time)", async () => {
    console.warn = () => {};
    ABOUT.importer = () => Promise.resolve(mod({ version: "0.0.1" }));
    assert.equal(await ABOUT.load(ID), null);
    assert.equal(ABOUT.get(ID), null);
    assert.equal(ABOUT.failed(ID), true);
    ABOUT.importer = () => Promise.resolve(mod({ id: "christmas" }));
    assert.equal(await ABOUT.load(ID), null);
  });
  test("the Skyfolk card itself never asks for one: only the today card's file names ABOUT.load", () => {
    const core = BUILT[0].text;
    const uses = core.split("\n").filter((l) => /ABOUT\.load\(/.test(l) && !/^\s*\/\//.test(l));
    assert.deepEqual(uses, [], "the core only defines the loader");
    assert.match(BUILT.find((f) => f.today).text, /ABOUT\.load\(id\)/);
  });
});

describe("what the dialog makes of an about file", () => {
  const sc = (k) => `${k}: ${"a scene of the test show, long enough to pass the rule on scene lengths ".repeat(2)}`.slice(0, 120);
  const DATA = {
    id: "test-a", summary: "S".repeat(120),
    days: [
      { match: { part: "lead" }, phases: { all: "wait" } },
      { match: { part: "day", day: 0, year: "even" }, title: "The even day", phases: { small: "owl", dawn: "owl", morning: "walk", afternoon: "walk", dusk: "walk", night: "fire" } },
      { match: { part: "day", day: [0, 1] }, title: "The day", phases: { all: "walk", night: ["fire", "song"] } },
      { match: { part: "after", fromDay: 1 }, phases: { all: "rest", dusk: null } },
      { match: {}, phases: { all: "rest" } },
    ],
    scenes: Object.fromEntries(["wait", "owl", "walk", "fire", "song", "rest"].map((k) => [k, sc(k)])),
    weather: { rain: "In rain they walk faster.", freezing: "When it is freezing their breath shows." },
  };
  const beat = (part, o = {}) => ({ part, dayIndex: 0, partDays: 2, daysToDay: 0, daysFromDay: 0, ...o });
  test("matching: part, day (a number or a range), toDay, fromDay, year even or odd; the first that fits wins; {} fits anything", () => {
    assert.equal(P.aboutDay(DATA, beat("day"), 2028).title, "The even day");
    assert.equal(P.aboutDay(DATA, beat("day"), 2027).title, "The day", "odd year: the range");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 1 }), 2028).title, "The day");
    assert.deepEqual(P.aboutDay(DATA, beat("lead", { daysToDay: 2 }), 2027).phases, { all: "wait" });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 1 }), 2027).phases, { all: "rest", dusk: null });
    assert.deepEqual(P.aboutDay(DATA, beat("after", { daysFromDay: 2 }), 2027).match, {}, "the catch-all");
    assert.equal(P.aboutDay(DATA, beat("day", { dayIndex: 2 }), 2027).match.part, undefined);
    const lead = { days: [{ match: { part: "lead", toDay: [2, 3] }, phases: { all: "x" } }, { match: { part: "lead", toDay: 1 }, phases: { all: "y" } }] };
    assert.deepEqual([3, 2, 1, 4].map((n) => (P.aboutDay(lead, beat("lead", { daysToDay: n }), 2027) || {}).phases), [{ all: "x" }, { all: "x" }, { all: "y" }, undefined]);
    assert.equal(P.aboutDay({ days: [{ match: { day: 0 }, phases: {} }] }, beat("lead"), 2027), null, "day only fits the main days");
  });
  test("phases: all sets each, a phase given wins over all, small left out is night's, null is nothing", () => {
    const c = P.aboutCells({ phases: { all: "walk", night: ["fire", "song"] } });
    assert.deepEqual(c, { small: ["fire", "song"], dawn: "walk", morning: "walk", afternoon: "walk", dusk: "walk", night: ["fire", "song"] });
    assert.deepEqual(P.aboutCells({ phases: { all: "rest", dusk: null } }).dusk, null);
    assert.deepEqual(P.aboutCells({ phases: { dawn: "a" } }), { small: undefined, dawn: "a", morning: undefined, afternoon: undefined, dusk: undefined, night: undefined });
    assert.deepEqual(P.aboutCells({ phases: { constructor: "a" } }).dawn, undefined, "own keys only");
  });
  test("merging: phases that play the same scene are one heading, the phase now marked; before dawn apart from night only when they differ", () => {
    const even = P.aboutCells(P.aboutDay(DATA, beat("day"), 2028));
    const g = P.aboutGroups(even, null, "afternoon");
    assert.deepEqual(g.map((x) => [x.cells, x.value, x.now]), [[["small", "dawn"], "owl", false], [["morning", "afternoon", "dusk"], "walk", true], [["night"], "fire", false]]);
    assert.deepEqual(g.map((x) => P.cellsTitle(x.cells, x.now ? "afternoon" : null)), ["Before dawn and at dawn", "Morning, afternoon (now) and dusk", "Night"]);
    const odd = P.aboutGroups(P.aboutCells(P.aboutDay(DATA, beat("day"), 2027)), null, "small");
    assert.deepEqual(odd.map((x) => [x.cells, x.now]), [[["dawn", "morning", "afternoon", "dusk"], false], [["night"], true]], "small is night's: one Night, and the small hours are in it");
    assert.equal(P.cellsTitle(["night"], "night"), "Night (now)");
    assert.deepEqual(P.aboutGroups(even, ["dusk", "night"], "dusk").map((x) => x.cells), [["small"], ["dusk"], ["night"]], "a part limited to some phases: only those (small counts as night)");
    assert.equal(P.aboutNowCell({ phase: "night", rising: true }), "small");
    assert.equal(P.aboutNowCell({ phase: "night", rising: false }), "night");
    assert.equal(P.aboutNowCell({ phase: "night", rising: null }), "night", "an unknown rising is the evening");
  });
  // Two test shows on 10 July, taking turns, a third hidden behind them by
  // its afterglow, and an everyday show.
  const A = makeSeason({ id: "test-a", name: "Alpha", about: "Alpha's short about.", date: DATE.fixed(7, 9, 7, 10) });
  const B = makeSeason({ id: "test-b", name: "Beta", about: "Beta's short about.", date: DATE.fixed(7, 10) });
  const C = makeSeason({ id: "test-c", name: "Gamma", about: "Gamma's short about.", date: DATE.fixed(7, 8) });
  const E = makeSeason({ id: "test-e", name: "Snowfolk", about: "Snowfolk's short about.", weather: { family: "snow" } });
  const DATA_B = { ...DATA, id: "test-b", summary: "B".repeat(120), weather: undefined };
  const files = { "test-a": DATA, "test-b": DATA_B, "test-c": { ...DATA, id: "test-c", summary: "C".repeat(120) }, "test-e": { ...DATA, id: "test-e", summary: "E".repeat(120) } };
  const got = (id) => files[id] || null;
  const NOW = { phase: "dusk", rising: false, family: "rain", band: "cool", condition: "rainy" };
  test("shows taking turns: a block each, in the agenda's order, with its summary, where today sits, its title and phases; a hidden show: name and summary only", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    assert.deepEqual([w.shows.map((s) => s.id), w.hidden.map((s) => s.id)], [["test-a", "test-b"], ["test-c"]]);
    assert.deepEqual(P.aboutIds(w), ["test-a", "test-b", "test-c"], "the files asked for: the shows due and those hidden behind them");
    const v = P.aboutView(w, got);
    assert.equal(v.full, true);
    assert.deepEqual(v.shows.map((s) => [s.name, s.summary.slice(0, 3), s.where, s.title]), [["Alpha", "SSS", "Today, day 2 of 2", "The day"], ["Beta", "BBB", "Today, the day itself", "The even day"]]);
    assert.deepEqual(v.hidden, [{ id: "test-c", name: "Gamma", summary: "C".repeat(120) }]);
    const html = P.aboutHtml(v, w);
    assert.match(html, /<p>Alpha and Beta take turns, one run each\.<\/p>/);
    assert.ok(html.indexOf('data-show="test-a"') < html.indexOf('data-show="test-b"'));
    assert.match(html, /<p>Behind it today \(the overlap rule\): Gamma\.<\/p><p><b>Gamma\.<\/b> C{120}<\/p>/);
    assert.doesNotMatch(html, /data-show="test-c"/, "no phases for a hidden show");
    assert.match(html, /<h4>Night<\/h4><p>fire: [^<]*<\/p><p>song: /, "a list: the first opens, the others follow");
  });
  test("the weather now under the phase now, with the show's sentence for the weather family, else the feel band, else the generic line", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    const [a, b] = P.aboutView(w, got).shows;
    assert.equal(a.weather, "Weather now: rain, feels cool. In rain they walk faster.");
    assert.equal(b.weather, "Weather now: rain, feels cool. The shows play in the weather as it comes; the weather of later phases is not known yet.", "no sentence in Beta's file");
    assert.equal(P.aboutWeather(DATA, { family: "clear", band: "freezing" }), "When it is freezing their breath shows.");
    assert.equal(P.aboutWeather(DATA, { family: "rain", band: "freezing" }), "In rain they walk faster.", "the family first");
    assert.equal(P.aboutWeather(DATA, { family: "fog", band: "mild" }), "");
    const html = P.aboutHtml(P.aboutView(w, got), w);
    assert.match(html, /<h4 class="now">Dawn, morning, afternoon and dusk \(now\)<\/h4>/, "Alpha: before dawn is night's, so one Night");
    assert.match(html, /<h4>Before dawn and at dawn<\/h4>[^]*<h4 class="now">Morning, afternoon and dusk \(now\)<\/h4>/, "Beta: before dawn apart");
    assert.match(html, /<h4 class="now">[^<]*<\/h4><p>walk: [^<]*<\/p><p class="wx">Weather now: rain, feels cool\. In rain/);
    assert.equal((html.match(/class="wx"/g) || []).length, 2, "once per show");
  });
  test("a show without its file keeps its short about; no file of a show due: the short view (full false)", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 10), {}, NOW, [A, B, C, E]);
    const half = P.aboutView(w, (id) => (id === "test-b" ? DATA_B : null));
    assert.equal(half.full, true);
    assert.deepEqual([half.shows[0].summary, half.shows[0].groups], ["Alpha's short about.", null]);
    assert.equal(half.hidden[0].summary, "Gamma's short about.");
    const none = P.aboutView(w, () => null);
    assert.equal(none.full, false);
    assert.deepEqual(P.aboutLines(w).map((x) => x.about), ["Alpha's short about.", "Beta's short about.", "Gamma's short about."]);
    assert.deepEqual(P.aboutLines(w, got).map((x) => x.about.slice(0, 1)), ["S", "B", "C"]);
  });
  test("a day without a holiday: the everyday shows' summaries, as before", () => {
    const w = P.whatsOn(DAY.num(2028, 7, 20), {}, NOW, [A, B, C, E]);
    assert.deepEqual(P.aboutIds(w), ["test-e"]);
    assert.equal(P.aboutView(w, got).full, false);
    assert.deepEqual(P.aboutLines(w, got), [{ name: "Snowfolk", about: "E".repeat(120) }]);
    assert.deepEqual(P.aboutLines(w), [{ name: "Snowfolk", about: "Snowfolk's short about." }]);
  });
  test("the closing note: three wordings, by the dashboard's mode (todayMode)", () => {
    assert.equal(P.footText(null), "To choose which holidays and everyday shows you see, edit this card.");
    assert.equal(P.footText("yaml"), "To choose which holidays and everyday shows you see, set them in the Skyfolk card's YAML.");
    for (const m of ["generated", "strategy"]) assert.equal(P.footText(m), "To choose which holidays and everyday shows you see, take control of this dashboard, then edit this card.");
  });
  test("Nicolinas on 6 December 2026 in the evening reads as the sample: merged phases, before dawn apart, the day's title", () => {
    const nic = FILES.find((a) => a.id === "nicolinas-pt");
    if (!nic) return;
    const w = P.whatsOn(DAY.num(2026, 12, 6), { shows: { cultures: ["portugal"] } }, { phase: "night", rising: false, family: "partly", band: "freezing", condition: "partlycloudy" });
    const [s] = P.aboutView(w, (id) => (id === nic.id ? nic.data : null)).shows;
    assert.equal(s.where, "Today, day 8 of 9");
    assert.equal(s.title, "6 December, Saint Nicholas's day: the Maçãzinhas (the little apples)");
    assert.deepEqual(s.groups.map((g) => g.title), ["Before dawn and at dawn", "Morning, afternoon, dusk and night (now)"]);
    assert.deepEqual(s.groups.map((g) => g.texts), [[nic.data.scenes.fitas], [nic.data.scenes.macas]]);
    assert.equal(s.summary, nic.data.summary);
    const rain = P.aboutView({ ...w, now: { ...w.now, family: "rain" } }, (id) => (id === nic.id ? nic.data : null)).shows[0];
    assert.equal(rain.weather, `Weather now: rain, feels freezing. ${nic.data.weather.rain}`);
  });
});
