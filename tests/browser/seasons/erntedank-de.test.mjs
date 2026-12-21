// Erntedank on the mock dashboard: on the Saturday the frame under the shed
// roof and an arch bound by the two women; on the Sunday morning the wagon
// bringing the crown to its stand and baskets carried into the church; the
// afternoon's visitors beside the crown, never on it; the ribbons in the wind;
// rain putting a roof over the stand; the small hours with the farmer's
// steady lantern; the real date. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "erntedank-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (part, wx, date = "2026-06-03") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 16, ...wx } });
const install = (p) => p.evaluate(() => {
  // a decoration's slots as its newest box shows them
  window.__slots = (id) => {
    const bs = T.decor(id), b = bs[bs.length - 1];
    if (!b) return null;
    const o = {};
    for (const el of b.querySelectorAll("[data-slot]")) o[el.dataset.slot] = +el.dataset.state;
    return o;
  };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  // the visible figures standing over a decoration's box (their feet inside it, by more than 4 px)
  window.__onDecor = (id) => {
    const bs = T.decor(id), b = bs[bs.length - 1];
    if (!b) return [];
    const r = b.getBoundingClientRect();
    return [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => {
      if (+getComputedStyle(a).opacity < 0.9 || a.dataset.sfActor === "wagon") return false;
      const q = a.getBoundingClientRect(), cx = (q.left + q.right) / 2;
      return cx > r.left + 4 && cx < r.right - 4 && Math.abs(q.bottom - r.bottom) < 12;
    }).map((a) => a.dataset.sfActor);
  };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});

describe("Erntedank", () => {
  h.test("the Saturday morning: the frame under the shed roof, two women at it, and an arch bound", async (p) => {
    await install(p);
    await until(p, () => __slots("shed") && __slots("shed").frame === 4, null, 15000);
    await until(p, () => __seen("woman").length === 2, null, 20000);
    await until(p, () => __slots("shed").frame > 4, null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the Saturday at dusk: the flowers and the ribbons go on (the last frame)", async (p) => {
    await install(p);
    await until(p, () => __slots("shed") && __slots("shed").frame === 16, null, 15000);
    await until(p, () => __slots("shed").frame === 18, null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the Sunday morning: the wagon brings the crown to its empty stand, then baskets go into the church", async (p) => {
    await install(p);
    await until(p, () => __slots("crown") && __slots("crown").crown === 0, null, 15000);
    await until(p, () => __seen("wagon").length === 1, null, 20000);
    // it drives a readable way (along its card, or along the bottom of the screen) before the crown is set up
    const way = await p.evaluate(async () => {
      let lo = Infinity, hi = -Infinity;
      for (let t = 0; t < 15000 && __slots("crown").crown !== 1; t += 100) {
        for (const a of __seen("wagon")) { const r = a.getBoundingClientRect(); lo = Math.min(lo, r.left); hi = Math.max(hi, r.left); }
        await __sleep(100);
      }
      return hi - lo;
    });
    assert.ok(way >= 80, `the wagon drove ${Math.round(way)} px`);
    await until(p, () => __slots("crown").crown === 1, null, 30000);
    await until(p, () => __slots("church") && __slots("church").heap >= 1, null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), timeout: 150000 });

  h.test("the Sunday morning in snow: no snow on the empty stand; it comes with the crown", async (p) => {
    await install(p);
    const snow = () => p.evaluate(() => !!T.decor("crown").pop().querySelector('[data-slot="snow"] img'));
    await until(p, () => __slots("crown") && __slots("crown").crown === 0, null, 15000);
    assert.equal(await snow(), false);
    await until(p, () => __slots("crown").crown === 1, null, 40000);
    await until(p, () => !!T.decor("crown").pop().querySelector('[data-slot="snow"] img'), null, 5000);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "morning", rising: true, temperature: -1 }), timeout: 120000 });

  h.test("the Sunday afternoon: the crown with its ribbons fluttering, visitors beside it and never on it", async (p) => {
    await install(p);
    await until(p, () => __slots("crown") && __slots("crown").crown === 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("crown").pop().querySelector('[data-slot="ribbons"] img').getAnimations().length > 0), "the ribbons move");
    await until(p, () => __seen("villager").length + __seen("farmer").length > 0, null, 20000);
    assert.equal(await p.evaluate(() => __ever(8000, () => __onDecor("crown").length > 0 || __onDecor("church").length > 0)), false);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("rain: the crown's stand has its small roof and the ribbons hang still", async (p) => {
    await install(p);
    await until(p, () => __slots("crown") && __slots("crown").stand === 1 && __slots("crown").crown === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("crown").pop().querySelector('[data-slot="ribbons"] img').getAnimations().length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon", rising: false, temperature: 9 }), timeout: 90000 });

  h.test("the Sunday's small hours: the wagon with the crown, the farmer's lantern a steady glow", async (p) => {
    await install(p);
    await until(p, () => __slots("wagon") !== null, null, 15000);
    await until(p, () => __seen("farmer").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => [...__seen("farmer")[0].querySelectorAll(".glow")].every((g) => getComputedStyle(g).animationName === "none")), true);
    assert.equal(await p.evaluate(() => __ever(4000, () => __seen("child").length + __seen("youth").length > 0)), false);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("on its real dates: 3 October 2027 is the day", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-10-03", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
