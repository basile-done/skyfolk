// Show files (docs/DECISIONS.md, "Show files"; core/85-loader.js): the card
// loads each show's file next to itself only when the show is due. The mock
// runs with lazy=1 (it does not preload the show files), and every test
// records the show files the page requests:
//   - a holiday date requests that show's file only, once, and plays it;
//   - a date without a show (snowman off) requests nothing;
//   - an everyday show (the snowman) is loaded once after start and plays
//     when its weather comes;
//   - an open page over solar midnight: the newly due show is loaded and
//     plays; at the end of a window the show due after the next (solar)
//     midnight is preloaded;
//   - a missing file: the sky stays, one console line, a retry later with
//     sf_retry=1; a file of another version: refused, one console line,
//     never requested again; a show that crashes while it plays: stopped,
//     one console line, not started again, the sky stays;
//   - nothing with reduced motion or seasonal: false;
//   - a forced show (sf_preview, playSeasonal(id)) and the live self-test
//     load the show they name;
//   - shows that take turns (8 March): both files requested once before the
//     first window; with one of them missing the other plays whole windows;
//   - helper files (docs/DECISIONS.md, "Helper files"): a show's helper file
//     is requested once, after its show file and next to the card, and the
//     show plays; with the helper file missing the show does not play, the
//     sky stays and one console line names the helper file.
// Playwright's fake clock runs through the looks and pauses.
import { describe, before } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { harness } from "./lib/browser.mjs";
import { SOON, until, only } from "./lib/helpers.mjs";
import { TEST_BUILD } from "../../dev/build.mjs";

// Two more install folders on the test server: one where no show file
// exists (every show file is a 404), one whose Christmas file is from
// another version. Each has the calendar files (the holidays' facts:
// calendar-files.test.mjs tests them missing).
const OLD_SHOW = path.join(TEST_BUILD, "oldver", "skyfolk-show-craciun-ro.js");
const CALENDAR_FILES = (dir) => Object.fromEntries(["france", "germany", "mexico", "netherlands", "portugal", "romania", "serbia", "sweden", "uk", "usa"].map((c) => [`/${dir}/skyfolk-calendar-${c}.js`, path.join(TEST_BUILD, `skyfolk-calendar-${c}.js`)]));
const h = harness({
  aliases: {
    ...CALENDAR_FILES("__missing"), ...CALENDAR_FILES("__oldver"), ...CALENDAR_FILES("__nomartisor"), ...CALENDAR_FILES("__nohelpers"),
    "/__missing/skyfolk.js": path.join(TEST_BUILD, "skyfolk.js"),
    "/__oldver/skyfolk.js": path.join(TEST_BUILD, "skyfolk.js"),
    "/__oldver/skyfolk-show-craciun-ro.js": OLD_SHOW,
    // an install whose Mărțișor file is missing (8 Martie's is there)
    "/__nomartisor/skyfolk.js": path.join(TEST_BUILD, "skyfolk.js"),
    "/__nomartisor/skyfolk-show-opt-martie-ro.js": path.join(TEST_BUILD, "skyfolk-show-opt-martie-ro.js"),
    // an install whose helper files are missing (Moș Nicolae's show file is there)
    "/__nohelpers/skyfolk.js": path.join(TEST_BUILD, "skyfolk.js"),
    "/__nohelpers/skyfolk-show-mos-nicolae-ro.js": path.join(TEST_BUILD, "skyfolk-show-mos-nicolae-ro.js"),
  },
});
before(() => { // after the harness has built tests/.build/
  const src = fs.readFileSync(path.join(TEST_BUILD, "skyfolk-show-craciun-ro.js"), "utf8");
  const old = src.replace(/export const version = "[^"]*"/, 'export const version = "0.0.0"');
  assert.notEqual(old, src, "the show file states its version");
  fs.mkdirSync(path.dirname(OLD_SHOW), { recursive: true });
  fs.writeFileSync(OLD_SHOW, old);
});

