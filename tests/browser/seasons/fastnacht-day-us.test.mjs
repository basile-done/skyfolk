// Fastnacht Day on the mock dashboard: the kitchen on a card; in the small
// hours the stove lit from cold; in the morning the family down the stairs
// and the lad in his nightcap last; in the afternoon the tools greased one
// by one; on Ash Wednesday the lad carries the bucket out to the ash pile,
// under an umbrella in the rain while nobody in the kitchen has one; the
// tools under snow; the evening's stove down to its embers; the real dates
// with the show switched on. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fastnacht-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__fn = () => (sfTest.SHOW.run && sfTest.SHOW.run.fnd) || {};
  window.__lit = () => { const b = T.decor("kitchen").pop(), g = b && b.querySelector(".ember-g"); return g ? +g.style.opacity : null; };
});

describe("Fastnacht Day", () => {
  h.test("the small hours: the cook comes down and the stove goes from cold to lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("kitchen").length && __lit() === 0, null, 15000);
    await until(p, () => __seen("cook").length === 1, null, 15000);
    await until(p, () => __lit() === 1, null, 20000);
    assert.ok(await p.evaluate(() => !!T.decor("kitchen").pop().querySelector("[data-pot]")), "the pot set on the stove");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the morning: the family comes down the stairs, the lad last in his nightcap; the plate on the table", async (p) => {
    await install(p);
    await until(p, () => __seen("cook").length === 1 && T.decor("kitchen").pop().querySelector("[data-plate]"), null, 15000);
    await until(p, () => __seen("farmer").length === 1, null, 20000);
    await until(p, () => __seen("lad").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("cook").length + __seen("farmer").length + __seen("child").length), 3, "the three already down");
    await until(p, () => __fn().kit && sfTest.SHOW.run.owner.fnDate.st.teased, null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the afternoon: the tools on another card, greased one by one", async (p) => {
    await install(p);
    await until(p, () => T.decor("tools").length && __seen("farmer").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => ["plough", "hoe", "scythe"].map((k) => __fn().tools.data[k])), [0, 0, 0]);
    await until(p, () => ["plough", "hoe", "scythe"].every((k) => __fn().tools.data[k] === 1), null, 60000);
    assert.equal(await p.evaluate(() => __fn().tools.data.el !== __fn().kit.data.el), true, "not the kitchen's card");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("Ash Wednesday morning: the stove's ashes carried out to the pile; in the rain an umbrella outside only", async (p) => {
    await install(p);
    await until(p, () => T.decor("ashpile").length && __seen("cook").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')].filter((u) => getComputedStyle(u).visibility !== "hidden").length), 0, "nobody in the kitchen under an umbrella");
    await until(p, () => __seen("lad").some((a) => a.querySelector('[data-look="prop"]')), null, 40000);
    await until(p, () => __seen("lad").some((a) => { const u = a.querySelector('[data-look="umbrella"]'); return u && getComputedStyle(u).visibility !== "hidden"; }), null, 15000);
    await until(p, () => __fn().pile.data.f === 3 && sfTest.SHOW.run.owner.fnDate.st.ashes, null, 60000);
  }, { mode: "window", cfg: cfg("after", { condition: "rainy", phase: "morning", rising: true, temperature: 8 }), timeout: 150000 });

  h.test("the afternoon in snow: the tools under snow, brushed off and greased; the farmer outside in snow", async (p) => {
    await install(p);
    await until(p, () => T.decor("tools").length && __seen("farmer").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => ["plough", "hoe", "scythe"].map((k) => __fn().tools.data[k])), [2, 2, 2], "snow on the tools");
    assert.ok(await p.evaluate(() => __seen("farmer").some((a) => a.querySelector('[data-look="snow"]'))), "snow on the farmer out on the cards");
    await until(p, () => ["plough", "hoe", "scythe"].every((k) => __fn().tools.data[k] === 1), null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "afternoon", rising: false, temperature: -2 }), timeout: 120000 });

  h.test("the evening: at the table, up the stairs one by one, the stove down to its embers", async (p) => {
    await install(p);
    await until(p, () => T.decor("kitchen").length && __seen("cook").length === 1, null, 20000);
    await until(p, () => __seen("lad").length === 1, null, 30000);
    await until(p, () => __fn().kit.data.f === 3, null, 90000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("on its real dates: Shrove Tuesday 2027 is 9 February, Ash Wednesday the 10th", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-09", condition: "sunny", phase: "morning" } }, timeout: 60000 });
  h.test("Ash Wednesday 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "after"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
