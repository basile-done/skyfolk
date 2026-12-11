// Rosh Hashanah on the mock dashboard: the table on a card; on the eve by
// day the cloth laid; at dusk on the eve the two candles lit, steady; the
// first day's morning with the horn lying on the table, and none on a
// Saturday first day; the casting on the water on the first afternoon, and
// only a walk on that afternoon when the first day is a Saturday; the
// second day's evening with the cloth folded; the real date with the show
// switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "rosh-hashanah-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx, date = "2028-09-21") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 16, ...wx } });
// The table as its newest box shows it: each slot's state (the last layer
// of a slot: a cross-fade puts the new one after the old).
const install = (p) => p.evaluate(() => {
  window.__table = () => {
    const bs = T.decor("rh-table"), b = bs[bs.length - 1];
    if (!b) return null;
    const o = {};
    for (const el of b.querySelectorAll("[data-slot]")) o[el.dataset.slot] = +el.dataset.state;
    return o;
  };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});

describe("Rosh Hashanah", () => {
  h.test("the eve by day: the bare table, the parent spreads the cloth", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().cloth === 0, null, 15000);
    await until(p, () => __seen("parent").length === 1, null, 15000);
    await until(p, () => __table().cloth === 1, null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }, "2028-09-20"), timeout: 90000 });

  h.test("the eve at dusk: the table laid, two candles lit, their glow steady; the family sits", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().loaf === 1 && __table().candles === 1, null, 15000);
    await until(p, () => __table().candles === 2, null, 25000);
    assert.equal(await p.evaluate(() => { const g = T.decor("rh-table").pop().querySelectorAll('[data-slot="candles"] .glow'); return [...g].map((x) => getComputedStyle(x).animationName).join(); }), "none,none");
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }, "2028-09-20"), timeout: 90000 });

  h.test("the first day's morning: the horn lies on the table, the family comes and walks off", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().horn === 1, null, 15000);
    await until(p, () => __seen("child").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a Saturday first day's morning: no horn", async (p) => {
    await install(p);
    await until(p, () => __table() && __seen("parent").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(6000, () => __table() && __table().horn > 0)), false);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "morning", rising: true }, "2027-10-02"), timeout: 90000 });

  h.test("the first afternoon: the water runs on a card, the family stands at it and casts crumbs", async (p) => {
    await install(p);
    await until(p, () => T.decor("rh-water").length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __table()), null, "no table by the water");
    await until(p, () => __seen("child").length === 1, null, 25000);
  }, { mode: "window", cfg: cfg("day:0", { condition: "partlycloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("a Saturday first day's afternoon: a walk, no water", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __ever(5000, () => T.decor("rh-water").length > 0)), false);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "afternoon", rising: false }, "2027-10-02"), timeout: 90000 });

  h.test("the second day's evening: the cloth folded, the bare table left", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().cloth === 1, null, 15000);
    await until(p, () => __table().cloth === 0 && __table().apples === 0, null, 30000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "clear-night", phase: "night", rising: false }, "2028-09-22"), timeout: 90000 });

  h.test("on its real dates: the eve of 2028 is 20 September", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2028-09-20", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
