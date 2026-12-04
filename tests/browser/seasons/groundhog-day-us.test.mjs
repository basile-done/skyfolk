// Groundhog Day on the mock dashboard: the burrow on a card and the forecast
// read from the sky (a sunny morning: the shadow, gone with the groundhog as
// it dives back in, the snowflake scroll; a clear dawn: the same verdict; a
// grey morning: no shadow, it stays out, the sprout), the waiting crowd with
// lanterns in the small hours, lanterns in fog by day, the sleeping burrow in
// the evening (a sleepy groundhog when no card can hold it), its own day in
// the afternoon, a yawn and to bed at dusk, umbrellas in rain (the handler a
// step from the hole), snow on hats and fur, and the real date. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "groundhog-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-02-02", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// Records every frame, in the page, what the burrow shows: the shadow's
// highest opacity, whether the groundhog was out (its window at 0) or gone,
// the scroll's frames, the sprout and the stake, the handlers, the Zs.
const watch = (p) => p.evaluate(() => {
  window.__gh = { shadow: 0, lateShadow: 0, out: false, hidden: 0, outAfterSprout: 0, frames: new Set(), scroll: new Set(), sprout: false, stake: false, handlers: false, zed: 0, umbrellas: 0, glows: 0, snow: 0 };
  const px = (el, re) => { const m = el && re.exec(el.style.transform || ""); return m ? parseFloat(m[1]) : null; };
  const tick = () => {
    const box = T.decor("burrow")[0];
    if (box) {
      const sh = box.querySelector('[data-k="shadow"]'), hog = box.querySelector('[data-k="hog"]');
      if (sh) __gh.shadow = Math.max(__gh.shadow, +getComputedStyle(sh).opacity);
      const y = hog ? new DOMMatrixReadOnly(getComputedStyle(hog).transform).m42 : null;
      if (y !== null && y < 1) __gh.out = true;
      if (__gh.out && y !== null && y >= 29) __gh.hidden++;
      if (sh && __gh.hidden > 10) __gh.lateShadow = Math.max(__gh.lateShadow, +getComputedStyle(sh).opacity); // after the dive
      if (__gh.sprout && y !== null && y < 1) __gh.outAfterSprout++;
      const hf = box.querySelector('[data-k="hogf"]');
      if (hf && y !== null && y < 1) __gh.frames.add(Math.round(-px(hf.querySelector("img"), /translateX\((-?[\d.]+)px\)/) / parseFloat(hf.style.width)));
      __gh.snow = Math.max(__gh.snow, box.querySelectorAll('[data-look="snow"]').length);
      const sc = box.querySelector('[data-k="scroll"] img');
      if (sc) __gh.scroll.add(Math.round(-px(sc, /translateX\((-?[\d.]+)px\)/) / parseFloat(sc.parentNode.style.width || sc.parentNode.parentNode.style.width)));
      if (box.querySelector('[data-k="sprout"]')) __gh.sprout = true;
      if (box.querySelector('[data-k="stake"]')) __gh.stake = true;
      if (box.querySelector('[data-k="a"]') && box.querySelector('[data-k="b"]')) __gh.handlers = true;
      __gh.zed = Math.max(__gh.zed, box.querySelectorAll(":scope > div:not([data-k]):not(.glow)").length);
      __gh.umbrellas = Math.max(__gh.umbrellas, box.querySelectorAll('[data-look="umbrella"]').length);
    }
    __gh.glows = Math.max(__gh.glows, T.decor("crowd").reduce((n, b) => n + b.querySelectorAll(".glow").length, 0));
    requestAnimationFrame(tick);
  };
  tick();
});
const seen = (p) => p.evaluate(() => ({ ...__gh, scroll: [...__gh.scroll], frames: [...__gh.frames] }));
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; });

