// Arbor Day on the mock dashboard: in the morning the sapling carried in, the
// spade digging in turns, the tree set in a mound of fresh earth; in the
// afternoon a sheet of paper read and a seedling handed to a child; at dusk
// the seedling by the doorstep; at night the new tree alone and a bird; in
// rain hoods and no watering, in frost a blanket of leaves, in wind the
// stake; and the real date. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "arbor-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-04-30", temperature: 15, ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// Records every frame what the planting shows, the actors and their frames.
const watch = (p) => p.evaluate(() => {
  window.__ab = { tree: false, hole: false, heap: false, spade: false, mound: false, leaves: false, stake: false, door: false, seed: false, bird: false, drops: false, frames: new Set(), hoods: 0, water: 0 };
  const tick = () => {
    const box = T.decor("planting")[0];
    if (box) for (const k of ["tree", "hole", "heap", "spade", "mound", "leaves", "stake", "door", "seed", "bird"]) if (box.querySelector(`[data-k="${k}"]`)) __ab[k] = true;
    if (box && box.querySelector('[data-look="drops"]')) __ab.drops = true;
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const img = a.querySelector(".fr img"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "");
      if (m) __ab.frames.add(Math.round(-parseFloat(m[1]) / 52));
    }
    __ab.hoods = Math.max(__ab.hoods, document.querySelectorAll('#skyfolk-show [data-look="hood"]').length);
    for (const d of document.querySelectorAll("#skyfolk-show div")) if (d.style.background === "rgb(111, 176, 232)") __ab.water++;
    requestAnimationFrame(tick);
  };
  tick();
});
const seen = (p) => p.evaluate(() => ({ ...__ab, frames: [...__ab.frames] }));
const F = { dig1: 7, dig2: 8, dig3: 9, pat: 10, pour: 12, read: 13, pot: 15, carry0: 16 };
const planting = (p) => until(p, () => T.decor("planting").length === 1, null, 15000);

describe("arbor-day-us", () => {
  h.test("morning: a teacher and three children; the spade digs, the tree goes into the earth, a mound round it", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("child"), 15000);
    await until(p, (s) => document.querySelector(s), actor("teacher"), 15000);
    await until(p, () => __ab.mound && __ab.frames.has(12), null, 60000);
    const s = await seen(p);
    for (const k of ["tree", "hole", "heap", "spade"]) assert.ok(s[k], k);
    for (const f of [F.dig1, F.dig2, F.dig3, F.pat]) assert.ok(s.frames.includes(f), `frame ${f}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("rain in the morning: hoods, drops on the leaves, nobody waters", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.mound && __ab.drops, null, 45000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="teacher"]').length === 0, null, 45000);
    const s = await seen(p);
    assert.ok(s.hoods >= 4, `hoods ${s.hoods}`);
    assert.ok(!s.frames.includes(F.pour), "no watering can in the rain");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: 110000 });

  h.test("snow and wind: a blanket of leaves round the stem; a stake", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.leaves, null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -4 }), timeout: 90000 });

  h.test("a windy morning: the sapling tied to a stake", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.stake && __ab.mound, null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "windy", phase: "morning" }), timeout: 90000 });

  h.test("afternoon: a sheet of paper read, the tree planted, a seedling in a pot carried off", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, (s) => document.querySelector(s), actor("reader"), 15000);
    await until(p, () => __ab.frames.has(13) && __ab.frames.has(16) && __ab.mound, null, 60000);
    const s = await seen(p);
    assert.ok(s.frames.includes(F.pot), "the pot handed over");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the seedling carried to the doorstep and set in", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.seed && __ab.door, null, 45000);
    const s = await seen(p);
    assert.ok(s.frames.includes(F.carry0), "carried in the hand");
    assert.ok(s.frames.includes(F.dig2), "a hole dug");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 80000 });

  h.test("the evening: the new tree alone on its mound, a bird comes to the top twig", async (p) => {
    await planting(p);
    await watch(p);
    await until(p, () => __ab.bird && __ab.tree && __ab.mound, null, 20000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0, "nobody there");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 45000 });

  h.test("no card for the planting: the people still pass along the bottom of the screen", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("teacher"), 20000);
    assert.equal(await p.evaluate(() => T.decor("planting").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-04-30" } } });
});
