// Noche de San Juan on the mock dashboard: the sea along the bottom in every
// scene, the camp set out in the afternoon of the 23rd (the chairs opened,
// the date remembers it), the fire lit at dusk, the evening's bathers fixed
// to the screen and their splashes, nobody in the sea in a storm, the camp
// packed on the morning of the 24th, rain (wet wood, umbrellas on the
// cards only) and snow (snowy chairs, no sand, three falls), and the real dates with the show
// switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "noche-de-san-juan-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx, part = "day") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-03-01", temperature: 26, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__bathers = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor$="-bather"]')].filter((a) => { const r = __rect(a); return r.left < innerWidth && r.right > 0 && r.bottom > innerHeight - 60; });
  window.__sea = () => !!document.querySelector("#skyfolk-show .nsj-sea");
  window.__fire = () => { const g = T.decor("camp").map((b) => b.querySelector(".ember-g"))[0]; return g ? +getComputedStyle(g).opacity : -1; };
  window.__camp = () => { const r = sfTest.SHOW.run, d = r && r.nsj && r.nsj.camp; return d && !d.dead ? d.data : null; };
  window.__marks = () => { const r = sfTest.SHOW.run, o = r && r.owner && r.owner.nsjDate; return (o && o.st) || {}; };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Noche de San Juan", () => {
  h.test("23 June, afternoon: the sea, the family carries the chairs to the camp and opens them", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __sea(), null, 15000);
    await until(p, () => __seen("dad").length === 1, null, 25000);
    await until(p, () => { const c = __camp(); return !!c && c.chairs.some((f) => f > 0); }, null, 40000);
    assert.equal(await p.evaluate(() => __marks().camped), true, "the date remembers the camp");
    assert.equal(await p.evaluate(() => __fire()), 0, "no fire by day");
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("23 June, dusk: a friend lights the laid wood", async (p) => {
    await install(p);
    await until(p, () => __sea() && T.decor("camp").length === 1, null, 20000);
    await until(p, () => __fire() > 0.95, null, 40000);
    assert.equal(await p.evaluate(() => __marks().lit), true);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("23 June, evening: the fire burns, then the bathers wade in, fall backwards and splash", async (p) => {
    await install(p);
    await until(p, () => __fire() > 0.95, null, 20000);
    await until(p, () => __bathers().length >= 3, null, 60000);
    const fixed = await p.evaluate(() => __bathers().every((a) => a.hasAttribute("data-sf-fixed")));
    assert.ok(fixed, "the bathers are fixed to the screen");
    await until(p, () => document.querySelector("#skyfolk-show .nsj-ring"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("23 June, evening, storm: the family looks at the sea and goes; nobody goes in", async (p) => {
    await install(p);
    await until(p, () => __seen("dad").length === 1, null, 30000);
    const seen = await p.evaluate(async () => {
      let n = 0;
      for (let t = 0; t < 30000; t += 250) { n = Math.max(n, document.querySelectorAll('#skyfolk-show [data-sf-actor$="-bather"]').length); await new Promise((r) => setTimeout(r, 250)); }
      return n;
    });
    assert.equal(seen, 0);
    assert.equal(await p.evaluate(() => __fire()), 0, "no fire in a storm");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "night", rising: false }), timeout: 120000 });

  h.test("23 June, evening, rain: the wood wet, no radio, umbrellas on the cards, none in the sea", async (p) => {
    await install(p);
    await until(p, () => { const c = __camp(); return !!c && c.f === 7; }, null, 20000);
    assert.equal(await p.evaluate(() => __camp().radio), false, "no radio in the rain");
    await until(p, () => __seen().some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await until(p, () => __bathers().length >= 3, null, 60000);
    const r = await p.evaluate(() => ({ bathers: __bathers().filter((a) => a.querySelector('[data-look="umbrella"]')).length, f: __camp().f }));
    assert.equal(r.bathers, 0, "the bathers go in bare-headed");
    assert.equal(r.f, 7, "still wet wood");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 150000 });

  h.test("23 June, evening, snow and freezing: the chairs carry snow, no sand, three falls", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__rings = 0;
      new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.classList && n.classList.contains("nsj-ring")) window.__rings++; }).observe(document.body, { childList: true, subtree: true });
    });
    await until(p, () => { const c = __camp(); return !!c && c.chairs.some((f) => f === 2); }, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("nsj-sand").length), 0, "no sand under snow");
    assert.ok(await p.evaluate(() => __camp().chairs.every((f) => f === 2 || f < 0)), "every open chair carries snow");
    await until(p, () => __bathers().length >= 2, null, 60000);
    const n = await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor$="-bather"]').length);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor$="-bather"]').length === 0, null, 60000);
    assert.equal(await p.evaluate(() => __rings), 3 * n, "three falls, a ring for each bather");
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "night", rising: false, temperature: -3 }), timeout: 180000 });

  h.test("24 June, small hours: the embers, two bathers fall back three times", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => __fire() > 0.5, null, 20000);
    await until(p, () => __bathers().length === 2, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }, "day:1"), timeout: 120000 });

  h.test("24 June, morning: the chairs folded, the cooler carried off, the camp packed", async (p) => {
    await install(p);
    await until(p, () => __seen("dad").length === 1, null, 30000);
    await until(p, () => __marks().packed === true, null, 60000);
    const c = await p.evaluate(() => __camp());
    assert.ok(c && c.chairs.every((f) => f < 0) && !c.cooler, "nothing left but the ash");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }, "day:1"), timeout: 150000 });

  h.test("on its real dates, with the show switched on", async (p) => {
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-06-24", condition: "sunny", phase: "afternoon", temperature: 29 } }, timeout: 60000 });
});
