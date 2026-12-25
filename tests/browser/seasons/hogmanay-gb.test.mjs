// Hogmanay on the mock dashboard: 31 December's sweeping and ring, 1 January's
// visit (the gifts land one by one, the coal on the fire) and pie, 2 January's
// quiet house, the weather, phone width and no cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "hogmanay-gb";
const cfg = (date, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${({ "2026-12-31": 0, "2027-01-01": 1, "2027-01-02": 2 })[date]}`, preview: { date, temperature: 5, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  const root = () => document.querySelector("#skyfolk-show") || document.createElement("div");
  window.__part = (n) => [...document.querySelectorAll(`[data-hm="${n}"]`)];
  window.__actors = (name) => [...root().querySelectorAll(`[data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth;
  });
  window.__look = (name, look) => __actors(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)]).filter((e) => getComputedStyle(e).visibility !== "hidden");
  window.__grate = () => __part("hearth").map((e) => e.dataset.grate);
});

describe("Hogmanay", () => {
  h.test("31 December, morning: the floor is swept, the dust goes and stays gone", async (p) => {
    await install(p);
    await until(p, () => __part("dust").length === 3, null, 20000);
    await until(p, () => __part("held").length === 1, null, 30000);
    await until(p, () => __part("dust").length === 0, null, 60000);
    await until(p, () => __part("broom").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __part("dust").length), 0);
  }, { mode: "window", cfg: cfg("2026-12-31", { phase: "morning" }), timeout: 120000 });

  h.test("31 December, evening: five join in a ring that sways and crosses its arms", async (p) => {
    await install(p);
    await until(p, () => ["ringA", "ringB", "ringC", "ringD", "child"].every((n) => __actors(n).length === 1), null, 40000);
    await until(p, () => __actors("ring").length === 1, null, 40000);
    await until(p, () => ["ringA", "ringB", "ringC", "ringD", "child"].every((n) => __actors(n).length === 0), null, 10000);
    await until(p, () => {
      const img = document.querySelector('[data-sf-actor="ring"] img.st');
      return img && Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) === 2;
    }, null, 30000);
  }, { mode: "window", cfg: cfg("2026-12-31", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("1 January, morning: the visitor comes with his gifts, and they land one by one, the coal on the fire", async (p) => {
    await install(p);
    await until(p, () => __actors("footer").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => ["coal", "short", "bun", "bottle"].map((n) => __look("footer", n).length)), [1, 1, 1, 1]);
    assert.equal(await p.evaluate(() => __part("short").length + __part("bun").length + __part("bottle").length), 0);
    await until(p, () => __grate().includes("coal"), null, 40000);
    await until(p, () => __part("short").length === 1 && __part("bun").length === 0, null, 30000);
    await until(p, () => __part("bottle").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __part("short").length + __part("bun").length), 2);
    assert.equal(await p.evaluate(() => __part("child").length + __actors("child").length), 0);
  }, { mode: "window", cfg: cfg("2027-01-01", { phase: "morning" }), timeout: 120000 });

  h.test("1 January, evening: the pie on the table with the gifts, the guest beside it", async (p) => {
    await install(p);
    await until(p, () => __part("pie").length === 1 && __part("guest").length === 1 && __part("bottle").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("2027-01-01", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("2 January, afternoon: the gifts stay, no pie, a neighbour comes by", async (p) => {
    await install(p);
    await until(p, () => __actors("neighbour").length === 1, null, 40000);
    assert.equal(await p.evaluate(() => __part("bottle").length), 1);
    assert.equal(await p.evaluate(() => __part("pie").length), 0);
  }, { mode: "window", cfg: cfg("2027-01-02", { phase: "afternoon" }), timeout: 90000 });

  h.test("rain: the visitor's umbrella, put away at the door", async (p) => {
    await install(p);
    await until(p, () => __look("footer", "umbrella").length === 1, null, 30000);
    await until(p, () => __actors("footer").length === 1 && __look("footer", "umbrella").length === 0, null, 30000);
  }, { mode: "window", cfg: cfg("2027-01-01", { condition: "rainy", phase: "morning" }), timeout: 90000 });

  h.test("snow on the roof and on the visitor", async (p) => {
    await install(p);
    await until(p, () => __part("snow").length === 1 && __look("footer", "snow").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg("2027-01-01", { condition: "snowy", phase: "morning", temperature: -3 }), timeout: 90000 });

  h.test("hot: the door stands ajar", async (p) => {
    await install(p);
    await until(p, () => __part("door").some((d) => d.dataset.f === "2"), null, 30000);
  }, { mode: "window", cfg: cfg("2027-01-01", { phase: "afternoon", temperature: 33 }), timeout: 60000 });

  h.test("phone width: one house on a card or on the screen's edge, and the visitor arrives", async (p) => {
    await install(p);
    await until(p, () => __actors("footer").length === 1 && __part("shell").length === 1, null, 40000);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg("2027-01-01", { phase: "morning" }), timeout: 90000 });

  h.test("no cards: the house stands on the bottom edge, the visitor reaches its doorstep and gives the gifts", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__edge = () => { const s = __part("shell")[0]; return s && __rect(s); }; });
    await until(p, () => __edge() && Math.abs(__edge().bottom - innerHeight) <= 4, null, 20000);
    await until(p, () => {
      const s = __edge(), a = __actors("footer")[0];
      if (!s || !a) return false;
      const r = __rect(a);
      return Math.abs(r.bottom - innerHeight) <= 6 && r.right > s.left && r.left < s.right;
    }, null, 40000);
    await until(p, () => __grate().includes("coal"), null, 40000);
    await until(p, () => __part("bottle").length === 1, null, 40000);
    assert.ok(await p.evaluate(() => Math.abs(__edge().bottom - innerHeight) <= 4));
  }, { mode: "window", cfg: cfg("2027-01-01", { phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 150000 });
});