describe("groundhog-day-us", () => {
  h.test("a sunny morning: handlers by the burrow, the crowd on other cards; the shadow, back into the hole, the snowflake", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    assert.deepEqual(await ctxNow(p), ["day", "morning", "clear"]);
    await until(p, () => T.decor("crowd").length >= 1, null, 8000);
    await until(p, () => __gh.shadow > 0.3 && __gh.hidden > 0 && __gh.scroll.size > 0, null, 30000);
    const s = await seen(p);
    assert.ok(s.handlers, "two handlers in top hats");
    assert.ok(s.out, "it came out first");
    assert.deepEqual(s.scroll, [1], "the scroll shows the snowflake");
    assert.equal(s.sprout, false, "no sprout under the sun");
    assert.ok(s.lateShadow < 0.05, `the shadow goes with the groundhog: ${s.lateShadow}`);
    assert.ok(await p.evaluate(() => T.decor("crowd").some((b) => b.querySelectorAll("[data-p]").length >= 2)), "the crowd stands on its cards");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("a grey morning: no shadow; it stays out, stretches; the sprout and the sprout scroll", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.sprout && __gh.scroll.size > 0, null, 30000);
    const s = await seen(p);
    assert.equal(s.shadow, 0, "no shadow under cloud");
    assert.ok(s.out && s.hidden === 0, "out, and not back in yet");
    assert.deepEqual(s.scroll, [2], "the scroll shows the sprout");
    await p.waitForTimeout(4500);
    const later = await seen(p);
    assert.equal(later.hidden, 0, "it stays out by the sprout");
    assert.ok(later.outAfterSprout > 60, "still sitting out");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "morning" }), timeout: 60000 });

  h.test("a clear dawn (the clear night's state before sunrise): the same verdict as the morning, a shadow and the snowflake", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.shadow > 0.3 && __gh.hidden > 0 && __gh.scroll.size > 0, null, 30000);
    const s = await seen(p);
    assert.deepEqual(s.scroll, [1]);
    assert.equal(s.sprout, false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "dawn" }), timeout: 60000 });

  h.test("rain in the morning: umbrellas for the handlers (one over the hole), no shadow, the sprout", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.sprout, null, 30000);
    const s = await seen(p);
    assert.ok(s.umbrellas >= 2, `umbrellas: ${s.umbrellas}`);
    assert.equal(s.shadow, 0);
    assert.ok(await p.evaluate(() => T.decor("crowd").every((b) => b.querySelectorAll('[data-look="umbrella"]').length === b.querySelectorAll("[data-p]").length)), "every townsperson under an umbrella");
    const apart = await p.evaluate(() => {
      const box = T.decor("burrow")[0], hole = box.querySelector('[data-k="hole"]').getBoundingClientRect();
      return ["a", "b"].every((k) => { const r = box.querySelector(`[data-k="${k}"]`).getBoundingClientRect(); return r.right <= hole.left || r.left >= hole.right; });
    });
    assert.ok(apart, "both handlers a step from the hole");
    assert.ok(await p.evaluate(() => !!T.decor("burrow")[0].querySelector('[data-k="over"]')), "one umbrella held out over the hole");
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning" }), timeout: 60000 });

  h.test("the small hours: the crowd waits with lanterns, a latecomer walks the cards, the groundhog still asleep", async (p) => {
    await until(p, () => T.decor("burrow").length === 1 && T.decor("crowd").length >= 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelector(s), actor("townsperson"), 20000);
    await until(p, () => __gh.zed > 0 && __gh.glows > 0, null, 15000);
    const s = await seen(p);
    assert.equal(s.out, false, "not up before dawn");
    assert.equal(s.handlers, false);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("fog in the morning: the crowd holds lanterns, each with its glow", async (p) => {
    await until(p, () => T.decor("burrow").length === 1 && T.decor("crowd").length >= 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.glows > 0, null, 10000);
    assert.ok(await p.evaluate(() => T.decor("crowd").every((b) => b.querySelectorAll(".glow").length <= b.querySelectorAll("[data-p]").length)));
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "morning" }), timeout: 60000 });

  h.test("snow in the morning: snow on the top hats, the knit hats and the groundhog's head", async (p) => {
    await until(p, () => T.decor("burrow").length === 1 && T.decor("crowd").length >= 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.out && __gh.snow >= 3, null, 30000);
    assert.ok(await p.evaluate(() => T.decor("crowd").some((b) => b.querySelectorAll('[data-look="snow"]').length >= 2)));
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -5 }), timeout: 60000 });

  h.test("the evening: the burrow alone, Zs from the hole, no crowd", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.zed > 0, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("crowd").length), 0);
    assert.equal((await seen(p)).out, false);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "night", rising: false }), timeout: 40000 });

  h.test("a sunny afternoon: it walks the cards, then looks again: the shadow, back in, the snowflake stake", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, (s) => document.querySelector(s), actor("groundhog"), 15000);
    await until(p, () => __gh.shadow > 0.3 && __gh.hidden > 0 && __gh.stake, null, 60000);
    const s = await seen(p);
    assert.equal(s.handlers, false, "no handlers in the afternoon");
    assert.equal(await p.evaluate(() => T.decor("crowd").length), 0, "no crowd");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: a last walk, up for a yawn, down to bed; no verdict, no shadow", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.frames.has(4) && __gh.hidden > 0, null, 60000);
    const s = await seen(p);
    assert.equal(s.shadow, 0, "no shadow at dusk");
    assert.ok(!s.sprout && !s.stake, "no verdict at dusk");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the evening with no card for the burrow: a sleepy groundhog walks the bottom edge, Zs over its head", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("groundhog"), 20000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.width === 12 && i.height === 14), null, 15000);
    assert.equal(await p.evaluate(() => T.decor("burrow").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "night", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-02" } } });
});
