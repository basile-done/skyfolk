// Hanukkah on the mock dashboard: the window and its lamp on a card; on a
// main day's evening the helper candle lit, then as many lights as the
// night says, steady; the eve's single light on the right; by day the
// candles set and nothing lit; the eighth day's evening dark; the small
// hours with last night's candles burned down; the dreidel; the passer-by
// under an umbrella in the rain; the real date with the show switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "hanukkah-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
// The lamp as the newest box shows it: each light's state (0 none, 1 new,
// 2 lit, 3 burned down; the last layer of a slot: a cross-fade puts the new
// one after the old) and the helper candle's in its cup.
const install = (p) => p.evaluate(() => {
  window.__lamp = () => {
    const bs = T.decor("window"), b = bs[bs.length - 1];
    if (!b) return null;
    const last = (sel) => { const l = b.querySelectorAll(sel); return l.length ? +l[l.length - 1].dataset.state : null; };
    return { lights: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => last(`[data-light="${i}"]`)), helper: last('[data-slot="helper"]'), lamp: !!b.querySelector('[data-slot="lamp"] img') };
  };
  window.__n = (s) => { const l = __lamp(); return l ? l.lights.filter((x) => x === s).length : -1; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});

describe("Hanukkah", () => {
  h.test("the third day's evening: the helper candle lit, then four lights from the right, newest first; the glow steady", async (p) => {
    await install(p);
    await until(p, () => __lamp() && __n(1) === 4, null, 15000);
    assert.deepEqual(await p.evaluate(() => __lamp().lights), [0, 0, 0, 0, 1, 1, 1, 1]);
    await until(p, () => __lamp().helper === 2 || !!document.querySelector('[data-slot="hand"] img'), null, 15000);
    // the lamp as it is the moment the newest light is lit, read in the same poll
    const first = await (await until(p, () => { const l = __lamp(); return l && l.lights[4] === 2 && l.lights; }, null, 15000)).jsonValue();
    assert.equal(first[7], 1, "the newest (left) lit first");
    await until(p, () => __n(2) === 4 && __lamp().helper === 2, null, 20000);
    assert.equal(await p.evaluate(() => { const g = T.decor("window").pop().querySelector(".glow"); return g && getComputedStyle(g).animationName; }), "none");
    await until(p, () => __seen("passer").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("day:2", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the eve at dusk: one light, on the right, and the helper", async (p) => {
    await install(p);
    await until(p, () => __lamp() && __n(2) === 1 && __lamp().helper === 2, null, 25000);
    assert.equal(await p.evaluate(() => __lamp().lights[7]), 2);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the fifth day by day: six candles set from the right, the helper in its cup, nothing lit; then the dreidel", async (p) => {
    await install(p);
    await until(p, () => __lamp() && __n(1) === 6 && __lamp().helper === 1, null, 25000);
    assert.deepEqual(await p.evaluate(() => __lamp().lights), [0, 0, 1, 1, 1, 1, 1, 1]);
    await until(p, () => __seen("dreidel").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(8000, () => __n(2) > 0 || __lamp().helper === 2 || !!document.querySelector('[data-slot="hand"] img'))), false, "nothing lit by day");
  }, { mode: "window", cfg: cfg("day:4", { condition: "sunny", phase: "afternoon", rising: false, temperature: 12 }), timeout: 90000 });

  h.test("the eighth day's evening: nothing new is lit, the window stays dark", async (p) => {
    await install(p);
    await until(p, () => __lamp() && __seen("parent").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(12000, () => __n(1) + __n(2) > 0 || __lamp().helper > 0)), false);
  }, { mode: "window", cfg: cfg("day:7", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the small hours: last night's four burned down", async (p) => {
    await install(p);
    await until(p, () => __lamp() && __n(3) === 4 && __lamp().helper === 3, null, 20000);
    assert.equal(await p.evaluate(() => __n(2)), 0);
  }, { mode: "window", cfg: cfg("day:3", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("rain: the passer-by comes under an umbrella, the family at its window without one", async (p) => {
    await install(p);
    await until(p, () => __seen("passer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    assert.equal(await p.evaluate(() => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "dusk", rising: false, temperature: 9 }), timeout: 90000 });

  h.test("on its real dates: the eve of 2027 is 24 December", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-24", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
