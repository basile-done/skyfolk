// 25 de Abril on the mock dashboard: the window with its jar and the three
// walkers per phase (the jar filled at dawn, the buttonhole in the morning,
// the walk in the afternoon, the jar of four and the light at dusk, the small
// hours and the evening), what the weather changes (umbrellas, the jar taken
// in, snow brushed off, the jar topped up), the walk along the bottom
// without cards, and the real dates. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vinte-e-cinco-de-abril-pt";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const opts = (wx, o = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 90000, ...o });
// frame widths in px: (art + 2) × 2
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__box = (id = "abril-janela") => T.decor(id)[0] || null;
  window.__flor = (id) => { const b = __box(id); return b ? b.querySelectorAll('[data-k="flor"]').length : -1; };
  window.__k = (k, id) => { const b = __box(id); return b ? b.querySelector(`[data-k="${k}"]`) : null; };
  window.__jarF = () => __frame(__k("jarra") && __k("jarra").querySelector("img"), 18);
  window.__op = (el) => (el ? +getComputedStyle(el).opacity : 0);
  window.__pinned = (a, look) => [...a.querySelectorAll(`[data-look="${look}"]`)].some((el) => __op(el) > 0.5);
});

describe("25 de Abril", () => {
  h.test("morning: the window with three carnations; the three walkers; the grandfather's buttonhole pinned", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3, null, 15000);
    await until(p, () => __seen("crianca").length && __seen("avo").length && __seen("vizinha").length, null, 40000);
    const bare = await p.evaluate(() => __seen("avo").every((a) => !__pinned(a, "lapela")));
    assert.ok(bare, "his lapel bare at first");
    await until(p, () => __seen("avo").some((a) => __pinned(a, "lapela")), null, 40000);
  }, opts({ condition: "sunny", phase: "morning", temperature: 17 }));

  h.test("dawn: the jar goes from one carnation to three; the grandfather carries the bunch", async (p) => {
    await install(p);
    await until(p, () => __flor() === 1, null, 15000);
    await until(p, () => __seen("avo").some((a) => a.querySelector('[data-look="ramo"]')), null, 30000);
    await until(p, () => __flor() === 3, null, 50000);
  }, opts({ condition: "sunny", phase: "dawn", temperature: 12 }));

  h.test("afternoon: three walkers, each with a carnation; nothing else on the stage", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 3 && __seen().every((a) => __pinned(a, "cravo")), null, 40000);
    const stray = await p.evaluate(async () => {
      const bad = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        for (const el of document.querySelector("#skyfolk-show").children) if (!el.matches("[data-sf-actor], .pt, style")) bad.add(el.outerHTML.slice(0, 80));
        const ids = new Set([...T.capsEl().querySelectorAll("[data-sf-decor]")].map((d) => d.dataset.sfDecor));
        for (const id of ids) if (!["abril-janela", "abril-vizinha", "snow-caps", "rain-puddles"].includes(id)) bad.add(id);
        await new Promise((r) => setTimeout(r, 200));
      }
      return [...bad];
    });
    assert.deepEqual(stray, []);
  }, opts({ condition: "sunny", phase: "afternoon", temperature: 19 }));

  h.test("dusk: the child's flower makes four; the window lights slowly", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3 && __op(__k("lit")) === 0, null, 15000);
    const samples = await p.evaluate(async () => {
      const s = [], t0 = performance.now();
      while (performance.now() - t0 < 45000) {
        s.push([__flor(), __op(__k("lit"))]);
        if (s.length > 30 && s[s.length - 1][1] >= 0.999 && s[s.length - 12][1] >= 0.999) break;
        await new Promise((r) => setTimeout(r, 100));
      }
      return s;
    });
    assert.ok(samples.some(([n]) => n === 4), "four in the jar");
    const ops = samples.map(([, o]) => o);
    assert.ok(ops[ops.length - 1] > 0.99, "lit at the end");
    for (let i = 1; i < ops.length; i++) assert.ok(ops[i] - ops[i - 1] < 0.6, `no jump at ${i}: ${ops[i - 1]} → ${ops[i]}`);
    const first = ops.findIndex((o) => o > 0.02), full = ops.findIndex((o) => o > 0.98);
    assert.ok(full - first >= 8, `the light comes up over a second or more (${full - first} samples)`);
  }, opts({ condition: "sunny", phase: "dusk" }));

  h.test("evening: four carnations in the lit window; one or two walkers", async (p) => {
    await install(p);
    await until(p, () => __flor() === 4 && __op(__k("lit")) > 0.99 && __k("glow").querySelector(".glow"), null, 15000);
    await until(p, () => __seen().length >= 1, null, 30000);
    assert.ok((await p.evaluate(() => __seen().length)) <= 2);
  }, opts({ condition: "clear-night", phase: "night", rising: false, temperature: 13 }));

  h.test("small hours: the jar goes from none to one", async (p) => {
    await install(p);
    await until(p, () => __flor() === 0 && __box(), null, 15000);
    await until(p, () => __flor() === 1, null, 50000);
  }, opts({ condition: "clear-night", phase: "night", rising: true, temperature: 11 }));

  h.test("rain: umbrellas on the walkers, the jar still on the sill", async (p) => {
    await install(p);
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.equal(await p.evaluate(() => !!__k("vidro")), false);
  }, opts({ condition: "rainy", phase: "afternoon", temperature: 14 }));

  h.test("storm: the jar behind the glass, and nobody stands still", async (p) => {
    await install(p);
    await until(p, () => !!__k("vidro"), null, 15000);
    await until(p, () => __seen().length > 0, null, 30000);
    const still = await p.evaluate(async () => {
      const at = new Map(), t0 = performance.now();
      let worst = 0;
      while (performance.now() - t0 < 10000) {
        for (const a of __seen()) {
          const x = Math.round(__rect(a).left), q = at.get(a), now = performance.now();
          if (!q || q.x !== x) at.set(a, { x, t: now }); else worst = Math.max(worst, now - q.t);
        }
        await new Promise((r) => setTimeout(r, 50));
      }
      return worst;
    });
    assert.ok(still < 900, `stood still for ${Math.round(still)} ms`);
  }, opts({ condition: "lightning-rainy", phase: "afternoon", temperature: 15 }));

  h.test("snow: a white puff at the jar before the hand-over", async (p) => {
    await install(p);
    await until(p, () => __flor() === 3, null, 15000);
    const florF = () => { const b = __box(), i = b && b.querySelector('[data-k="flor"] img'); return __frame(i, 14); };
    await until(p, (f) => eval(f)() === 4, florF.toString(), 15000);
    // the brush: a white puff at the jar, and the flowers clean (frame 0)
    await until(p, (f) => { const b = __box(); return (!!b && !!b.closest("[data-sf-decor]").querySelector(".pt")) || eval(f)() === 0; }, florF.toString(), 80000);
  }, opts({ condition: "snowy", phase: "morning", temperature: 4, band: "cold" }, { timeout: 120000 }));

  h.test("a frost: the jar taken in behind the glass", async (p) => {
    await install(p);
    await until(p, () => !!__k("vidro") && __jarF() === 2, null, 15000);
  }, opts({ condition: "sunny", phase: "morning", temperature: -3 }));

  h.test("heat: the cup comes once and the jar is topped up", async (p) => {
    await install(p);
    await until(p, () => __jarF() === 0, null, 15000);
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="copo"]')), null, 50000);
    await until(p, () => __jarF() === 1, null, 20000);
  }, opts({ condition: "sunny", phase: "morning", temperature: 33 }));

  h.test("no cards: three walkers along the bottom; no window", async (p) => {
    await install(p);
    await until(p, () => __seen().length === 3, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("abril-janela").length), 0);
  }, opts({ condition: "sunny", phase: "afternoon" }, { query: { tiles: "0", stack: "0" }, timeout: 60000 }));

  h.test("on its real date: 25 April 2027", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor]') || T.decor("abril-janela").length > 0, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), ID);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-25", condition: "sunny", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-04-24", "2027-04-26"]) h.test(`nothing on ${date}`, async (p) => {
    await new Promise((r) => setTimeout(r, 6000));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length + T.decor("abril-janela").length), 0);
  }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase: "morning" } }, timeout: 30000 });
});
