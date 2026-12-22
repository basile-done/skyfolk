// Olentzero on the mock dashboard: the 23rd (two children stuff the figure and
// set the beret on it, under the mountain), the round on the 24th (the litter
// and the knocker at a door that opens, something into the basket), dusk (the
// lamp and the man on the path), night (he walks past the
// sleeping houses), the small hours and rain.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "olentzero-fr";
const cfg = (part, wx = {}, date = "2027-12-24") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 5, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__ozn = (sel) => document.querySelectorAll(sel).length; // decorations are outside the show layer
  window.__frame = (el) => {
    const img = el && el.querySelector("img");
    if (!img) return null;
    return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__spot = (id) => T.decor(id).map((b) => __frame(b.querySelector("[data-spot]")))[0];
});

describe("Olentzero", () => {
  h.test("the 23rd, morning: two children at the figure, the beret goes on, the mountain smokes", async (p) => {
    await install(p);
    await until(p, () => __spot("lasto") === 0 && T.decor("mendi").length === 1, null, 20000);
    await until(p, () => __seen("k1").length && __seen("k2").length, null, 20000);
    await until(p, () => __ozn("[data-smoke]") === 3, null, 10000);
    await until(p, () => __spot("lasto") === 2, null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }, "2027-12-23"), timeout: 90000 });

  h.test("the 24th, morning: the litter behind, the bigger child ahead; the door opens and something goes into the basket", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length && __seen("knocker").length, null, 20000);
    const x = await p.evaluate(() => [__rect(__seen("litter")[0]).left, __rect(__seen("knocker")[0]).left]);
    assert.ok(x[1] > x[0], "the knocker walks in front");
    await until(p, () => __spot("etxe") >= 2, null, 30000);
    await until(p, () => __ozn("[data-sf-gift]") > 0, null, 20000);
    await until(p, () => __ozn('[data-look="food"]') > 0, null, 10000);
    assert.equal(await p.evaluate(() => __seen("olentzero").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the 24th, dusk: the round with its lamp, and a man who goes down the mountain path", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length, null, 20000);
    await until(p, () => __ozn("[data-far-man]") === 1, null, 20000);
    const a = await p.evaluate(() => __rect(document.querySelector("[data-far-man]")).top);
    await until(p, (y) => { const m = document.querySelector("[data-far-man]"); return m && __rect(m).top > y + 20; }, a, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the 24th, night: he walks past the sleeping houses; no mountain, no litter, no fire", async (p) => {
    await install(p);
    await until(p, () => __seen("olentzero").length && T.decor("etxe").length === 1 && T.decor("auzo").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__spot("etxe"), __spot("auzo")]), [1, 1], "both houses dark, their doors shut");
    // he passes in front of one of them, his feet on its card
    await until(p, () => __seen("olentzero").some((a) => ["etxe", "auzo"].some((id) => {
      const m = __rect(a), b = __rect(T.decor(id)[0]);
      return m.left > b.left && m.right < b.right && Math.abs(m.bottom - b.bottom) < 6;
    })), null, 60000);
    assert.deepEqual(await p.evaluate(() => [T.decor("mendi").length, __seen("litter").length, __ozn("[data-log-glow]")]), [0, 0, 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the small hours: the mountain and a cat, nobody else", async (p) => {
    await install(p);
    await until(p, () => __ozn("[data-smoke]") === 3 && __seen("cat").length, null, 30000);
    assert.equal(await p.evaluate(() => __seen("litter").length + __seen("olentzero").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("rain: the figure goes under a sheet and the child at the door has an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("litter").length && __seen("knocker").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });
});
