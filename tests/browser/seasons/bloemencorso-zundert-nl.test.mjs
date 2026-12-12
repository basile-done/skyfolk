// Bloemencorso Zundert on the mock dashboard: Friday morning (the tent, a
// builder on the scaffold's deck, a dahlia pressed on, the next zone after
// the cross-fade), Friday night (the work lamp's one steady glow), Sunday
// afternoon (the float rolls, the jury member's hand goes up, with the
// window's prize it stops and rolls on), Sunday in a storm (it stands, no
// jury), Monday (the float alone at its full colour, an onlooker stops), a
// phone (no trailer), and the real date. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bloemencorso-zundert-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 18, ...wx } });
// Math.random fixed: the window's prize drawn (below 1/3) or not
const rnd = (v) => ({ init: (x) => { Math.random = () => x; }, initArg: v });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__bodyF = (a) => __frameOf(a.querySelector("img.st"));
  window.__x = (a) => new DOMMatrixReadOnly(getComputedStyle(a).transform).m41;
  window.__werk = () => { const r = sfTest.SHOW.run, d = r && r.bz && r.bz.werk; return d && !d.dead ? d.data : null; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 20000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Bloemencorso Zundert", () => {
  h.test("Friday morning: the tent and the owl, a builder on the deck presses a dahlia on, and the next zone fills", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!T.decor("werk")[0] && __seen("bouwer").length >= 1, null, 30000);
    const w = await p.evaluate(() => __werk());
    assert.deepEqual([w.tent, w.scaf], [1, 1]);
    assert.equal(w.level, 2, "Friday morning starts at 2");
    await until(p, () => __seen("bouwer").some((a) => { const y = __rect(a).bottom, b = __rect(T.decor("werk")[0]).bottom; return b - y > 20; }), null, 40000);
    await until(p, () => !!document.querySelector("#skyfolk-show [data-bz-kept]"), null, 40000);
    await until(p, () => (__werk() || {}).level === 3, null, 80000);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "sunny", phase: "morning", rising: true }), timeout: 180000 });

  h.test("Friday night: the work lamp's glow is one steady element", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("werk")[0] && (__werk() || {}).lamp === 1, null, 30000);
    const g = await p.evaluate(() => { const gl = T.decor("werk")[0].querySelectorAll(".glow"); return [gl.length, [...gl].reduce((n, e) => n + e.getAnimations().length, 0)]; });
    assert.deepEqual(g, [1, 0]);
  }, { mode: "window", cfg: cfg("lead:0", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("Sunday afternoon, the window's prize: the float rolls, the jury member raises a hand, it stops, then rolls on", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("wagen").length === 1, null, 40000);
    const r = await p.evaluate(async () => {
      const o = { xs: [], stopped: false, hand: false, after: false };
      for (let t = 0; t < 40000; t += 150) {
        const w = __seen("wagen")[0], j = __seen("jury")[0];
        if (!w) { if (o.xs.length > 5) break; await __sleep(150); continue; }
        const x = Math.round(__x(w)), last = o.xs[o.xs.length - 1];
        const hand = !!j && __bodyF(j) === 8;
        if (hand) o.hand = true;
        if (hand && last != null && x === last) o.stopped = true;
        if (o.stopped && !hand && last != null && x !== last) o.after = true;
        o.xs.push(x);
        await __sleep(150);
      }
      return o;
    });
    assert.ok(r.hand, "the hand goes up");
    assert.ok(r.stopped, "the float stops while the hand is up");
    assert.ok(r.after, "and rolls on");
    assert.ok(new Set(r.xs).size > 5, "it moves");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), ...rnd(0.1), timeout: 150000 });

  h.test("Sunday afternoon without the prize: the hand goes up and the float rolls past", async (p) => {
    await install(p);
    await until(p, () => __seen("wagen").length === 1 && __seen("jury").length === 1, null, 40000);
    await until(p, () => __bodyF(__seen("jury")[0] || document.body) === 8, null, 40000);
    const xs = await p.evaluate(async () => { const o = []; for (let t = 0; t < 1200; t += 200) { const w = __seen("wagen")[0]; if (w) o.push(Math.round(__x(w))); await __sleep(200); } return o; });
    assert.ok(new Set(xs).size > 2, `${xs}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), ...rnd(0.9), timeout: 150000 });

  h.test("Sunday in a storm: the float stands where it is and nobody judges", async (p) => {
    await install(p);
    await until(p, () => __seen("wagen").length === 1, null, 40000);
    const r = await p.evaluate(async () => { const xs = new Set(); let jury = 0; for (let t = 0; t < 5000; t += 200) { const w = __seen("wagen")[0]; if (w) xs.add(Math.round(__x(w))); jury += __seen("jury").length; await __sleep(200); } return [xs.size, jury]; });
    assert.deepEqual(r, [1, 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 120000 });

  h.test("Monday: the float alone at its full colour, no tent; an onlooker stops beside it", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after", 0]);
    await until(p, () => !!T.decor("werk")[0], null, 30000);
    const w = await p.evaluate(() => __werk());
    assert.deepEqual([w.tent, w.scaf, w.level], [0, 0, 8]);
    const r = await p.evaluate(async () => {
      for (let t = 0; t < 40000; t += 150) {
        const b = __rect(T.decor("werk")[0]), k = __seen("kijker").find((a) => { const q = __rect(a); return q.right > b.left && q.left < b.right && __bodyF(a) === 7; });
        if (k) return true;
        await __sleep(150);
      }
      return false;
    });
    assert.ok(r, "an onlooker looks up at the float");
  }, { mode: "window", cfg: cfg("after", { condition: "cloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("a phone: the tent on a full-width card, no trailer", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("werk")[0] && __seen().length >= 1, null, 30000);
    await p.evaluate(() => __sleep(2000));
    assert.equal(await p.evaluate(() => T.decor("kar").length), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead:1", { condition: "sunny", phase: "morning", rising: true }), query: { stack: "0" }, timeout: 90000 });

  h.test("on its real date, switched on: 5 September 2027 is the parade", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-09-05", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