const CLOUDY = { state: "cloudy", attributes: { temperature: 3 } };
const SHOW_FILE = /skyfolk-show-([a-z0-9-]+)\.js/;
const HELPER_FILE = /skyfolk-helpers-([a-z0-9-]+)\.js/;
const MIN = 60000;
// Every request and console message of the page, from before it loads.
const record = (p) => {
  p.reqs = [];
  p.cons = [];
  p.on("request", (r) => p.reqs.push(r.url()));
  p.on("console", (m) => p.cons.push({ type: m.type(), text: m.text() }));
};
const base = (o = {}) => ({ mode: "window", wx: CLOUDY, ...o, query: { lazy: "1", ...(o.query || {}) }, onPage: record });
// The show files requested so far: [{ id, url }], in order.
const shows = (p) => p.reqs.map((u) => ({ m: SHOW_FILE.exec(u), url: u })).filter((x) => x.m).map((x) => ({ id: x.m[1], url: x.url }));
const ids = (p) => shows(p).map((x) => x.id);
// Every file of the card's folder requested so far, in order: "show:<id>" or "helpers:<family>".
const files = (p) => p.reqs.flatMap((u) => { const s = SHOW_FILE.exec(u), f = HELPER_FILE.exec(u); return s ? [`show:${s[1]}`] : f ? [`helpers:${f[1]}`] : []; });
const run = (p) => p.evaluate(() => (sfTest.SHOW.run ? { id: sfTest.SHOW.run.pick.id, part: sfTest.SHOW.run.pick.part, stage: !!T.stage() } : null));
const skyStays = (p) => p.evaluate(() => { const l = document.getElementById(sfTest.ids.LAYER_ID); return !!(l && l.isConnected && l.dataset.key); });
// The browser's own console error for a 404 is expected, and the card's
// banner ("Skyfolk <version>", info); anything else is the card speaking.
const NOT_FOUND = /Failed to load resource: the server responded with a status of 404/;
const BANNER = /^Skyfolk \d/;
const cardLines = (p) => p.cons.filter((c) => !NOT_FOUND.test(c.text) && !(c.type === "info" && BANNER.test(c.text)));
const otherErrors = (p) => p.errs.filter((e) => !NOT_FOUND.test(e));

describe("show files: loaded when due", () => {
  h.test("a holiday date (25 Dec): only Christmas's file, once; the show starts; nothing else at the end of the window", async (p) => {
    assert.deepEqual(ids(p), [], "nothing before the first look");
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "day", stage: true });
    assert.deepEqual(ids(p), ["craciun-ro"]);
    assert.match(shows(p)[0].url, /\/tests\/\.build\/skyfolk-show-craciun-ro\.js\?v=test$/, "next to the card, with its query string");
    // through the end of the window (LOADER.ahead: Christmas again, already here)
    await p.clock.fastForward(65000);
    await until(p, () => !sfTest.SHOW.run, null, 30000);
    await p.clock.runFor(2000);
    assert.deepEqual(ids(p), ["craciun-ro"]);
  }, base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro") }));

  h.test("a date without a show, snowman off (28 Nov): no show file over several looks", async (p) => {
    await p.clock.runFor(2500);
    for (let i = 0; i < 4; i++) await p.clock.runFor(3 * MIN);
    assert.equal(await run(p), null);
    assert.deepEqual(ids(p), []);
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("craciun-ro") }));

  h.test("snowman on, cloudy: its file is loaded once after start; snow comes: it plays at a later look", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => sfTest.season("snowman").loaded);
    assert.deepEqual(ids(p), ["snowman"]);
    assert.equal(await run(p), null, "cloudy: no snowman");
    await p.evaluate(() => mock.setWeather("snowy", { temperature: -2 }));
    await p.clock.runFor(4 * MIN);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "snowman", part: "day", stage: true });
    assert.deepEqual(ids(p), ["snowman"], "not requested again");
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("snowman") }));
});

describe("show files: an open page", () => {
  h.test("solar midnight into Christmas's lead-up (20 → 21 Dec, at 00:40): nothing before; the file after it; the lead-up plays", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "20 Dec: nothing");
    assert.deepEqual(ids(p), [], "nothing requested on 20 Dec");
    await p.clock.runFor(30 * MIN); // past the clock's midnight (00:28:30), several looks
    assert.equal(await run(p), null, "still the night of 20 Dec");
    assert.deepEqual(ids(p), [], "nothing requested before solar midnight");
    await p.clock.runFor(16 * MIN); // past solar midnight and the next look
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead", stage: true });
    assert.deepEqual(ids(p), ["craciun-ro"]);
  }, base({ clock: "2026-12-20T23:58:30", cfg: only("craciun-ro"), query: { solar: "40" }, timeout: 180000 }));

  h.test("Ignat's window ends on 20 Dec: Christmas's file (due after midnight) is preloaded before midnight", async (p) => {
    const cal = await p.evaluate(() => {
      const on = sfTest.SEASONS.filter((s) => sfTest.seasonOn(s, wb._config));
      const at = (d) => { const b = sfTest.resolveAll(sfTest.DAY.of(new Date(2026, 11, d, 12)), on)[0]; return b ? `${b.id}:${b.part}` : null; };
      return { 20: at(20), 21: at(21) };
    });
    assert.deepEqual(cal, { 20: "ignat-ro:day", 21: "craciun-ro:lead" }, "the calendar this test relies on");
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.equal((await run(p)).id, "ignat-ro");
    assert.deepEqual(ids(p), ["ignat-ro"]);
    await p.clock.fastForward(65000);
    await until(p, () => !sfTest.SHOW.run, null, 30000);
    await until(p, () => sfTest.season("craciun-ro").loaded);
    assert.deepEqual(ids(p), ["ignat-ro", "craciun-ro"]);
    assert.equal(await p.evaluate(() => new Date().getDate()), 20, "still 20 Dec");
    assert.equal(await run(p), null, "Christmas does not play before its date");
  }, base({ clock: "2026-12-20T12:00:00", cfg: only("craciun-ro", "ignat-ro") }));
});

