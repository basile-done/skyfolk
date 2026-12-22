// Feux de la Saint-Jean on the mock dashboard: bundles brought to the pile
// (22 Jun), the pile lit at dusk, the ring round the fire and the jump over
// the embers (23 Jun), herbs, ashes and the bunch at the door (24 Jun), rain,
// and the scene following the phase. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-jean-fr";
const cfg = (part, condition, phase, band) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...(band ? { band } : {}) } });
const actors = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const has = (p, sel, timeout = 30000) => until(p, (s) => T.decor("feu").some((b) => b.querySelector(s)), sel, timeout);
const count = (p, sel) => p.evaluate((s) => Math.max(0, ...T.decor("feu").map((b) => b.querySelectorAll(s).length)), sel);
const opts = (part, condition, phase, band) => ({ mode: "window", cfg: cfg(part, condition, phase, band), timeout: 120000 });

describe(ID, () => {
  h.test("22 June: neighbours bring bundles and the pile grows", async (p) => {
    await has(p, ".sj-pile");
    await until(p, (s) => document.querySelector(s), actors("villager"), 20000);
    await has(p, '.sj-pile[data-stage="3"]', 45000);
    assert.equal(await count(p, ".sj-fire"), 0, "no fire before the 23rd");
  }, opts("lead", "sunny", "morning"));

  h.test("23 June at dusk: the villager lights the pile", async (p) => {
    await has(p, '.sj-pile[data-stage="4"]');
    await has(p, ".sj-fire");
  }, opts("day:0", "clear-night", "dusk"));

  h.test("23 June in the evening: a ring behind and in front of the fire, then a jump over low embers", async (p) => {
    await has(p, ".sj-front [data-dancer]");
    assert.equal(await count(p, ".sj-front [data-dancer]"), 8);
    assert.equal(await count(p, ".sj-back [data-dancer]"), 8);
    // at any moment each dancer is on one side of the fire, and both sides are taken
    await until(p, () => {
      const box = T.decor("feu").find((b) => b.querySelector(".sj-front"));
      const seen = (layer) => [...box.querySelectorAll(`.sj-${layer} [data-dancer]`)].filter((e) => +getComputedStyle(e).opacity > 0.9).length;
      return seen("front") >= 2 && seen("back") >= 2;
    }, null, 15000);
    await has(p, ".sj-embers", 40000);
    await until(p, (s) => document.querySelector(s), actors("villager"), 20000);
    // she clears the embers: at some moment her feet are well above their top, over them
    await until(p, (s) => {
      const her = document.querySelector(s), box = T.decor("feu").find((b) => b.querySelector(".sj-embers"));
      if (!her || !box) return false;
      const a = __rect(her), e = __rect(box.querySelector(".sj-embers"));
      return Math.abs((a.left + a.right) / 2 - (e.left + e.right) / 2) < 20 && a.bottom < e.top + 4;
    }, actors("villager"), 20000);
  }, opts("day:0", "clear-night", "night"));

  h.test("23 June in the evening in rain: a canvas roof, hoods on the dancers", async (p) => {
    await has(p, ".sj-front [data-dancer] .sj-hood");
    assert.ok(await count(p, '.sj-fire[data-from="3"]'), "the low fire");
  }, opts("day:0", "rainy", "night"));

  h.test("24 June at dawn: herbs picked in the dew beside the grey ring", async (p) => {
    await has(p, ".sj-tuft");
    await has(p, ".sj-ash");
    assert.ok(await count(p, ".sj-dew") >= 3, "dew");
    await until(p, (s) => document.querySelector(s), `${actors("villager")} [data-look="bunch"]`, 30000);
    assert.equal(await count(p, ".sj-fire"), 0, "no second fire");
  }, opts("day:1", "sunny", "dawn"));

  h.test("24 June in the morning: cold ash carried to the garden", async (p) => {
    await has(p, ".sj-bed");
    await has(p, ".sj-ash");
    await until(p, (s) => document.querySelector(s), `${actors("villager")} [data-look="ash"]`, 30000);
  }, opts("day:1", "sunny", "morning"));

  h.test("24 June in the afternoon: the bunch hung at the door", async (p) => {
    await has(p, ".sj-door");
    await has(p, ".sj-hung", 45000);
    assert.equal(await count(p, ".sj-fire"), 0);
  }, opts("day:1", "sunny", "afternoon"));

  h.test("the scene follows the phase while the show plays", async (p) => {
    await has(p, ".sj-tuft");
    await p.evaluate(() => wb.setPreview({ condition: "sunny", phase: "morning" }));
    await has(p, ".sj-bed", 60000);
  }, opts("day:1", "sunny", "dawn"));

  h.test("on its real dates (23 June is a day of the show)", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-23", condition: "sunny" } } });
});
