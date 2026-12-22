// Fèt Kaf on the mock dashboard: the kabar at night (the ring, the drum,
// the rattle shaken, the singer's call and the ring's answer), on a phone
// with fewer people, under umbrellas in rain; the parade in the morning; the
// stalls in the afternoon; one quiet walker at dawn; the real date.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fet-kaf-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01", temperature: 26, ...wx } });
const NIGHT = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__figs = (role) => T.decor("kf-kabar").flatMap((b) => [...b.querySelectorAll(`[data-role="${role}"]`)]);
  // the frame a figure shows now
  window.__frame = (el) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(el.querySelector("img")).transform).m41 / parseFloat(el.style.width));
});
// every frame each role shows over ms
const watch = (p, ms) => p.evaluate(async (ms) => {
  const seen = {};
  for (let t = 0; t < ms; t += 100) {
    for (const role of ["singer", "ring", "rattle", "drummer", "dancer"]) for (const el of __figs(role)) (seen[role] || (seen[role] = new Set())).add(__frame(el));
    await __sleep(100);
  }
  return Object.fromEntries(Object.entries(seen).map(([k, v]) => [k, [...v].sort()]));
}, ms);
const count = (p) => p.evaluate(() => Object.fromEntries(["drum", "drummer", "rattle", "singer", "dancer", "ring", "front"].map((r) => [r, __figs(r).length])));

describe("fet-kaf-fr", () => {
  h.test("night: the ring with its drum, rattle, singer and dancers; a call, then the whole ring answers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await count(p);
    assert.deepEqual([n.drum, n.drummer, n.rattle, n.singer, n.dancer], [1, 1, 1, 1, 2]);
    assert.ok(n.ring >= 6 && n.front >= 2, JSON.stringify(n));
    const seen = await watch(p, 8000);
    assert.ok(seen.singer.includes(4) && seen.singer.includes(0), `the singer calls and rests: ${seen.singer}`);
    assert.ok(seen.ring.includes(2), `the ring answers: ${seen.ring}`);
    assert.deepEqual(seen.rattle, [0, 2], "the rattle shaken from side to side");
    assert.deepEqual(seen.drummer, [1, 2], "one hand, then the other");
    assert.ok(seen.dancer.length >= 3, `the dancers step: ${seen.dancer}`);
    assert.ok(await p.evaluate(() => T.decor("kf-kabar").every((b) => b.querySelector("[data-glow]") && b.querySelector("[data-floor]"))));
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 90000 });

  h.test("on a phone: fewer people, still the drum, the rattle, the singer and a dancer, inside the screen", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const n = await count(p);
    assert.deepEqual([n.drum, n.drummer, n.rattle, n.singer, n.dancer], [1, 1, 1, 1, 1]);
    assert.ok(n.ring + n.front <= 6, JSON.stringify(n));
    await p.waitForTimeout(1000);
    const off = await p.evaluate(() => T.decor("kf-kabar").flatMap((b) => [...b.querySelectorAll("[data-role]")]).filter((e) => { const r = __rect(e); return r.left < 0 || r.right > innerWidth; }).length);
    assert.equal(off, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg(NIGHT), timeout: 90000 });

  h.test("rain at night: umbrellas over the ring, none over the singer, the players or the dancers", async (p) => {
    await install(p);
    await until(p, () => __figs("singer").length === 1, null, 20000);
    const r = await p.evaluate(() => T.decor("kf-kabar").map((b) => ({ u: b.querySelectorAll('[data-look="umbrella"]').length, inside: b.querySelectorAll('[data-role] [data-look="umbrella"]').length })));
    const n = await count(p);
    assert.equal(r[0].u, n.ring + n.front);
    assert.equal(r[0].inside, 0);
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "rainy", temperature: 22 }), timeout: 90000 });

  h.test("snow at night: snow on the heads and on the drum", async (p) => {
    await install(p);
    await until(p, () => __figs("drum").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => ["drum", "singer", "drummer"].every((r) => __figs(r)[0].querySelector('[data-look="snow"]'))));
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "snowy", temperature: -2 }), timeout: 90000 });

  h.test("morning: the parade, a drummer first, then the flat rattles; no kabar", async (p) => {
    await install(p);
    // when each kind first stands on the screen (those still to come wait off it)
    const first = await p.evaluate(async () => {
      const at = {}, on = (e) => { const r = __rect(e); return r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top > 0; };
      for (let t = 0; t < 40000 && Object.keys(at).length < 3; t += 100) {
        for (const k of ["drummer", "rattle", "walker"]) if (!(k in at) && __seen(k).some(on)) at[k] = performance.now();
        await __sleep(100);
      }
      return at;
    });
    assert.ok(first.drummer < first.rattle && first.rattle < first.walker, JSON.stringify(first));
    assert.equal(await p.evaluate(() => T.decor("kf-kabar").length + T.decor("kf-stalls").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("afternoon: the stalls with their cooks, and people tasting", async (p) => {
    await install(p);
    await until(p, () => T.decor("kf-stalls").length === 1, null, 20000);
    const r = await p.evaluate(async () => {
      const b = T.decor("kf-stalls")[0], tasters = [...b.querySelectorAll('[data-role="taster"]')], frames = new Set();
      for (let t = 0; t < 6000; t += 200) { tasters.forEach((e) => frames.add(__frame(e))); await __sleep(200); }
      return { stalls: b.querySelectorAll("[data-table]").length, cooks: b.querySelectorAll('[data-role="cook"]').length, tasters: tasters.length, frames: [...frames].sort() };
    });
    assert.deepEqual([r.stalls, r.cooks, r.tasters], [2, 2, 3]);
    assert.ok(r.frames.includes(1), `a spoonful: ${r.frames}`);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("dawn: one person walks, nothing set out", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("kf-kabar").length + T.decor("kf-stalls").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true, temperature: 22 }), timeout: 90000 });

  h.test("on its real date: 20 December 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-20", condition: "sunny", phase: "night" } }, timeout: 60000 });
});
