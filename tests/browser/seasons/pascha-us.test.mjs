// Greek Easter on the mock dashboard: on Holy Thursday white eggs go into
// the pot and come out red into the bowl; Good Friday evening stays quiet
// (no bier while the procession is switched off), in a storm too; on Holy
// Saturday evening the church is lit and people gather with their candles
// unlit (no flame passed), and at dusk in snow the roof is white; in Easter Sunday's
// small hours the windows go dark, the candle shows at the door, the light
// goes down the crowd and the family carries it home to the table; in the
// afternoon the red eggs are knocked and one is lifted whole; in the
// evening nobody carries a light; in the rain nobody at the table carries
// an umbrella. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pascha-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, condition, phase, o = {}) => ({ ...ON, seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { condition, phase, temperature: 12, ...o } });
const install = (p) => p.evaluate(() => {
  window.__op = (el) => +getComputedStyle(el).opacity;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => __op(a) > 0.5);
  // lit flames carried by people on view
  window.__flames = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor] [data-look="flame"]')].filter((f) => __op(f) > 0.5 && __op(f.closest("[data-sf-actor]")) > 0.5).length;
  window.__st = () => (wb.paDate ? wb.paDate.st : {});
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__ever = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return true; await __sleep(100); } return false; };
  // the frame a frame box shows (its strip's offset over the box's width)
  window.__frame = (el) => { const img = el && el.querySelector("img"); return img ? Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(el.style.width)) : -1; };
  window.__never = async (ms, f) => { for (let t = 0; t < ms; t += 100) { if (f()) return false; await __sleep(100); } return true; };
});

describe("pascha-us", () => {
  h.test("Holy Thursday: white eggs dipped and lifted out red into the bowl, one at a time", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="table"] [data-pa="pot"]') && document.querySelector('[data-sf-decor="table"] [data-pa="bowl"]'), null, 20000);
    await until(p, () => __seen("elder").length, null, 20000);
    await until(p, () => (__st().dyed || 0) >= 2, null, 60000);
    const n = await p.evaluate(() => +document.querySelector('[data-sf-decor="table"] [data-pa="bowl"]').dataset.n);
    assert.ok(n >= 2, `the bowl holds ${n}`);
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "morning"), timeout: 120000 });

  h.test("Good Friday evening: quiet, flowers at the church door, one walker; no bier and no flame", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="church"] [data-pa="door-flowers"]'), null, 20000);
    await until(p, () => __seen("neighbour").length || __seen("elder").length, null, 30000);
    assert.equal(await p.evaluate(() => __never(15000, () => document.querySelector('#skyfolk-show [data-sf-actor="bier"]') || __flames() > 0)), true);
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("Good Friday evening in a storm: no bier, one quiet walker", async (p) => {
    await install(p);
    await until(p, () => __seen("neighbour").length || __seen("elder").length, null, 30000);
    assert.equal(await p.evaluate(() => __never(15000, () => document.querySelector('#skyfolk-show [data-sf-actor="bier"]'))), true);
  }, { mode: "window", cfg: cfg("lead:1", "lightning-rainy", "night", { rising: false }), timeout: 90000 });

  h.test("Holy Saturday evening: the church lit, people gathering with unlit candles, no flame passed", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="church"] [data-pa="church"][data-dark="0"]'), null, 20000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor] [data-look="candle"]').length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => __never(20000, () => __flames() > 0 || document.querySelector('[data-pa="door-candle"]'))), true, "no flame");
  }, { mode: "window", cfg: cfg("lead:2", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("Holy Saturday at dusk in snow: the lit church with its snowy roof, snow on a walker, candles unlit", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="church"] [data-pa="church"][data-dark="0"]'), null, 20000);
    assert.equal(await p.evaluate(() => __frame(document.querySelector('[data-sf-decor="church"] [data-pa="church"]'))), 4, "the lit, snowy frame");
    await until(p, () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].some((a) => __op(a) > 0.5 && a.querySelector('[data-look="snow"]')), null, 30000);
    assert.equal(await p.evaluate(() => __never(10000, () => __flames() > 0)), true, "no flame");
  }, { mode: "window", cfg: cfg("lead:2", "snowy", "dusk", { rising: false, temperature: -3 }), timeout: 90000 });

  h.test("Easter Sunday's small hours: the windows go dark, the door candle, the light passed down the crowd, then carried home to the table", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="church"] [data-pa="church"]'), null, 20000);
    await until(p, () => (__st().dark || 0) >= 1, null, 30000);
    await until(p, () => document.querySelector('[data-sf-decor="church"] [data-pa="door-candle"]'), null, 30000);
    await until(p, () => __st().lit === true, null, 40000);
    assert.ok(await p.evaluate(() => __flames()) >= 2, "lit candles in hand");
    await until(p, () => __st().home === true, null, 80000);
    await until(p, () => document.querySelector('[data-sf-decor="table"] [data-pa="table-candle"]'), null, 10000);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: true }), timeout: 200000 });

  h.test("Easter Sunday afternoon: the red eggs knocked, one cracks, the whole one lifted", async (p) => {
    await install(p);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="egg"]').length >= 2, null, 30000);
    await until(p, () => __st().won === true, null, 40000);
    assert.ok(["elder", "man"].includes(await p.evaluate(() => __st().winner)));
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Sunday evening: the candle on the table, nobody carrying a light", async (p) => {
    await install(p);
    await until(p, () => document.querySelector('[data-sf-decor="table"] [data-pa="table-candle"]') && document.querySelector('[data-sf-decor="table"] [data-pa="whole-egg"]'), null, 20000);
    await until(p, () => __seen("man").length || __seen("girl").length, null, 30000);
    assert.equal(await p.evaluate(() => __never(12000, () => document.querySelector('#skyfolk-show [data-sf-actor] [data-look="candle"]'))), true);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sf-decor="church"]')), null, "no church");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", { rising: false }), timeout: 90000 });

  h.test("in the rain nobody at the table carries an umbrella (indoors)", async (p) => {
    await install(p);
    await until(p, () => __seen("elder").length, null, 30000);
    assert.equal(await p.evaluate(() => __never(8000, () => document.querySelector('#skyfolk-show [data-sf-actor] [data-look="umbrella"], #skyfolk-show [data-sf-actor] img[src*="umbrella"]'))), true);
  }, { mode: "window", cfg: cfg("day", "rainy", "morning"), timeout: 90000 });
});
