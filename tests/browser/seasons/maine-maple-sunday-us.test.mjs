// Maine Maple Sunday on the mock dashboard: the sugarhouse dark in the small
// hours with the maker's round to the maples, the fire lit at dawn, the
// breakfast in the morning (the family, the long table, the stack eaten),
// the boil and the hay wagon in the afternoon, the draw-off at dusk (the
// can), the drip in the cold and the icicles in a frost, the rain (mud,
// umbrellas put away at the door), the snow (lids, no lane), the evening's
// fire out, a phone (no table), and the real dates with the show switched on. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maine-maple-sunday-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx, part = "day") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the firebox's glow: its layer's opacity (0 shut, 1 lit), -1 with no sugarhouse
  window.__fire = () => { const g = T.decor("sugarhouse").map((b) => b.querySelector(".ember-g"))[0]; return g ? +getComputedStyle(g).opacity : -1; };
  window.__can = () => T.decor("sugarhouse").some((b) => b.querySelector(".mm-can"));
  window.__drops = () => T.decor("maples").reduce((n, b) => n + b.querySelectorAll(".mm-drop").length, 0);
  // the show's own record of its things (the can's frame, the table's frame)
  window.__mm = () => (sfTest.SHOW.run && sfTest.SHOW.run.mm) || {};
  window.__table = () => { const d = __mm().table; return d && !d.dead ? d.data.f : null; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Maine Maple Sunday", () => {
  h.test("small hours, freezing: the sugarhouse dark, icicles and no drip, the maker's round by lantern", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("maker").length === 1, null, 25000);
    assert.equal(await p.evaluate(() => __fire()), 0, "the fire is out");
    assert.ok(await p.evaluate(() => T.decor("maples").length >= 1), "the maples stand on the cards");
    assert.equal(await p.evaluate(() => __drops()), 0, "nothing drips in a frost");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: -6 }), timeout: 90000 });

  h.test("dawn: wood to the door, the fire comes up", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 25000);
    assert.equal(await p.evaluate(() => __fire()), 0);
    await until(p, () => __fire() > 0.95, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true, temperature: -2 }), timeout: 90000 });

  h.test("morning, the run: the fire burns, drops fall into the buckets, the family at the door and the pancakes eaten", async (p) => {
    await install(p);
    await until(p, () => __fire() > 0.95, null, 20000);
    await until(p, () => __seen("child").length === 1 && __seen("parent").length === 1, null, 25000);
    assert.ok(await p.evaluate(() => __drops() >= 1), "the sap runs in the cold");
    const frames = await p.evaluate(async () => {
      const seen = new Set();
      for (let t = 0; t < 60000 && seen.size < 2; t += 200) { seen.add(__table()); await new Promise((r) => setTimeout(r, 200)); }
      return [...seen];
    });
    assert.ok(frames.length >= 2, `the stack changes: ${JSON.stringify(frames)}`);
  }, { mode: "window", cfg: { ...cfg({ condition: "partlycloudy", phase: "morning", rising: true, temperature: 4 }), seasonal_preview: `${ID}:day:1` }, timeout: 150000 });

  h.test("afternoon: the boil at the door, then the hay wagon along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 25000);
    await until(p, () => __seen("wagon").length === 1, null, 60000);
    const r = await p.evaluate(() => { const w = __seen("wagon")[0], b = __rect(w); return { bottom: b.bottom, fixed: "sfFixed" in w.dataset }; });
    assert.ok(r.fixed && r.bottom > (await p.evaluate(() => innerHeight)) - 8, JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: 9 }), timeout: 120000 });

  h.test("dusk: the syrup drawn off into the can by the door, the fire let down to embers", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 25000);
    await until(p, () => __can(), null, 25000);
    await until(p, () => { const d = __mm().house; return !!d && d.data.can === 2; }, null, 25000);
    assert.ok(await p.evaluate(() => __fire() > 0.5), "the embers still glow");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", temperature: 3 }), timeout: 90000 });

  h.test("afternoon in the rain: the lane is mud, the family under umbrellas on the way, none at the door", async (p) => {
    await install(p);
    await until(p, () => { const d = __mm().lane; return !!d && !d.dead && d.data.ground === "mud"; }, null, 20000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    await until(p, () => __seen("maker").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __seen("maker").some((a) => { const u = a.querySelector('[data-look="umbrella"]'); return u && getComputedStyle(u).visibility !== "hidden"; })), false, "the maker at the door has none");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon", temperature: 8 }), timeout: 120000 });

  h.test("afternoon in snow: snow on the sugarhouse with the fire in, lids on the buckets, no lane", async (p) => {
    await install(p);
    await until(p, () => { const d = __mm().house; return !!d && !d.dead && d.data.f === 5; }, null, 20000);
    assert.ok(await p.evaluate(() => __mm().maples.data.spots.every((s) => s.frame >= 2)), "lids on the buckets");
    assert.equal(await p.evaluate(() => T.decor("lane").length), 0, "no lane under snow");
    await until(p, () => __seen("maker").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", temperature: 1 }), timeout: 120000 });

  h.test("the evening: the last boil, then the fire out and the steam stopped", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 25000);
    // shut: frame 0, or 4 with snow on the roof (the freezing band)
    await until(p, () => { const d = __mm().house; return !!d && [0, 4].includes(d.data.f) && __mm().steam === 0; }, null, 90000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: 2 }), timeout: 150000 });

  h.test("phone: no table, the sugarhouse and the maker", async (p) => {
    await install(p);
    await until(p, () => T.decor("sugarhouse").length === 1, null, 20000);
    await until(p, () => __seen("maker").length === 1 || __seen("parent").length === 1, null, 25000);
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "morning", rising: true, temperature: 3 }), viewport: PHONE, timeout: 90000 });

  h.test("on its real dates, with the show switched on: the Saturday and the Sunday", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => T.decor("sugarhouse").length === 1, null, 25000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2028-03-26", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
