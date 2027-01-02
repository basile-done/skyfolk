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
//   - a hidden tab: no calendar or show file until it is shown (also for an
//     sf_preview name); a name no file knows: every file once, then one line;
//   - a file that fails, then comes in on its retry: its holiday starts on
//     the page left open; two cards following different calendars; the
//     config changing while a file loads; a file that does not answer (the
//     look goes on after 8 s without it);
//   - the visual editor: every calendar file once, and it lists every
//     calendar's holidays; with one file missing it lists no tick of its
//     holidays as unknown, says so, and draws again when the file comes in.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { harness } from "./lib/browser.mjs";
import { until, placeToday } from "./lib/helpers.mjs";
import { openEditorPage, editorReady } from "./lib/editor.mjs";
import { TEST_BUILD, seasonFacts, seasonFiles } from "../../dev/build.mjs";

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
// The ids of the everyday shows, and the `shows.everyday` of a card that
// plays only these of them (none: no everyday show at all).
const EVERYDAY = seasonFacts(seasonFiles()).filter((s) => !s.date).map((s) => s.id).sort();
const everyday = (...ids) => ({ everyday: Object.fromEntries(EVERYDAY.map((id) => [id, ids.includes(id)])) });
// Every row of the editor's lists, with all calendars and "Show all" chosen
// (a long list draws only the rows it shows).
const listedAll = (p) => p.evaluate(async () => {
  const lists = () => [...window.ed.shadowRoot.querySelectorAll(".lists > *")].filter((e) => e.localName.endsWith("show-list")).map((l) => l.shadowRoot);
  const hol = lists()[0], cs = hol.querySelector('[data-f="country"]');
  cs.value = "";
  cs.dispatchEvent(new Event("change", { bubbles: true }));
  await new Promise((r) => setTimeout(r, 300));
  const more = hol.querySelector(".more");
  if (!more.hidden && more.getAttribute("aria-expanded") !== "true") more.click();
  await new Promise((r) => setTimeout(r, 300));
  return lists().flatMap((l) => [...l.querySelectorAll("li:not([hidden])")].map((li) => li.dataset.id));
});
const CAL_FILE = /skyfolk-calendar-([a-z0-9-]+)\.js/, SHOW_FILE = /skyfolk-show-([a-z0-9-]+)\.js/;
const ALL = ["france", "germany", "mexico", "netherlands", "portugal", "romania", "serbia", "sweden", "uk", "usa"];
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
// Routes for the calendar files (onPage): per calendar "abort" (a failed
// fetch), "hold" (answered on release(p, c)) or, by default, "pass".
const routed = (modes) => async (p) => {
  record(p);
  p.mode = { ...modes };
  p.held = [];
  await p.route(CAL_FILE, async (r) => {
    const c = CAL_FILE.exec(r.request().url())[1], m = p.mode[c] || "pass";
    if (m === "abort") return r.abort();
    if (m === "hold") await new Promise((res) => p.held.push({ c, res }));
    return r.continue();
  });
};
const release = (p, c) => {
  p.mode[c] = "pass";
  for (const x of p.held.filter((x) => x.c === c)) x.res();
  p.held = p.held.filter((x) => x.c !== c);
};
// Wait in this process (not in the page) for f() to hold.
const waitFor = async (f, ms = 15000) => {
  for (const t0 = Date.now(); !f(); await new Promise((r) => setTimeout(r, 50))) if (Date.now() - t0 > ms) throw new Error("waitFor: timed out");
};
const HIDDEN = () => Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
const playing = (p) => until(p, () => !!(sfTest.SHOW.run && T.stage()), null, 30000);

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

  // Martensmann (regional, 9 to 11 November) is switched off: only Martinstag is due.
  h.test("11 Nov, a card following Germany and the Netherlands: both files once; Martinstag, in both, is known and plays once", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("germany") && sfTest.CALENDARS.facts.has("netherlands"));
    assert.deepEqual(calendars(p).sort(), ["germany", "netherlands"]);
    assert.equal(await p.evaluate(() => sfTest.SEASONS.filter((s) => s.id === "martinstag-de").length), 1);
    await p.clock.runFor(2500);
    await until(p, () => !!(sfTest.SHOW.run && T.stage()));
    assert.deepEqual(await run(p), { id: "martinstag-de", part: "day" });
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.pick.turns), undefined, "it does not take turns with itself");
    assert.deepEqual(files(p).filter((f) => f.startsWith("show:") && !/^show:(snowman|fireflies)$/.test(f)), ["show:martinstag-de"], "one holiday file (and the everyday shows')");
  }, base({ clock: "2026-11-11T12:00:00", cfg: { shows: { cultures: ["germany", "netherlands"], holidays: { "martensmann-de": false } } } }));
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
  }, { ...base({ clock: "2026-12-25T12:00:00", wx: SNOWY, cfg: { shows: everyday("snowman") }, query: { src: "/__nocal/skyfolk.js?v=test" } }), allowErrors: true });
});

