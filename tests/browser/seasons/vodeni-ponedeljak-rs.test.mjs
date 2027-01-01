// Vodeni ponedeljak on the mock dashboard: each line of the story that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, DESKTOP } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
// a phone: one column, a card wide enough for the whole yard
const WIDE = { width: 390, height: 844 };
const ID = "vodeni-ponedeljak-rs";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, play_minutes: 5, preview: { date: "2027-03-29", temperature: 11, condition: "sunny", ...wx } });
const run = (name, wx, body, o = {}) => h.test(name, async (p) => {
  await p.evaluate(() => {
    window.__seen = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
    window.__poses = (n) => __seen(n).map((a) => a.dataset.pose);
  });
  await body(p);
}, { mode: "window", viewport: WIDE, cfg: cfg(wx), timeout: 300000, ...o });
const pose = (p, who, what) => until(p, ([n, w]) => __poses(n).includes(w), [who, what], 90000);
const has = (p, sel) => until(p, (s) => document.querySelector(s), sel, 90000);

describe("Vodeni ponedeljak", () => {
  run("morning, first: the carriage with three men, hats lifted", { phase: "morning", rising: true }, async (p) => {
    await until(p, () => __poses("carriage").includes("lift"), null, 120000);
    assert.equal(await p.evaluate(() => __seen("girl").length + __seen("hostess").length), 2);
  });
  run("morning, later: the spill, the sprinkling, the gifts, then the horse", { phase: "morning", rising: true }, async (p) => {
    await pose(p, "boy", "spill");
    await pose(p, "boy", "upside");
    await pose(p, "boy", "tip");
    await has(p, '#skyfolk-show [data-from="jug"]');
    await pose(p, "boy", "hatEO");
    await until(p, () => __seen("boy").some((a) => a.dataset.look.includes("T")), null, 20000);
    await until(p, () => __poses("horsehead").includes("1"), null, 90000);
  });
  run("afternoon: the water on the kerchief, the dog shakes, then the dance", { phase: "afternoon", rising: false }, async (p) => {
    await has(p, '#skyfolk-show [data-vp="sheet"]');
    await until(p, () => __poses("dog").some((x) => /^shake/.test(x)), null, 40000);
    await until(p, () => __seen("musician").length === 1 && __seen("tall").length === 1 && document.querySelectorAll('#skyfolk-decor [data-vp="glass"]').length === 2, null, 90000);
  });
  run("dawn: the cloth laid and the hand behind the ear", { phase: "dawn", rising: true }, async (p) => {
    await pose(p, "girl", "ear");
    await has(p, '#skyfolk-decor [data-vp="table"][data-laid="1"]');
    await has(p, '#skyfolk-decor [data-vp="jar"]');
  });
  run("dusk: the carriage drives across, the young man waves", { phase: "dusk", rising: false }, async (p) => {
    await until(p, () => __poses("carriage").some((x) => /^wave/.test(x)), null, 30000);
    await until(p, () => __poses("carriage").includes("pull"), null, 30000);
  });
  run("night: the girl on tiptoe, then the dog on the step", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await pose(p, "girl", "sneak");
    await until(p, () => document.querySelector('#skyfolk-decor [data-vp="well"][data-kerchief="1"]') && __poses("dog").includes("lie") && !__seen("girl").length, null, 90000);
  });
  run("small hours: the dog by the well, the jug on the rim", { phase: "night", rising: true, condition: "clear-night" }, async (p) => {
    await pose(p, "dog", "sleep");
    await has(p, '#skyfolk-decor [data-vp="jug"][data-at="rim"]');
    await has(p, '#skyfolk-decor [data-vp="table"][data-laid="0"]');
  });
  run("rain: coats, heads bare for the water, no umbrella", { phase: "morning", rising: true, condition: "rainy", temperature: 9 }, async (p) => {
    await pose(p, "boy", "spill");
    assert.deepEqual(await p.evaluate(() => [__seen("boy")[0].dataset.look, __seen("girl")[0].dataset.look, document.querySelectorAll('[data-look="umbrella"]').length]), ["C", "D", 0]);
  });
  run("frost: the flick and the bucket on the ground", { phase: "afternoon", rising: false, temperature: -3 }, async (p) => {
    await pose(p, "oldman", "flick");
    await until(p, () => __seen("bucket").length === 1, null, 5000);
  });
  run("heat: open jackets and the jug a second time", { phase: "morning", rising: true, temperature: 27 }, async (p) => {
    await pose(p, "boy", "tip");
    await until(p, () => !__poses("boy").includes("tip"), null, 30000);
    await pose(p, "boy", "tip");
    assert.equal(await p.evaluate(() => __seen("boy")[0].dataset.look), "O");
  });
  run("a card under 300 px: two people, no door", { phase: "morning", rising: true }, async (p) => {
    await pose(p, "boy", "spill");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-decor [data-vp="house"]').length), 0);
    assert.equal(await p.evaluate(() => __seen("girl").length + __seen("boy").length), 2);
  }, { viewport: DESKTOP });
  run("stopped halfway (the page hidden): no error, nobody left, nothing left to hold", { phase: "morning", rising: true }, async (p) => {
    await until(p, () => __seen("boy").length > 0, null, 90000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look*="umbrella"], [data-sf-umbrella]').length), 0);
  });
  run("no wide card: the two walk along the bottom", { phase: "morning", rising: true }, async (p) => {
    await until(p, () => __seen("girl").length && __seen("boy").length, null, 30000);
  }, { viewport: PHONE, query: { cols: 4, stack: "0" } });
});
