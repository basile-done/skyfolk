// Entries (docs/DECISIONS.md, "Entries"; dev/SEASONS.md, "An entry"): a
// show listed again in a calendar under its own id, name, date and parts,
// playing the show's code. The core: an entry is a season known from its
// facts, filled in with its show's code when the show's file defines the
// show; asking the loader for it loads the show's file once for both; it is
// a holiday of its own for choosing, the overlap rule, the agenda and the
// previews; the beat and ctx say which show plays (show, entry, variant).
// The build: entries/<id>.json checked like a show's facts (entryFacts),
// written into the calendar facts and the editor's search; the fixtures
// build carries the test-only entry tests/fixtures/entries/test-sundays-rs.json
// (test-hello's code on the two Sundays before 7 July).
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { entryFacts, entryFiles, aboutProblems, ROOT, FIXTURE_ENTRIES } from "../../dev/build.mjs";
import { T, BUILDS, card } from "./env.mjs";

const { LOADER, SEASONS, DAY, DATE } = T;
const SHOW = "zz-show", ENTRY = "zz-entry-rs";
const SHOW_FACTS = { id: SHOW, name: "ZZ show", date: ["fixed", 9, 9, 9, 9], cultures: ["romania"], parts: { lead: { days: 1 }, day: {}, after: { days: 1 } }, defaultOn: true, snowCaps: false, region: ["nationwide"], since: "0.3.0" };
const ENTRY_FACTS = { id: ENTRY, name: "ZZ entry", date: ["fixed", 9, 9, 9, 9], cultures: ["serbia"], parts: { lead: { days: 2, phases: ["dusk", "night"] }, day: {}, after: { days: 0 } }, defaultOn: true, snowCaps: false, region: ["Vojvodina"], since: "0.3.0", show: SHOW, variant: "vojvodina" };
const WANT = T.VERSION + T.names.stamp;
const played = [];
const play = async (run, ctx) => { played.push(ctx); };
const SPEC = (K) => ({ id: SHOW, name: "ZZ show", date: K.DATE.fixed(9, 9), cultures: ["romania"], region: "nationwide", since: "0.3.0", parts: { lead: 1, after: 1 }, snowCaps: false, play, art: { dot: { frames: [["aa", "aa"]] } }, selftest: { part: "day" }, internals: { own: 1 } });

let calls, realImporter;
beforeEach(() => {
  calls = [];
  realImporter = LOADER.importer;
  LOADER.importer = async (url) => { calls.push(url); return { version: WANT, id: SHOW, helpers: [], default: (K) => { K.defineSeason(SPEC(K)); } }; };
  SEASONS.push(T.fromFacts(SHOW_FACTS), T.fromFacts(ENTRY_FACTS));
  for (const k of [SHOW, ENTRY]) LOADER.state.delete(k);
});
afterEach(() => {
  LOADER.importer = realImporter;
  for (const id of [SHOW, ENTRY]) { const i = SEASONS.findIndex((s) => s.id === id); if (i >= 0) SEASONS.splice(i, 1); LOADER.state.delete(id); }
  played.length = 0;
  T.TURN.at = null;
});
const entry = () => T.season(ENTRY), show = () => T.season(SHOW);
const at = (iso, cfg = {}) => { const c = card({ shows: { holidays: { [SHOW]: true, [ENTRY]: true } }, ...cfg, preview: { date: iso } }); c._sc = { condition: "cloudy", band: "cool", phase: "dusk" }; return c; };