describe("calendar files: the gates, retries and waits", () => {
  h.test("a hidden tab asks for no calendar or show file; shown, it asks for its calendar's, and Crăciun plays", async (p) => {
    await p.clock.runFor(5000);
    assert.deepEqual(files(p), [], "nothing while hidden");
    await p.evaluate(() => T.hide(false));
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    await p.clock.runFor(2500);
    await playing(p);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "day" });
    assert.deepEqual(calendars(p), ["romania"]);
  }, base({ clock: "2026-12-25T12:00:00", cfg: {}, init: HIDDEN }));

  h.test("#sf_preview=kerst-nl:day in a hidden tab asks for nothing; the tab shown, every calendar file once, then Kerst plays", async (p) => {
    await p.clock.runFor(5000);
    assert.deepEqual(files(p), [], "the address alone loads nothing");
    await p.evaluate(() => T.hide(false));
    await until(p, () => sfTest.CALENDARS.complete());
    assert.deepEqual(calendars(p).sort(), ALL);
    await p.clock.runFor(2500);
    await playing(p);
    assert.deepEqual(await run(p), { id: "kerst-nl", part: "day" });
  }, base({ clock: "2026-11-28T12:00:00", cfg: {}, hash: "sf_preview=kerst-nl:day,sunny,afternoon", init: HIDDEN }));

  h.test("#sf_preview naming a show no file knows: every calendar file once, then one 'sf_preview ignored' line", async (p) => {
    await until(p, () => sfTest.CALENDARS.complete());
    await p.clock.runFor(3000);
    assert.deepEqual(calendars(p).sort(), ALL, "each once");
    const lines = cardLines(p).filter((l) => /sf_preview ignored/.test(l.text));
    assert.equal(lines.length, 1, JSON.stringify(p.cons));
    assert.match(lines[0].text, /no-such-show/);
  }, base({ clock: "2026-11-28T12:00:00", cfg: {}, hash: "sf_preview=no-such-show,sunny" }));

  h.test("Romania's file fails at first: nothing plays; its retry, on the next look, brings Crăciun to the page left open", async (p) => {
    await until(p, () => sfTest.CALENDARS.missing().includes("romania"));
    await p.evaluate(() => { window.__same = true; });
    await p.clock.runFor(2500);
    assert.equal(await run(p), null, "no holiday known");
    release(p, "romania");
    await p.clock.fastForward(3 * 60000 + 1000); // past the retry gap, to the next look
    await until(p, () => sfTest.CALENDARS.facts.has("romania"), null, 30000);
    await p.clock.runFor(5000);
    await playing(p);
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "day" });
    assert.equal(await p.evaluate(() => window.__same), true, "the same page, not reloaded");
    assert.deepEqual(calendars(p), ["romania", "romania"], "asked again once");
  }, { ...base({ clock: "2026-12-25T12:00:00", cfg: { shows: everyday() } }), onPage: routed({ romania: "abort" }), allowErrors: true });

  h.test("two cards following different calendars: each calendar's file once; both calendars' holidays known, no other", async (p) => {
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    await p.evaluate(() => {
      const c = document.createElement(sfTest.names.tag);
      c.setConfig({ entity: "weather.home", breaks: true, shows: { cultures: ["usa"] } });
      c.hass = window.mock.hass;
      wb.parentElement.after(c);
    });
    await until(p, () => sfTest.CALENDARS.facts.has("usa"));
    await p.clock.runFor(5000);
    assert.deepEqual(calendars(p).sort(), ["romania", "usa"]);
    assert.equal(await p.evaluate(() => !!sfTest.season("christmas-us") && !!sfTest.season("craciun-ro") && !sfTest.season("noel-fr")), true);
  }, base({ clock: "2026-12-25T12:00:00", cfg: {} }));

  h.test("the config changes while its calendar file loads: the look waits for the new calendar's file too, then plays its holiday", async (p) => {
    await waitFor(() => p.held.length === 1);
    await p.evaluate(() => wb.setConfig({ entity: "weather.home", breaks: true, shows: { cultures: ["france"] } }));
    await waitFor(() => p.held.length === 2);
    await p.clock.runFor(2500);
    release(p, "romania");
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    await p.clock.runFor(2500);
    assert.equal(await run(p), null, "still waiting for France's file");
    // France's 25th has two holidays that take turns (noel-fr, noel-provencal-fr): start from the first (else a random one)
    await p.evaluate(() => { sfTest.TURN.at = "noel-fr"; });
    release(p, "france");
    await until(p, () => sfTest.CALENDARS.facts.has("france"));
    await p.clock.runFor(2500);
    await playing(p);
    assert.deepEqual(await run(p), { id: "noel-fr", part: "day" });
  }, { ...base({ clock: "2026-12-25T12:00:00", cfg: {} }), onPage: routed({ romania: "hold", france: "hold" }) });

  h.test("a calendar file that does not answer: after 8 s the look goes on without it (the snowman plays); its holidays come when it does", async (p) => {
    await waitFor(() => p.held.length === 1);
    await p.clock.runFor(2500);
    assert.equal(await run(p), null, "the look waits for it");
    await p.clock.runFor(9000);
    await playing(p);
    assert.deepEqual(await run(p), { id: "snowman", part: "day" });
    release(p, "romania");
    await until(p, () => sfTest.CALENDARS.facts.has("romania"));
    assert.equal(await p.evaluate(() => !!sfTest.season("craciun-ro")), true);
  }, { ...base({ clock: "2026-12-25T12:00:00", wx: SNOWY, cfg: { shows: everyday("snowman") } }), onPage: routed({ romania: "hold" }) });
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
      const listed = await listedAll(p);
      for (const id of ["noel-fr", "kerst-nl", "bozic-rs", "christmas-us"]) assert.ok(listed.includes(id), `${id} in the editor's list`);
      assert.deepEqual(p.errs, []);
    } finally {
      await p.context().close();
    }
  });

  test("Germany's file missing: its holiday ticked is not listed as unknown, a note says so; the file coming in draws the editor again", { timeout: 120000 }, async () => {
    let block = true;
    const p = await openEditorPage(h.env, {
      cfg: { shows: { cultures: ["germany"], holidays: { "weihnachten-de": false } } }, missing: true,
      route: (ctx) => ctx.route(/skyfolk-calendar-germany\.js/, (r) => (block ? r.abort() : r.continue())),
    });
    try {
      await editorReady(p);
      const look = () => p.evaluate(() => {
        const r = window.ed.shadowRoot;
        return {
          note: r.querySelector(".cmiss").hidden ? null : r.querySelector(".cmiss").textContent,
          unknown: r.querySelector(".unk").hidden ? [] : [...r.querySelectorAll(".unk li")].map((li) => li.textContent),
        };
      });
      const before = await look();
      assert.deepEqual(before.unknown, [], "not 'not in this version'");
      assert.match(before.note || "", /Germany/);
      assert.ok(!(await listedAll(p)).includes("weihnachten-de"));
      block = false;
      // the retry (here at once: the gap set to its end)
      await p.evaluate(() => { sfTest.LOADER.st("calendar:germany").next = 0; return sfTest.CALENDARS.need(["germany"]); });
      await until(p, () => window.ed.shadowRoot.querySelector(".cmiss").hidden);
      const after = await look();
      assert.equal(after.note, null);
      assert.deepEqual(after.unknown, []);
      assert.ok((await listedAll(p)).includes("weihnachten-de"), "its holidays listed now");
    } finally {
      await p.context().close();
    }
  });

  test("the editor with every calendar file missing still opens: only the everyday shows are listed", { timeout: 120000 }, async () => {
    const p = await openEditorPage(h.env, { src: "/__nocal/skyfolk.js?v=test", tag: "skyfolk-card", missing: true });
    try {
      await editorReady(p);
      const ids = await p.evaluate(() => sfTest.SEASONS.map((s) => s.id).sort());
      assert.deepEqual(ids, EVERYDAY);
      assert.ok(await p.evaluate(() => !!window.ed.shadowRoot.querySelector(".ed")), "the editor is drawn");
    } finally {
      await p.context().close();
    }
  });
});
