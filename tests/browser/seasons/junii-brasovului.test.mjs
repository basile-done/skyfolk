// Junii Brașovului on the mock dashboard: Friday's blanket toss, Saturday's
// meadow (the rocks, the table laid, a horse groomed), the day (the ride past
// the gate in the morning, the hora and the mace by the rocks, night by
// lantern, the cloak in the rain but not on the Tineri, no mace in a storm),
// the ride along the bottom of the screen without cards, and its real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "junii-brasovului";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); a box's frame; forcing a group or a beat.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__force = (k, v) => { sfTest.season("junii-brasovului").internals.FORCE[k] = v; };
});
const force = (p, k, v) => p.evaluate(([a, b]) => __force(a, b), [k, v]);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });

describe("Junii Brașovului", () => {
  h.test("Friday: two hold the blanket on one card, the third is tossed above their heads and comes back down", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const bl = __seen("blanket")[0], js = __seen("june");
      if (!bl || js.length < 2) return false;
      const b = __rect(bl), holders = js.filter((j) => Math.abs(__rect(j).bottom - b.bottom) < 20);
      return holders.length >= 2 ? { top: Math.min(...holders.map((j) => __rect(j).top)), blanket: b.top } : false;
    }, null, 30000)).jsonValue();
    assert.deepEqual(await part(p), ["lead", 0]);
    const air = await (await until(p, () => { const a = __seen("june-air")[0]; return a ? __rect(a).top : false; }, null, 15000)).jsonValue();
    assert.ok(air > 0);
    await until(p, (top) => __seen("june-air").some((a) => __rect(a).top < top - 4), r.top, 10000); // above their heads
    await until(p, (b) => __seen("june-air").some((a) => __rect(a).bottom > b), r.blanket, 10000); // and back in the blanket
    assert.equal(await p.evaluate(() => T.decor("banner").length), 1, "a plain banner planted on a card");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("Saturday: the rocks and the table on the cards; the cloth is spread; a horse stands on a card", async (p) => {
    await install(p);
    await until(p, () => T.decor("rocks").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.deepEqual(await part(p), ["lead", 1]);
    assert.equal(await p.evaluate(() => __frame(T.decor("table")[0].querySelector("img"), 64)), 0, "bare boards first");
    await until(p, () => __seen("horse").length >= 1, null, 90000);
    await until(p, () => __frame(T.decor("table")[0].querySelector("img"), 64) === 1, null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 200000 });

  h.test("the day, morning: the gate on a card; at least two riders on the card tops, one carrying the banner", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("rocks").length), 0, "the rocks come in the afternoon");
    await until(p, () => __seen("rider").length >= 2 && __seen("rider").some((a) => a.querySelector('[data-look="banner"]')), null, 30000);
    assert.ok(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="leader"]'))), "the leader with the sash and mace");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day, afternoon (the hora forced): three dancers on the rocks' card, then a mace rises and comes back", async (p) => {
    await install(p);
    await force(p, "beat", "hora");
    await until(p, () => T.decor("rocks").length === 1 && T.decor("table").length === 1, null, 15000);
    const on = await (await until(p, () => {
      const d = __seen("dancer"), rb = __rect(T.decor("rocks")[0]).bottom;
      return d.length >= 3 ? d.every((a) => Math.abs(__rect(a).bottom - rb) < 8) : false;
    }, null, 60000)).jsonValue();
    assert.equal(on, true, "they stand on the rocks' card");
    const y0 = await (await until(p, () => { const m = __seen("mace")[0]; return m ? __rect(m).top : false; }, null, 30000)).jsonValue();
    await until(p, (y) => __seen("mace").some((m) => __rect(m).top < y - 20), y0, 10000);
    await until(p, (y) => __seen("mace").some((m) => __rect(m).top > y - 6) || !__seen("mace").length, y0, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day, night only: the riders carry a glow; the lantern on the table is lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("table").length === 1 && T.decor("table")[0].querySelector(".glow"), null, 15000);
    await until(p, () => __seen("rider").some((a) => a.querySelector(".glow")), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("gate").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("the day, rain: the Tineri ride in their waistcoats, another group in the shaggy cloak", async (p) => {
    await install(p);
    await force(p, "group", "tineri");
    await until(p, () => __seen("rider").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="cloak"]'))), false, "no cloak on the Tineri");
    assert.ok(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="ribbons"]'))), "their ribbons");
    await force(p, "group", "curcani");
    await until(p, () => __seen("rider").some((a) => a.querySelector('[data-look="cloak"]')), null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("the day, storm: they shelter by the covered table, and no mace is thrown", async (p) => {
    await install(p);
    await until(p, () => __seen("rider").length >= 1, null, 30000);
    const r = await (await until(p, () => (__seen("june").length >= 2 ? { mace: document.querySelectorAll('#skyfolk-show [data-sf-actor="mace"]').length } : false), null, 60000)).jsonValue();
    const maces = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 8000) { n += document.querySelectorAll('#skyfolk-show [data-sf-actor="mace"]').length; await new Promise((res) => setTimeout(res, 100)); }
      return n;
    });
    assert.equal(r.mace + maces, 0);
    assert.equal(await p.evaluate(() => __frame(T.decor("table")[0].querySelector("img"), 64)), 4, "the table under its cover");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 120000 });

  h.test("no cards: the riders ride along the bottom of the screen and nothing is decorated", async (p) => {
    await install(p);
    await until(p, () => __seen("rider").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("rocks").length + T.decor("table").length + T.decor("gate").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-05-08", "lead"], ["2027-05-09", "day"], ["2027-05-10", null]]) {
    h.test(`on its real dates (this show alone): ${date} ${want || "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, want] : null);
      if (want) await until(p, () => T.stage(), null, 10000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});
