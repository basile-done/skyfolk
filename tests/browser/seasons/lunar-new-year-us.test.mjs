// lunar-new-year-us on the mock dashboard: two days before, the bare door
// and the parent sweeping with the broom; on the eve by day the strips and
// the paper-cut going up on the door, from dusk the round table and the
// parent bringing the fish; on the day the elder handing the child a red
// envelope in the morning, the lion and the drummer then the dragon in the
// afternoon; on the second day the daughter and her husband going in at the
// opened door; the lanterns lit at night. Scrolling, dialogs, keep-clear
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lunar-new-year-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => document.querySelector(s), sel, timeout);
const doorAt = (p) => p.evaluate(() => T.decor("door").map((b) => +b.querySelector("[data-door]").dataset.frame));
const holds = (p, who, prop) => p.evaluate(([a, k]) => !!document.querySelector(`${a} img[data-look="${k}"]`), [actor(who), prop]);

describe("lunar-new-year-us", () => {
  h.test("two days before: the bare door; the parent sweeps with the broom, the child carries the bucket", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    assert.deepEqual(await doorAt(p), [0]);
    await seen(p, actor("parent"));
    await seen(p, actor("kid"));
    assert.ok(await holds(p, "parent", "broom"));
    assert.ok(await holds(p, "kid", "bucket"));
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    assert.equal(await p.evaluate(() => T.decor("table").length + T.decor("lanterns").length), 0);
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 60000 });

  h.test("the eve by day: the strips, the banner and the paper-cut go up on the door one by one", async (p) => {
    await until(p, () => T.decor("door").length === 1, null, 15000);
    assert.deepEqual(await doorAt(p), [0], "bare when the day starts");
    await seen(p, actor("parent"));
    assert.ok(await holds(p, "parent", "brush"));
    const steps = await p.evaluate(async () => {
      const got = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 60000 && !got.has(4)) {
        for (const b of T.decor("door")) got.add(+b.querySelector("[data-door]").dataset.frame);
        await T.sleep(50);
      }
      return [...got].sort();
    });
    assert.deepEqual(steps, [0, 1, 2, 3, 4]);
  }, { mode: "window", cfg: cfg("lead:1", "cloudy", "morning"), timeout: 90000 });

  h.test("the eve at dusk: the decked door, the round table with the parent's place empty; the parent brings the fish and sits down", async (p) => {
    await until(p, () => T.decor("door").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.deepEqual(await doorAt(p), [4]);
    assert.ok(await p.evaluate(() => !!T.decor("table")[0].querySelector(".glow")), "the lamp lit over the table");
    await seen(p, actor("parent"));
    assert.ok(await holds(p, "parent", "fish"));
    await until(p, () => T.decor("table").some((b) => b.querySelector('[data-table][data-frame="0"]')), null, 60000);
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "dusk"), timeout: 90000 });

  h.test("the day's morning: the elder comes out, the child bows and carries off a red envelope", async (p) => {
    await seen(p, actor("kid"));
    await seen(p, actor("elder"), 60000);
    await until(p, (s) => !!document.querySelector(`${s} img[data-look="envelope"]`), actor("kid"), 60000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; }), ["day", "morning"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning"), timeout: 90000 });

  h.test("the day's afternoon: the lion and the drummer at the door, then the dragon on its poles", async (p) => {
    await seen(p, actor("lion"));
    await seen(p, actor("drummer"));
    assert.equal(await p.evaluate((s) => [...document.querySelectorAll(s)].some((a) => a.querySelector('img[data-look="umbrella"]')), actor("lion")), false);
    await seen(p, actor("dragon"), 60000); // on the cards, or along the bottom of the screen where no card has room for it
  }, { mode: "window", cfg: cfg("day", "snowy", "afternoon", { temperature: -4 }), timeout: 120000 });

  h.test("the second day: the daughter and her husband go in at her parents' opened door", async (p) => {
    await seen(p, actor("daughter"));
    await seen(p, actor("husband"));
    await until(p, () => T.decor("door").some((b) => b.querySelector('[data-door][data-frame="5"]')), null, 60000);
  }, { mode: "window", cfg: cfg("after", "partlycloudy", "afternoon"), timeout: 90000 });

  h.test("the third day at night: three lanterns lit on a card, a child carries a small one", async (p) => {
    await until(p, () => T.decor("lanterns").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => [...T.decor("lanterns")[0].querySelectorAll("[data-lantern]")].map((e) => e.dataset.frame)), ["1", "1", "1"]);
    assert.ok(await p.evaluate(() => T.decor("lanterns")[0].querySelectorAll(".glow").length === 3));
    await seen(p, actor("kid"));
    assert.ok(await holds(p, "kid", "stickLit"));
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night"), timeout: 60000 });

  h.test("on its real dates (26 January 2028 is the day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-01-26" } } });
});
