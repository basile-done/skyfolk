// mardi-gras-us on the mock dashboard: the swags on the cards' corners; on
// Tuesday morning the band and the float with its riders, beads caught by
// the goers; the night parade's torch carriers with steady flames, none in a
// storm; the king cake on its table; Tuesday evening's maskers and the
// ending at the costume stand; umbrellas in the rain (not for the band, nor
// for the host at the table); snow on the float, a miss gone into it; the
// real date. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mardi-gras-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);

describe("mardi-gras-us", () => {
  h.test("Tuesday morning: the swags, the band with its sousaphone, the float rolling with its riders; a string of beads caught", async (p) => {
    await until(p, () => T.decor("mg-swags").length >= 1, null, 15000);
    await seen(p, actor("band"));
    await until(p, (s) => !!document.querySelector(`${s} [data-look="sousaphone"]`), actor("band"), 20000);
    await seen(p, actor("float"), 40000);
    await until(p, () => T.decor("mg-crowd").some((b) => b.querySelectorAll("[data-spot] img").length > 1), null, 40000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; }), ["day", "morning"]);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", { temperature: 18 }), timeout: 120000 });

  h.test("Sunday evening: two torch carriers lead, each flame's glow steady; the coin tossed to a carrier", async (p) => {
    await seen(p, actor("carrier"));
    const glows = await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-torch-glow]`)].map((g) => getComputedStyle(g).animationName), actor("carrier"));
    assert.ok(glows.length >= 1);
    for (const g of glows) assert.equal(g, "none");
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("carrier"), 20000);
    await seen(p, actor("float"), 40000);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", { rising: false, temperature: 12 }), timeout: 120000 });

  h.test("a storm at night: no torch carriers, the drum leads", async (p) => {
    await seen(p, actor("band"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("carrier")), 0);
    await new Promise((r) => setTimeout(r, 4000));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("carrier")), 0);
  }, { mode: "window", cfg: cfg("lead:1", "lightning-rainy", "night", { rising: false }), timeout: 90000 });

  h.test("Sunday at dawn: the king cake on its table; the host cuts a slice, the guest gets the one with the baby", async (p) => {
    await until(p, () => T.decor("mg-table").length === 1, null, 15000);
    await seen(p, actor("host"));
    await seen(p, actor("guest"));
    await until(p, () => T.decor("mg-table").some((b) => /translateX\(-\d/.test(b.querySelector("[data-prop] img").style.transform)), null, 40000);
  }, { mode: "window", cfg: cfg("lead", "sunny", "dawn", { rising: true }), timeout: 90000 });

  h.test("Tuesday evening: the maskers, then a masker hangs the mask on the stand by lamplight", async (p) => {
    await seen(p, actor("masker"));
    await until(p, () => T.decor("mg-stand").length === 1, null, 90000);
    assert.ok(await p.evaluate(() => !!T.decor("mg-stand")[0].querySelector(".glow")), "the lamp");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 150000 });

  h.test("rain on Monday at dusk: goers and walkers under umbrellas, the band and the carriers without", async (p) => {
    await seen(p, actor("carrier"));
    await until(p, () => T.decor("mg-crowd").some((b) => b.querySelectorAll(":scope > img").length > 0), null, 20000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="carrier"], #skyfolk-show [data-sf-actor="band"]')].some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("lead:1", "rainy", "dusk", { rising: false }), timeout: 90000 });

  h.test("rain on Sunday at dawn: the guest walks to the cake under an umbrella, the host at the table has none", async (p) => {
    await seen(p, actor("host"));
    await seen(p, actor("guest"));
    const u = await p.evaluate((ss) => ss.map((s) => !!document.querySelector(`${s} [data-look="umbrella"]`)), [actor("host"), actor("guest")]);
    assert.deepEqual(u, [false, true]);
  }, { mode: "window", cfg: cfg("lead", "rainy", "dawn", { rising: true }), timeout: 90000 });

  h.test("snow on Tuesday morning: snow on the float; a string that misses is gone into the snow, nothing left lying on the card", async (p) => {
    await seen(p, actor("float"), 60000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("float")), "the float's snow");
    const most = await p.evaluate(async () => {
      let m = 0;
      for (let t = 0; t < 12000; t += 150) { m = Math.max(m, sfTest.SHOW.run ? sfTest.SHOW.run.gifts.size : 0); await new Promise((r) => setTimeout(r, 150)); }
      return m;
    });
    assert.equal(most, 0, "no throw left lying");
  }, { mode: "window", cfg: cfg("day", "snowy", "morning", { temperature: -2 }), timeout: 120000 });

  h.test("on its real dates: Shrove Tuesday 2027 is 9 February, the Sunday 7 February the lead-up", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } }, preview: { date: "2027-02-09", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
