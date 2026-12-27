// St. Patrick's Day on the mock dashboard: the small figure setting the
// shamrocks before dawn; the parent and the child hanging the rest and
// pinning one on each coat at dawn, then the pinch with the green hat and
// scarf; the river at the foot of the screen turning green in the morning;
// the parade with its banner, pipers, drummer and dancers; the table laid at
// dusk; the band under umbrellas in the rain and the green puddles; snow on
// the shamrocks and the band; the real
// date with the show switched on. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-patricks-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 9, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sp = () => (sfTest.SHOW.run && sfTest.SHOW.run.sp) || {};
  window.__up = () => { const d = __sp().sham; return d && !d.dead ? d.data.spots.filter((s) => s.frame > 0).length : -1; };
});

describe("St. Patrick's Day", () => {
  h.test("the small hours: the small figure tiptoes over the cards and the shamrocks go up one by one", async (p) => {
    await install(p);
    await until(p, () => __up() === 0, null, 15000);
    await until(p, () => __seen("wee").length === 1, null, 15000);
    await until(p, () => __up() >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("parent").length + __seen("drummer").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the parent and the child hang the shamrocks and pin one on each coat; then the pinch and the green hat and scarf", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length === 1 && __seen("child").length === 1, null, 15000);
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="pin"]')) && __seen("parent").some((a) => a.querySelector('[data-look="pin"]')), null, 40000);
    await until(p, () => __seen("friend").length === 1 && __seen("green-friend").length === 1, null, 40000);
    await until(p, () => __seen("friend").some((a) => a.querySelector('[data-look="greens"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 150000 });

  h.test("the morning: the boat crosses the river at the foot of the screen, the water turns green, two watch from a card", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('#skyfolk-show .sp-river[data-water="plain"]') && __seen("boat").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => "sfFixed" in document.querySelector('#skyfolk-show .sp-river').dataset), true, "fixed to the screen");
    await until(p, () => __seen("parent").length === 1 && __seen("child").length === 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show .sp-river[data-water="green"]'), null, 15000);
    await until(p, () => !document.querySelector("#skyfolk-show .sp-river") || __sp().scene !== "dye", null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the afternoon: the banner, two pipers, the drummer and two dancers march; the shamrocks are all up", async (p) => {
    await install(p);
    await until(p, () => __seen("bearer").length === 1 && __seen("bearer")[0].querySelector('[data-look="banner"]'), null, 20000);
    await until(p, () => __seen("piper").length === 2 && __seen("drummer").length === 1 && __seen("dancer").length === 2, null, 30000);
    const up = await p.evaluate(() => { const d = __sp().sham; return d.data.spots.every((s) => s.frame === 1); });
    assert.equal(up, true);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon", rising: false, temperature: 12 }), timeout: 90000 });

  h.test("dusk: the parent brings the plate and the child the loaf; the table is laid", async (p) => {
    await install(p);
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('img[data-look="prop"]')), null, 15000);
    await until(p, () => T.decor("table")[0].querySelector('[data-table="2"]'), null, 40000);
    assert.equal(await p.evaluate(() => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]'))), false, "indoors at the table");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("rain in the afternoon: the band under umbrellas, green puddles on the cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("green-puddles").length >= 1, null, 15000);
    // the puddles lie in the cards, from the top edge down
    assert.ok(await p.evaluate((id) => sfTest.DECOR.list.filter((d) => d.id === id).every((d) => d.boxes.size > 0 && [...d.boxes.values()].every((b) => b.y === Math.round(b.card.top) && b.h <= 8)), "green-puddles"));
    await until(p, () => __seen("drummer").some((a) => a.querySelector('[data-look="umbrella"]')) && __seen("piper").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("snow in the afternoon: the shamrocks with snow on them, snow on the band's caps", async (p) => {
    await install(p);
    await until(p, () => { const d = __sp().sham; return !!d && !d.dead && d.data.spots.length > 0; }, null, 15000);
    assert.ok(await p.evaluate(() => __sp().sham.data.spots.every((s) => s.frame === 2)), "every shamrock up, with snow");
    await until(p, () => ["piper", "drummer"].every((k) => __seen(k).some((a) => a.querySelector('[data-look="snow"]'))), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", rising: false, temperature: -1 }), timeout: 90000 });

  h.test("on its real date: 17 March 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-17", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
