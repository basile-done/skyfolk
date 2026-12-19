// 1 april in Brielle on the mock dashboard: the chalk night on the shop
// window (marks grow and stay; none before dawn on 31 March; rain runs them
// off), the shopkeeper's morning (one mark wiped), the evening wash, the
// lost spectacles, the stall in a storm, a phone and no cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "een-april-brielle-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const EVENING = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__run = () => sfTest.SHOW.run;
  window.__st = () => { const r = sfTest.SHOW.run, d = r && r.owner && r.owner.eabDate; return (d && d.st) || {}; };
  window.__shop = () => { const r = sfTest.SHOW.run, d = r && r.eab && r.eab.shop; return d && !d.dead ? d.data : null; };
  window.__max = {};
  window.__track = (key, fn) => { const tick = () => { __max[key] = Math.max(__max[key] || 0, fn()); requestAnimationFrame(tick); }; tick(); };
});
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("1 april in Brielle", () => {
  h.test("31 March, evening: the youngsters chalk the shop window; the marks grow and are still there in the next window", async (p) => {
    await install(p);
    await until(p, () => __shop() && __st().marks === 3 && T.decor("eab-winkel").length === 1, null, 15000);
    await until(p, () => __seen("jong").length >= 1, null, 30000);
    await until(p, () => __st().marks >= 5, null, 40000);
    // a second window of the same date: the card keeps what the date has seen
    const n = await p.evaluate(async (id) => {
      const n = __st().marks;
      window.__r0 = sfTest.SHOW.run;
      sfTest.SHOW.stop();
      await T.sleep(1500);
      wb.playSeasonal(`${id}:lead`);
      return n;
    }, ID);
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run !== __r0 && __shop(), null, 30000);
    const k = await p.evaluate(() => __shop().k), st = await p.evaluate(() => __st());
    assert.ok(st.marks >= n && k === st.marks, JSON.stringify({ k, st, n }));
  }, { mode: "window", cfg: cfg("lead", EVENING), timeout: 180000 });

  h.test("31 March before dawn: a youngster walks by, and no mark is drawn", async (p) => {
    await install(p);
    await until(p, () => __seen("jong").length >= 1, null, 30000);
    await until(p, () => __seen("jong").length === 0, null, 40000);
    assert.equal(await p.evaluate(() => __st().marks), 0);
    assert.equal(await p.evaluate(() => __shop() && __shop().k), 0);
    assert.equal(await p.evaluate(() => T.decor("eab-bril").length), 0, "no spectacles on 31 March");
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("1 April, morning: the door opens, the shopkeeper comes out and wipes one mark (6 to 5); the spectacles lie on a card", async (p) => {
    await install(p);
    await until(p, () => __shop() && __st().marks === 6 && T.decor("eab-bril").length === 1, null, 15000);
    await until(p, () => __shop() && __shop().f % 4 > 0, null, 20000);
    await until(p, () => __seen("winkelier").length === 1, null, 10000);
    await until(p, () => __st().marks === 5 && __st().wiped && __shop().k === 5, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("31 March, evening, rain: the one mark runs off; no mark on any pane after it", async (p) => {
    await install(p);
    await until(p, () => __seen("jong").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await until(p, () => __st().rained && __st().marks === 0 && (__st().ramen || []).every((n) => n === 0), null, 20000);
    await until(p, () => __seen("jong").length === 0, null, 40000);
    assert.equal(await p.evaluate(() => __shop().k), 0);
  }, { mode: "window", cfg: cfg("lead", { ...EVENING, condition: "rainy" }), timeout: 120000 });

  h.test("1 April, evening: the window is washed clean and lit, and the spectacles still lie on their card", async (p) => {
    await install(p);
    await until(p, () => __seen("winkelier").length === 1, null, 30000);
    await until(p, () => __st().washed && __shop().k === 0 && __shop().lit, null, 40000);
    await until(p, () => __seen("winkelier").length === 0, null, 20000);
    const spot = await p.evaluate(() => { const d = sfTest.SHOW.run.eab.bril; return d && !d.dead && d.data.spots[0].frame; });
    assert.equal(spot, 0);
    assert.equal(await p.evaluate(() => T.decor("eab-bril").length), 1);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("1 April, afternoon, storm: the stall's wares are covered and stay covered", async (p) => {
    await install(p);
    await until(p, () => T.decor("eab-kraam").length === 1, null, 15000);
    await until(p, () => __seen("passant").length >= 1, null, 30000);
    assert.equal(await ever(p, () => { const d = sfTest.SHOW.run.eab.kraam; return d && d.data.f !== 2; }, 15000), false);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("a phone, 1 April afternoon: one house window at most, one stall, at most two figures", async (p) => {
    await install(p);
    await p.evaluate(() => { __track("raam", () => T.decor("eab-raam").length); __track("kraam", () => T.decor("eab-kraam").length); __track("people", () => __seen("passant").length + __seen("winkelier").length + __seen("jong").length); });
    await until(p, () => __seen("passant").length >= 1, null, 30000);
    await ever(p, () => false, 15000);
    const m = await p.evaluate(() => __max);
    assert.ok(m.raam <= 1 && m.kraam <= 1 && m.people <= 2, JSON.stringify(m));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "fog", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: a figure strolls along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("jong").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 30000);
  }, { mode: "window", cfg: cfg("lead", EVENING), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
