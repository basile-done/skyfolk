// Festa das Fogaceiras on the mock dashboard: the afternoon file with the
// model castle and its halt under the castle, the morning walk in at the
// church door, the bakery at dawn (an empty tray, then a loaf on her head),
// the small hours and the evening, dusk (the last loaf, the oven dark), the
// weather (umbrellas and limp flags in rain, a hand on the tray in a storm,
// the slip on ice, no sunglasses in the heat), no cards, a phone, the real
// dates with the show switched on, and halts (a scroll) at the church door
// and during the hand-over; dusk over two sequences. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fogaceiras-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
// Page helpers: the actors that can be seen, the frame a sprite window or
// an actor shows, a decoration's first box, the bakery's shelf and oven.
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__af = (a) => __frame(a.querySelector("img.st"));
  window.__box = (id) => T.decor(id)[0] || null;
  window.__dframe = (id) => { const b = __box(id); return b ? __frame(b.querySelector("img")) : null; };
  window.__stock = () => { const b = __box("bakery"); return b ? b.querySelectorAll("[data-loaf]").length : null; };
  window.__oven = () => { const b = __box("bakery"), f = b && b.querySelector(".ember-f img"); return f ? __frame(f) : null; };
  window.__glow = () => { const b = __box("bakery"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : null; };
  window.__url = (name) => sfTest.season("fogaceiras-pt").internals.sprites()[name].url;
  window.__src = (a) => a.querySelector("img.st").getAttribute("src");
  window.__air = () => document.querySelectorAll("#skyfolk-show [data-air]").length;
  window.__mid = (a) => { const r = __rect(a); return [(r.left + r.right) / 2, r.bottom]; };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; });
// Watch for ms, collecting with fn every 100 ms (in the page).
const watch = (p, fn, ms) => p.evaluate(async ({ fn, ms }) => {
  const f = new Function(`return (${fn})`)(), out = [];
  for (let t = 0; t < ms; t += 100) { out.push(f()); await new Promise((r) => setTimeout(r, 100)); }
  return out;
}, { fn: fn.toString(), ms });

