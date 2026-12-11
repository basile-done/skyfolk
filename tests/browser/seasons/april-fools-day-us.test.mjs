// April Fools' Day on the mock dashboard: the workbench stands in every
// phase; the morning's errand (the newest workmate with the toolbox, nothing
// in the sky), then the shoelace trick; the afternoon's classroom (the
// teacher and the children); the small hours' tool board; the paper at dawn
// indoors (no umbrella in the rain, no snow in snow); the errand in snow;
// the purse on a string at dusk; the wrapped box in the evening, then the
// phone; the real date. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "april-fools-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__holds = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
  window.__bench = () => T.decor("bench").length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // Nothing in the sky: every actor is on the cards, or (with no cards) on the bottom edge.
  window.__sky = async (ms) => {
    const top = Math.min(...T.cards().map((c) => c.t));
    for (let t = 0; t < ms; t += 200) {
      for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
        const r = a.getBoundingClientRect();
        if (+getComputedStyle(a).opacity < 0.1 || r.bottom < -500) continue;
        if (r.bottom < top - 80) return `${a.dataset.sfActor} at ${Math.round(r.bottom)}, above the cards (${Math.round(top)})`;
      }
      await __sleep(200);
    }
    return null;
  };
});
const timeout = 120000;

describe("April Fools' Day", () => {
  h.test("morning: the bench stands; the newest workmate carries the toolbox over the cards; nothing in the sky", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1, null, 15000);
    await until(p, () => __holds("rookie", "prop"), null, 30000);
    assert.equal(await p.evaluate(() => __seen("hand").length + __seen("mate").length), 2, "the two others at the bench");
    assert.equal(await p.evaluate(() => __sky(8000)), null);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout });

  h.test("morning, the second sequence: two children and the shoelace trick", async (p) => {
    await install(p);
    await until(p, () => __seen("kid-a").length === 1 && __seen("kid-b").length === 1, null, 70000);
    assert.ok(await p.evaluate(() => __bench() >= 1));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "morning", rising: true }), timeout });

  h.test("rain: the errand under an umbrella, the toolbox in the other hand", async (p) => {
    await install(p);
    await until(p, () => __holds("rookie", "prop") && __holds("rookie", "umbrella"), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true, temperature: 9 }), timeout });

  h.test("snow, freezing: snow on the bench; the errand in snow, the toolbox in hand", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("bench")[0].querySelectorAll("img").length), 4, "the bench, its tools, its top and the snow");
    await until(p, () => __holds("rookie", "prop") && __holds("rookie", "snow"), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", rising: true, temperature: -4 }), timeout });

  h.test("dawn in snow: the paper read indoors, no snow on anyone", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1 && __seen("mate").length === 1, null, 30000);
    await until(p, () => __seen("hand").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __holds("mate", "snow") || __holds("hand", "snow")), false);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dawn", rising: true, temperature: -4 }), timeout });

  h.test("afternoon: the teacher and the children in the classroom; brown paper in their hands", async (p) => {
    await install(p);
    await until(p, () => __seen("teacher").length === 1 && __seen("kid-a").length === 1 && __seen("kid-b").length === 1, null, 30000);
    await until(p, () => __holds("kid-a", "cutout"), null, 30000);
    assert.ok(await p.evaluate(() => __bench() >= 1));
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "afternoon", rising: false }), timeout });

  h.test("the small hours: the old hand at the tool board by lamplight", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1 && __seen("hand").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => !!T.decor("bench")[0].querySelector(".glow")), "the lamp lit");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true, temperature: 6 }), timeout });

  h.test("dawn in the rain: the paper read indoors, nobody under an umbrella", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1 && __seen("mate").length === 1, null, 30000);
    await until(p, () => __seen("hand").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __holds("mate", "umbrella") || __holds("hand", "umbrella")), false);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dawn", rising: true, temperature: 8 }), timeout });

  h.test("dusk: the purse on a string and a passer-by", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1 && __seen("purse").length === 1 && __seen("kid-c").length === 1, null, 30000);
    await until(p, () => __seen("walker").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout });

  h.test("evening: the wrapped box brought to the bench, then the story on a phone", async (p) => {
    await install(p);
    await until(p, () => __bench() >= 1 && __holds("rookie", "prop"), null, 30000);
    await until(p, () => __holds("mate", "prop") && __seen("mate").length === 1 && !__seen("rookie").length, null, 70000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("on its real date: 1 April 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-04-01", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});
