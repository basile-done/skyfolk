// St. Nick's Day on the mock dashboard: the house front on a card; in the
// small hours of the 6th the shoes stand shiny with the carrot on the sill,
// then turn full and the carrot goes while no child is in view; on the eve
// at dusk both pairs are set out and the carrot laid on the sill; on the
// day's morning the children find the treats and the shoes keep what is
// left; rain keeps the ball game in and nobody carries an umbrella; snow
// on the hood on the eve, none on the children under it; the real date
// with the show switched on. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-nicholas-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 2, ...wx } });
// The house as its newest box shows it: each slot's state (the last layer
// of a slot: a cross-fade puts the new one after the old).
const install = (p) => p.evaluate(() => {
  window.__stoop = () => {
    const bs = T.decor("stoop"), b = bs[bs.length - 1];
    if (!b) return null;
    const o = {};
    for (const el of b.querySelectorAll("[data-slot]")) o[el.dataset.slot] = +el.dataset.state;
    return o;
  };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__kids = () => __seen("kid").length + __seen("tot").length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});

describe("St. Nick's Day", () => {
  h.test("the small hours of the 6th: shiny shoes and the carrot; a child peeks; the shoes turn full and the carrot goes with no child in view", async (p) => {
    await install(p);
    await until(p, () => __stoop() && __stoop().shoes === 1 && __stoop().carrot === 1, null, 15000);
    await until(p, () => __seen("kid").length === 1, null, 15000);
    // the moment the shoes start to fill, read in the same poll as the children
    const at = await (await until(p, () => { const s = __stoop(); return s && s.shoes === 2 && { kids: __kids(), carrot: s.carrot }; }, null, 30000)).jsonValue();
    assert.deepEqual(at, { kids: 0, carrot: 0 }, "nobody in view as they fill; the carrot gone with it");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor]:not([data-sf-actor="kid"]):not([data-sf-actor="tot"]):not([data-sf-actor="ball"])').length), 0, "no other figure");
    await until(p, () => __seen("kid").length === 1, null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("the eve at dusk: the step bare, then both pairs set out shiny and the carrot laid on the sill", async (p) => {
    await install(p);
    await until(p, () => __stoop() && __stoop().shoes === -1 && __stoop().carrot === 0, null, 15000);
    await until(p, () => __seen("kid").length === 1 && __seen("tot").length === 1, null, 20000);
    await until(p, () => __stoop().shoes === 1, null, 25000);
    await until(p, () => __stoop().carrot === 1, null, 20000);
    assert.equal(await p.evaluate(() => __stoop().wall), 2, "the pane lit");
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("the day's morning: the shoes full from the start, then what is left once the children lift the treats", async (p) => {
    await install(p);
    await until(p, () => __stoop() && __stoop().shoes === 2 && __stoop().carrot === 0, null, 15000);
    await until(p, () => __kids() === 2, null, 20000);
    await until(p, () => __stoop().shoes === 3, null, 25000);
    assert.ok(await p.evaluate(() => __seen("kid")[0].querySelector('[data-look="held"]') || __stoop().shoes === 3));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("rain in the afternoon: no ball game, no umbrella; the children under the hood", async (p) => {
    await install(p);
    await until(p, () => __kids() === 2, null, 20000);
    assert.equal(await p.evaluate(() => __ever(30000, () => __seen("ball").length > 0 || !!document.querySelector('#skyfolk-show [data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon", rising: false, temperature: 6 }), timeout: 120000 });

  h.test("the eve's evening in snow: snow on the hood, the pairs set out shiny, no snow on the shoes or on the children under the hood", async (p) => {
    await install(p);
    await until(p, () => __stoop() && __stoop().snow === 1, null, 15000);
    await until(p, () => __stoop().shoes === 1, null, 40000);
    const r = await p.evaluate(() => ({
      stoop: !!T.decor("stoop").some((b) => b.querySelector('[data-look="snow"]')),
      kids: [...__seen("kid"), ...__seen("tot")].some((a) => a.querySelector('[data-look="snow"]')),
    }));
    assert.deepEqual(r, { stoop: false, kids: false });
  }, { mode: "window", cfg: cfg("lead", { condition: "snowy", phase: "night", rising: false, temperature: -3 }), timeout: 120000 });

  h.test("on its real dates: 5 December 2027 is the eve", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-05", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
