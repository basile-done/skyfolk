// georgiritt-de on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "georgiritt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const opts = (c, extra = {}) => ({ mode: "window", cfg: c, timeout: 150000, ...extra });
const count = (p, sel, n, timeout = 40000) => until(p, ([s, k]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length >= k, [sel, n], timeout);
const worn = (sel, look) => `${sel} [data-look="${look}"]`;

describe("georgiritt-de", () => {
  h.test("morning: the church with the priest; the led horse, two riders, the wagon behind its team", async (p) => {
    await until(p, () => T.decor("gg-hill").length === 1 && !!document.querySelector("[data-priest]"), null, 15000);
    await count(p, actor("rider"), 2);
    await count(p, actor("horse"), 1);
    await count(p, actor("lead"), 1);
    await count(p, actor("wagon"), 1);
    // at no moment is the wagon seen without its team
    const alone = await p.evaluate(async () => {
      const op = (n) => Math.max(0, ...[...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].map((e) => +getComputedStyle(e).opacity));
      let bad = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 12000;) { if (op("wagon") > op("team") + 0.15) bad++; await new Promise((r) => setTimeout(r, 40)); }
      return bad;
    });
    assert.equal(alone, 0);
  }, opts(cfg("sunny", "morning", { rising: true })));

  h.test("afternoon: six dancers, six swords, none above a shoulder; no church", async (p) => {
    await count(p, actor("dancer"), 6);
    await until(p, () => T.decor("gg-paving").length === 1 && document.querySelectorAll("[data-sword]").length === 6, null, 10000);
    assert.equal(await p.evaluate(() => T.decor("gg-hill").length), 0);
    const high = await p.evaluate(async () => {
      let worst = Infinity;
      for (const t0 = performance.now(); performance.now() - t0 < 10000;) {
        const tops = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="dancer"]')].map((e) => e.getBoundingClientRect().top);
        for (const s of document.querySelectorAll("[data-sword]")) if (tops.length && +getComputedStyle(s).opacity > 0.5) worst = Math.min(worst, s.getBoundingClientRect().top - Math.min(...tops));
        await new Promise((r) => setTimeout(r, 60));
      }
      return worst;
    });
    assert.ok(high >= 12, `a sword ${high} px under the highest head`);
  }, opts(cfg("sunny", "afternoon", { rising: false })));

  h.test("dawn: two grooms, two horses, the basket, flowers set; the next pair comes in", async (p) => {
    await count(p, actor("groom"), 2);
    await count(p, actor("horse"), 2);
    await until(p, () => !!document.querySelector("[data-basket]"), null, 10000);
    await until(p, (s) => !!document.querySelector(s), worn(actor("horse"), "braid"), 15000);
    await until(p, (s) => !!document.querySelector(s), worn(actor("horse"), "flowers"), 20000);
    // led off (no horse left), then two with loose manes and no braid
    await until(p, (s) => !document.querySelector(s), actor("horse"), 40000);
    await until(p, (s) => { const all = [...document.querySelectorAll(s)]; return all.length === 2 && all.every((a) => a.querySelector('[data-look="loose"]') && !a.querySelector('[data-look="braid"]')); }, actor("horse"), 20000);
  }, opts(cfg("sunny", "dawn", { rising: true })));

  h.test("small hours: one horse asleep with a loose mane, the church", async (p) => {
    await until(p, () => T.decor("gg-sleep").length === 1 && T.decor("gg-hill").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => !!T.decor("gg-sleep")[0].querySelector("[data-mane]") && !document.querySelector("[data-priest]")));
  }, opts(cfg("clear-night", "night", { rising: true })));

  h.test("dusk: two decorated horses led; the church windows lit", async (p) => {
    await count(p, actor("horse"), 2);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, worn(actor("horse"), "flowers")), 2);
    assert.ok(await p.evaluate(() => /translateX\(-\d/.test(T.decor("gg-hill")[0].querySelector("[data-hill] img").style.transform)));
  }, opts(cfg("partlycloudy", "dusk", { rising: false })));

  h.test("night: one horse led with a lantern, then the church alone", async (p) => {
    await count(p, actor("horse"), 1);
    await until(p, (s) => !!document.querySelector(s), worn(actor("lead"), "lantern"), 5000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("horse")), 1);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]") && T.decor("gg-hill").length === 1, null, 40000);
  }, opts(cfg("clear-night", "night", { rising: false })));

  h.test("morning rain: blankets, an umbrella with the leading man, none on riders", async (p) => {
    await count(p, actor("lead"), 1);
    await until(p, (s) => !!document.querySelector(s), worn(actor("lead"), "umbrella"), 5000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, worn(actor("rider"), "umbrella")), 0);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, worn(actor("rider"), "blanket")), 2);
  }, opts(cfg("rainy", "morning", { rising: true })));

  h.test("afternoon rain: an arcade in front of the dancers", async (p) => {
    await count(p, actor("dancer"), 6);
    assert.ok(await p.evaluate(() => +document.querySelector("[data-arcade]").style.zIndex > Math.max(...[...document.querySelectorAll('#skyfolk-show [data-sf-actor="dancer"]')].map((e) => +e.style.zIndex))));
  }, opts(cfg("rainy", "afternoon", { rising: false })));

  h.test("morning snow: a white hill, snow on the horses, their breath", async (p) => {
    await count(p, actor("rider"), 1);
    await until(p, (s) => !!document.querySelector(s), worn(actor("rider"), "snow"), 5000);
    await until(p, () => !!document.querySelector("#skyfolk-show > .pt"), null, 15000);
  }, opts(cfg("snowy", "morning", { rising: true, temperature: -4 })));

  h.test("morning fog: a lantern with the leading man", async (p) => {
    await count(p, actor("lead"), 1);
    await until(p, (s) => !!document.querySelector(s), worn(actor("lead"), "lantern"), 5000);
  }, opts(cfg("fog", "morning", { rising: true })));

  h.test("no cards: the led horse and two riders along the bottom, no wagon, no hill", async (p) => {
    await count(p, actor("rider"), 2);
    await count(p, actor("horse"), 1);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("wagon")), 0);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("rider")));
  }, opts(cfg("sunny", "morning", { rising: true }), { query: { tiles: "0", stack: "0" } }));
});
