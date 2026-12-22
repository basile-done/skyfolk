// Meierblis on the mock dashboard: the lead-up (wood carried up, the stack
// grows; the trailer on the second afternoon), the day (the hut in the
// afternoon; at dusk the lighting, with nobody near the stack as it catches;
// the evening round the fire with the children's small fire and nobody on
// either fire; the red heap late in the dark), rain, a storm keeping the
// stack unlit and one that comes once it burns, and a phone. Scrolling,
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
  // everything the stack's box showed in ms: its frames and the small fire's
  window.__watch = async (ms) => { const fire = new Set(), kid = new Set(); for (let t = 0; t < ms; t += 100) { fire.add(__fire()); kid.add(__kid()); await __sleep(100); } return { fire: [...fire].sort((a, b) => a - b), kid: [...kid].sort() }; };
  // the figures of a name now showing frame f of their own picture
  window.__posed = (name, f) => __seen(name).filter((a) => { const i = a.querySelector("img.st"); return i && Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / a.offsetWidth) === f; }).length;
  // the date's marks, more of them set by hand
  window.__mark = (st) => { const d = sfTest.SHOW.run.owner.mbDate; d.st = { ...d.st, ...st }; };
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
    assert.equal(await p.evaluate(() => __fire()), 2, "not quite full before the load");
    // the one who pulls it stays at its drawbar the whole way
    const far = await p.evaluate(async () => {
      let most = 0, seen = 0;
      for (let t = 0; t < 40000; t += 50, await __sleep(50)) {
        const a = __seen("islander")[0], b = __seen("trailer")[0];
        if (!b && seen) break;
        if (!a || !b) continue;
        const r = a.getBoundingClientRect(), q = b.getBoundingClientRect();
        if (Math.abs(r.bottom - q.bottom) > 2) continue; // hopping on or off
        seen++;
        most = Math.max(most, Math.abs((r.left + r.right) / 2 - (q.left + q.right) / 2));
      }
      return { most, seen };
    });
    assert.ok(far.seen > 20 && far.most <= 48, `the man at the trailer: ${JSON.stringify(far)}`);
    assert.ok(await p.evaluate(() => __marks().tipped && __fire() === 3));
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

  h.test("the day, evening: round the fire turn after turn, one sitting; the small fire, its potatoes, and fed again; nobody on a fire", async (p) => {
    await install(p);
    await until(p, () => __marks().lit && __kid() === "fire", null, 60000);
    const r = await p.evaluate(async () => {
      let gap = 999, sat = 0;
      const kids = [], fires = new Set();
      for (let t = 0; t < 110000 && (__marks().rounds || 0) < 3; t += 100, await __sleep(100)) {
        gap = Math.min(gap, __gap());
        sat = Math.max(sat, __posed("islander", 11));
        const k = __kid();
        if (k !== null && k !== kids[kids.length - 1]) kids.push(k);
        if (__fire() >= 0) fires.add(__fire());
      }
      return { gap, sat, kids, fires: [...fires], rounds: __marks().rounds };
    });
    assert.equal(r.rounds, 3, "three turns");
    assert.ok(r.gap >= 4, `nobody on a fire: ${r.gap}`);
    assert.ok(r.sat >= 1, "one sits by the fire");
    assert.deepEqual(r.kids.slice(0, 4), ["fire", "potato", "fire", "potato"]);
    assert.ok(r.fires.every((f) => f >= 4 && f <= 7), `burning all along: ${r.fires}`);
  }, { mode: "window", cfg: cfg("day", EVE), timeout: 240000 });

  h.test("the day, late in the evening: at the end of a turn the stack sinks to a red heap, and stays one", async (p) => {
    await install(p);
    await until(p, () => __marks().lit && __marks().night && __kid() === "fire", null, 60000);
    await p.evaluate((ms) => __mark({ night: Date.now() - ms }), await p.evaluate(() => sfTest.season("meierblis-nl").internals.SINK_AFTER));
    await until(p, () => __fire() === 9 && __kid() === "embers" && __marks().down, null, 90000);
    await until(p, () => __seen().length === 0, null, 30000);
    await until(p, () => __seen("islander").length >= 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => __watch(6000)), { fire: [9], kid: ["embers"] });
  }, { mode: "window", cfg: cfg("day", EVE), timeout: 240000 });

  h.test("the day, evening, rain: the stack falls in and burns low, never high; after the rain it burns up, still fallen in", async (p) => {
    await install(p);
    await until(p, () => __fire() === 8 && __kid() === "fire", null, 60000);
    const r = await p.evaluate(async () => {
      let close = 999, was = "";
      const fires = new Set();
      for (let t = 0; t < 40000 && !(__marks().rounds >= 1); t += 100, await __sleep(100)) {
        if (__fire() >= 0) fires.add(__fire());
        const u = __seen().map((a) => a.querySelector('[data-look="umbrella"]')).filter(Boolean).map((e) => e.getBoundingClientRect()).sort((a, b) => a.left - b.left);
        const now = u.map((b) => Math.round(b.left)).join(), still = now === was;
        was = now;
        if (still && __posed("islander", 11)) u.slice(1).forEach((b, i) => { close = Math.min(close, b.left - u[i].right); });
      }
      return { fires: [...fires], close };
    });
    assert.deepEqual(r.fires, [8]);
    assert.ok(r.close >= 0 && r.close < 999, `umbrellas apart: ${r.close}`);
    await p.evaluate((w) => wb.setPreview(w), { date: "2026-06-01", temperature: 9, ...EVE });
    await until(p, () => __fire() === 10, null, 60000);
  }, { mode: "window", cfg: cfg("day", { ...EVE, condition: "rainy" }), timeout: 200000 });

  h.test("the day, evening: a storm once it burns: it sinks to embers, two come and go; in the calm after, still a red heap", async (p) => {
    await install(p);
    await until(p, () => __marks().lit && __fire() >= 5 && __fire() <= 7, null, 60000);
    await p.evaluate((w) => wb.setPreview(w), { date: "2026-06-01", temperature: 9, ...EVE, condition: "lightning-rainy" });
    await until(p, () => __fire() === 9 && __kid() === "embers" && __marks().down, null, 60000);
    await p.evaluate((w) => wb.setPreview(w), { date: "2026-06-01", temperature: 9, ...EVE });
    await until(p, () => __box() && __seen("child").length >= 1 && !document.querySelector('#skyfolk-show [data-look="umbrella"]'), null, 60000);
    assert.deepEqual(await p.evaluate(() => __watch(8000)), { fire: [9], kid: ["embers"] });
  }, { mode: "window", cfg: cfg("day", EVE), timeout: 240000 });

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
