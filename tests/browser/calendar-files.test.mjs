// Calendar files (docs/DECISIONS.md, "Show files"; core/85-loader.js,
// CALENDARS): the core knows only the everyday shows; every holiday's facts
// are in its calendar's file next to the card, loaded once per page when
// needed. The mock runs with lazy=1 (it loads neither calendar nor show
// files itself), and every test records the files the page requests:
//   - start-up: the followed calendar's file only (the home's, RO), once,
//     before the first look; its holiday plays; snow caps come with it;
//   - two calendars sharing a holiday (Martinstag): both files, once each,
//     the holiday known and played once;
//   - a show named outside the followed calendars (playSeasonal, sf_preview):
//     every calendar file, then it plays;
//   - a missing calendar file: one console line, the sky stays, the
//     everyday shows still play, its holidays do not;
//   - the "what's on today" card: with reduced motion (the Skyfolk card
//     loads nothing) it loads the calendar it needs itself and names the
//     day's holiday;
//   - the visual editor: every calendar file once, and it lists every
//     calendar's holidays.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { harness } from "./lib/browser.mjs";
import { until, placeToday } from "./lib/helpers.mjs";
import { openEditorPage, editorReady } from "./lib/editor.mjs";
import { TEST_BUILD } from "../../dev/build.mjs";

// An install whose calendar files are all missing (its core, its editor,
// the snowman's file and Crăciun's are there).
const h = harness({
  aliases: {
    "/__nocal/skyfolk.js": path.join(TEST_BUILD, "skyfolk.js"),
    "/__nocal/skyfolk-show-snowman.js": path.join(TEST_BUILD, "skyfolk-show-snowman.js"),
    "/__nocal/skyfolk-show-craciun-ro.js": path.join(TEST_BUILD, "skyfolk-show-craciun-ro.js"),
    "/__nocal/skyfolk-editor.js": path.join(TEST_BUILD, "skyfolk-editor.js"),
  },
});

const CLOUDY = { state: "cloudy", attributes: { temperature: 3 } };
const SNOWY = { state: "snowy", attributes: { temperature: -2 } };
const CAL_FILE = /skyfolk-calendar-([a-z0-9-]+)\.js/, SHOW_FILE = /skyfolk-show-([a-z0-9-]+)\.js/;
const ALL = ["france", "germany", "netherlands", "portugal", "romania", "serbia", "usa"];
const record = (p) => {
  p.reqs = [];
  p.cons = [];
  p.on("request", (r) => p.reqs.push(r.url()));
  p.on("console", (m) => p.cons.push({ type: m.type(), text: m.text() }));
};
const base = (o = {}) => ({ mode: "window", wx: CLOUDY, ...o, query: { lazy: "1", ...(o.query || {}) }, onPage: record });
// The calendar and show files requested so far, in order: "calendar:<c>", "show:<id>".
const files = (p) => p.reqs.flatMap((u) => { const c = CAL_FILE.exec(u), s = SHOW_FILE.exec(u); return c ? [`calendar:${c[1]}`] : s ? [`show:${s[1]}`] : []; });
const calendars = (p) => files(p).filter((f) => f.startsWith("calendar:")).map((f) => f.slice(9));
const run = (p) => p.evaluate(() => (sfTest.SHOW.run ? { id: sfTest.SHOW.run.pick.id, part: sfTest.SHOW.run.pick.part } : null));
const NOT_FOUND = /Failed to load resource: the server responded with a status of 404/;
const BANNER = /^Skyfolk \d/;
const cardLines = (p) => p.cons.filter((c) => !NOT_FOUND.test(c.text) && !(c.type === "info" && BANNER.test(c.text)));

describe("calendar files: start-up", () => {
  h.test("25 Dec, a card following its home's calendar (RO): Romania's file once, before the first look; Crăciun plays; no other calendar", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    assert.deepEqual(files(p), ["calendar:romania"], "the calendar file first, before any show file");
    assert.match(p.reqs.find((u) => CAL_FILE.test(u)), /\/tests\/\.build\/skyfolk-calendar-romania\.js\?v=test$/, "next to the card, with its query string");
    assert.equal(await p.evaluate(() => !!sfTest.season("craciun-ro") && !sfTest.season("noel-fr")), true);
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "day" });
    await p.clock.fastForward(65000);
    await until(p, () => !sfTest.SHOW.run, null, 30000);
    await p.clock.runFor(2000);
    assert.deepEqual(calendars(p), ["romania"], "once per page, and no other");
  }, base({ clock: "2026-12-25T12:00:00", cfg: {} }));

  h.test("25 Dec in the snow: the holiday's snow caps come once its calendar file is in, before the first window", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    await p.clock.runFor(500);
    await until(p, () => !!sfTest.CAPS.deco);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null, "no window yet");
  }, base({ clock: "2026-12-25T12:00:00", wx: SNOWY, cfg: { shows: { everyday: { snowman: false } } } }));

  h.test("11 Nov, a card following Germany and the Netherlands: both files once; Martinstag, in both, is known and plays once", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("germany") && sfTest.CALENDARS.facts.has("netherlands"));
    assert.deepEqual(calendars(p).sort(), ["germany", "netherlands"]);
    assert.equal(await p.evaluate(() => sfTest.SEASONS.filter((s) => s.id === "martinstag-de").length), 1);
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "martinstag-de", part: "day" });
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.turns), undefined, "it does not take turns with itself");
    assert.deepEqual(files(p).filter((f) => f.startsWith("show:") && !/^show:(snowman|fireflies)$/.test(f)), ["show:martinstag-de"], "one holiday file (and the everyday shows')");
  }, base({ clock: "2026-11-11T12:00:00", cfg: { shows: { cultures: ["germany", "netherlands"] } } }));
});