describe("the core: an entry is a holiday of its own that plays its show's code", () => {
  test("known from its facts: a dated season with its own name, date, parts, cultures and region; not loaded", () => {
    const e = entry();
    assert.deepEqual([e.kind, e.show, e.variant, e.loaded, e.name], ["date", SHOW, "vojvodina", false, "ZZ entry"]);
    assert.deepEqual(T.factsOf(e), ENTRY_FACTS, "its facts are what the build wrote");
    assert.equal(T.holidayKind(e), "regional");
  });
  test("the loader loads its show's file for it, once for both; ready() for both; the show's code fills the entry, its facts stay its own", async () => {
    assert.equal(LOADER.ready(entry()), false);
    assert.equal(await T.loadShow(ENTRY), true);
    assert.equal(calls.length, 1);
    assert.match(calls[0], new RegExp(`${T.names.showFile}${SHOW}\\.js`), "the show's file");
    assert.equal(await T.loadShow(SHOW), true);
    assert.equal(calls.length, 1, "fetched once");
    assert.deepEqual([...LOADER.state.keys()].filter((k) => k === ENTRY), [], "no state of its own: the show's");
    const e = entry(), s = show();
    assert.ok(LOADER.ready(e) && LOADER.ready(s));
    assert.equal(e.play, s.play);
    assert.equal(e.art, s.art);
    assert.deepEqual(e.selftest, s.selftest);
    assert.equal(e.internals, s.internals);
    assert.deepEqual(T.factsOf(e), ENTRY_FACTS, "its facts are untouched");
    assert.equal(e.arts, undefined, "the painted art is the show's");
    assert.equal(e.caps({ family: "snow" }), false, "snow caps as the show's");
  });
  test("a show whose file failed keeps its entries off too", async () => {
    LOADER.importer = async () => { throw new SyntaxError("broken"); };
    assert.equal(await T.loadShow(ENTRY), false);
    assert.equal(LOADER.state.get(SHOW).off, "broken");
    assert.equal(LOADER.ready(entry()), false);
  });
  test("its beats and ctx: season is the entry's id, show the show's, entry and variant the entry's", () => {
    const b = T.CALENDAR.beatOn(entry(), DAY.num(2027, 9, 7));
    assert.deepEqual([b.id, b.show, b.entry, b.variant, b.part, b.phases], [ENTRY, SHOW, ENTRY, "vojvodina", "lead", ["dusk", "night"]], "its own parts");
    const ctx = T.beatCtx(at("2027-09-07"), b);
    assert.deepEqual([ctx.season, ctx.show, ctx.entry, ctx.variant], [ENTRY, SHOW, ENTRY, "vojvodina"]);
    const own = T.beatCtx(at("2027-09-09"), T.CALENDAR.beatOn(show(), DAY.num(2027, 9, 9)));
    assert.deepEqual([own.season, own.show, own.entry, own.variant], [SHOW, SHOW, null, null]);
  });
  test("chosen on its own: its calendar's groups, its own switch in shows.holidays, independent of its show's", () => {
    const e = entry(), s = show();
    assert.equal(T.seasonOn(e, {}), false, "Serbia not followed");
    assert.equal(T.seasonOn(e, { shows: { cultures: ["serbia"] } }), true);
    assert.equal(T.seasonOn(e, { shows: { cultures: ["serbia/national"] } }), false, "a regional holiday");
    assert.equal(T.seasonOn(s, { shows: { cultures: ["serbia"] } }), false, "its show is Romania's");
    const cfg = T.showsSet({ shows: { cultures: ["romania", "serbia"] } }, { [SHOW]: false });
    assert.deepEqual([T.seasonOn(s, cfg), T.seasonOn(e, cfg)], [false, true], "the show off, the entry on");
    assert.deepEqual(T.showsSet({ shows: { cultures: ["romania"] } }, { [ENTRY]: true }).shows.holidays, { [ENTRY]: true });
  });
  test("an entry and its show due on one day follow the overlap rule: they take turns on a shared main day; the better part wins", () => {
    const due = T.resolveAll(DAY.num(2027, 9, 9), [show(), entry()]);
    assert.deepEqual(due.map((b) => [b.id, b.part]), [[ENTRY, "day"], [SHOW, "day"]], "both main days: they take turns");
    const lead = T.resolveAll(DAY.num(2027, 9, 8), [show(), entry()]);
    assert.deepEqual(lead.map((b) => b.id), [ENTRY, SHOW], "two lead-ups as near: turns");
    const after = T.resolveAll(DAY.num(2027, 9, 10), [show(), entry()]);
    assert.deepEqual(after.map((b) => [b.id, b.part]), [[SHOW, "after"]], "the entry has no afterglow");
    const [d] = T.CALENDAR.agenda(DAY.num(2027, 9, 9), 1, [show(), entry()]);
    assert.deepEqual(d.shows.map((x) => x.id), [ENTRY, SHOW]);
  });
  test("the scheduler and the previews take its id: seasonFor, seasonal_preview, sf_preview, playSeasonal", async () => {
    const forced = T.seasonFor(card({ seasonal_preview: `${ENTRY}:lead:1` }));
    assert.deepEqual([forced.id, forced.show, forced.part, forced.dayIndex], [ENTRY, SHOW, "lead", 1]);
    const p = T.parseUrlPreview("", `#sf_preview=${ENTRY}:day,sunny,dusk`);
    assert.equal(p.season, `${ENTRY}:day`);
    T.TURN.at = ENTRY;
    const due = T.seasonFor(at("2027-09-09"));
    assert.deepEqual([due.id, due.turns], [ENTRY, [ENTRY, SHOW]]);
    assert.equal(T.dueOwn(at("2027-09-09"), ENTRY).id, ENTRY);
    // the window plays the show's code with the entry's beat
    await T.loadShow(ENTRY);
    const b = T.seasonFor(card({ seasonal_preview: `${ENTRY}:day` }));
    await b.season.play(null, T.beatCtx(card({}), b));
    assert.deepEqual([played[0].season, played[0].show, played[0].variant], [ENTRY, SHOW, "vojvodina"]);
  });
  test("the loader's look ahead loads the show for a due entry; release keeps the show's art while an entry of it is current", async () => {
    await T.loadShow(SHOW);
    const released = [];
    Object.defineProperty(show(), "arts", { value: [{ release: () => released.push(SHOW) }], configurable: true });
    LOADER.release(new Set([ENTRY]));
    assert.deepEqual(released, []);
    LOADER.release(new Set());
    assert.deepEqual(released, [SHOW]);
  });
  test("the today card lists it under its own name, with its beat", async () => {
    const { pure: P } = await T.TODAY.load();
    const w = P.whatsOn(DAY.num(2027, 9, 9), { shows: { holidays: { [SHOW]: true, [ENTRY]: true } } }, { phase: "dusk" }, [show(), entry()]);
    assert.deepEqual(w.shows.map((s) => [s.id, s.name, s.part]), [[ENTRY, "ZZ entry", "day"], [SHOW, "ZZ show", "day"]]);
  });
  test("makeSeason: an entry names another dated show; a variant only on an entry", () => {
    const base = { id: "zz-x", date: DATE.fixed(1, 1), play: async () => {} };
    assert.throws(() => T.makeSeason({ ...base, show: "zz-x" }), /an entry is a dated holiday that names another show/);
    assert.throws(() => T.makeSeason({ id: "zz-x", weather: { family: "snow" }, show: "snowman" }), /an entry is a dated holiday/);
    assert.throws(() => T.makeSeason({ ...base, variant: "a" }), /variant: a text, on an entry only/);
  });
});

