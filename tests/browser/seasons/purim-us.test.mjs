// Purim on the mock dashboard: the eve's evening (a row of children whirling
// their rattles, the clatter rising, the tin rattle among them), the eve's
// dusk (the walk with the rattles still, or nothing, as EVE_PHASES says),
// the eve's daylight playing nothing (the fast), the dawn's tray and basket
// at the table, the afternoon's basket at the neighbour's door (a bag given
// back with BASKET_RETURN), the laid table at dusk, the parent's umbrella in
// the rain, snow on crowns and heads, the leap year's real date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "purim-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 8, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__raised = () => [...document.querySelectorAll('#skyfolk-show [data-look="rattle"]')].filter((r) => parseFloat(r.style.top) < 0).length;
  window.__f = (id) => { const b = T.decor(id).pop(); const el = b && b.querySelector("[data-f]"); return el ? +el.dataset.f : -1; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});
const ctxOf = (p) => until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.ctx) return null; const c = r.ctx(); return [c.season, c.part, c.dayIndex]; }, null, 20000).then((v) => v.jsonValue());

describe("Purim", () => {
  h.test("the eve's evening: the three in costume stand in a row and whirl their rattles, the king's of tin; ticks rise", async (p) => {
    await install(p);
    await until(p, () => __seen("queen").length && __seen("king").length && __seen("fairy").length, null, 30000);
    await until(p, () => __raised() >= 3, null, 30000);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].length >= 3));
    // the king's rattle shows a tin frame (5 to 9): read from the strip's shift
    const tin = await p.evaluate(() => {
      const k = __seen("king")[0], box = k && k.querySelector('[data-look="rattle"]'), img = box && box.querySelector("img");
      if (!img) return -1;
      const m = new DOMMatrix(getComputedStyle(img).transform);
      return Math.round(-m.m41 / box.offsetWidth);
    });
    assert.ok(tin >= 5 && tin <= 9, `the king's rattle on frame ${tin}`);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the eve's dusk: the walk in costume with the rattles still, or nothing while the fast lasts (EVE_PHASES)", async (p) => {
    await install(p);
    const dusk = await p.evaluate(() => { const ph = sfTest.season("purim-us").internals.EVE_PHASES; return !ph || ph.includes("dusk"); });
    if (dusk) await until(p, () => __seen("queen").length === 1 && __seen("parent").length === 1, null, 30000);
    else assert.equal(await p.evaluate(() => __ever(8000, () => __seen("queen").length > 0)), false, "nobody in costume");
    assert.equal(await p.evaluate(() => __ever(8000, () => __raised() > 0)), false, "no rattle raised");
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dawn: the tray set on the table, the basket packed (the tray down to one)", async (p) => {
    await install(p);
    await until(p, () => __f("table") >= 0, null, 20000);
    await until(p, () => __f("table") === 1, null, 30000);
    await until(p, () => __f("table") === 3, null, 30000);
    assert.ok(await p.evaluate(() => __seen("queen").some((a) => a.querySelector('[data-look="basket"]'))));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true, temperature: 4 }), timeout: 90000 });

  h.test("the afternoon: the queen carries the basket to the door, which opens; it is taken (a bag back with BASKET_RETURN)", async (p) => {
    await install(p);
    const back = await p.evaluate(() => sfTest.season("purim-us").internals.BASKET_RETURN);
    await until(p, () => T.decor("house").length > 0, null, 20000);
    await until(p, () => __seen("queen").some((a) => a.querySelector('[data-look="basket"]')), null, 30000);
    await until(p, () => __seen("queen").some((a) => !a.querySelector('[data-look="basket"]')), null, 40000);
    assert.equal(await p.evaluate(() => __ever(3000, () => __seen("queen").some((a) => a.querySelector('[data-look="bag"]')))), back);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon", rising: false, temperature: 13 }), timeout: 120000 });

  h.test("dusk: the laid table; a child takes a pastry", async (p) => {
    await install(p);
    await until(p, () => __f("table") === 4, null, 20000);
    await until(p, () => __f("table") === 5, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("rain: the parent walks under the umbrella, the children's hands full", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    assert.equal(await p.evaluate(() => __seen("queen").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon", rising: false, temperature: 9 }), timeout: 90000 });

  h.test("snow: the parade goes on, snow on the crowns and heads", async (p) => {
    await install(p);
    await until(p, () => __seen("queen").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "morning", rising: true, temperature: -4 }), timeout: 90000 });

  h.test("on its real dates, switched on: 22 March 2027 (the leap year's eve) at night plays the eve", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __seen("queen").length > 0, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-22", condition: "clear-night", phase: "night", rising: false } }, timeout: 60000 });

  h.test("22 March 2027 in the morning plays nothing of it (the Fast of Esther)", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "purim-us") || document.querySelector('#skyfolk-show [data-sf-actor="queen"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-03-22", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
