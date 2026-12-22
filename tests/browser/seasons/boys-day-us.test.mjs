// Boys' Day on the mock dashboard: the pole with its carp and the family by
// it at each time of day, the pole tipped and raised in the morning, the
// rice cakes in the afternoon, the carp by the weather, one row and no cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "boys-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 22, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__pole = () => (T.decor("carp-pole")[0] || document.querySelector("[data-bd-fixed]") || null);
  window.__carp = () => (__pole() ? [...__pole().querySelectorAll(".bd-carp")] : []);
  // the frame each carp shows, top one first
  window.__frames = () => __carp().slice().sort((a, b) => a.dataset.k - b.dataset.k).map((c) => {
    const img = c.querySelector("img"), m = /matrix\(1, 0, 0, 1, (-?[\d.]+), 0\)/.exec(getComputedStyle(img).transform);
    return m ? Math.round(-m[1] / parseFloat(img.parentNode.parentNode.style.width)) : 0;
  });
  window.__tilt = () => { const t = __pole() && __pole().querySelector(".bd-tilt"); if (!t) return 0; const m = new DOMMatrix(getComputedStyle(t).transform); return Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI); };
  window.__cakes = (name) => __seen(name).filter((a) => a.querySelector('[data-look="cake"]')).length;
  // figures that stand on the pole or on one another
  window.__overlaps = () => {
    const boxes = __seen().map((a) => __rect(a)), out = [];
    boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 6) out.push("figures"); }));
    const pole = __pole() && __pole().querySelector(".bd-tilt > div");
    if (pole) { const q = __rect(pole); for (const a of boxes) if (Math.min(a.right, q.right) - Math.max(a.left, q.left) > 4) out.push("pole"); }
    return out;
  };
});
const at = (phase, extra = {}) => cfg({ condition: "sunny", phase, rising: phase === "dawn" || phase === "morning", ...extra });

describe("Boys' Day", () => {
  h.test("small hours: the father alone with a lantern, one carp that fills and swims", async (p) => {
    await install(p);
    await until(p, () => __seen("father").length === 1 && __carp().length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __seen().length), 1);
    assert.equal(await p.evaluate(() => __seen("father")[0].querySelectorAll('[data-look="lantern"]').length), 1);
    assert.equal(await p.evaluate(() => !!__pole().querySelector(".bd-basket")), false);
    await until(p, () => __frames()[0] >= 2, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: one carp, the basket, the mother and the elder boy", async (p) => {
    await install(p);
    await until(p, () => __seen("mother").length === 1 && __seen("elder").length === 1 && !!__pole().querySelector(".bd-basket"), null, 20000);
    assert.equal(await p.evaluate(() => __carp().length), 1);
    assert.equal(await p.evaluate(() => __seen("little").length), 0);
  }, { mode: "window", cfg: at("dawn"), timeout: 90000 });

  h.test("morning: the pole is tipped, the two carp go on, it stands up again and the three swim; nobody on the pole or on another", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 4 && __carp().length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
    await until(p, () => __tilt() >= 30, null, 20000);
    await until(p, () => __carp().length === 3, null, 10000);
    await until(p, () => __tilt() === 0, null, 10000);
    await until(p, () => __frames().every((f) => f >= 2), null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.owner.bdDate.st.raised), true);
  }, { mode: "window", query: { demo: "home" }, cfg: at("morning"), timeout: 120000 });

  h.test("afternoon: a rice cake to each boy, and marked", async (p) => {
    await install(p);
    await until(p, () => __seen("mother").length === 1 && __carp().length === 3, null, 20000);
    assert.equal(await p.evaluate(() => __cakes("elder") + __cakes("little")), 0);
    await until(p, () => __cakes("elder") === 1, null, 20000);
    await until(p, () => __cakes("little") === 1, null, 20000);
    const st = await p.evaluate(() => sfTest.SHOW.run.owner.bdDate.st);
    assert.deepEqual([st.cakeElder, st.cakeLittle], [true, true]);
  }, { mode: "window", cfg: at("afternoon"), timeout: 120000 });

  h.test("dusk: the family of four, the boys with their cakes, the lamp lit", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 4 && !!__pole().querySelector(".bd-lamp"), null, 20000);
    assert.equal(await p.evaluate(() => __cakes("elder") + __cakes("little")), 2);
  }, { mode: "window", cfg: at("dusk"), timeout: 90000 });

  h.test("evening: the four look up at three carp, then go", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 4 && __carp().length === 3, null, 20000);
    await until(p, () => __seen().length === 0, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("windy: the carp stream out from the start", async (p) => {
    await install(p);
    await until(p, () => __carp().length === 3 && __frames().every((f) => f === 2 || f === 3), null, 20000);
  }, { mode: "window", cfg: at("afternoon", { condition: "windy" }), timeout: 90000 });

  h.test("rain: the carp hang wet, umbrellas over the family", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 2 && __carp().length === 3, null, 20000);
    assert.deepEqual(await p.evaluate(() => __frames()), [4, 4, 4]);
    assert.ok(await p.evaluate(() => __seen().every((a) => a.querySelector('[data-look="umbrella"]'))));
  }, { mode: "window", cfg: at("afternoon", { condition: "rainy" }), timeout: 90000 });

  h.test("phone: the pole and the family, apart", async (p) => {
    await install(p);
    await until(p, () => __pole() && __seen().length >= 2, null, 20000);
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
  }, { mode: "window", cfg: at("dusk"), viewport: PHONE, timeout: 90000 });

  for (const [name, query] of [["one row of cards", { sections: "4", tiles: "2", stack: "0" }], ["no cards", { tiles: "0", stack: "0" }]]) {
    h.test(`${name}: the pole and the family along the bottom edge, apart`, async (p) => {
      await install(p);
      await until(p, () => !!document.querySelector("[data-bd-fixed]") && __seen().length === 4, null, 25000);
      const r = await p.evaluate(() => ({ ih: innerHeight, pole: __rect(__pole()).bottom, feet: __seen().map((a) => __rect(a).bottom), boxes: T.decor("carp-pole").length }));
      assert.equal(r.boxes, 0, "no pole on a card");
      assert.ok(r.pole > r.ih - 10 && r.feet.every((y) => y > r.ih - 20), JSON.stringify(r));
      await until(p, () => __overlaps().length === 0, null, 10000);
    }, { mode: "window", query, cfg: at("dusk"), timeout: 90000 });
  }

  h.test("on its real date, with the show switched on", async (p) => {
    await install(p);
    await until(p, () => __seen("mother").length === 1 && __carp().length === 3, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-05", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