describe("the build: entries/<id>.json", () => {
  const FACTS = [
    { id: "test-hello", name: "Test hello", date: ["fixed", 6, 15, 6, 15], parts: { lead: { days: 1 }, day: {}, after: { days: 1 } }, defaultOn: true, snowCaps: false, region: ["nationwide"], since: "0.2.7" },
    { id: "snowman", name: "Snowman", weather: { family: ["snow"] }, parts: { lead: { days: 0 }, day: {}, after: { days: 0 } }, defaultOn: true, snowCaps: true, since: "0.1.0" },
  ];
  const E = { id: "zz-again-rs", show: "test-hello", name: "Again", cultures: ["serbia"], region: "nationwide", date: ["fixed", 7, 7], since: "0.3.0" };
  const one = (data, id = data && data.id) => entryFacts([{ file: path.join(ROOT, "src", "entries", `${id}.json`), id, data }], FACTS);
  test("its facts: its own, the show's parts when it gives none, the show's snow caps; aka for the search", () => {
    const [f] = one({ ...E, aka: ["Opet"], variant: "again" });
    assert.deepEqual(f, { id: "zz-again-rs", name: "Again", date: ["fixed", 7, 7, 7, 7], cultures: ["serbia"], parts: FACTS[0].parts, defaultOn: true, snowCaps: false, region: ["nationwide"], since: "0.3.0", show: "test-hello", variant: "again" });
    assert.deepEqual(one({ ...E, aka: ["Opet"] }).aka, { "zz-again-rs": ["Opet"] });
    assert.deepEqual(one({ ...E, parts: { lead: 0, after: 3 } })[0].parts, { lead: { days: 0 }, day: {}, after: { days: 3 } });
    assert.deepEqual(one({ ...E, date: ["islamic", 10, 1, 3, { 2027: "2027-03-09" }] })[0].date, ["islamic", 10, 1, 3, { 2027: "2027-03-09" }]);
  });
  test("refused: a wrong id, an id taken (a show's, an old id, another entry's), an unknown or everyday show, a rule that is code, bad fields", () => {
    const no = (data, re, id) => assert.throws(() => one(data, id), re);
    no({ ...E, id: "other" }, /id is "other", the file is zz-again-rs/, "zz-again-rs");
    no({ ...E, id: "Bad_id" }, /the id: lower-case/);
    no({ ...E, id: "test-hello" }, /is a show's/);
    no({ ...E, id: "christmas" }, /old id of craciun-ro/);
    assert.throws(() => entryFacts([{ file: "a/x.json", id: E.id, data: E }, { file: "b/x.json", id: E.id, data: E }], FACTS), /two entries named/);
    no({ ...E, show: "nope" }, /not a show of this build/);
    no({ ...E, show: "snowman" }, /everyday show/);
    no({ ...E, date: ["custom", "x"] }, /a rule of DATE as data/);
    no({ ...E, date: ["sometime"] }, /a rule of DATE as data/);
    no({ ...E, date: "7.7" }, /a rule of DATE as data/);
    no({ ...E, date: ["toString"] }, /a rule of DATE as data/);
    no({ ...E, date: ["hasOwnProperty", "fixed"] }, /a rule of DATE as data/);
    // the rule is made and asked for a few years: whole days, or the build fails
    no({ ...E, date: ["fixed", 7] }, /date: \["fixed",7\] gives no whole days in 2024: check its arguments against DATE\.fixed/);
    no({ ...E, date: ["nthWeekday", 6] }, /gives no whole days/);
    no({ ...E, date: ["weekdaysBefore", 1, 7, 0, 2] }, /date: DATE\.weekdaysBefore: nths: a list of whole numbers from 1/);
    assert.equal(one({ ...E, date: ["weekdaysBefore", 1, 7, 0, [3, 2, 1]] })[0].date[0], "weekdaysBefore");
    no({ ...E, play: 1 }, /unknown key play/);
    no({ ...E, variant: "Two words" }, /variant: a short word/);
    no({ ...E, cultures: [] }, /cultures/);
    no({ ...E, cultures: ["atlantis"] }, /cultures: unknown calendar "atlantis" \(romania, .*CULTURES in core\/80-seasons\.js\)/);
    no({ ...E, cultures: ["toString"] }, /unknown calendar "toString"/);
    no({ ...E, region: undefined }, /region/);
    no({ ...E, region: ["nationwide", "Banat"] }, /stands alone/);
    no({ ...E, since: "0.3" }, /since/);
    no({ ...E, aka: ["Again"] }, /the show's own name/);
    no({ ...E, name: "" }, /name: plain text/);
    no({ ...E, parts: { lead: { phases: ["noon"] } } }, /phases/);
    no({ ...E, defaultOn: false }, /unknown key defaultOn/);
  });
  test("its about file is checked like a show's: aboutProblems takes an entry's id", () => {
    const data = { id: E.id, summary: "x".repeat(130), days: [{ match: { part: "day", which: [1, 2] }, phases: { all: "a" } }], scenes: { a: "y".repeat(90) } };
    assert.deepEqual(aboutProblems(data, E.id, ["test-hello", E.id]), []);
    assert.match(aboutProblems({ ...data, days: [{ match: { which: "x" }, phases: { all: "a" } }] }, E.id, [E.id]).join(), /match\.which/);
    assert.match(aboutProblems(data, E.id, ["test-hello"]).join(), /is not a show of this build \(src\/seasons\/zz-again-rs\.js\) nor an entry/);
  });
  test("the fixture entry is read", () => {
    assert.deepEqual(entryFiles([FIXTURE_ENTRIES]).map((e) => e.id), ["test-sundays-rs"]);
  });
  test("the fixtures build carries the fixture entry: in its calendar's file after the shows, its aka in the editor's search, and it plays test-hello's code", () => {
    const dir = path.dirname(BUILDS.fixtures), serbia = fs.readFileSync(path.join(dir, `${T.names.calendarFile}serbia.js`), "utf8");
    assert.doesNotMatch(fs.readFileSync(BUILDS.fixtures, "utf8"), /"id":"test-sundays-rs"/, "not in the core: its calendar's file has it");
    assert.match(serbia, /\{"id":"test-sundays-rs","name":"Test Sundays","date":\["weekdaysBefore",7,7,0,\[2,1\],1\],"cultures":\["serbia"\],.*"show":"test-hello","variant":"sundays"\}/);
    assert.equal(fs.existsSync(path.join(dir, `${T.names.showFile}test-sundays-rs.js`)), false, "no show file of its own");
    assert.match(fs.readFileSync(path.join(dir, "skyfolk-editor.js"), "utf8"), /"test-sundays-rs":\["Test nedelje"\]/);
    const r = spawnSync(process.execPath, ["--input-type=module", "-e", `
      const { T } = await import(${JSON.stringify(pathToFileURL(path.join(ROOT, "tests/unit/env.mjs")).href)});
      const e = T.season("test-sundays-rs"), s = T.season("test-hello"), c = new T.SkyfolkCard();
      c.setConfig({ entity: "weather.test", seasonal_preview: "test-sundays-rs", preview: { date: "2027-06-27" } });
      const b = T.seasonFor(c);
      const ids = T.SEASONS.map((x) => x.id), shows = T.SEASONS.filter((x) => !x.show).map((x) => x.id);
      console.log(JSON.stringify({ loaded: e.loaded, same: e.play === s.play, afterTheShows: shows.length > 0 && !shows.includes("test-sundays-rs") && ids.indexOf("test-sundays-rs") > ids.lastIndexOf(shows[shows.length - 1]), beat: [b.id, b.show, b.variant, b.which, T.DAY.iso(b.start)] }));`], { env: { ...process.env, SF_MODULE: BUILDS.fixtures, SF_PREBUILT: "1" }, encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(JSON.parse(r.stdout.trim().split("\n").pop()), { loaded: true, same: true, afterTheShows: true, beat: ["test-sundays-rs", "test-hello", "sundays", 2, "2027-06-27"] });
  });
});