describe("show files: shows that take turns", () => {
  const MARCH8 = { clock: "2027-03-08T12:00:00", cfg: { ...only("martisor-ro", "opt-martie-ro"), breaks: true, play_minutes: 1 } };
  h.test("8 March: both files requested once before the first window; it plays one of them", async (p) => {
    assert.deepEqual(ids(p), [], "nothing before the first look");
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(ids(p).slice().sort(), ["martisor-ro", "opt-martie-ro"], "each once");
    const r = await run(p);
    assert.ok(["martisor-ro", "opt-martie-ro"].includes(r.id), r.id);
    assert.deepEqual(await p.evaluate(() => sfTest.SHOW.run.pick.turns), ["martisor-ro", "opt-martie-ro"]);
  }, base(MARCH8));

  h.test("8 March with Mărțișor's file missing: 8 Martie plays whole windows (several sequences), the sky stays, one console line", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(await run(p), { id: "opt-martie-ro", part: "day", stage: true });
    // count the sequences from now on: a window that ends after its first one fails here
    await p.evaluate(() => { const s = sfTest.season("opt-martie-ro"), f = s.play; window.__seqs = 0; window.__run = sfTest.SHOW.run; s.play = function (...a) { window.__seqs++; return f.apply(this, a); }; });
    // a sequence runs on real animation time; the sleep between sequences on the fake clock
    let seqs = 0;
    for (let i = 0; i < 150 && !seqs; i++) {
      await new Promise((r) => setTimeout(r, 500));
      await p.clock.runFor(1000);
      const st = await p.evaluate(() => ({ n: window.__seqs, same: sfTest.SHOW.run === window.__run && !!sfTest.SHOW.run }));
      if (st.n) { seqs = st.n; break; }
      assert.ok(st.same, `the window ended after one sequence (${i + 1} s)`);
    }
    assert.ok(seqs >= 1, "a second sequence in the same window");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === window.__run), true);
    assert.equal(await skyStays(p), true);
    assert.deepEqual(otherErrors(p), []);
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.match(lines[0].text, /could not load skyfolk-show-martisor-ro\.js/);
  }, { ...base({ ...MARCH8, cfg: { ...MARCH8.cfg, breaks: true, play_minutes: 5 }, query: { src: "/__nomartisor/skyfolk.js?v=test" } }), allowErrors: true, timeout: 180000 });
});

describe("helper files", () => {
  const NICOLAE = { clock: "2026-12-06T12:00:00", cfg: only("mos-nicolae-ro") };
  h.test("6 Dec: Moș Nicolae's file, then the helper file it names, each once and next to the card; the show plays", async (p) => {
    assert.deepEqual(files(p), [], "nothing before the first look");
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(await run(p), { id: "mos-nicolae-ro", part: "day", stage: true });
    assert.deepEqual(files(p), ["show:mos-nicolae-ro", "helpers:spots"]);
    assert.match(p.reqs.find((u) => HELPER_FILE.test(u)), /\/tests\/\.build\/skyfolk-helpers-spots\.js\?v=test$/, "next to the card, with its query string");
    assert.equal(await p.evaluate(() => typeof sfTest.TOOLKIT.cardSpots), "function");
    await p.clock.fastForward(65000);
    await until(p, () => !sfTest.SHOW.run, null, 30000);
    await p.clock.runFor(2000);
    assert.deepEqual(files(p), ["show:mos-nicolae-ro", "helpers:spots"], "not requested again");
    assert.deepEqual(otherErrors(p), []);
  }, base(NICOLAE));

  h.test("6 Dec with the helper file missing: no show, the sky stays, one console line naming the helper file", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => { const s = sfTest.LOADER.state.get("helpers:spots"); return !!(s && s.fails === 1 && !s.p); });
    assert.deepEqual(files(p), ["show:mos-nicolae-ro", "helpers:spots"]);
    assert.equal(await run(p), null, "no show");
    assert.equal(await p.evaluate(() => sfTest.season("mos-nicolae-ro").loaded), false);
    assert.equal(await skyStays(p), true);
    assert.deepEqual(otherErrors(p), []);
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.match(lines[0].text, /could not load skyfolk-helpers-spots\.js/);
  }, { ...base({ ...NICOLAE, query: { src: "/__nohelpers/skyfolk.js?v=test" } }), allowErrors: true });
});

