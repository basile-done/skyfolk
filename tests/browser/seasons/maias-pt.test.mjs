// As Maias on the mock dashboard: the eve (the bush and no sprig at dawn, the
// bundle by door 0 in the morning, the first doors tied in the afternoon up to
// half of them, the paper crown hung at dusk, the hop for the crown in the
// evening), the day (the last door tied in the small hours, the donkey with
// its bell at the sleeper's door at dawn, the round with a chestnut and a coin,
// the cone off and the bowl by door 0, everything left in bloom at night), the
// weather (wet, snowed, a storm that blows a sprig off), its real dates, and a
// stroll without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "maias-pt";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: actors that can be seen, the frame a sprite window shows,
// the doors (boxes, their sprigs and frames), the window's state.
const install = (p, r) => p.evaluate((r) => {
  if (r != null) sfTest.season("maias-pt").internals.FORCE.r = r;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const b = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && b.left < innerWidth && b.right > 0 && b.top < innerHeight && b.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__doors = () => T.decor("maias-doors");
  window.__sprigs = () => __doors().filter((b) => b.querySelector(".ma-s")).length;
  window.__st = () => (sfTest.SHOW.run && sfTest.SHOW.run.ma) || null;
  window.__url = (name) => sfTest.season("maias-pt").internals.sprites()[name].url;
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(name) && !i.closest("[data-sf-actor]"));
  window.__door0 = () => __doors().find((b) => b.querySelector(".ma-c, .ma-b")) || null;
}, r);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; });
const watch = (p, ms, fn) => p.evaluate(async ([ms, src]) => {
  const f = eval(src), out = [];
  for (let t = 0; t < ms; t += 150) { out.push(f()); await new Promise((res) => setTimeout(res, 150)); }
  return out;
}, [ms, fn.toString()]);

describe("As Maias", () => {
  h.test("the day, morning: every door in bloom; the boy in broom and the girl; a gift flies to her basket and it fills; notes rise", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1 && __sprigs() === __doors().length, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
    await until(p, () => __seen("maio").length === 1 && __seen("girl").length === 1, null, 30000);
    await until(p, () => __flying("gift"), null, 40000);
    await until(p, () => { const b = document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="basket"] img'); return b && __frame(b) >= 1; }, null, 10000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("note")), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the day, dawn: the donkey at the last door, its bell rings, the door opens and the boy comes out", async (p) => {
    await install(p);
    await until(p, () => __seen("donkey").length === 1, null, 30000);
    await until(p, () => __flying("ting") || [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url("ting")), null, 40000);
    await until(p, () => { const d = __doors(), b = d[d.length - 1]; return b && __frame(b.querySelector("img")) % 3 === 2; }, null, 15000);
    await until(p, () => __seen("boy").length === 1, null, 10000);
    await until(p, () => { const d = __doors(), b = d[d.length - 1]; return b && __frame(b.querySelector("img")) % 3 === 0; }, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the day, small hours: the window opens with one bare door and the first sequence ties it", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 2, null, 15000);
    const n = await p.evaluate(() => __doors().length);
    assert.equal(await p.evaluate(() => __sprigs()), n - 1);
    await until(p, (n) => __sprigs() === n, n, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the day, afternoon, second sequence: the cone comes off by door 0, the boy steps out of it, the bowl empties", async (p) => {
    await install(p);
    await until(p, () => { const b = __door0(); return !!b && !!b.querySelector("img") && [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("cone")); }, null, 90000);
    assert.ok((await p.evaluate(() => __seen("boy").length)) >= 1, "the boy");
    await until(p, () => { const b = __door0(), i = b && b.querySelector(".ma-b img"); return i && __frame(i) >= 1; }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, evening: everything left where it hangs; one girl walks; no donkey, no boy in broom", async (p) => {
    await install(p);
    await until(p, () => __seen("girl").length === 1, null, 30000);
    const r = await watch(p, 6000, () => [__sprigs() === __doors().length, !!(__door0() && __door0().querySelector(".ma-c")), __seen("donkey").length + __seen("maio").length]);
    assert.ok(r.every(([a, b, c]) => a && b && c === 0), JSON.stringify(r.slice(0, 3)));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the eve, dawn: the bush stands on a card and no door has a sprig", async (p) => {
    await install(p);
    await until(p, () => T.decor("maias-bush").length === 1 && __doors().length >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead"]);
    assert.equal(await p.evaluate(() => __sprigs()), 0);
    await until(p, () => __seen("girl").length + __seen("boy").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 60000 });

  h.test("the eve, morning: the armfuls are laid down by door 0 (the bundle)", async (p) => {
    await install(p);
    await until(p, () => T.decor("maias-bundle").length === 1, null, 60000);
    assert.equal(await p.evaluate(() => __sprigs()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the eve, afternoon: a sprig is tied, never more than half the doors", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1, null, 15000);
    const n = await p.evaluate(() => __doors().length);
    await until(p, () => __sprigs() >= 1, null, 60000);
    const r = await watch(p, 12000, () => __sprigs());
    assert.ok(r.every((k) => k <= Math.ceil(n / 2)), `${Math.max(...r)} of ${n}`);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve, dusk: the paper crown goes up over door 0 in the first sequence", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => !!__doors()[0].querySelector(".ma-c")), false);
    await until(p, () => !!__doors()[0].querySelector(".ma-c"), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the eve, evening: he hops for the crown; door 0 always ends with its crown", async (p) => {
    await install(p, 0.9);
    await until(p, () => __seen("boy").length === 1, null, 30000);
    await until(p, () => __seen("boy").length === 0 && __seen("girl").length === 0 && __st() && __st().crown === "up", null, 40000);
    assert.ok(await p.evaluate(() => !!__doors()[0].querySelector(".ma-c")));
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the day in rain: wet sprigs, a sagging crown, umbrellas, nobody sitting", async (p) => {
    await install(p);
    await until(p, () => __doors().length >= 1 && __sprigs() >= 1, null, 15000);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-s img"))), 1);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-c img"))), 2);
    await until(p, () => __seen("girl").some((g) => g.querySelector('[data-look="umbrella"]')), null, 30000);
    const sit = await watch(p, 15000, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="girl"] img.st')].some((i) => __frame(i) === 10));
    assert.ok(sit.every((s) => !s));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in a storm: a sprig comes off its latch and is tied back; no donkey, no notes", async (p) => {
    await install(p);
    await until(p, () => __st() && __st().loose != null, null, 30000);
    await until(p, () => __st().loose == null && __sprigs() === __doors().length, null, 40000);
    const r = await watch(p, 4000, () => __seen("donkey").length + [...document.querySelectorAll("#skyfolk-show img")].filter((i) => i.getAttribute("src") === __url("note")).length);
    assert.ok(r.every((k) => k === 0));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in snow: snowed sprigs and the caps", async (p) => {
    await install(p);
    await until(p, () => __sprigs() >= 1 && T.caps().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __frame(__doors()[0].querySelector(".ma-s img"))), 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "morning", rising: true, temperature: -2 }), timeout: 60000 });

  h.test("on its real dates (this show alone): 30 April and 1 May 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-01", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("2 May 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "maias-pt") || document.querySelector('#skyfolk-show [data-sf-actor="girl"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-02", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("no cards: they stroll along the bottom of the screen; no doors", async (p) => {
    await install(p);
    await until(p, () => __seen("maio").length + __seen("girl").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __doors().length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
