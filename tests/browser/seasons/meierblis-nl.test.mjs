// Meierblis on the mock dashboard: the lead-up (wood carried up, the stack
// grows; the trailer on the second afternoon), the day (the hut in the
// afternoon; at dusk the lighting, with nobody near the stack as it catches;
// the evening round the fire with the children's small fire and nobody on
// either fire), a storm keeping the stack unlit, and a phone. Scrolling,
// dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "meierblis-nl";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 9, ...wx } });
const EVE = { condition: "clear-night", phase: "night", rising: false };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__box = () => T.decor("meierblis")[0] || null;
  // the stack's frame now (the newest while two cross-fade), and its glow
  window.__fire = () => { const b = __box(), el = b && [...b.querySelectorAll(".ember-f")].pop(), img = el && el.querySelector("img"); return img ? Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(el.style.width)) || 0 : -1; };
  window.__kid = () => { const b = __box(), el = b && b.querySelector(".mb-kid"); return el ? el.dataset.kid : null; };
  window.__marks = () => { const r = sfTest.SHOW.run, d = r && r.owner && r.owner.mbDate; return d ? d.st : {}; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // the smallest gap (px, sideways) between a figure standing on the card and
  // a fire: the stack's picture, and the children's small fire
  window.__gap = () => {
    const b = __box();
    if (!b) return 999;
    const fires = [b.querySelector(".ember-f"), b.querySelector(".mb-small")].filter(Boolean).map((e) => e.getBoundingClientRect());
    let gap = 999;
    for (const a of __seen()) {
      const r = a.getBoundingClientRect();
      for (const f of fires) if (r.bottom > f.top && r.top < f.bottom) gap = Math.min(gap, Math.max(f.left - r.right, r.left - f.right));
    }
    return gap;
  };
});

describe("Meierblis", () => {
  h.test("the lead-up, morning: wood carried up, the stack grows a step; nothing burns", async (p) => {
    await install(p);
    await until(p, () => __box() && __seen("islander").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __fire()), 0);
    await until(p, () => (__marks().stage || 0) >= 1 && __fire() === 1, null, 40000);
    assert.equal(await p.evaluate(() => getComputedStyle(__box().querySelector(".ember-g")).opacity), "0");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the second lead-up afternoon: the trailer comes, is tipped, and the stack stands full", async (p) => {
    await install(p);
    await until(p, () => __seen("trailer").length === 1, null, 30000);
    await until(p, () => __marks().tipped && __fire() === 3, null, 40000);
  }, { mode: "window", cfg: cfg("lead:1", { condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, afternoon: the children's hut, no fire", async (p) => {
    await install(p);
    await until(p, () => __kid() === "hut2" && __seen("child").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => __fire()), 3);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, dusk: nobody near the stack as it catches; a steady glow", async (p) => {
    await install(p);
    await until(p, () => __box() && __seen().length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => __fire()), 3, "unlit at first");
    await until(p, () => __fire() >= 4, null, 40000);
    const r = await p.evaluate(async () => {
      let gap = 999;
      for (let t = 0; t < 8000; t += 100) { gap = Math.min(gap, __gap()); await __sleep(100); }
      const g = __box().querySelector(".ember-g .glow");
      return { gap, lit: !!__marks().lit, anim: getComputedStyle(g).animationName, fire: __fire() };
    });
    assert.ok(r.lit, "the date remembers the lighting");
    assert.ok(r.gap >= 8, `nobody on or near the fire: ${r.gap}`);
    assert.equal(r.anim, "none", "no pulse");
    assert.ok(r.fire >= 5 && r.fire <= 7, `burning: ${r.fire}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 120000 });

  h.test("the day, evening: round the fire; the children's small fire and its potatoes, nobody on a fire", async (p) => {
    await install(p);
    await until(p, () => __marks().lit && __kid() === "fire", null, 60000);
    const gap = await p.evaluate(async () => {
      let gap = 999;
      for (let t = 0; t < 40000 && __kid() !== "potato"; t += 100) { gap = Math.min(gap, __gap()); await __sleep(100); }
      for (let t = 0; t < 5000; t += 100) { gap = Math.min(gap, __gap()); await __sleep(100); }
      return gap;
    });
    assert.ok(gap >= 4, `nobody on a fire: ${gap}`);
    assert.ok(await p.evaluate(() => __marks().potato));
  }, { mode: "window", cfg: cfg("day", EVE), timeout: 150000 });

  h.test("the day, evening, a storm: the stack stays unlit, two come and go", async (p) => {
    await install(p);
    await until(p, () => __seen("child").length === 1, null, 30000);
    const r = await p.evaluate(async () => { const seen = new Set(); for (let t = 0; t < 10000; t += 250) { seen.add(__fire()); await __sleep(250); } return { seen: [...seen], kid: __kid() }; });
    assert.deepEqual(r, { seen: [3], kid: "none" });
  }, { mode: "window", cfg: cfg("day", { ...EVE, condition: "lightning-rainy" }), timeout: 90000 });

  h.test("on a phone in the evening: one stack, at most three people", async (p) => {
    await install(p);
    await until(p, () => __box() && __seen().length >= 1, null, 40000);
    let most = 0;
    for (let i = 0; i < 150; i++) {
      most = Math.max(most, await p.evaluate(() => __seen().length));
      await p.waitForTimeout(100);
    }
    assert.ok(most <= 3, `people: ${most}`);
    assert.equal(await p.evaluate(() => T.decor("meierblis").length + T.decor("village").length), 1);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", EVE), timeout: 120000 });
});
