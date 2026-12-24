// Diwali on the mock dashboard: the doorstep on a card; the pattern laid,
// the lamps set and lit (the cup never dims as it is lit), the path lit and
// the sweets taken away (one box at a time, never back on the step), rain's
// umbrellas and awning, figures standing clear of the doorstep's parts, the
// narrow doorstep's lamps on the step, and the stroll without cards.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "diwali-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__box = () => { const b = T.decor("doorstep"); return b[b.length - 1] || null; };
  window.__lit = (k) => (__box() ? __box().querySelectorAll(`[data-k^="${k}"][data-lit="1"]`).length : -1);
  window.__rings = () => +(__box()?.querySelector('[data-k="rangoli"]')?.dataset.rings || 0);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__op = (e) => +getComputedStyle(e).opacity;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
});

describe("Diwali", () => {
  h.test("afternoon: the pattern is laid ring by ring, no lamps yet", async (p) => {
    await install(p);
    await until(p, () => __rings() === 1, null, 25000);
    await until(p, () => __rings() === 4, null, 25000);
    assert.equal(await p.evaluate(() => __lit("row") + __box().querySelectorAll('[data-k^="row"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("dusk: six lamps set on the sill and step, then lit, the glow still", async (p) => {
    await install(p);
    await until(p, () => __box() && __box().querySelectorAll('[data-k^="row"]').length === 6, null, 25000);
    await until(p, () => __lit("row") === 6, null, 30000);
    assert.equal(await p.evaluate(() => getComputedStyle(__box().querySelector(".glow")).animationName), "none");
    assert.equal(await p.evaluate(() => __lit("path")), 0);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("evening: the house rows already burn, the path is lit, then the box leaves the step", async (p) => {
    await install(p);
    await until(p, () => __lit("row") === 6, null, 25000);
    await until(p, () => __lit("path") === 4, null, 30000);
    await until(p, () => __box() && !__box().querySelector('[data-k="box"]'), null, 30000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="sweets"]')), null, 5000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("morning: the box is filled and closed", async (p) => {
    await install(p);
    await until(p, () => __box()?.querySelector('[data-box="open"]'), null, 25000);
    await until(p, () => __box()?.querySelector('[data-box="closed"]'), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("rain at night: an awning over the path, an umbrella", async (p) => {
    await install(p);
    await until(p, () => __box()?.querySelector('[data-k="awning"]') && __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("dusk: the two figures stand on the card, apart, clear of the house", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length === 1 && __seen("kid").length === 1, null, 25000);
    const r = await p.evaluate(() => {
      const box = (e) => e.getBoundingClientRect(), a = box(__seen("parent")[0]), k = box(__seen("kid")[0]), house = box(__box().querySelector('[data-k="house"]'));
      const over = (x, y) => Math.min(x.right, y.right) - Math.max(x.left, y.left);
      return { each: over(a, k), a: over(a, house), k: over(k, house) };
    });
    assert.ok(r.each <= 0 && r.a <= 2 && r.k <= 2, JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("dusk: a lamp being lit keeps its cup at full strength, and its flame and glow come with it", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const unlit = new Set(), o = { lit: 0, low: 1, lightings: 0 }, done = new Set();
      for (let t = 0; t < 45000 && o.lit < 6; t += 30) {
        const b = __box();
        if (b) for (const e of b.querySelectorAll('[data-k^="row"]')) {
          const k = e.dataset.k;
          if (e.dataset.lit === "0" && __op(e) > 0.99) unlit.add(k);
          if (e.dataset.lit === "1" && unlit.has(k)) { o.low = Math.min(o.low, __op(e)); if (!done.has(k)) { done.add(k); o.lightings++; } }
        }
        o.lit = __lit("row");
        await __sleep(30);
      }
      const b = __box();
      o.flames = b.querySelectorAll('[data-k^="flame-row"]').length;
      o.glows = b.querySelectorAll('[data-k^="glow-row"].glow').length;
      return o;
    });
    assert.ok(r.lightings >= 3, JSON.stringify(r));
    assert.equal(r.low, 1, JSON.stringify(r));
    assert.deepEqual([r.lit, r.flames, r.glows], [6, 6, 6]);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("evening: one box of sweets at a time, and once carried away the step stays bare", async (p) => {
    await install(p);
    await until(p, () => __box() && __box().querySelector('[data-k="box"]'), null, 25000);
    const r = await p.evaluate(async () => {
      const o = { most: 0, gone: false, back: false, held: false };
      for (let t = 0; t < 50000; t += 40) {
        const b = __box(), step = b ? [...b.querySelectorAll('[data-k="box"]')].filter((e) => __op(e) > 0.05).length : 0;
        const held = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => __op(a) > 0.05).reduce((n, a) => n + a.querySelectorAll('[data-look="sweets"]').length, 0);
        o.most = Math.max(o.most, step + held);
        if (held) o.held = true;
        if (b && !step) o.gone = true;
        else if (o.gone && step) o.back = true;
        await __sleep(40);
      }
      return o;
    });
    assert.deepEqual(r, { most: 1, gone: true, back: false, held: true });
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("a narrow card: the small doorstep's extra lamps stand on the step, none on the roof", async (p) => {
    await install(p);
    await until(p, () => __lit("path") === 4, null, 40000);
    const r = await p.evaluate(() => {
      const b = __box().getBoundingClientRect(), house = __box().querySelector('[data-k="house"]').getBoundingClientRect();
      return { w: Math.round(b.width), lamps: [...__box().querySelectorAll('[data-k^="path"]')].map((e) => { const q = e.getBoundingClientRect(); return [Math.round(q.top - house.top), Math.round(b.bottom - q.bottom)]; }) };
    });
    assert.equal(r.w, 204);
    for (const [top, up] of r.lamps) assert.ok(top >= 50 && up <= 8, JSON.stringify(r));
  }, { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("no cards: the parent and the child stroll along the bottom of the screen, apart; no doorstep", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length === 1 && __seen("kid").length === 1, null, 25000);
    const r = await p.evaluate(async () => {
      let over = 0, low = 0;
      for (let t = 0; t < 6000; t += 100) {
        // on the screen only (the child waits off it until its turn)
        const [a, k] = [__seen("parent")[0], __seen("kid")[0]].map((e) => e && e.getBoundingClientRect()).map((q) => (q && q.right > 0 && q.left < innerWidth ? q : null));
        if (a && k && Math.min(a.right, k.right) - Math.max(a.left, k.left) > 0) over++;
        for (const q of [a, k]) if (q && (q.bottom < innerHeight - 60 || q.top > innerHeight)) low++;
        await __sleep(100);
      }
      return { over, low, doorstep: !!__box() };
    });
    assert.deepEqual(r, { over: 0, low: 0, doorstep: false });
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("a phone: the doorstep in the evening, its lamps lit", async (p) => {
    await install(p);
    await until(p, () => __lit("row") === 6, null, 25000);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });
});
