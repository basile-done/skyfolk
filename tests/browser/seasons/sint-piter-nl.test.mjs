// Sint Piter on the mock dashboard: the two days before (the rider in the
// white cloak on the black horse with the children beside him, the school
// visit, the boot in the shop window), the day (the balloons, the farewell at
// the quay with the boat leaving, the shoe and the sack, the stable, the
// empty quay), a phone, no cards, and the real dates with the show switched
// on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sint-piter-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("sint-piter-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__has = (actor, look) => __seen(actor).some((a) => a.querySelector(`[data-look="${look}"]`));
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite) && !i.closest("[data-sf-actor]"));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Sint Piter", () => {
  h.test("the days before, in the afternoon: the rider on the black horse with children beside him", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __has("horse", "rider") && __seen("child").length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("sp-water").length), 0, "no boat on the days before");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("a morning before: the rider gets down at the school door, children at the window, and rides on", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-school")[0] && __has("horse", "rider"), null, 30000);
    await until(p, () => __seen("piter").length === 1 && !__has("horse", "rider"), null, 30000);
    await until(p, () => (__decoF("sp-school", "school") % 4) === 2, null, 30000);
    await until(p, () => __seen("piter").length === 0 && __has("horse", "rider"), null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 120000 });

  h.test("dusk before the day: the child takes its boot from the shop window", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-window")[0] && __seen("child").length === 1, null, 30000);
    await until(p, () => __decoF("sp-window", "shop") % 2 === 1, null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000 });

  h.test("the day at dusk: the children on one rope, he steps into the boat and it leaves while they wave", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("sp-water")[0] && __seen("kids").length === 1 && __has("horse", "rider"), null, 30000);
    await until(p, () => !__has("horse", "rider") && __seen("piter").length === 0 && __seen("boat").length === 1, null, 40000);
    const x0 = await p.evaluate(() => __rect(__seen("boat")[0]).left);
    await until(p, (x) => { const b = __seen("boat")[0]; return !b || Math.abs(__rect(b).left - x) > 60; }, x0, 30000);
    assert.equal(await p.evaluate(() => __seen("kids").length), 1, "the village still there");
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { cols: "1" }, timeout: 120000 });

  h.test("the day at dusk in rain: umbrellas and a blanket under the saddle", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "blanket") && __has("kids", "umbrella"), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }), query: { cols: "1" }, timeout: 90000 });

  h.test("the afternoon of the day: balloons let go, once, then the ride", async (p) => {
    await install(p);
    await until(p, () => __has("child", "balloon"), null, 30000);
    await until(p, () => __flying("balloon0"), null, 30000);
    await until(p, () => __has("horse", "rider"), null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("the night of the day: the boot set out, then the sack by the door", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-door")[0] && __seen("child").length === 1, null, 30000);
    await until(p, () => __decoF("sp-door", "door") % 3 === 1, null, 30000);
    await until(p, () => __decoF("sp-door", "door") % 3 === 2, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the small hours: the horse alone in its stable", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-stable")[0] && __seen("horse").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __has("horse", "rider")), false);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn of the day: the empty quay and a duck", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-quay")[0] && __seen("duck").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("boat").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("a phone: the farewell plays on a narrow card", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-water")[0] && __seen("boat").length === 1 && __has("horse", "rider"), null, 40000);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { stack: "0" }, timeout: 90000 });

  h.test("no cards: the rider goes along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => ["sp-water", "sp-quay", "sp-door", "sp-school"].some((k) => !!T.decor(k)[0])), false);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: 19 February 2027 is the first day before", async (p) => {
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-19", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("21 February 2027 at dusk: the farewell", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("sp-water")[0], null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-21", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("22 February 2027 plays nothing of it (there is no afterglow)", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if (run && run.ctx && run.ctx().season === "sint-piter-nl") return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-22", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
