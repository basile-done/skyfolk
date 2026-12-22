// Diwali on the mock dashboard: the doorstep on a card; the pattern laid,
// the lamps set and lit, the path lit and the sweets taken away, rain's
// umbrellas and awning, and figures standing clear of the doorstep's parts.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "diwali-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__box = () => { const b = T.decor("doorstep"); return b[b.length - 1] || null; };
  window.__lit = (k) => (__box() ? __box().querySelectorAll(`[data-k^="${k}"][data-lit="1"]`).length : -1);
  window.__rings = () => +(__box()?.querySelector('[data-k="rangoli"]')?.dataset.rings || 0);
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
});

describe("Diwali", () => {
  h.test("afternoon: the pattern is laid ring by ring, no lamps yet", async (p) => {
    await install(p);
    await until(p, () => __rings() === 1, null, 25000);
    await until(p, () => __rings() === 4, null, 25000);
    assert.equal(await p.evaluate(() => __lit("row") + __box().querySelectorAll('[data-k^="row"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("dusk: six lamps set on the sill and step, then lit, the glow still", async (p) => {
    await install(p);
    await until(p, () => __box() && __box().querySelectorAll('[data-k^="row"]').length === 6, null, 25000);
    await until(p, () => __lit("row") === 6, null, 30000);
    assert.equal(await p.evaluate(() => getComputedStyle(__box().querySelector(".glow")).animationName), "none");
    assert.equal(await p.evaluate(() => __lit("path")), 0);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("evening: the house rows already burn, the path is lit, then the box leaves the step", async (p) => {
    await install(p);
    await until(p, () => __lit("row") === 6, null, 25000);
    await until(p, () => __lit("path") === 4, null, 30000);
    await until(p, () => __box() && !__box().querySelector('[data-k="box"]'), null, 30000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="sweets"]')), null, 5000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("morning: the box is filled and closed", async (p) => {
    await install(p);
    await until(p, () => __box()?.querySelector('[data-box="open"]'), null, 25000);
    await until(p, () => __box()?.querySelector('[data-box="closed"]'), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("rain at night: an awning over the path, an umbrella", async (p) => {
    await install(p);
    await until(p, () => __box()?.querySelector('[data-k="awning"]') && __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("dusk: the two figures stand on the card, apart, clear of the house", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length === 1 && __seen("kid").length === 1, null, 25000);
    const r = await p.evaluate(() => {
      const box = (e) => e.getBoundingClientRect(), a = box(__seen("parent")[0]), k = box(__seen("kid")[0]), house = box(__box().querySelector('[data-k="house"]'));
      const over = (x, y) => Math.min(x.right, y.right) - Math.max(x.left, y.left);
      return { each: over(a, k), a: over(a, house), k: over(k, house) };
    });
    assert.ok(r.each <= 0 && r.a <= 2 && r.k <= 2, JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 90000 });
});
