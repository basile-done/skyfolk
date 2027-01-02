// Calendar files (core/85-loader.js, CALENDARS; docs/DECISIONS.md, "Show
// files"): which files a card's config needs, where they are looked for, a
// holiday shared by two calendars known once, a file that is missing or of
// another version. The core starts here with only its own facts (the
// everyday shows'): no calendar file is loaded before the tests
// (SF_NO_CALENDARS=1) and no show file (SF_LAZY=1). The files are the test
// build's own, next to the module; the importer is wrapped to see what is
// asked for, or replaced to fail. Each test starts from that state (fresh):
// none depends on another's files.
import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

process.env.SF_NO_CALENDARS = "1";
process.env.SF_LAZY = "1";
const { T, card, setHome } = await import("./env.mjs");
const { LOADER, CALENDARS, SEASONS, calendarUrl, calendarsOf, unknownIds, DAY } = T;
const WANT = T.VERSION + T.names.stamp;
const realImporter = LOADER.importer;
const known = (id) => SEASONS.some((s) => s.id === id);
const count = (id) => SEASONS.filter((s) => s.id === id).length;
const file = (url) => /([^/]+\.js)/.exec(new URL(url).pathname)[1];
// Back to the core's own facts: no calendar file in, none tried.
const CORE_IDS = T.SHOW_FACTS.map((f) => f.id);
function fresh() {
  for (let i = SEASONS.length - 1; i >= 0; i--) if (!CORE_IDS.includes(SEASONS[i].id)) SEASONS.splice(i, 1);
  CALENDARS.facts.clear();
  for (const k of [...LOADER.state.keys()]) if (k.startsWith("calendar:")) LOADER.state.delete(k);
}
// France's real facts (the test build's file), for broken copies of it.
const FR = (await realImporter(calendarUrl(LOADER.base, "france"))).default;
// A file the importer hands back instead of the real one.
const fake = (m) => { LOADER.importer = async (url) => { calls.push(file(url)); return m; }; };

let calls, warns, realWarn;
beforeEach(() => {
  fresh();
  calls = []; warns = [];
  realWarn = console.warn;
  console.warn = (...a) => warns.push(a.join(" "));
  LOADER.importer = (url) => { calls.push(file(url)); return realImporter(url); };
  LOADER.told.clear();
  setHome("RO");
});
afterEach(() => {
  LOADER.importer = realImporter;
  console.warn = realWarn;
  setHome("RO");
});

describe("calendar file address", () => {
  test("next to the card, its query string kept, the hash dropped; a retry adds sf_retry", () => {
    assert.equal(calendarUrl("http://ha:8123/local/community/skyfolk/skyfolk.js?hacstag=12#x", "romania"), "http://ha:8123/local/community/skyfolk/skyfolk-calendar-romania.js?hacstag=12");
    assert.equal(calendarUrl("http://ha/local/skyfolk.js?v=3", "usa", 2), "http://ha/local/skyfolk-calendar-usa.js?v=3&sf_retry=2");
    assert.equal(calendarUrl("http://ha/local/skyfolk.js", "serbia", 1), "http://ha/local/skyfolk-calendar-serbia.js?sf_retry=1");
  });
});

describe("which calendar files a card needs", () => {
  test("the calendars it follows: shows.cultures (either half counts), else the home's calendar, in CULTURES' order; unknown ones none", () => {
    assert.deepEqual(calendarsOf({}), ["romania"], "the home's (RO)");
    setHome("US");
    assert.deepEqual(calendarsOf({}), ["usa"]);
    setHome("CD");
    assert.deepEqual(calendarsOf({}), [], "a home Skyfolk has no calendar for: none");
    assert.deepEqual(calendarsOf({ shows: { cultures: ["netherlands", "germany/regional", "elsewhere"] } }), ["germany", "netherlands"]);
    assert.deepEqual(calendarsOf({ shows: { cultures: [] } }), []);
    assert.deepEqual(calendarsOf({ shows: { holidays: { "paste-ro": false } } }), ["romania"], "a card written under 0.3.0 follows Romania");
  });
  test("the shows it names that no loaded file knows: hand ticks, old seasons: entries, seasonal_preview and the picks given", () => {
    assert.deepEqual(unknownIds({}), []);
    assert.deepEqual(unknownIds({ shows: { holidays: { "noel-fr": true, "paste-ro": false } } }), ["noel-fr"], "an untick needs no file");
    assert.deepEqual(unknownIds({ seasons: { christmas: true, sanziene: false } }), ["craciun-ro"], "an old id names its new show");
    assert.deepEqual(unknownIds({ seasonal_preview: "bozic-rs:lead:1" }, ["kerst-nl:day", null, "snowman"]), ["bozic-rs", "kerst-nl"], "an everyday show is the core's own");
  });
  test("nothing for seasonal: false, nor for a card that may not request files", () => {
    assert.equal(CALENDARS.forCfg({ seasonal: false, shows: { cultures: ["usa"] } }), null);
    assert.equal(CALENDARS.card(card({ seasonal: false })), null);
    assert.deepEqual(calls, []);
  });
});