describe("Festa das Fogaceiras", () => {
  h.test("sunny afternoon: the castle on its hill; the file with the model castle; the litter set down at the halt", async (p) => {
    await install(p);
    await until(p, () => !!__box("castle"), null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
    await until(p, () => __seen("fogaceira").length >= 3 && __seen("castle-bearers").length === 1, null, 30000);
    await until(p, () => __seen("castle-bearers").some((a) => __af(a) === 6), null, 40000);
    assert.equal(await p.evaluate(() => !!__box("church") || !!__box("bakery")), false);
    // at the halt the file stands spread out on the route, not on one spot
    await p.waitForTimeout(600);
    const at = await p.evaluate(() => [...__seen("fogaceira"), ...__seen("castle-bearers")].map(__mid));
    for (let i = 0; i < at.length; i++) for (let j = i + 1; j < at.length; j++) {
      assert.ok(Math.hypot(at[i][0] - at[j][0], at[i][1] - at[j][1]) >= 10, `members ${i} and ${j} at ${at[i]} and ${at[j]}`);
    }
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("sunny morning: the church door opens, the girls go in, the door shuts; no litter", async (p) => {
    await install(p);
    await until(p, () => !!__box("church") && __dframe("church") === 0, null, 15000);
    await until(p, () => __seen("fogaceira").length >= 1, null, 30000);
    await until(p, () => __dframe("church") === 1, null, 40000);
    await until(p, () => __all("fogaceira").some((a) => +getComputedStyle(a).opacity < 0.05 && a.style.opacity === "0"), null, 30000);
    await until(p, () => __dframe("church") !== 1, null, 30000);
    assert.equal(await p.evaluate(() => __all("castle-bearers").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 150000 });

  h.test("dawn: the bakery and the baker; a girl comes with an empty tray and leaves with a loaf on her head", async (p) => {
    await install(p);
    await until(p, () => !!__box("bakery") && __oven() === 0, null, 15000);
    await p.evaluate(() => { window.__stocks = new Set(); (function tick() { const s = __stock(); if (s != null) __stocks.add(s); setTimeout(tick, 50); })(); });
    await until(p, () => __seen("baker").length === 1, null, 30000);
    await until(p, () => __seen("fogaceira").some((a) => __src(a) === __url("emptyA") || __src(a) === __url("emptyB")), null, 40000);
    await until(p, () => __seen("fogaceira").some((a) => [__url("girlA"), __url("girlB")].includes(__src(a))), null, 40000);
    assert.ok(await p.evaluate(() => __stocks.size > 1), "the shelf's count changed");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 150000 });

  h.test("the small hours: the oven glows, the castle's windows are lit", async (p) => {
    await install(p);
    await until(p, () => __oven() === 0 && __glow() > 0.5, null, 15000);
    await until(p, () => __dframe("castle") === 1, null, 5000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the evening: the model castle and two girls go home; the oven is dark", async (p) => {
    await install(p);
    await until(p, () => __oven() === 1, null, 15000);
    await until(p, () => __seen("castle-bearers").length === 1, null, 30000);
    const n = await watch(p, () => __seen("fogaceira").length, 8000);
    assert.equal(Math.max(...n), 2);
    assert.equal(await p.evaluate(() => __all("baker").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("dusk: three girls walk home; the last loaf leaves the shelf and the oven goes dark", async (p) => {
    await install(p);
    await until(p, () => __stock() === 1 && __oven() === 0, null, 15000);
    const n = await watch(p, () => __seen("fogaceira").length, 12000);
    assert.equal(Math.max(...n), 3);
    await until(p, () => __stock() === 0, null, 40000);
    await until(p, () => __oven() === 1, null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("rainy afternoon: an umbrella over every loaf, none for the bearers; the flags limp; no halt", async (p) => {
    await install(p);
    await until(p, () => __seen("fogaceira").length >= 3 && __seen("castle-bearers").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => __seen("fogaceira").every((a) => a.querySelector('[data-look="umbrella"]'))));
    assert.equal(await p.evaluate(() => __all("castle-bearers").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
    assert.ok(await p.evaluate(() => __all("fogaceira").every((a) => __frame(a.querySelector('[data-look="flags"] img')) === 0)));
    const f = await watch(p, () => __all("castle-bearers").map(__af), 15000);
    assert.ok(!f.flat().includes(6), "the litter is never set down");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("storm: a file of three at most, a hand on every tray", async (p) => {
    await install(p);
    await until(p, () => __seen("fogaceira").length >= 1, null, 30000);
    const r = await watch(p, () => [__all("fogaceira").length, __all("fogaceira").every((a) => [__url("holdA"), __url("holdB")].includes(__src(a)))], 6000);
    assert.ok(r.every(([n]) => n <= 3), "at most three");
    assert.ok(r.every(([, hold]) => hold), "the hold sheets");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("freezing and dry: one girl slips (the slip frame) and walks on", async (p) => {
    await install(p);
    await until(p, () => __seen("fogaceira").some((a) => __af(a) === 5 && (window.__slipper = a)), null, 60000);
    await until(p, () => { const f = __af(__slipper); return f >= 0 && f <= 3; }, null, 10000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: -3 }), timeout: 90000 });

  h.test("hot: no sunglasses anywhere", async (p) => {
    await install(p);
    await until(p, () => __seen("fogaceira").length >= 2, null, 30000);
    const r = await watch(p, () => document.querySelectorAll('#skyfolk-show [data-look="shades"]').length, 6000);
    assert.ok(r.every((n) => n === 0));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: 60000 });

  h.test("no cards: the file strolls along the bottom; no decoration", async (p) => {
    await install(p);
    await until(p, () => __seen("fogaceira").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("castle") || !!__box("church") || !!__box("bakery")), false);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("a scroll after the church door opened: the next parade starts at a shut door", async (p) => {
    await install(p);
    await until(p, () => __dframe("church") === 1, null, 60000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => __all("fogaceira").length === 0, null, 10000);
    await p.evaluate(() => T.scrollBy(-120));
    await until(p, () => __all("fogaceira").length >= 1, null, 40000);
    // the church's own frame, drawn or not (it may wait for the cards to settle)
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.fg.d.church.data.f), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("a scroll during the hand-over: the loaf on its way to the tray is gone at once", async (p) => {
    await install(p);
    const ok = await p.evaluate(async () => {
      const empty = [__url("emptyA"), __url("emptyB")];
      for (let t = 0; t < 60000; t += 20) {
        if (__air() && __seen("fogaceira").some((a) => empty.includes(__src(a)) && __af(a) === 6)) { T.scrollBy(120); return true; }
        await new Promise((r) => setTimeout(r, 20));
      }
      return false;
    });
    assert.ok(ok, "a loaf was placed");
    await until(p, () => __air() === 0, null, 400);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("dusk over two sequences: the last loaf leaves once; then a dark oven and an empty shelf", async (p) => {
    await install(p);
    await until(p, () => __stock() === 0 && __oven() === 1, null, 60000);
    await until(p, () => __all("baker").length === 0, null, 20000);
    const r = await watch(p, () => [__stock(), __oven(), __seen("fogaceira").length, __seen("baker").length], 30000);
    assert.ok(r.every(([s, o]) => s === 0 && o === 1), "the oven stays dark, the shelf empty");
    assert.ok(r.some(([, , n]) => n > 0) && r.some(([, , , b]) => b > 0), "the next sequence played");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 150000 });

  h.test("a 390 px phone: a file of three under the castle", async (p) => {
    await install(p);
    await until(p, () => !!__box("castle"), null, 15000);
    await until(p, () => __seen("fogaceira").length >= 1, null, 30000);
    const n = await watch(p, () => __all("fogaceira").length, 10000);
    assert.ok(Math.max(...n) <= 3);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("on its real date, switched on: 20 January 2027 plays the day", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "fogaceiras-pt"); }, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-01-20", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  for (const date of ["2027-01-19", "2027-01-21"]) h.test(`${date} plays nothing of it`, async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "fogaceiras-pt") || document.querySelector('#skyfolk-show [data-sf-actor="fogaceira"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});
