// La Toussaint on the mock dashboard: the wall and the gate on a card; the
// family walking in at the gate with their pots, the pot set down and turned,
// the candle lit and sheltered, the evening, the small hours, both dates, the
// weather, a phone and a dashboard without cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "toussaint-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 9, ...wx } });
const PEOPLE = ["woman", "man", "elder", "child"];
// Page helpers: people that can be seen, the frame a sprite shows, the
// gate's box and what stands in it.
const install = (p) => p.evaluate((PEOPLE) => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__people = () => PEOPLE.flatMap(__seen);
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__af = (a) => __frame(a.querySelector("img.st"));
  window.__box = () => T.decor("gate")[0] || null;
  window.__q = (sel) => (__box() ? [...__box().querySelectorAll(sel)] : []);
  window.__gate = () => __frame(__q("[data-gate] img")[0]);
  window.__pots = () => __q("[data-pot]").map((e) => ({ x: __rect(e).left, look: (__frame(e.querySelector("img")) % 3) + 0, turned: +e.dataset.turned }));
  window.__candles = () => __q("[data-candle]").length;
  window.__mid = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
  window.__gateMid = () => { const r = __rect(__q("[data-gate]")[0]); return (r.left + r.right) / 2; };
}, PEOPLE);
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 90000, ...extra });
const watch = (p, fn, ms) => p.evaluate(async ({ fn, ms }) => {
  const f = new Function(`return (${fn})`)(), out = [];
  for (let t = 0; t < ms; t += 100) { out.push(f()); await new Promise((r) => setTimeout(r, 100)); }
  return out;
}, { fn: fn.toString(), ms });