describe("loading the calendar files", () => {
  test("at first the core knows only the everyday shows", () => {
    assert.ok(known("snowman") && known("fireflies"));
    assert.ok(SEASONS.every((s) => s.kind === "weather"), SEASONS.map((s) => s.id).join(", "));
  });
  test("a missing file: one console line, its holidays do not play, the everyday shows do; it is tried again only after a gap", async () => {
    LOADER.importer = (url) => { calls.push(file(url)); return Promise.reject(new TypeError("Failed to fetch")); };
    const now = Date.now(), p = CALENDARS.need(["serbia"], now);
    assert.ok(p, "a Promise while it loads");
    await p;
    assert.deepEqual(calls, ["skyfolk-calendar-serbia.js"]);
    assert.equal(warns.length, 1);
    assert.match(warns[0], /could not load skyfolk-calendar-serbia\.js \(next to the card\); its holidays are skipped/);
    assert.equal(CALENDARS.done("serbia"), false);
    assert.equal(known("bozic-rs"), false);
    // a card following Serbia on Christmas (7 January): no holiday, the snowman and the other snow shows
    const c = card({ shows: { cultures: ["serbia"] }, preview: { date: "2027-01-07" } });
    c._sc = { condition: "snowy", band: "freezing", phase: "afternoon" };
    const due = T.dueBeats(c);
    assert.ok(due.some((b) => b.id === "snowman") && due.every((b) => b.kind === "weather"), due.map((b) => b.id).join(" "));
    assert.equal(CALENDARS.need(["serbia"], now + 1000), null, "within the gap: not asked again");
    assert.equal(calls.length, 1);
    await CALENDARS.need(["serbia"], now + LOADER.RETRY[0] + 1);
    assert.deepEqual(calls, ["skyfolk-calendar-serbia.js", "skyfolk-calendar-serbia.js"], "after the gap, again");
    assert.equal(warns.length, 1, "said once");
    assert.deepEqual(CALENDARS.missing(), ["serbia"], "the editor says so");
  });
  test("a file of another version is refused for the page, with its own console line (of holidays, not shows)", async () => {
    fake({ version: "0.0.1", calendar: "france", default: [] });
    await CALENDARS.need(["france"]);
    assert.equal(CALENDARS.done("france"), true, "off: refused for good");
    assert.equal(known("noel-fr"), false);
    assert.equal(warns.length, 1);
    assert.match(warns[0], /skyfolk-calendar-france\.js is from version 0\.0\.1, this card is .*: its holidays stay off until the page is reloaded/);
    assert.doesNotMatch(warns[0], /shows from other versions/);
    assert.equal(CALENDARS.need(["france"]), null);
    assert.deepEqual(CALENDARS.missing(), ["france"]);
    // another file of another version: its own line too
    fake({ version: "0.0.1", calendar: "usa", default: [] });
    await CALENDARS.need(["usa"]);
    assert.equal(warns.length, 2);
    assert.match(warns[1], /skyfolk-calendar-usa\.js is from version 0\.0\.1/);
  });
  for (const [what, m, why] of [
    ["the file of another calendar", { version: WANT, calendar: "usa", default: [] }, /it is the file of usa/],
    ["facts that are not a list", { version: WANT, calendar: "france", default: { id: "noel-fr" } }, /not a list/],
    ["a fact without an id, after good ones", { version: WANT, calendar: "france", default: [...FR, { kind: "date" }] }, /without an id/],
    ["a fact that cannot be read, after good ones", { version: WANT, calendar: "france", default: [...FR, { ...FR[0], id: "bad-fr", date: ["no-such-rule"] }] }, /./],
  ]) test(`a broken calendar file (${what}): refused, one console line, nothing of it added`, async () => {
    const n = SEASONS.length;
    fake(m);
    await CALENDARS.need(["france"]);
    assert.equal(LOADER.st("calendar:france").off, "broken");
    assert.equal(SEASONS.length, n, "SEASONS untouched (all or nothing)");
    assert.equal(known("noel-fr"), false);
    assert.equal(warns.length, 1, warns.join("\n"));
    assert.match(warns[0], /skyfolk-calendar-france\.js is not a valid calendar file \(/);
    assert.match(warns[0], why);
    await CALENDARS.need(["france"]);
    assert.equal(warns.length, 1, "said once");
  });
  test("a calendar file that is not valid code (a SyntaxError on import): refused, one console line", async () => {
    LOADER.importer = (url) => { calls.push(file(url)); return Promise.reject(new SyntaxError("Unexpected token")); };
    await CALENDARS.need(["portugal"]);
    assert.equal(LOADER.st("calendar:portugal").off, "broken");
    assert.equal(warns.length, 1);
    assert.match(warns[0], /skyfolk-calendar-portugal\.js is not a valid calendar file \(not valid code\)/);
  });
  test("a card following Germany loads Germany's file only; the entry's show from another calendar comes with it", async () => {
    const gen = CALENDARS.gen;
    await CALENDARS.forCfg({ shows: { cultures: ["germany"] } });
    assert.deepEqual(calls, ["skyfolk-calendar-germany.js"]);
    assert.ok(known("weihnachten-de") && known("martinstag-de") && known("eisheilige-de"));
    assert.ok(known("ijsheiligen-nl"), "Eisheilige plays IJsheiligen's code: its show is known");
    assert.equal(known("kerst-nl"), false, "no other Dutch holiday");
    assert.equal(CALENDARS.gen, gen + 1, "the page is told (calendarsArrived)");
    assert.equal(CALENDARS.forCfg({ shows: { cultures: ["germany"] } }), null, "once per page");
    assert.equal(calls.length, 1);
    // the entry's show is known but not switched on for a card following Germany only
    const cfg = { shows: { cultures: ["germany"] } };
    assert.equal(T.seasonOn(T.season("ijsheiligen-nl"), cfg), false);
    assert.equal(T.seasonOn(T.season("eisheilige-de"), cfg), true);
  });
  for (const first of ["germany", "netherlands"]) test(`a holiday in two calendars (Martinstag: Germany and the Netherlands) is known once and plays once (${first}'s file first)`, async () => {
    await CALENDARS.forCfg({ shows: { cultures: [first] } });
    const before = T.season("martinstag-de");
    assert.ok(before);
    await CALENDARS.forCfg({ shows: { cultures: ["germany", "netherlands"] } });
    assert.deepEqual(calls, [`skyfolk-calendar-${first}.js`, `skyfolk-calendar-${first === "germany" ? "netherlands" : "germany"}.js`]);
    assert.equal(count("martinstag-de"), 1);
    assert.equal(count("ijsheiligen-nl"), 1);
    assert.equal(T.season("martinstag-de"), before, "the same season object");
    // Martensmann (regional, 9 to 11 November) is switched off: only Martinstag is due.
    const c = card({ shows: { cultures: ["germany", "netherlands"], holidays: { "martensmann-de": false } }, preview: { date: "2027-11-11" } });
    c._sc = { condition: "cloudy", band: "cool", phase: "dusk" };
    assert.deepEqual(T.dueBeats(c).map((b) => b.id), ["martinstag-de"]);
  });
  test("a show named outside the followed calendars loads every file, then plays from its facts", async () => {
    const cfg = { shows: { cultures: ["germany"], holidays: { "noel-fr": true } } };
    assert.deepEqual(unknownIds(cfg), ["noel-fr"]);
    await CALENDARS.forCfg(cfg);
    assert.deepEqual(calls[0], "skyfolk-calendar-germany.js", "the followed calendar first");
    assert.deepEqual([...calls].sort(), Object.keys(T.CULTURES).map((c) => `skyfolk-calendar-${c}.js`).sort(), "then every other, once each");
    assert.ok(CALENDARS.complete());
    assert.deepEqual(unknownIds(cfg), []);
    assert.equal(T.seasonOn(T.season("noel-fr"), cfg), true);
    assert.equal(CALENDARS.forCfg({ shows: { holidays: { "no-such-show": true } } }), null, "an id no file knows: nothing more to ask");
  });
  test("SEASONS keeps one order whatever order the files came in: the shows by id, then the entries by id", async () => {
    await CALENDARS.need(["usa", "serbia"]);
    await CALENDARS.need(["germany", "romania", "netherlands", "portugal", "france", "uk", "sweden", "mexico"]);
    const order1 = SEASONS.map((s) => s.id);
    fresh();
    await CALENDARS.need([...Object.keys(T.CULTURES)].reverse());
    assert.deepEqual(SEASONS.map((s) => s.id), order1, "another order of arrival, the same list");
    const ids = SEASONS.map((s) => s.id), shows = SEASONS.filter((s) => !s.show).map((s) => s.id), entries = SEASONS.filter((s) => s.show).map((s) => s.id);
    assert.deepEqual(ids, [...shows, ...entries]);
    assert.deepEqual(shows, [...shows].sort());
    assert.deepEqual(entries, [...entries].sort());
    assert.equal(new Set(ids).size, ids.length, "each show once");
    assert.ok(SEASONS.every((s) => s.loaded === false), "facts only: no show file was loaded");
  });
  test("once every file is in, every show's facts are known, and each is a calendar's or the core's", async () => {
    await CALENDARS.all();
    assert.ok(CALENDARS.complete());
    assert.deepEqual(CALENDARS.missing(), []);
    for (const s of SEASONS) if (s.kind === "date") assert.ok(s.cultures.some((c) => CALENDARS.facts.get(c).some((f) => f.id === s.id)), s.id);
    assert.equal(T.season("craciun-ro").date.label, T.fromFacts(T.factsOf(T.season("craciun-ro"))).date.label);
    assert.ok(DAY.of(new Date()) > 0);
  });
});
