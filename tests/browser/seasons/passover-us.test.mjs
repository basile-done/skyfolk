// Passover on the mock dashboard: the search after nightfall (the child's
// lit candle with its steady glow, the parent's feather and spoon, the
// twists on the cards going one by one), the twists hidden by day, the
// burning in the pan (its ember frames), the table laid in the afternoon,
// the seder (the four seated, the reading passed round), the second
// table's cloth and matzot at dusk, the guest's umbrella in the rain, snow
// on the guest coming over the cards and on nobody indoors (the hiding,
// the table), the real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "passover-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__table = () => { const b = T.decor("table").pop(); const el = b && b.querySelector("[data-pe]"); return el ? { state: el.dataset.state, read: +el.dataset.read, n: el.children.length } : null; };
  window.__spots = (id) => T.decor(id).flatMap((b) => [...b.querySelectorAll("[data-spot] img")].map((img) => img.style.transform));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
});
const ctxOf = (p) => until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.ctx) return null; const c = r.ctx(); return [c.season, c.part, c.dayIndex]; }, null, 20000).then((v) => v.jsonValue());

describe("Passover", () => {
  h.test("the search after nightfall: the youngest's candle lit with a steady glow, the parent's feather and spoon; a twist goes", async (p) => {
    await install(p);
    await until(p, () => T.decor("packets").length > 0, null, 20000);
    await until(p, () => __seen("youngest").some((a) => a.querySelector('[data-look="candle"] [data-candle]')), null, 30000);
    const glow = await p.evaluate(() => { const g = document.querySelector('#skyfolk-show [data-candle]'); return g && [getComputedStyle(g).animationName, g.style.opacity]; });
    assert.deepEqual(glow, ["none", "0.3"], "the candle's glow is held still");
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="feather"]') && a.querySelector('[data-look="spoon"]')), null, 20000);
    assert.equal(await p.evaluate(() => __seen("youngest").some((a) => a.querySelector('[data-look="umbrella"]'))), false);
    await until(p, () => [...__spots("packets"), ...__spots("packets2")].some((t) => t && t !== "translateX(0px)"), null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false, temperature: 8 }), timeout: 120000 });

  h.test("by day: the elder child hides the twists, the youngest follows", async (p) => {
    await install(p);
    await until(p, () => __seen("elder").length && __seen("youngest").length, null, 30000);
    await until(p, () => __spots("packets").some((t) => t === "translateX(0px)"), null, 40000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true, temperature: 14 }), timeout: 120000 });

  h.test("14 Nisan's morning: the pan set down and the bag burning in it", async (p) => {
    await install(p);
    await until(p, () => T.decor("pan").length > 0, null, 20000);
    await until(p, () => __seen("parent").length > 0, null, 30000);
    await until(p, () => { const img = document.querySelector('[data-sf-decor="pan"] .ember-f img'); const m = img && /translateX\(-([\d.]+)px/.exec(img.style.transform); return m && +m[1] >= 56; }, null, 45000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true, temperature: 9 }), timeout: 120000 });

  h.test("14 Nisan's afternoon: the table laid with the plate, the matzot, the bowl and the goblet", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().state === "cloth", null, 20000);
    await until(p, () => __seen("parent").length > 0, null, 30000);
    await until(p, () => __table().n >= 13, null, 45000);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon", rising: false, temperature: 15 }), timeout: 120000 });

  h.test("the seder: the four seated and the reading passed round the table", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().state === "seated", null, 20000);
    const reads = await p.evaluate(async () => { const s = new Set(); for (let t = 0; t < 9000; t += 100) { const tb = __table(); if (tb) s.add(tb.read); await __sleep(100); } return [...s].sort(); });
    for (const k of [0, 1, 2, 3]) assert.ok(reads.includes(k), `seat ${k} reads`);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false, temperature: 9 }), timeout: 120000 });

  h.test("15 Nisan at dusk: the cloth and the covered matzot only; the guest comes", async (p) => {
    await install(p);
    await until(p, () => __table() && __table().state === "d1gather", null, 20000);
    await until(p, () => __seen("guest").length > 0, null, 30000);
  }, { mode: "window", cfg: cfg("day:1", { condition: "cloudy", phase: "dusk", rising: false, temperature: 11 }), timeout: 120000 });

  h.test("rain: the guest under an umbrella, the children without", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
    assert.equal(await p.evaluate(() => [...__seen("youngest"), ...__seen("elder")].some((a) => a.querySelector('[data-look="umbrella"]'))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk", rising: false, temperature: 9 }), timeout: 120000 });

  h.test("snow at dusk: snow on the guest who comes over the cards, none on the family stepping in to the table", async (p) => {
    await install(p);
    await until(p, () => __seen("guest").some((a) => a.querySelector('[data-look="snow"]')), null, 40000);
    assert.equal(await p.evaluate(() => [...__seen("parent"), ...__seen("elder"), ...__seen("youngest")].some((a) => a.querySelector('[data-look="snow"]'))), false);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "dusk", rising: false, temperature: -3 }), timeout: 120000 });

  h.test("snow by day on the evening before: the twists hidden indoors, no snow on the two", async (p) => {
    await install(p);
    await until(p, () => __seen("elder").length && __seen("youngest").length, null, 30000);
    assert.equal(await p.evaluate(() => __ever(4000, () => [...__seen("elder"), ...__seen("youngest")].some((a) => a.querySelector('[data-look="snow"]')))), false);
  }, { mode: "window", cfg: cfg("lead", { condition: "snowy", phase: "morning", rising: true, temperature: -2 }), timeout: 120000 });

  h.test("on its real dates, switched on: 20 April 2027 at night is the search", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __seen("youngest").length > 0, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-04-20", condition: "clear-night", phase: "night", rising: false } }, timeout: 60000 });
});
