// Le 8 décembre on the mock dashboard: the glasses lined up unlit on the
// 7th, the lighting at dusk (the resident at the window, the glasses lit one
// by one, then window after window), the glowing evening with the strolling
// family, the glasses behind the panes in rain, the first candle after the
// sky clears, the relight in the wind, a phone, and the real date.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fete-des-lumieres-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx, part = "day") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  const all = (sel) => T.decor("lyon-street").flatMap((b) => [...b.querySelectorAll(sel)]);
  window.__glasses = () => all(".ly-g").length;
  window.__lit = () => all('.ly-g[data-s="2"]').length;
  window.__panes = () => all(".ly-p").length;
  window.__res = () => all(".ly-r").length;
  window.__hands = () => all(".ly-c").length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});

describe("Le 8 décembre", () => {
  h.test("7 December: the neighbour brings the bag, the glasses are lined up, none lit", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    const first = await p.evaluate(() => __glasses());
    await until(p, (n) => __glasses() >= n + 3, first, 30000);
    assert.equal(await p.evaluate(() => __lit()), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }, "lead"), timeout: 90000 });

  h.test("dusk: the resident lights the glasses one by one, then window after window lights", async (p) => {
    await install(p);
    await until(p, () => __res() === 1, null, 20000);
    await until(p, () => __lit() === 1, null, 20000);
    await until(p, () => __lit() === 3, null, 20000);
    await until(p, () => __lit() >= 9, null, 30000);
    assert.equal(await p.evaluate(() => __panes()), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("night: the windows glow and the family strolls", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 3, null, 20000);
    await until(p, () => __seen("mother").length === 1 && __seen("child").length === 1, null, 30000);
    await until(p, () => __lit() === __glasses(), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("dusk in rain: the glasses wait unlit behind the panes, the street empty", async (p) => {
    await install(p);
    await until(p, () => __panes() >= 2 && __res() === 1, null, 30000);
    await p.evaluate(() => __sleep(4000));
    assert.equal(await p.evaluate(() => __lit()), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("night in rain: candles lit behind the glass", async (p) => {
    await install(p);
    await until(p, () => __panes() >= 2 && __lit() === __glasses() && __lit() >= 6, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("just cleared: one candle first, then the rest", async (p) => {
    await install(p);
    await until(p, () => __lit() === 1, null, 30000);
    await p.evaluate(() => __sleep(900));
    assert.equal(await p.evaluate(() => __lit()), 1, "the first candle stands alone for a moment");
    await until(p, () => __lit() >= 6, null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dusk", puddles: 3 }), timeout: 90000 });

  h.test("wind: a flame dies down, a hand shields it, it is lit again", async (p) => {
    await install(p);
    await until(p, () => __hands() === 1, null, 45000);
    await until(p, () => __hands() === 0 && __lit() === __glasses(), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "night", rising: false }), timeout: 90000 });

  h.test("phone: the lighting at dusk", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 3, null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: the lumignons lit at dusk", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 1, null, 40000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-08", condition: "sunny", phase: "dusk" } }, timeout: 60000 });
});
