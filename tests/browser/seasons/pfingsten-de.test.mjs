// Pfingsten on the mock dashboard: the Saturday (the birch carried home,
// ribbons tied on, stood by the door at night), Whit Sunday (she finds it,
// the garlanded ox, the cloth on the grass, the walk in rain) and Whit
// Monday (the Pfingstl). Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingsten-de";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 17, condition: "sunny", phase: "morning", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__birch = (id = "pfingsten-door") => T.decor(id).map((b) => b.querySelector(".birch")).filter(Boolean).length;
});
const count = (p, id) => p.evaluate((i) => T.decor(i).length, id);

describe("Pfingsten", () => {
  h.test("Saturday morning: the birch is carried home past a house that has none yet", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __seen("lad").some((a) => a.querySelector('[data-look="carried"]')), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("Saturday afternoon: ribbons are tied on a standing birch", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-stand").length === 1, null, 15000);
    await until(p, () => __seen("lass").length === 1, null, 30000);
    await until(p, () => T.decor("pfingsten-stand")[0].querySelector(".birch img").style.transform !== "translateX(0px)", null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "afternoon" }), timeout: 90000 });

  h.test("Saturday night: the young man stands the birch beside the door", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __seen("lad").length === 1, null, 30000);
    await until(p, () => __birch() === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 90000 });

  h.test("Sunday dawn: the birch stands at the door and in the village, and she comes out to find it", async (p) => {
    await install(p);
    await until(p, () => __birch() === 1 && __birch("pfingsten-village") === 1, null, 15000);
    await until(p, () => __seen("lass").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dawn" }), timeout: 90000 });

  h.test("Sunday afternoon: the ox is led by, then two sit on the cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("oxled").length === 1, null, 30000);
    await until(p, () => T.decor("pfingsten-cloth").length === 1 && __seen("lass").length === 1, null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 150000 });

  h.test("Sunday in the rain: no cloth, the two come under umbrellas", async (p) => {
    await install(p);
    await until(p, () => __seen("lad").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await count(p, "pfingsten-cloth"), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("Monday: the Pfingstl walks through; the birches still stand", async (p) => {
    await install(p);
    await until(p, () => __birch() === 1, null, 15000);
    await until(p, () => __seen("pfingstl").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`), timeout: 90000 });
});
