// De Vierdaagse on the mock dashboard: the column on the cards with the
// roadside tree (Tuesday to Thursday), the Via Gladiola on Friday (buckets
// of gladioli, onlookers, a flower handed to each walker, the medal pinned
// on), Friday evening, the rest in the shade in the heat and none in rain,
// a phone, and no cards. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vierdaagse-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (day, wx) => ({ ...ON, seasonal_preview: `${ID}:day:${day}`, preview: { date: "2026-12-01", temperature: 18, ...wx } });
const SUN = { condition: "sunny", phase: "afternoon" };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (a) => { const img = a.querySelector("img.st"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__bucketFrames = () => T.decor("vd-glads").map((b) => { const el = b.querySelector("[data-spot]"), img = el && el.querySelector("img"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / el.offsetWidth) + 0 : null; });
  window.__max = {};
  window.__track = (key, fn) => { const tick = () => { __max[key] = Math.max(__max[key] || 0, fn()); requestAnimationFrame(tick); }; tick(); };
});
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("De Vierdaagse", () => {
  h.test("Tuesday afternoon, mild sun: the column of walkers and the roadside tree; no buckets, no onlookers", async (p) => {
    await install(p);
    await until(p, () => T.decor("vd-boom").length === 1, null, 15000);
    await until(p, () => __seen("walker").length >= 3, null, 30000);
    assert.equal(await ever(p, () => T.decor("vd-glads").length > 0 || __seen("publiek").length > 0, 8000), false);
  }, { mode: "window", cfg: cfg(0, SUN), timeout: 90000 });

  h.test("Friday afternoon: buckets of gladioli, an onlooker, a flower in a walker's hand, the medal pinned on, a bucket emptier", async (p) => {
    await install(p);
    await until(p, () => T.decor("vd-glads").length >= 1, null, 15000);
    await until(p, () => __seen("publiek").length >= 1, null, 30000);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="prop"]')), null, 30000);
    await until(p, () => __bucketFrames().some((f) => f > 0), null, 10000);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="pin"]')), null, 30000);
  }, { mode: "window", cfg: cfg(3, SUN), timeout: 120000 });

  h.test("Friday evening: a finisher wears the medal, one bucket stands", async (p) => {
    await install(p);
    await until(p, () => T.decor("vd-glads").length === 1, null, 15000);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="pin"]')), null, 30000);
  }, { mode: "window", cfg: cfg(3, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("Thursday afternoon in the heat: the walkers sit in the tree's shade", async (p) => {
    await install(p);
    await until(p, () => T.decor("vd-boom").length === 1 && T.decor("vd-boom")[0].querySelector("[data-shade]"), null, 15000);
    await until(p, () => __seen("walker").filter((a) => [12, 13, 14].includes(__frame(a))).length >= 2, null, 40000);
  }, { mode: "window", cfg: cfg(2, { ...SUN, temperature: 33 }), timeout: 90000 });

  h.test("Thursday afternoon in rain: umbrellas, and nobody sits", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await ever(p, () => __seen("walker").some((a) => [12, 13, 14].includes(__frame(a))), 25000), false);
    assert.equal(await p.evaluate(() => T.decor("vd-boom")[0] && !!T.decor("vd-boom")[0].querySelector("[data-shade]")), false, "no shade without sun");
  }, { mode: "window", cfg: cfg(2, { condition: "rainy", phase: "afternoon", temperature: 15 }), timeout: 90000 });

  h.test("Wednesday morning: the column walks", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 3, null, 30000);
  }, { mode: "window", cfg: cfg(1, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("a phone, Friday afternoon: at most three walkers, one onlooker, one bucket", async (p) => {
    await install(p);
    await p.evaluate(() => { __track("walker", () => __seen("walker").length); __track("publiek", () => __seen("publiek").length); __track("bucket", () => T.decor("vd-glads").length); });
    await until(p, () => __seen("walker").length >= 1, null, 30000);
    await ever(p, () => false, 20000);
    const m = await p.evaluate(() => __max);
    assert.ok(m.walker <= 3 && m.publiek <= 1 && m.bucket <= 1, JSON.stringify(m));
  }, { mode: "window", viewport: PHONE, cfg: cfg(3, SUN), timeout: 90000 });

  h.test("no cards: the column strolls along the bottom edge; on Friday with flowers in hand", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 30000);
  }, { mode: "window", cfg: cfg(0, SUN), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards, Friday: the walkers carry gladioli along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6 && a.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg(3, SUN), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
