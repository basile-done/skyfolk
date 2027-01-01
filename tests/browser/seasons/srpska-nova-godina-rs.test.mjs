// Srpska nova godina on the mock dashboard: the review links' moments, each
// read from the pictures on the card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "srpska-nova-godina-rs";
const ON = { ...only(ID), shows: { cultures: ["serbia"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 4, ...wx } });
const SMALL = { condition: "clear-night", phase: "night", rising: true }, NIGHT = { condition: "clear-night", phase: "night", rising: false };
const MORNING = { condition: "sunny", phase: "morning", rising: true }, NOON = { condition: "sunny", phase: "afternoon", rising: false };
const DUSK = { condition: "partlycloudy", phase: "dusk", rising: false }, DAWN = { condition: "sunny", phase: "dawn", rising: true };
const install = (p) => p.evaluate(() => {
  window.__box = () => { const on = T.decor("nova").pop() || document.querySelector("[data-sn-scene]"); return on && on.getBoundingClientRect().width ? on : null; };
  window.__el = (k) => { const b = __box(); return b && b.querySelector(`[data-k="${k}"]`); };
});
const see = (p, keys, ms = 40000) => until(p, (k) => k.every((x) => __el(x)), keys, ms).catch(async (e) => {
  const has = await p.evaluate(() => __box() && [...__box().querySelectorAll("[data-k]")].map((n) => n.dataset.k));
  throw new Error(`waited for ${keys}; on screen: ${has}`, { cause: e });
});
const gone = async (p, keys) => assert.deepEqual(await p.evaluate((k) => k.filter((x) => __el(x)), keys), []);
const run = (name, part, wx, body, extra = {}) => h.test(name, async (p) => { await install(p); await body(p); }, { mode: "window", viewport: PHONE, cfg: cfg(part, wx), timeout: 150000, ...extra });

describe("Srpska nova godina", () => {
  run("small hours of the 14th: the girl on his arm, fireworks, then carried home", "day", SMALL, async (p) => {
    await see(p, ["held", "head-gf", "platform", "lamps", "stick"]);
    await see(p, ["burst-0"]);
    await see(p, ["burst-1", "held"]);
    await see(p, ["boot", "post"], 60000);
    await gone(p, ["platform", "lamps"]);
  });
  run("the night of the 13th: the concert, then asleep on his feet", "lead", NIGHT, async (p) => {
    await see(p, ["accordion", "guitar", "platform", "lamps", "crowdL", "head-gf", "stick"]);
    await gone(p, ["burst-0"]);
  });
  run("the morning of the 13th: planks, a stick, two workers", "lead", MORNING, async (p) => {
    await see(p, ["board", "head-tall", "head-short", "stick", "platform"]);
    await gone(p, ["lamps"]);
  });
  run("the afternoon of the 13th: the armchair and the rug", "lead", NOON, async (p) => {
    await see(p, ["chairFront", "lying", "head-gf", "cat"]);
  });
  run("the small hours of the 13th: a cat on the empty square", "lead", SMALL, async (p) => {
    await see(p, ["cat", "post"]);
    await gone(p, ["platform", "head-gf"]);
  });
  run("the morning of the 14th: the tray out of the oven", "day", MORNING, async (p) => {
    await see(p, ["tray", "stove", "table"]);
  });
  run("the afternoon of the 14th: the watering can, then the coin", "day", NOON, async (p) => {
    await see(p, ["can", "door", "window"]);
    await see(p, ["coin", "plate", "bit-2"], 80000);
  });
  run("dusk of the 14th: the oak under the lean-to", "day", DUSK, async (p) => {
    await see(p, ["leanTo", "fire", "oak", "head-girl"]);
  });
  run("the night of the 14th: the blanket and the rug", "day", NIGHT, async (p) => {
    await see(p, ["blanket", "chairFront", "head-girl"]);
  });
  run("rain: a cloth roof, no umbrella", "lead", { ...NIGHT, condition: "rainy" }, async (p) => {
    await see(p, ["cloth", "accordion"]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
  });
  run("snow and frost: snow and breath", "day", { ...SMALL, condition: "snowy", temperature: -5 }, async (p) => {
    await see(p, ["snowGround", "snow-acc-l", "breath-acc"]);
  });
  run("the heat: the hat in his pocket", "lead", { ...NIGHT, temperature: 26 }, async (p) => {
    await see(p, ["pocket"]);
  });
  run("dusk of the 13th: they arrive", "lead", DUSK, async (p) => {
    await see(p, ["head-gm", "head-girl", "head-gf", "accordion"]);
  });
  run("dawn of the 14th: the breads", "day", DAWN, async (p) => {
    await see(p, ["tray", "head-gf", "own"]);
  });
  h.test("cards too narrow: along the bottom of a phone", async (p) => {
    await install(p);
    await see(p, ["held", "head-gf"]);
    assert.ok(await p.evaluate(() => !!document.querySelector("[data-sn-scene]")));
  }, { mode: "window", viewport: PHONE, query: { cols: "4", stack: "0" }, cfg: cfg("day", SMALL), timeout: 60000 });
});
