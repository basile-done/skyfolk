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
  // the figures seen, nearest the pole first
  window.__order = () => { const q = __rect(__pole().querySelector(".bd-tilt > div")), x = (q.left + q.right) / 2; return __seen().map((a) => { const r = __rect(a); return [Math.abs((r.left + r.right) / 2 - x), a.dataset.sfActor]; }).sort((a, b) => a[0] - b[0]).map((e) => e[1]); };
  // the basket's frame in the mother's hands (0 full, 1 empty), or -1
  window.__basket = () => { const b = __seen("mother")[0]?.querySelector('[data-look="basket"]'); if (!b) return -1; const img = b.querySelector("img"), m = /matrix\(1, 0, 0, 1, (-?[\d.]+), 0\)/.exec(getComputedStyle(img).transform); return m ? Math.abs(Math.round(m[1] / parseFloat(b.style.width))) : 0; };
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
    assert.equal(await p.evaluate(() => !!__pole().querySelector('[data-look="basket"]')), false);
    await until(p, () => __frames()[0] >= 2, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: one carp, the mother with the basket, and the elder boy", async (p) => {
    await install(p);
    await until(p, () => __seen("mother").length === 1 && __seen("elder").length === 1 && !!__seen("mother")[0].querySelector('[data-look="basket"]'), null, 20000);
    assert.equal(await p.evaluate(() => __carp().length), 1);
    assert.equal(await p.evaluate(() => __seen("little").length), 0);
  }, { mode: "window", cfg: at("dawn"), timeout: 90000 });

  h.test("morning: the mother beside the father hands the two carp up from her basket; the pole is tipped away from the family where the card has room beyond it, else not; it stands again and the three swim; nobody on the pole or on another", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 4 && __carp().length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => __overlaps()), []);
    assert.deepEqual((await p.evaluate(() => __order())).slice(0, 2), ["father", "mother"]);
    assert.equal(await p.evaluate(() => __basket()), 0, "the basket full");
    // the largest tilt seen, sampled in the page from here on, and how far
    // the tipped pole's middle then lies from its foot, towards the carp side
    // (away from the family: positive)
    await p.evaluate(() => {
      window.__most = 0; window.__lean = null;
      const t = setInterval(() => {
        const k = Math.abs(__tilt()), s = sfTest.SHOW.run.bd.data.s;
        if (k > __most) {
          __most = k;
          const q = __rect(__pole().querySelector(".bd-tilt > div")), b = __rect(__pole());
          __lean = Math.round(((q.left + q.right) / 2 - (s > 0 ? b.left + 3 : b.right - 3)) * s);
        }
        if (__carp().length === 3 && k === 0 && __most) clearInterval(t);
      }, 50);
    });
    await until(p, () => __carp().length === 3, null, 20000);
    assert.equal(await p.evaluate(() => __basket()), 1, "the basket empty as the carp go on");
    await until(p, () => __tilt() === 0 && __frames().every((f) => f >= 2), null, 20000);
    const r = await p.evaluate(() => {
      const bd = sfTest.SHOW.run.bd, q = __rect(__pole()), c = __rect(bd.cardEl);
      // the room on the carp side of the pole's box
      return { tipped: bd.tipped, most: __most, lean: __lean, beyond: bd.data.s > 0 ? c.right - q.right : q.left - c.left, raised: sfTest.SHOW.run.owner.bdDate.st.raised };
    });
    assert.equal(r.tipped, r.beyond >= 50, JSON.stringify(r));
    assert.ok(r.tipped ? r.most >= 30 && r.lean >= 15 : r.most === 0, JSON.stringify(r));
    assert.equal(r.raised, true);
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
    await until(p, () => __carp().length === 3, null, 20000);
    assert.ok((await p.evaluate(() => __frames())).every((f) => f === 2 || f === 3), "streaming when first seen");
    await until(p, () => __seen().length >= 2, null, 20000);
    assert.ok((await p.evaluate(() => __frames())).every((f) => f === 2 || f === 3), "still streaming with the family there");
  }, { mode: "window", cfg: at("afternoon", { condition: "windy" }), timeout: 90000 });

  h.test("rain: the carp hang wet, umbrellas over the family", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 2 && __carp().length === 3, null, 20000);
    assert.deepEqual(await p.evaluate(() => __frames()), [4, 4, 4]);
    // the smaller carp painted over the larger, so each head shows down the pole
    assert.deepEqual(await p.evaluate(() => __carp().map((c) => +c.dataset.k)), [0, 1, 2]);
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
