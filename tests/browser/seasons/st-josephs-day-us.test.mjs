// St. Joseph's Day on the mock dashboard: the altar on its card in every
// scene; the small hours (the candles lit, the basket filled), the dawn's
// visit (no knocking while the pageant is off), the visit (a bean handed
// over), the afternoon's long table, the dusk's box (the altar thinned),
// the evening's last visitor, umbrellas and snow outdoors only, the real
// date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-josephs-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 16, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__f = (id) => { const b = T.decor(id).pop(); const el = b && b.querySelector("[data-f]"); return el ? +el.dataset.f : -1; };
  window.__wears = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
});

describe("St. Joseph's Day", () => {
  h.test("the small hours: the altar stands unlit, the host lights it, the basket fills with bags", async (p) => {
    await install(p);
    await until(p, () => __f("sj-altar") === 0, null, 20000);
    await until(p, () => __seen("host").length === 1, null, 20000);
    await until(p, () => __f("sj-altar") === 1 && T.decor("sj-altar").pop().querySelectorAll('[data-sj="glow"]').length === 4, null, 30000);
    await until(p, () => __f("sj-basket") === 2, null, 40000);
    assert.ok(await p.evaluate(() => __seen("child").length === 1));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("dawn: the visit at the lit altar; no doors and no players while the pageant is off", async (p) => {
    await install(p);
    await until(p, () => __seen("visitor").length >= 1, null, 30000);
    await until(p, () => __seen("host").length === 1, null, 60000);
    assert.equal(await p.evaluate(() => __f("sj-altar")), 1);
    assert.ok(await p.evaluate(() => !T.decor("sj-door0").length && !__seen("joseph").length && !__seen("mary").length));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the afternoon's visit: visitors at the altar, a bean handed over; then the long table fills", async (p) => {
    await install(p);
    await until(p, () => __seen("visitor").length >= 2, null, 30000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sj="hand"]') || __wears("visitor", "bean"), null, 60000);
    await until(p, () => T.decor("sj-table").length > 0, null, 90000);
    await until(p, () => __f("sj-table") >= 2, null, 90000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false, temperature: 22 }), timeout: 200000 });

  h.test("dusk: the bread goes into the box (the altar thins), the box is carried", async (p) => {
    await install(p);
    await until(p, () => __f("sj-altar") === 1, null, 20000);
    await until(p, () => __f("sj-altar") === 2, null, 40000);
    await until(p, () => __wears("host", "box") || __wears("child", "box"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("the evening: the thinner altar, the last visitor, the host and the child", async (p) => {
    await install(p);
    await until(p, () => __f("sj-altar") === 2, null, 20000);
    await until(p, () => __seen("visitor").length >= 1 && __seen("host").length === 1 && __seen("child").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain: visitors under umbrellas outdoors; the host at the altar has none", async (p) => {
    await install(p);
    await until(p, () => __wears("visitor", "umbrella") || __wears("joseph", "umbrella"), null, 40000);
    await until(p, () => __seen("host").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => __wears("host", "umbrella")), false);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true, temperature: 12 }), timeout: 150000 });

  h.test("snow, freezing: a visitor with snow on the way; the host at the altar has none; the altar unchanged", async (p) => {
    await install(p);
    await until(p, () => __f("sj-altar") === 1, null, 20000);
    await until(p, () => __wears("visitor", "snow"), null, 40000);
    await until(p, () => __seen("host").length === 1, null, 90000);
    assert.equal(await p.evaluate(() => __wears("host", "snow")), false);
    assert.equal(await p.evaluate(() => __f("sj-altar")), 1);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", rising: false, temperature: -4 }), timeout: 150000 });

  h.test("on its real date, switched on: 19 March 2027 plays the day", async (p) => {
    await install(p);
    const got = await until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.ctx) return null; const c = r.ctx(); return [c.season, c.part]; }, null, 20000).then((v) => v.jsonValue());
    assert.deepEqual(got, [ID, "day"]);
    await until(p, () => T.decor("sj-altar").length > 0, null, 20000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-19", condition: "sunny", phase: "afternoon" } }, timeout: 60000 });
});