describe("La Toussaint", () => {
  h.test("morning: a family of four walks along the wall with pots, towards the gate, and goes in", async (p) => {
    await install(p);
    await until(p, () => !!__box() && __gate() === 2, null, 15000);
    await until(p, () => __people().length === 4, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]'))), "each carries a pot");
    assert.ok(await p.evaluate(() => __people().every((a) => !a.querySelector('[data-look="umbrella"]') && !a.querySelector(".glow"))));
    // the feet on the card the wall stands on, and each nearer the gate
    const from = await p.evaluate(() => __all("woman").map((a) => [__mid(a), __rect(a).bottom, __gateMid(), __rect(__box()).bottom])[0]);
    assert.ok(Math.abs(from[1] - from[3]) <= 6, `feet ${from[1]} at the wall's foot ${from[3]}`);
    await p.waitForTimeout(1500);
    const to = await p.evaluate(() => __mid(__all("woman")[0]));
    assert.ok(Math.abs(to - from[2]) < Math.abs(from[0] - from[2]) - 15, `${from[0]} to ${to}, gate ${from[2]}`);
    // she goes in at the gate: faded out there
    await until(p, () => __all("woman").some((a) => +getComputedStyle(a).opacity < 0.1 && Math.abs(__mid(a) - __gateMid()) < 8), null, 30000);
    assert.equal(await p.evaluate(() => __candles()), 0);
  }, opts({ condition: "cloudy", phase: "morning", rising: true }));

  h.test("dawn: the older woman and a man, with pots", async (p) => {
    await install(p);
    await until(p, () => __seen("elder").length === 1 && __seen("man").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __all("child").length + __all("woman").length), 0);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]'))));
  }, opts({ condition: "partlycloudy", phase: "dawn", rising: true }));

  h.test("afternoon: she kneels and sets the pot down, turned; then it faces the path; they stand with bowed heads", async (p) => {
    await install(p);
    await until(p, () => __pots().length === 3, null, 15000);
    await until(p, () => __seen("woman").some((a) => __af(a) === 11), null, 40000);
    await until(p, () => __pots().length === 4 && __pots()[3].turned === 1, null, 10000);
    assert.equal(await p.evaluate(() => __all("woman")[0].querySelector('[data-look="pot"]')), null, "out of her hands");
    await until(p, () => __pots()[3].turned === 0, null, 10000);
    await until(p, () => ["woman", "man", "child"].every((n) => __seen(n).some((a) => __af(a) === 7)), null, 15000);
    // they stand beside one another, not on one spot
    const x = await p.evaluate(() => __people().map(__mid).sort((a, b) => a - b));
    for (let i = 1; i < x.length; i++) assert.ok(x[i] - x[i - 1] >= 18, `${x}`);
  }, opts({ condition: "cloudy", phase: "afternoon", rising: false }));

  h.test("dusk: a hand round the unlit candle, then round the flame; the candle stays, lit and still", async (p) => {
    await install(p);
    await until(p, () => !!__box() && __candles() === 0, null, 15000);
    await until(p, () => __seen("woman").some((a) => __af(a) === 12), null, 40000);
    await until(p, () => __seen("woman").some((a) => __af(a) === 13), null, 10000);
    await until(p, () => __candles() === 1, null, 15000);
    const o = await watch(p, () => __q("[data-light]").map((e) => `${getComputedStyle(e).opacity} ${getComputedStyle(e).animationName}`).join(), 4000);
    assert.equal(new Set(o).size, 1, "the light does not flicker");
    assert.match(o[0], / none$/);
    // the candle is in front of the wall, among the pots, short of the gate
    const at = await p.evaluate(() => [__mid(__q("[data-candle]")[0]), __pots().map((q) => q.x), __gateMid(), __rect(__box()).left, __rect(__box()).right]);
    assert.ok(at[0] > at[3] && at[0] < at[4]);
    assert.ok(Math.abs(at[0] - at[2]) > 40, "clear of the gate");
  }, opts({ condition: "cloudy", phase: "dusk", rising: false }));

  h.test("windy dusk: both hands round the flame", async (p) => {
    await install(p);
    await until(p, () => __seen("woman").some((a) => __af(a) === 14), null, 40000);
    assert.equal(await p.evaluate(() => __seen("woman").some((a) => __af(a) === 13)), false);
  }, opts({ condition: "windy", phase: "dusk", rising: false }));

  h.test("evening: two stand together by three steady candles, without pots", async (p) => {
    await install(p);
    await until(p, () => __candles() === 3, null, 15000);
    await until(p, () => __seen("man").length === 1 && __seen("elder").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => __af(a) === 7 && !a.querySelector('[data-look="pot"]'))));
    const [a, b] = await p.evaluate(() => __people().map(__mid));
    assert.ok(Math.abs(a - b) >= 16 && Math.abs(a - b) <= 40, `together: ${a} ${b}`);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("the small hours: the gate shut, the flowers and two lights, nobody", async (p) => {
    await install(p);
    await until(p, () => __gate() === 0 && __candles() === 2 && __pots().length === 4, null, 15000);
    const n = await watch(p, () => __people().length, 8000);
    assert.equal(Math.max(...n), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("rain: an umbrella over everyone; still nobody hurries or slips", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 3, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="umbrella"]'))));
    const f = await watch(p, () => __people().map(__af), 8000);
    assert.ok(f.flat().every((k) => k !== 4 && k !== 5), "no jump, no slip");
  }, opts({ condition: "rainy", phase: "morning", rising: true }));

  h.test("storm: three people, not four", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 30000);
    assert.equal(await p.evaluate(() => __all("man").length), 0);
  }, opts({ condition: "lightning-rainy", phase: "morning", rising: true }));

  h.test("snow: the flowers rimed, snow on heads", async (p) => {
    await install(p);
    await until(p, () => __pots().length >= 1 && __pots().every((q) => q.look === 2), null, 15000);
    await until(p, () => __people().length >= 1, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="snow"]'))));
  }, opts({ condition: "snowy", phase: "morning", rising: true, temperature: -2 }));

  h.test("frost: the flowers rimed, breath and no slip", async (p) => {
    await install(p);
    await until(p, () => __pots().length >= 1 && __pots().every((q) => q.look === 1), null, 15000);
    await until(p, () => __people().length >= 1, null, 30000);
    await until(p, () => !!document.querySelector("#skyfolk-show .pt"), null, 15000);
    const f = await watch(p, () => __people().map(__af), 6000);
    assert.ok(f.flat().every((k) => k !== 4 && k !== 5));
  }, opts({ condition: "sunny", phase: "morning", rising: true, temperature: -3 }));

  h.test("heat: the same plain figures, no sunglasses, no sweat", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => __pots().map((q) => q.look)), [0, 0]);
    const bad = await watch(p, () => document.querySelectorAll('#skyfolk-show [data-look="shades"], #skyfolk-show .pt').length, 6000);
    assert.ok(bad.every((n) => n === 0));
  }, opts({ condition: "sunny", phase: "morning", rising: true, temperature: 34 }));

  h.test("a 390 px phone: three people, the wall on one card and on the screen", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 30000);
    const r = await p.evaluate(() => [__rect(__box()).left, __rect(__box()).right, innerWidth, __all("man").length]);
    assert.ok(r[0] >= 0 && r[1] <= r[2], `${r}`);
    assert.equal(r[3], 0);
  }, opts({ condition: "cloudy", phase: "morning", rising: true }, { viewport: PHONE }));

  h.test("no cards: the family walks along the bottom of the screen with its pots; no wall", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 3, null, 30000);
    assert.equal(await p.evaluate(() => !!__box()), false);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]') && Math.abs(__rect(a).bottom - innerHeight) <= 8)));
  }, opts({ condition: "cloudy", phase: "morning", rising: true }, { query: { tiles: "0", stack: "0" } }));

  h.test("no cards in the small hours: a pot and a lit candle at the bottom", async (p) => {
    await install(p);
    await until(p, () => __seen("pot").length === 1 && __seen("candle").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __people().length), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true }, { query: { tiles: "0", stack: "0" } }));

  for (const date of ["2027-11-01", "2027-11-02"]) h.test(`on its real date, switched on: ${date} plays it`, async (p) => {
    await install(p);
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "toussaint-fr") && !!__box(); }, null, 20000);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-10-31", "2027-11-03"]) h.test(`${date} plays nothing of it`, async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "toussaint-fr") || document.querySelector('#skyfolk-show [data-sf-actor="woman"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});
