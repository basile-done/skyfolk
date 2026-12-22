// La Saint-Martin on the mock dashboard: the day before (the beets waiting,
// the carving, the lantern on the windowsill) and the day (the doorsteps, the
// row of lanterns, the walk: lanterns, the donkey behind the dune, the buns),
// hoods in rain, hands round the lanterns in wind, no cards, and the real
// dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-martin-fr";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 9, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__spot = (id) => { const d = T.decor(id)[0]; return d ? __frame(d.querySelector("[data-spot]")) : null; };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("La Saint-Martin", () => {
  h.test("the walk at dusk: beet lanterns, the donkey's ears behind the dune, the donkey found, a bun for each child", async (p) => {
    await install(p);
    await until(p, () => T.decor("dune").length === 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
    await until(p, () => __seen("lantern-child").length >= 2 && __seen("lantern-child").every((a) => a.querySelector('[data-look="lantern"]') && a.querySelector(".glow")), null, 30000);
    assert.equal(await p.evaluate(() => __seen("donkey").length), 0, "not yet found");
    await until(p, () => __spot("dune") >= 2, null, 30000);
    await until(p, () => __seen("donkey").length === 1, null, 15000);
    await until(p, () => __seen("neighbour").length === 1, null, 15000);
    await until(p, () => { const k = __seen("lantern-child"); return k.length >= 2 && k.every((a) => a.querySelector('[data-look="bun"]')); }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  h.test("the walk in rain: every child's hood up, no umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => a.querySelector('[data-look="hood"]') && !a.querySelector('[data-look="umbrella"]'))));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the walk in wind: a hand round each lantern (the shielded frames), the grass leaning", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => __frame(a.querySelector('[data-look="lantern"]')) >= 4)));
    assert.equal(await p.evaluate(() => __spot("dune") % 2), 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "dusk" }), timeout: 90000 });

  h.test("the walk on a phone at night: the dune, the children and the donkey", async (p) => {
    await install(p);
    await until(p, () => T.decor("dune").length === 1, null, 15000);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    await until(p, () => __seen("donkey").length === 1, null, 40000);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the day by daylight: the lanterns in a row, two children come to look", async (p) => {
    await install(p);
    await until(p, () => T.decor("row").length === 1, null, 15000);
    await until(p, () => __seen("child-0").length && __seen("child-1").length, null, 30000);
    await until(p, () => __frame(__seen("child-0")[0] && __seen("child-0")[0].querySelector("img.st")) === 9, null, 30000);
    assert.equal(await p.evaluate(() => __seen("lantern-child").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day's small hours: the doorstep and the cat", async (p) => {
    await install(p);
    await until(p, () => T.decor("door").length === 1 && __seen("cat").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day before, small hours: the beets and the cat", async (p) => {
    await install(p);
    await until(p, () => T.decor("beets").length === 1 && __seen("cat").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day before, morning: the beet on the table goes a stage further while the child carves", async (p) => {
    await install(p);
    await until(p, () => __spot("table") === 1, null, 15000);
    await until(p, () => __seen("child-1").some((a) => [7, 8].includes(__frame(a.querySelector("img.st")))), null, 30000);
    await until(p, () => __spot("table") === 2, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day before, dusk: the lantern on the windowsill with its glow, and the child", async (p) => {
    await install(p);
    await until(p, () => T.decor("window").length === 1 && !!T.decor("window")[0].querySelector(".glow"), null, 15000);
    await until(p, () => __seen("child-0").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "dusk" }), timeout: 60000 });

  h.test("no cards: the children and the donkey stroll along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 1 && __seen("donkey").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("dune").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): the day before on 9 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", "afternoon"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: the walk on 10 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("11 November plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "saint-martin-fr"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-11", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });
});
