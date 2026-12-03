// Groundhog Day on the mock dashboard: the burrow on a card and the forecast
// read from the real sky (a sunny morning: the shadow, back into the hole,
// the snowflake scroll; a grey morning: no shadow, it stays out, the sprout),
// the waiting crowd with lanterns in the small hours, the sleeping burrow in
// the evening, its own day in the afternoon, the umbrellas in rain and the
// real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "groundhog-day";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-02-02", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// Records every frame, in the page, what the burrow shows: the shadow's
// highest opacity, whether the groundhog was out (its window at 0) or gone,
// the scroll's frames, the sprout and the stake, the handlers, the Zs.
const watch = (p) => p.evaluate(() => {
  window.__gh = { shadow: 0, out: false, hidden: 0, scroll: new Set(), sprout: false, stake: false, handlers: false, zed: 0, umbrellas: 0, glows: 0 };
  const px = (el, re) => { const m = el && re.exec(el.style.transform || ""); return m ? parseFloat(m[1]) : null; };
  const tick = () => {
    const box = T.decor("burrow")[0];
    if (box) {
      const sh = box.querySelector('[data-k="shadow"]'), hog = box.querySelector('[data-k="hog"]');
      if (sh) __gh.shadow = Math.max(__gh.shadow, +getComputedStyle(sh).opacity);
      const y = hog ? new DOMMatrixReadOnly(getComputedStyle(hog).transform).m42 : null;
      if (y !== null && y < 1) __gh.out = true;
      if (__gh.out && y !== null && y >= 29) __gh.hidden++;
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
const seen = (p) => p.evaluate(() => ({ ...__gh, scroll: [...__gh.scroll] }));
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; });

describe("groundhog-day", () => {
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
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "morning" }), timeout: 60000 });

  h.test("rain in the morning: umbrellas for the handlers (one over the hole), no shadow, the sprout", async (p) => {
    await until(p, () => T.decor("burrow").length === 1, null, 12000);
    await watch(p);
    await until(p, () => __gh.sprout, null, 30000);
    const s = await seen(p);
    assert.ok(s.umbrellas >= 2, `umbrellas: ${s.umbrellas}`);
    assert.equal(s.shadow, 0);
    assert.ok(await p.evaluate(() => T.decor("crowd").every((b) => b.querySelectorAll('[data-look="umbrella"]').length === b.querySelectorAll("[data-p]").length)), "every townsperson under an umbrella");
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

  h.test("on its real date", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-02" } } });
});
