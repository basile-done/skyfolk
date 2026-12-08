// Farolitos on the mock dashboard: the bags set out with their sand in the
// morning (the neighbour with the bucket, the row filling place by place),
// the candles in the afternoon, the lighting at dusk (the lighter with the
// taper, the bags lit one by one), the evening (every row lit, the stacked
// fire with its embers, the walkers with their bowls), electric lanterns in
// the rain, the relighting just after rain, a phone, and the real date with
// the show switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "farolitos-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("farolitos-us").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  // the rows: bags shown, bags lit (their lit layer at full), pictures of one sprite
  window.__bags = () => T.decor("farolitos").reduce((n, b) => n + b.querySelectorAll(".fa-b").length, 0);
  window.__lit = () => T.decor("farolitos").reduce((n, b) => n + [...b.querySelectorAll(".fa-l")].filter((l) => +getComputedStyle(l).opacity > 0.9).length, 0);
  window.__uses = (sprite) => T.decor("farolitos").some((b) => [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url(sprite)));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // sample for ms: the most bags and lit bags seen, and the fewest
  window.__watch = async (ms) => {
    const o = { bags: [Infinity, 0], lit: [Infinity, 0] };
    for (let t = 0; t < ms; t += 150) {
      if (T.decor("farolitos").length) {
        const b = __bags(), l = __lit();
        o.bags = [Math.min(o.bags[0], b), Math.max(o.bags[1], b)];
        o.lit = [Math.min(o.lit[0], l), Math.max(o.lit[1], l)];
      }
      await __sleep(150);
    }
    return o;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Farolitos", () => {
  h.test("morning: the neighbour with the bucket sets the bags out place by place, a scoop of sand in each", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("neighbour").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(14000));
    assert.ok(r.bags[1] - r.bags[0] >= 3, `the row fills: ${JSON.stringify(r.bags)}`);
    assert.equal(r.lit[1], 0, "nothing lit by day");
    assert.ok(await p.evaluate(() => __uses("bag")));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("afternoon: a child lowers a candle into each bag; still unlit", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 20000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("candle")), null, 20000);
    assert.equal(await p.evaluate(() => __lit()), 0);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the lighter walks the row with the taper and the bags light one after another, the other rows already lit", async (p) => {
    await install(p);
    await until(p, () => __seen("lighter").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(16000));
    assert.ok(r.lit[0] >= 1, `other rows already lit: ${JSON.stringify(r.lit)}`);
    assert.ok(r.lit[1] - r.lit[0] >= 3, `one by one: ${JSON.stringify(r.lit)}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("evening: every row lit, the stacked fire in its embers with a neighbour by it, the walkers with their bowls", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 1, null, 25000);
    await until(p, () => __seen("warmer").length === 1, null, 10000);
    const fire = await p.evaluate(() => { const b = T.decor("fire")[0]; const g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : -1; });
    assert.equal(fire, 1, "the embers glow");
    assert.ok(await p.evaluate(() => __lit() >= 2 && __lit() === __bags()), "every bag lit");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: -2 }), timeout: 90000 });

  h.test("dusk, one sequence after another: the rows stand for the window and a lit bag stays lit", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 1, null, 25000);
    const r = await p.evaluate(async () => {
      const seen = [];
      let seqs = 0, last = null;
      for (let t = 0; t < 50000; t += 150) {
        seen.push(__lit());
        const a = __seen("lighter")[0] || null;
        if (a && a !== last) seqs++;
        last = a || last;
        await __sleep(150);
      }
      return { drops: seen.filter((n, i) => i && n < seen[i - 1]).length, first: seen[0], end: seen[seen.length - 1], seqs };
    });
    assert.equal(r.drops, 0, JSON.stringify(r));
    assert.ok(r.seqs >= 2 && r.end > r.first, JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 120000 });

  h.test("rain: electric lanterns, switched on along the row at dusk", async (p) => {
    await install(p);
    await until(p, () => __seen("lighter").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => __uses("lamp") && !__uses("bag")));
    const r = await p.evaluate(() => __watch(14000));
    assert.ok(r.lit[1] - r.lit[0] >= 2, JSON.stringify(r.lit));
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the evening just after rain: the row is relit with the taper", async (p) => {
    await install(p);
    await until(p, () => __seen("lighter").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => __uses("bag") && !__uses("lamp")));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false, puddles: 3 }), timeout: 90000 });

  h.test("phone: the lighting on one card", async (p) => {
    await install(p);
    await until(p, () => __seen("lighter").length === 1, null, 20000);
    await until(p, () => __lit() >= 1, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: the child with the candles in the afternoon", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("child").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-24", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
