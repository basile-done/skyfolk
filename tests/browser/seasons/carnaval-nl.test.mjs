// Carnaval on the mock dashboard: Sunday morning (the adjutant lifts the
// key down, the prince opens the town hall), Monday morning (the band at two
// cafés on a desktop, one on a phone), Tuesday evening (the plot by lantern
// light, its glow steady), the phone (never more than four on the cards,
// with the band and with the float),
// and the real dates with the show switched on. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 8, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__decoF = (id) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf(b.querySelector("img")) : null; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Carnaval", () => {
  h.test("Sunday morning: the prince and the adjutant at the town hall; the key comes off its hook and the doors open", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => T.decor("raadhuis").length > 0 && __seen("prins").length === 1 && __seen("adjudant").length === 1, null, 25000);
    await until(p, () => __decoF("raadhuis") % 3 === 1, null, 25000);
    await until(p, () => __decoF("raadhuis") % 3 === 2, null, 20000);
  }, { mode: "window", cfg: cfg("day:0", { condition: "sunny", phase: "morning", rising: true }), query: { cols: "1" }, timeout: 120000 });

  h.test("Monday morning: the band plays at two cafés on a desktop", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => T.decor("cafe").length === 2 && __seen("muzikant").length >= 2, null, 25000);
    await until(p, () => T.decor("cafe").some((b) => __frameOf(b.querySelector("img")) % 5 >= 2), null, 30000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("Monday morning on a phone: one café, and never more than four on the cards", async (p) => {
    await install(p);
    await until(p, () => T.decor("cafe").length === 1 && __seen("muzikant").length >= 1, null, 25000);
    let most = 0;
    for (let t = 0; t < 120; t++) { most = Math.max(most, await p.evaluate(() => __seen().length)); await new Promise((r) => setTimeout(r, 100)); }
    assert.ok(most <= 4, `${most}`);
    assert.equal(await p.evaluate(() => T.decor("cafe").length), 1);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day:1", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("Sunday afternoon on a phone: the float, the prince and one onlooker, never more than four on the cards", async (p) => {
    await install(p);
    await until(p, () => __seen("tractor").length === 1 && __seen("prins").length === 1, null, 30000);
    let most = 0;
    for (let t = 0; t < 100; t++) { most = Math.max(most, await p.evaluate(() => __seen().length)); await new Promise((r) => setTimeout(r, 100)); }
    assert.ok(most <= 4, `${most}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day:0", { condition: "sunny", phase: "afternoon", rising: false }), timeout: 120000 });

  h.test("Tuesday evening: the plot by lantern light; its glow is steady", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 2]);
    await until(p, () => T.decor("kuil").length > 0 && __seen("prins").length === 1, null, 25000);
    const moving = await p.evaluate(() => [...document.querySelectorAll(".glow")].filter((g) => g.closest('[data-sf-decor="kuil"]') && g.getAnimations().some((a) => a.playState === "running")).length);
    assert.equal(moving, 0);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-decor="kuil"] .glow')), "the lantern glows");
  }, { mode: "window", cfg: cfg("day:2", { condition: "clear-night", phase: "night", rising: false }), query: { cols: "1" }, timeout: 120000 });

  h.test("on its real dates: Friday 5 February 2027 is the first lead-up day, Ash Wednesday the afterglow", async (p) => {
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-05", condition: "sunny", phase: "morning" } }, timeout: 60000 });
  h.test("on its real dates: Ash Wednesday 10 February 2027", async (p) => {
    assert.deepEqual(await ctxOf(p), [ID, "after", 0]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-10", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
