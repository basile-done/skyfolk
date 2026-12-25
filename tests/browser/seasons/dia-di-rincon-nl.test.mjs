// Dia di Rincon on the mock dashboard: the made-ready stall in the small
// hours; the gathering at dawn; the pennant climbing in the morning; the
// stall's visitors; the Simadan lines; dancing under the lamps; nobody on
// the show's things; no cards; rain. Scrolling, dialogs, keep-clear and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-di-rincon-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01", temperature: 26, condition: "sunny", ...wx } });
const morning = { phase: "morning", rising: true }, noon = { phase: "afternoon", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__any = (name) => document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`).length;
  // figures standing in one of the stall, the stage or the pole
  window.__inThings = () => {
    const boxes = ["rn-pole", "rn-stall", "rn-stage"].flatMap((id) => T.decor(id)).map((b) => b.getBoundingClientRect());
    const who = ["puller", "watcher", "child", "drummer", "scraper", "conch", "dancer", "dancers", "helper"].flatMap((n) => window.__seen(n));
    return who.filter((a) => { const r = a.getBoundingClientRect(); return boxes.some((b) => r.left + 4 < b.right && r.right - 4 > b.left && r.bottom > b.top + 4 && r.top < b.bottom - 4); }).length;
  };
});
const run = (name, wx, fn, more = {}) => h.test(name, async (p) => { await install(p); await fn(p); }, { mode: "window", cfg: cfg(wx), query: { cols: "1" }, timeout: 150000, ...more });

describe("dia-di-rincon-nl", () => {
  run("small hours: a crate carried to the bare stall, the pole bare, no child, no stage", { phase: "night", rising: true, condition: "clear-night" }, async (p) => {
    await until(p, () => __seen("helper").some((a) => a.querySelector('[data-look="crate"]')), null, 30000);
    assert.deepEqual(await p.evaluate(() => [[...new Set(T.decor("rn-stall").map((b) => b.querySelector("[data-stall]").dataset.stall))], T.decor("rn-stage").length, __any("child"), T.decor("rn-pole").some((b) => b.querySelector("[data-pennant]"))]), [["0"], 0, 0, false]);
  });

  run("small hours: the crate is set down by the stall and stays while the helper is there", { phase: "night", rising: true, condition: "clear-night" }, async (p) => {
    await until(p, () => !!document.querySelector("[data-rn-crate]"), null, 40000);
    const r = await p.evaluate(async () => {
      let seen = 0, gone = 0;
      for (let t = 0; t < 40; t++) {
        const h = __seen("helper")[0];
        if (!h) break;
        seen++;
        if (!document.querySelector("[data-rn-crate]") && !h.querySelector('[data-look="crate"]')) gone++;
        await new Promise((res) => setTimeout(res, 100));
      }
      return { seen: seen > 5, gone };
    });
    assert.deepEqual(r, { seen: true, gone: 0 });
  });

  run("dawn: the drummer and others gather; the stage waits", { phase: "dawn", rising: true }, async (p) => {
    await until(p, () => __seen("drummer").length === 1 && __seen("watcher").length >= 1 && __seen("child").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => T.decor("rn-stage").map((b) => b.querySelector("[data-stage]").dataset.stage)), ["0"]);
  });

  run("morning: the pennant climbs from the foot of the pole to the top; drum, scraper and conch; nobody in the things", morning, async (p) => {
    const h0 = () => p.evaluate(() => +(T.decor("rn-pole")[0]?.querySelector("[data-pennant]")?.dataset.h || 0));
    await until(p, () => +(T.decor("rn-pole")[0]?.querySelector("[data-pennant]")?.dataset.h || 0) > 0, null, 30000);
    assert.ok((await h0()) < 14, "seen on its way up");
    await until(p, () => T.decor("rn-pole")[0]?.querySelector("[data-pennant]")?.dataset.h === "14", null, 30000);
    await until(p, () => ["puller", "drummer", "scraper", "conch"].every((n) => __seen(n).length === 1), null, 10000);
    assert.equal(await p.evaluate(() => __inThings()), 0);
  });

  run("morning, after the pennant: visitors and a child at the stall, a pastry carried off", morning, async (p) => {
    await until(p, () => [...__seen("watcher")].some((a) => a.querySelector('[data-look="pastry"]')), null, 90000);
    assert.equal(await p.evaluate(() => __inThings()), 0);
  });

  run("afternoon: conch, drum and scraper, then linked lines that step forward and back, clear of the things", noon, async (p) => {
    await until(p, () => __seen("dancers").length >= 1, null, 30000);
    const r = await p.evaluate(async () => {
      const el = __seen("dancers")[0];
      let fwd = 0, back = 0, inside = 0, last = el.getBoundingClientRect().left;
      for (let t = 0; t < 60 && el.isConnected; t++) {
        await new Promise((r) => setTimeout(r, 80));
        const x = el.getBoundingClientRect().left;
        if (x > last + 0.5) fwd++; else if (x < last - 0.5) back++;
        inside += __inThings();
        last = x;
      }
      return { fwd, back, inside };
    });
    assert.ok(r.fwd > 0 && r.back > 0, `forward ${r.fwd}, back ${r.back}`);
    assert.equal(r.inside, 0);
  });

  run("evening: the stage played, four dancers and a child, nobody in the things or on each other", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await until(p, () => __seen("dancer").length === 4 && __seen("child").length === 1, null, 30000);
    await until(p, () => T.decor("rn-stage")[0]?.querySelector("[data-stage]")?.dataset.stage === "2", null, 10000);
    const r = await p.evaluate(() => {
      const xs = __seen("dancer").map((a) => a.getBoundingClientRect()).sort((a, b) => a.left - b.left);
      const card = (el) => el.getBoundingClientRect().bottom; // a box's foot: its card's top
      const stageTop = card(T.decor("rn-stage")[0]);
      return { inside: __inThings(), over: xs.slice(1).filter((b, i) => b.left < xs[i].right - 4 && Math.abs(b.top - xs[i].top) < 20).length, lamps: T.decor("rn-lamp").length > 1, byStage: T.decor("rn-lamp").some((b) => Math.abs(card(b) - stageTop) < 6), stalls: T.decor("rn-stall").length > 1 };
    });
    assert.deepEqual(r, { inside: 0, over: 0, lamps: true, byStage: true, stalls: true });
  });

  run("evening: each note over the stage rises and fades out in full while the players play on", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await until(p, () => !!(window.__note = [...(T.decor("rn-stage")[0]?.children || [])].find((c) => !c.hasAttribute("data-stage"))), null, 40000);
    const last = await p.evaluate(async () => {
      const el = window.__note;
      let op = 1;
      for (let t = 0; t < 80 && el.isConnected; t++) { op = +getComputedStyle(el).opacity; await new Promise((r) => setTimeout(r, 40)); }
      return op;
    });
    assert.ok(last < 0.25, `the note went at opacity ${last}`);
  });

  run("rain: an umbrella over a watcher, none for the drummer", { ...morning, condition: "rainy" }, async (p) => {
    await until(p, () => __seen("watcher").length >= 1 && __seen("drummer").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [!!__seen("watcher")[0].querySelector('[data-look="umbrella"]'), !!__seen("drummer")[0].querySelector('[data-look="umbrella"]')]), [true, false]);
  });

  h.test("two cards, no stage: in the evening a drummer and a scraper play beside the dancers", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length >= 2 && __seen("drummer").length === 1 && __seen("scraper").length === 1, null, 40000);
    assert.deepEqual(await p.evaluate(() => [T.decor("rn-stage").length, T.decor("rn-pole").length, T.decor("rn-stall").length, __inThings()]), [0, 1, 1, 0]);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }), query: { sections: "1", tiles: "2", cols: "1", stack: "0", gap: "72" }, timeout: 150000 });

  h.test("one row of cards: the pennant climbs its pole and no second one is carried", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").length === 1 && +(T.decor("rn-pole")[0]?.querySelector("[data-pennant]")?.dataset.h || 0) > 0, null, 40000);
    assert.equal(await p.evaluate(() => __seen("puller").some((a) => a.querySelector('[data-look="handpole"]'))), false);
  }, { mode: "window", cfg: cfg(morning), query: { sections: "1", tiles: "2", stack: "0" }, timeout: 150000 });

  h.test("no cards: the pennant is carried along the bottom, figures apart", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").some((a) => a.querySelector('[data-look="handpole"]')) && __seen("drummer").length === 1, null, 40000);
    const r = await p.evaluate(() => {
      const xs = ["puller", "child", "drummer", "watcher", "scraper", "conch"].flatMap((n) => __seen(n)).map((a) => a.getBoundingClientRect()).sort((a, b) => a.left - b.left);
      return { low: xs.every((r) => r.bottom > innerHeight - 8), over: xs.slice(1).filter((b, i) => b.left < xs[i].right - 4).length };
    });
    assert.deepEqual(r, { low: true, over: 0 });
  }, { mode: "window", cfg: cfg(morning), query: { tiles: "0", stack: "0" }, timeout: 150000 });
});
