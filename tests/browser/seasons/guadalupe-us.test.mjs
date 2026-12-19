// Our Lady of Guadalupe on the mock dashboard: the eve's crossings by day,
// the pilgrims' walk in the evening, the serenade at the lit church before
// dawn (musicians and singers facing it, the walkers of the
// night arriving), the morning's roses with a guitar and a trumpet by the
// steps (a bunch laid on the ledge), the evening's roses with people coming
// out, the singers' umbrellas in the rain, snow on the roof and on the
// singers in the small hours, and its real date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "guadalupe-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 2, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__church = () => { const b = T.decor("guadalupe-church").pop(); const el = b && b.querySelector("[data-church]"); return el ? { f: +el.dataset.church, roses: b.querySelectorAll("[data-roses]").length, box: b.getBoundingClientRect() } : null; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});
const ctxOf = (p) => until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.ctx) return null; const c = r.ctx(); return [c.season, c.part, c.dayIndex]; }, null, 20000).then((v) => v.jsonValue());

describe("Our Lady of Guadalupe", () => {
  h.test("the eve by day: someone crosses the cards (roses, a guitar, or a walker with the child); no church", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length || __seen("guitar").length || __seen("walker").length, null, 30000);
    assert.equal(await p.evaluate(() => __church()), null);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "morning", rising: true, temperature: 8 }), timeout: 90000 });

  h.test("the eve's evening: the pilgrims walk the cards in a line, a carrier and the child among them; no church", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 2 && __seen("carrier").length && __seen("child").length, null, 40000);
    assert.equal(await p.evaluate(() => __church()), null);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the small hours: the lit church; musicians and singers stand facing it and play; two walkers arrive", async (p) => {
    await install(p);
    await until(p, () => { const c = __church(); return c && c.f === 1; }, null, 20000);
    await until(p, () => __seen("guitar").length && __seen("trumpet").length && __seen("singer").length, null, 30000);
    // everyone stands short of the church, on the door's side
    const ok = await p.evaluate(() => {
      const c = __church(), mid = c.box.left + c.box.width / 2;
      const all = ["guitar", "trumpet", "violin", "singer", "child"].flatMap((n) => __seen(n)).map((a) => a.getBoundingClientRect());
      const left = all.every((r) => r.right < mid), right = all.every((r) => r.left > mid);
      return all.length >= 3 && (left || right);
    });
    assert.ok(ok, "the crowd stands on one side of the church");
    await until(p, () => __seen("walker").length >= 1, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true, temperature: -4 }), timeout: 120000 });

  h.test("the morning: a guitar and a trumpet by the steps; roses carried in, one bunch laid on the ledge", async (p) => {
    await install(p);
    await until(p, () => __church(), null, 20000);
    assert.equal(await p.evaluate(() => __church().f), 0, "by day the window is dark");
    await until(p, () => __seen("guitar").length && __seen("trumpet").length, null, 30000);
    await until(p, () => __seen("carrier").length, null, 30000);
    await until(p, () => __church() && __church().roses >= 1, null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true, temperature: 3 }), timeout: 120000 });

  h.test("rain at the serenade: the singers under umbrellas, the musicians without", async (p) => {
    await install(p);
    await until(p, () => __seen("singer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    assert.equal(await p.evaluate(() => [...__seen("guitar"), ...__seen("trumpet"), ...__seen("violin")].some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn", rising: true, temperature: 5 }), timeout: 90000 });

  h.test("the small hours in snow: the lit church with snow on its roof, snow on a singer; the image's niche as in the lit frame", async (p) => {
    await install(p);
    await until(p, () => { const c = __church(); return c && c.f === 3; }, null, 20000);
    await until(p, () => __seen("singer").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
    const same = await p.evaluate(() => {
      const I = sfTest.season("guadalupe-us").internals, [f1, f3] = [I.CHURCH[1], I.CHURCH[3]], n = I.IMAGE_ROWS.length, w = I.IMAGE_ROWS[0].length + 2;
      const x0 = I.CH.niche[0], rows = (f) => f.slice(14, 15 + n + 1).map((r) => r.slice(x0, x0 + w)).join("|");
      return rows(f1) === rows(f3);
    });
    assert.ok(same, "no snow on the image or its frame");
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "night", rising: true, temperature: -3 }), timeout: 90000 });

  h.test("on its real date, switched on: 12 December 2027 in the evening plays the day's roses at the lit church", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => { const c = __church(); return c && c.f % 2 === 1; }, null, 30000);
    await until(p, () => __seen("carrier").length, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-12", condition: "clear-night", phase: "night", rising: false, temperature: -2 } }, timeout: 90000 });
});
