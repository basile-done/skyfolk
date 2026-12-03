// Le 1er mai on the mock dashboard: the stall in the morning (a sprig bought,
// given and pinned on a lapel), the last sprig at dusk (the stall goes),
// picking at dawn, the glass of water at night, rain (the seller under the
// umbrella), a storm (no stall), a freeze and heat at the stall, the walk
// along the bottom of the screen without cards, and the real date.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "premier-mai";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
// frame widths in px: (art + 2) × 2
const W = { seller: 40, bucket: 28, clump: 24, glass: 18 };
const install = (p) => p.evaluate((W) => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__k = (id, k, w) => { const b = T.decor(id)[0], el = b && b.querySelector(`[data-k="${k}"] img`); return el ? __frame(el, W[w]) : null; };
  window.__lapel = () => __seen("grown-up").some((a) => { const l = a.querySelector('[data-look="lapel"]'); return l && +getComputedStyle(l).opacity > 0.5; });
}, W);

describe("Le 1er mai", () => {
  h.test("morning: the seller and her bucket on a card; the child and a grown-up; the sprig pinned on the lapel", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-stall").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __k("premier-mai-stall", "bucket", "bucket")), 0, "the bucket full");
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => __seen("grown-up").length === 1, null, 40000);
    await until(p, () => __lapel(), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("dusk: the last bunch sold, the bucket empty; the stall goes", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 2, null, 15000);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 3, null, 40000);
    await until(p, () => T.decor("premier-mai-stall").length === 0, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("dawn: muguet on the card tops, and a clump picked", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-woods").length >= 1, null, 15000);
    await until(p, () => T.decor("premier-mai-woods").some((b) => [...b.querySelectorAll("[data-k] img")].some((i) => __frame(i, 24) === 1)), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", temperature: 10 }), timeout: 90000 });

  h.test("night: by lantern glow, the sprig goes in a glass of water", async (p) => {
    await install(p);
    await until(p, () => T.decor("premier-mai-glass").length === 1, null, 15000);
    await until(p, () => [...__seen("child"), ...__seen("grown-up")].some((a) => a.querySelector(".glow")), null, 20000);
    await until(p, () => { const b = T.decor("premier-mai-glass")[0], i = b && b.querySelector("img"); return i && __frame(i, 18) === 1; }, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("rain: the seller sits under the umbrella", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "seller", "seller") === 6 && T.decor("premier-mai-stall")[0].querySelector('[data-look="umbrella"]'), null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", temperature: 11 }), timeout: 60000 });

  h.test("a storm: no stall, the pair still come by", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    const stalls = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 8000) { n += T.decor("premier-mai-stall").length; await new Promise((r) => setTimeout(r, 200)); }
      return n;
    });
    assert.equal(stalls, 0);
    await until(p, () => __seen("grown-up").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("a freeze: frost on the bucket", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "bucket", "bucket") === 5, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: -5 }), timeout: 60000 });

  h.test("heat: the seller sprinkles the bunches", async (p) => {
    await install(p);
    await until(p, () => __k("premier-mai-stall", "seller", "seller") === 3, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", temperature: 33 }), timeout: 60000 });

  h.test("no cards: the pair along the bottom of the screen, and the sprig pinned", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => __lapel(), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (1 May 2027, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-04-30", "2027-05-02"]) {
    h.test(`not on ${date}`, async (p) => {
      await p.waitForTimeout(4000);
      assert.equal(await p.evaluate(() => { const r = sfTest.SHOW.run; return r && r.ctx ? r.ctx().season : null; }), null);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 30000 });
  }
});
