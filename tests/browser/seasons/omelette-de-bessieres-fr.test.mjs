// L'omelette géante de Bessières on the mock dashboard: the morning's eggs
// cracked, poured and stirred and the first plate; the afternoon's pan
// getting emptier; the quiet hours; rain; the figures apart from the embers
// and each other.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "omelette-de-bessieres-fr";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 14, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.9);
  window.__ob = () => (sfTest.SHOW.run && sfTest.SHOW.run.ob) || {};
  window.__pan = () => (__ob().pan ? __ob().pan.data : {});
  window.__tab = () => (__ob().table ? __ob().table.data : {});
});

describe("L'omelette géante de Bessières", () => {
  h.test("the morning: eggs cracked, poured, stirred with poles, the first plate handed out", async (p) => {
    await install(p);
    await until(p, () => __pan().fill === 0 && __seen("volunteer").length === 2, null, 30000);
    await until(p, () => __tab().heap >= 1, null, 20000);
    await until(p, () => __pan().fill === 1, null, 20000);
    await until(p, () => __seen("cook").filter((c) => c.querySelector('[data-look="pole"]')).length === 2, null, 20000);
    await until(p, () => __pan().fill >= 2, null, 20000);
    await until(p, () => __tab().table === 4, null, 30000);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 150000 });

  h.test("the afternoon: the omelette stirred, a wedge more gone, a free plate", async (p) => {
    await install(p);
    await until(p, () => __pan().fill === 3 && __tab().heap === 3, null, 30000);
    await until(p, () => __pan().fill === 4, null, 30000);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 150000 });

  h.test("the small hours: the fire cold, a cook wipes the pan, a second crate is brought, no child", async (p) => {
    await install(p);
    await until(p, () => __pan().f === 0 && __seen("cook").some((c) => c.querySelector('[data-look="rag"]')), null, 30000);
    await until(p, () => __tab().table === 6, null, 30000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("the evening: ash, the clean pan, the heap, a broom beside it", async (p) => {
    await install(p);
    await until(p, () => __pan().f === 3 && __pan().fill === 0 && __tab().heap === 3, null, 30000);
    await until(p, () => __seen("volunteer").some((v) => v.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("dusk: the empty pan, one empty crate, then the crates stacked", async (p) => {
    await install(p);
    await until(p, () => __tab().table === 7 && __pan().fill === 0 && __pan().f === 2, null, 30000);
    await until(p, () => __tab().table === 5, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("in the rain the guests have umbrellas and the cooks none", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").some((g) => g.querySelector('[data-look="umbrella"]')), null, 60000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cook"] [data-look="umbrella"]')].length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false, temperature: 9 }), timeout: 150000 });

  h.test("the two cooks and two volunteers stand apart from each other and from the embers", async (p) => {
    await install(p);
    await until(p, () => __seen("cook").length === 2 && __seen("volunteer").length >= 1, null, 60000);
    await until(p, () => __seen("cook").filter((c) => c.querySelector('[data-look="pole"]')).length === 2, null, 30000);
    const bad = await p.evaluate(() => {
      const r = (e) => e.getBoundingClientRect(), list = [...__seen("cook"), ...__seen("volunteer")].map(r);
      const box = T.decor("pan").pop().getBoundingClientRect(), out = [];
      list.forEach((a, i) => {
        list.slice(i + 1).forEach((b) => { if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) out.push("figures"); });
        // the embers: 58 to 114 px of the pan's box
        if (Math.abs(a.bottom - box.bottom) < 6 && a.right > box.left + 58 - 27 && a.left < box.left + 114 + 27) out.push("embers");
      });
      return out;
    });
    assert.deepEqual(bad, []);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 120000 });
});