describe("show files: failures keep the sky", () => {
  h.test("a missing file: skipped, the sky stays, one console line; tried again after the gap with sf_retry=1", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => { const s = sfTest.LOADER.state.get("craciun-ro"); return !!(s && s.fails === 1 && !s.p); });
    assert.deepEqual(ids(p), ["craciun-ro"]);
    assert.doesNotMatch(shows(p)[0].url, /sf_retry/);
    assert.equal(await run(p), null, "no show");
    assert.equal(await p.evaluate(() => !!T.stage()), false);
    assert.equal(await skyStays(p), true, "the sky layer is there");
    assert.deepEqual(otherErrors(p), [], "no page error");
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.equal(lines[0].type, "warning");
    assert.match(lines[0].text, /could not load skyfolk-show-craciun-ro\.js/);
    // the next look (3 min later) is past the 1 min gap
    await p.clock.runFor(3.5 * MIN);
    await until(p, () => sfTest.LOADER.state.get("craciun-ro").fails === 2);
    assert.deepEqual(ids(p), ["craciun-ro", "craciun-ro"]);
    assert.match(shows(p)[1].url, /\/__missing\/skyfolk-show-craciun-ro\.js\?v=test&sf_retry=1$/);
    assert.equal(cardLines(p).length, 1, "still one console line");
    assert.equal(await skyStays(p), true);
    assert.deepEqual(otherErrors(p), []);
  }, { ...base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro"), query: { src: "/__missing/skyfolk.js?v=test" } }), allowErrors: true });

  h.test("a file of another version: refused, the show does not play, one console line, not requested again", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => { const s = sfTest.LOADER.state.get("craciun-ro"); return !!(s && s.off === "version"); });
    assert.equal(await run(p), null, "no show");
    assert.equal(await p.evaluate(() => !!T.stage()), false);
    assert.equal(await skyStays(p), true);
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.equal(lines[0].type, "warning");
    assert.match(lines[0].text, /skyfolk-show-craciun-ro\.js is from version 0\.0\.0/);
    for (let i = 0; i < 3; i++) await p.clock.runFor(3 * MIN);
    assert.equal(await run(p), null);
    assert.deepEqual(ids(p), ["craciun-ro"], "requested once");
    assert.equal(cardLines(p).length, 1);
    assert.equal(await skyStays(p), true);
  }, base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro"), query: { src: "/__oldver/skyfolk.js?v=test" } }));

  h.test("a show that crashes while it plays: played once in ten minutes, one console line, the sky stays", async (p) => {
    await p.evaluate(async () => {
      await sfTest.LOADER.load("craciun-ro");
      window.__plays = 0;
      sfTest.season("craciun-ro").play = async () => { window.__plays++; throw new Error("boom"); };
    });
    for (let i = 0; i < 4; i++) await p.clock.runFor(2.5 * MIN);
    assert.equal(await p.evaluate(() => window.__plays), 1, "played once");
    assert.equal(await run(p), null, "no show");
    assert.equal(await p.evaluate(() => !!T.stage()), false, "nothing left on the page");
    assert.equal(await skyStays(p), true);
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.match(lines[0].text, /craciun-ro.*boom/);
    assert.deepEqual(otherErrors(p), []);
  }, base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro") }));
});

