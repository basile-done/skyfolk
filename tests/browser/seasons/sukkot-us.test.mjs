// Sukkot on the mock dashboard: the booth on a card; on the eve by day the
// roof finished (half, then full) and the pieces hung; at dusk on the eve
// the two candles lit, steady; the third day's morning breakfast (the four
// kinds on the table as FOUR_KINDS says), and none on a Saturday; the small
// hours with someone asleep in the booth, and nobody in falling snow; snow
// on the roof and on heads at a meal; the evening's stars on a clear night;
// rain moving the plates indoors; the real date with the show switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sukkot-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx, date = "2026-06-03") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 16, ...wx } });
// The booth as its newest box shows it: each slot's state (the last layer of
// a slot: a cross-fade puts the new one after the old).
const install = (p) => p.evaluate(() => {
  window.__booth = () => {
    const bs = T.decor("booth"), b = bs[bs.length - 1];
    if (!b) return null;
    const o = {};
    for (const el of b.querySelectorAll("[data-slot]")) o[el.dataset.slot] = +el.dataset.state;
    return o;
  };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});

describe("Sukkot", () => {
  h.test("the eve by day: half a roof, the parent lays the last branches and the roof is full; then the pieces are hung", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().roof === 0, null, 15000);
    await until(p, () => __seen("parent").length === 1, null, 15000);
    await until(p, () => __booth().roof === 1, null, 20000);
    await until(p, () => __booth().h0 === 1 && __booth().h1 === 1, null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the eve at dusk: the table laid, two candles lit, their glow steady", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().table === 3 && __booth().candles === 1, null, 15000);
    await until(p, () => __booth().candles === 2, null, 25000);
    assert.equal(await p.evaluate(() => { const g = T.decor("booth").pop().querySelectorAll('[data-slot="candles"] .glow'); return [...g].map((x) => getComputedStyle(x).animationName).join(); }), "none,none");
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the third day's morning: breakfast (the four kinds on the table only with FOUR_KINDS), no candles", async (p) => {
    await install(p);
    const kinds = await p.evaluate(() => sfTest.season("sukkot-us").internals.FOUR_KINDS ? 1 : 0);
    await until(p, (k) => __booth() && __booth().kinds === k, kinds, 15000);
    await until(p, (k) => __booth().table === (k ? 5 : 2), kinds, 25000);
    assert.equal(await p.evaluate(() => __ever(6000, () => __booth().candles > 0)), false);
  }, { mode: "window", cfg: cfg("day:2", { condition: "sunny", phase: "morning", rising: true }, "2027-10-18"), timeout: 90000 });

  h.test("a Saturday morning: no four kinds", async (p) => {
    await install(p);
    await until(p, () => __booth() && __seen("parent").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(6000, () => __booth().kinds > 0)), false);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "morning", rising: true }, "2027-10-16"), timeout: 90000 });

  h.test("the small hours: someone asleep in the booth; the parent looks in", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().bag === 1, null, 15000);
    await until(p, () => __seen("parent").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg("day:2", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("snow, the afternoon: snow on the roof's branches and on the heads at the meal", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().snow === 1, null, 15000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="snow"]')), null, 20000);
  }, { mode: "window", cfg: cfg("day:3", { condition: "snowy", phase: "afternoon", temperature: -1 }), timeout: 90000 });

  h.test("snow in the small hours: nobody asleep in the booth; the parent looks it over", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().snow === 1 && __seen("parent").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(4000, () => __booth().bag > 0)), false);
  }, { mode: "window", cfg: cfg("day:2", { condition: "snowy", phase: "night", rising: true, temperature: 1 }), timeout: 90000 });

  h.test("rain over the evening meal: the plates carried in, the table bare, the parent under no umbrella at the booth", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().table >= 2 && __seen("parent").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
    await until(p, () => __booth().table === 0, null, 25000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "rainy", phase: "night", rising: false, temperature: 9 }), timeout: 90000 });

  h.test("the evening, clear: in turn the stars show in the roof's gaps", async (p) => {
    await install(p);
    await until(p, () => __booth() && __booth().stars === 1, null, 80000);
  }, { mode: "window", cfg: cfg("day:4", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("on its real dates: the eve of 2027 is 15 October", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-10-15", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