describe("calendar files: a show of another calendar", () => {
  h.test("playSeasonal('noel-fr') on a card following Romania: every calendar file, once, then Noël plays", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    assert.deepEqual(calendars(p), ["romania"]);
    const played = p.evaluate(() => wb.playSeasonal("noel-fr"));
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(await run(p), { id: "noel-fr", part: "day" });
    assert.deepEqual(calendars(p).sort(), ALL, "each once");
    await p.evaluate(() => sfTest.SHOW.stop());
    await played;
  }, base({ clock: "2026-11-28T12:00:00", cfg: {} }));

  h.test("#sf_preview=kerst-nl:day on a card following Romania: the address waits for the calendar files, then Kerst plays", async (p) => {
    await until(p, () => sfTest.CALENDARS.complete());
    assert.deepEqual(calendars(p).sort(), ALL);
    assert.equal(await p.evaluate(() => sfTest.urlPreview() && sfTest.urlPreview().season), "kerst-nl:day");
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(await run(p), { id: "kerst-nl", part: "day" });
    assert.deepEqual(cardLines(p), [], "no 'sf_preview ignored' line");
  }, base({ clock: "2026-11-28T12:00:00", cfg: {}, hash: "sf_preview=kerst-nl:day,sunny,afternoon" }));
});

describe("calendar files: a missing file", () => {
  h.test("25 Dec, snowing, Romania's file missing: one console line, the sky stays, the snowman plays, Crăciun does not", async (p) => {
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);
    assert.deepEqual(await run(p), { id: "snowman", part: "day" });
    assert.equal(await p.evaluate(() => sfTest.season("craciun-ro")), null, "Romania's holidays are not known");
    assert.equal(await p.evaluate(() => { const l = document.getElementById(sfTest.ids.LAYER_ID); return !!(l && l.isConnected && l.dataset.key); }), true, "the sky stays");
    const lines = cardLines(p);
    assert.equal(lines.length, 1, `one console line: ${JSON.stringify(p.cons)}`);
    assert.match(lines[0].text, /could not load skyfolk-calendar-romania\.js \(next to the card\); its holidays are skipped and tried again later/);
    assert.deepEqual(files(p).filter((f) => f.startsWith("show:")), ["show:snowman"], "no holiday's file is asked for");
  }, { ...base({ clock: "2026-12-25T12:00:00", wx: SNOWY, cfg: { shows: { everyday: { fireflies: false } } }, query: { src: "/__nocal/skyfolk.js?v=test" } }), allowErrors: true });
});

describe("calendar files: the \"what's on today\" card", () => {
  h.test("25 Dec with reduced motion: the Skyfolk card asks for nothing; the today card loads Romania's file once and names Crăciun", async (p) => {
    await p.clock.runFor(2500);
    assert.equal(await p.evaluate(() => sfTest.CALENDARS.facts.size), 0, "no calendar file for a card that plays nothing");
    await placeToday(p);
    await until(p, () => /Crăciun/.test(window.today.shadowRoot.querySelector(".s").textContent));
    assert.deepEqual(p.reqs.map((u) => CAL_FILE.exec(u)).filter(Boolean).map((m) => m[1]), ["romania"]);
  }, { mode: "window", wx: CLOUDY, clock: "2026-12-25T12:00:00", cfg: {}, reduced: true, query: { lazy: "1" } });
});

describe("calendar files: the visual editor", () => {
  test("opening the editor loads every calendar file once and lists every calendar's holidays", { timeout: 120000 }, async () => {
    const p = await openEditorPage(h.env, {});
    try {
      await editorReady(p);
      const cal = p.reqs.map((r) => CAL_FILE.exec(r.url)).filter(Boolean).map((m) => m[1]);
      assert.deepEqual([...cal].sort(), ALL, "each once");
      const ids = await p.evaluate(() => sfTest.SEASONS.map((s) => s.id));
      for (const id of ["craciun-ro", "noel-fr", "kerst-nl", "weihnachten-de", "natal-pt", "bozic-rs", "christmas-us", "snowman"]) assert.ok(ids.includes(id), id);
      const listed = await p.evaluate(() => [...window.ed.shadowRoot.querySelectorAll(".lists > *")].filter((e) => e.localName.endsWith("show-list")).flatMap((l) => [...l.shadowRoot.querySelectorAll("li")].map((li) => li.dataset.id)));
      for (const id of ["noel-fr", "kerst-nl", "bozic-rs", "christmas-us"]) assert.ok(listed.includes(id), `${id} in the editor's list`);
      assert.deepEqual(p.errs, []);
    } finally {
      await p.context().close();
    }
  });

  test("the editor with every calendar file missing still opens: only the everyday shows are listed", { timeout: 120000 }, async () => {
    const p = await openEditorPage(h.env, { src: "/__nocal/skyfolk.js?v=test", tag: "skyfolk-card", missing: true });
    try {
      await editorReady(p);
      const ids = await p.evaluate(() => sfTest.SEASONS.map((s) => s.id).sort());
      assert.deepEqual(ids, ["fireflies", "snowman"]);
      assert.ok(await p.evaluate(() => !!window.ed.shadowRoot.querySelector(".ed")), "the editor is drawn");
    } finally {
      await p.context().close();
    }
  });
});