describe("show files: nothing requested", () => {
  h.test("reduced motion on 25 Dec: no show file", async (p) => {
    await p.clock.runFor(2500);
    for (let i = 0; i < 3; i++) await p.clock.runFor(3 * MIN);
    assert.equal(await run(p), null);
    assert.deepEqual(ids(p), []);
  }, base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro", "snowman"), reduced: true }));

  h.test("seasonal: false on 25 Dec: no show file", async (p) => {
    await p.clock.runFor(2500);
    for (let i = 0; i < 3; i++) await p.clock.runFor(3 * MIN);
    assert.equal(await run(p), null);
    assert.deepEqual(ids(p), []);
  }, base({ clock: "2026-12-25T12:00:00", cfg: { ...only("craciun-ro", "snowman"), seasonal: false } }));
});

describe("show files: a forced show loads its file", () => {
  h.test("#sf_preview=craciun-ro:day:1 on 28 Nov: Christmas's file is loaded and the show plays", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "day", stage: true });
    assert.deepEqual(ids(p), ["craciun-ro"]);
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("craciun-ro"), hash: "sf_preview=craciun-ro:day:1" }));

  h.test("playSeasonal(\"paste-ro\") on 28 Nov: Paște's file is loaded and the show plays", async (p) => {
    await p.clock.runFor(2500);
    assert.deepEqual(ids(p), [], "nothing due");
    await p.evaluate(() => { wb.playSeasonal("paste-ro"); });
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.equal((await run(p)).id, "paste-ro");
    assert.deepEqual(ids(p), ["paste-ro"]);
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("craciun-ro") }));

  h.test("live self-test of the snowman (snowman switched off): it loads the show file and says so", async (p) => {
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    const mod = rep.checks.find((c) => c.id === "module");
    assert.equal(mod.status, "PASS", mod.detail);
    assert.match(mod.detail, /show file of snowman loaded now/);
    assert.deepEqual(rep.checks.filter((c) => c.status === "FAIL").map((c) => `${c.id}: ${c.detail}`), [], "no check fails (caps and scroll SKIP: the snowman is off)");
    assert.deepEqual(ids(p), ["snowman"]);
  }, { ...base({ mode: "inner", wx: undefined, cfg: { ...only("craciun-ro"), preview: { date: "2026-07-01" } }, query: { sf_selftest: "1", sf_season: "snowman" } }), timeout: 180000 });
});

describe("show files: reduced motion, explicit requests", () => {
  h.test("reduced motion: playSeasonal(\"craciun-ro\") plays nothing and requests nothing", async (p) => {
    await p.clock.runFor(2500);
    assert.equal(await p.evaluate(() => wb.playSeasonal("craciun-ro:day:1")), false);
    await p.clock.runFor(MIN);
    assert.equal(await run(p), null);
    assert.deepEqual(ids(p), []);
  }, base({ clock: "2026-12-25T12:00:00", cfg: only("craciun-ro"), reduced: true }));

  h.test("reduced motion: the live self-test (no force) requests no show file", async (p) => {
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    assert.equal(rep.checks.find((c) => c.id === "module").status, "PASS");
    assert.deepEqual(ids(p), []);
  }, { ...base({ mode: "inner", wx: undefined, reduced: true, cfg: only("craciun-ro"), query: { sf_selftest: "1", sf_season: "craciun-ro" } }), timeout: 180000 });
});

describe("show files: snow caps and released art", () => {
  h.test("snow starts with the snowman's file not loaded: the caps come with the state update", async (p) => {
    await p.clock.runFor(500);
    assert.equal(await p.evaluate(() => !!T.capsEl()), false, "cloudy: no caps");
    assert.equal(await p.evaluate(() => sfTest.season("snowman").loaded), false);
    await p.evaluate(() => mock.setWeather("snowy", { temperature: -2 }));
    await until(p, () => !!T.capsEl(), null, SOON);
    assert.equal(await p.evaluate(() => sfTest.season("snowman").loaded), false, "the caps did not wait for the file");
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("craciun-ro", "snowman") }));

  h.test("a show whose painted art was released plays again, painted afresh", async (p) => {
    await p.evaluate(() => { wb.playSeasonal("craciun-ro:day:1"); });
    await until(p, () => !!(sfTest.SHOW.run && T.acts().length));
    await p.evaluate(() => sfTest.SHOW.stop());
    const painted = await p.evaluate(() => { sfTest.LOADER.release(new Set()); return sfTest.season("craciun-ro").arts.some((a) => a.painted()); });
    assert.equal(painted, false, "released");
    await p.evaluate(() => { wb.playSeasonal("craciun-ro:day:1"); });
    await until(p, () => !!(sfTest.SHOW.run && T.acts().length && T.acts()[0].querySelector("img").src.startsWith("data:image/png")));
    assert.ok(await p.evaluate(() => sfTest.season("craciun-ro").arts.some((a) => a.painted())));
    assert.deepEqual(otherErrors(p), []);
  }, base({ clock: "2026-11-28T12:00:00", cfg: only("craciun-ro") }));
});
