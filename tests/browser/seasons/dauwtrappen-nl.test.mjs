// Dauwtrappen on the mock dashboard: the dewy grass on the card tops and the
// footprints the walker leaves in it, the cyclists along the bottom of the
// screen at dawn with the sparkles, breakfast on the cloth in the morning,
// rain (umbrellas, wet grass, no cloth), snow (no grass: the caps), frost,
// a storm (no cyclists, no cloth), no cards (the bottom edge) and the real
// dates (dawn and morning only). Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dauwtrappen-nl";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 12 };
const cfg = (wx = SUNNY) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", ...wx } });
const TILE = 16; // a grass tile, 8 × 2 px
// Before the card starts: the show's test switches (internals.FORCE): the
// first sequence's step (which scene) and its chance.
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("dauwtrappen-nl");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const install = (p) => p.evaluate((tile) => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__grassFrame = () => { const img = T.decor("dauw-grass")[0] && T.decor("dauw-grass")[0].querySelector("img"); const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / tile) + 0 : null; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 3 && r.bottom <= c.t + 4 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__cloths = () => sfTest.DECOR.list.filter((d) => d.id === "dauw-picnic" && !d.dead).length; // live, shown or hidden
  window.__prints = () => T.decor("dauw-grass").reduce((n, b) => n + b.querySelectorAll(".pr").length, 0);
}, TILE);
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Dauwtrappen", () => {
  h.test("morning, sunny: dewy grass on one or two cards; the walker crosses it and leaves footprints", async (p) => {
    await install(p);
    const n = await (await until(p, () => T.decor("dauw-grass").length || false, null, 15000)).jsonValue();
    assert.ok(n >= 1 && n <= 2, `${n} strips`);
    assert.equal(await p.evaluate(() => __grassFrame()), 0, "dew");
    await until(p, () => __seen("walker").some(__onCard), null, 20000);
    await until(p, () => __prints() > 0, null, 30000);
  }, { mode: "window", cfg: cfg(), timeout: 90000 });

  h.test("dawn: dew sparkles; the cyclists ride along the bottom of the screen, fixed to it", async (p) => {
    await install(p);
    await until(p, () => T.decor("dauw-glint").length >= 1, null, 15000);
    const c = await (await until(p, () => { const a = __seen("cyclist")[0]; return a ? { fixed: "sfFixed" in a.dataset, low: __rect(a).top > innerHeight * 0.6, glow: !!a.querySelector(".glow") } : false; }, null, 20000)).jsonValue();
    assert.deepEqual(c, { fixed: true, low: true, glow: true }, "low on the screen, the lamp lit");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", temperature: 9 }), ...forced({ step: 1 }), timeout: 60000 });

  h.test("morning, breakfast: the cloth is spread on a card between the walker and the child, then packed up", async (p) => {
    await install(p);
    await until(p, () => T.decor("dauw-picnic").length === 1, null, 30000);
    assert.ok(await p.evaluate(() => __seen("walker").length === 1 && __seen("child").length === 1), "both are there");
    // each sits down at some frame (the walker on 9 or 10, the child on 8 or 9; not always at the same time:
    // when the child eats first the walker drinks standing and sits only at the end)
    await until(p, () => {
      const sat = (window.__sat = window.__sat || {}), SIT = { walker: [9, 10], child: [8, 9] };
      for (const n of ["walker", "child"]) if (__seen(n).some((a) => SIT[n].includes(+(/translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform) || [0, 0])[1] / -parseFloat(a.style.width)))) sat[n] = true;
      return sat.walker && sat.child;
    }, null, 10000);
    await until(p, () => T.decor("dauw-picnic").length === 0, null, 30000);
  }, { mode: "window", cfg: cfg(), ...forced({ step: 0 }), timeout: 90000 });

  h.test("a scroll during breakfast: the cloth goes with it; never more than one cloth, also at the next breakfast", async (p) => {
    await install(p);
    await until(p, () => T.decor("dauw-picnic").length === 1, null, 30000);
    await p.evaluate(() => T.scrollBy(120));
    await p.evaluate(() => {
      window.__maxCloth = 0;
      const tick = () => { __maxCloth = Math.max(__maxCloth, __cloths()); requestAnimationFrame(tick); };
      tick();
    });
    // the cloth is retired (no cloth left over at the start of the next sequence)
    await until(p, () => __cloths() === 0, null, 20000);
    // the next breakfasts (step 0 is forced): at most one cloth at any frame
    await ever(p, () => false, 25000);
    assert.ok(await p.evaluate(() => __maxCloth) <= 1, `at most one dauw-picnic decoration (saw ${await p.evaluate(() => __maxCloth)})`);
  }, { mode: "window", cfg: cfg(), ...forced({ step: 0 }), timeout: 90000 });

  h.test("rain: wet grass, the walker under an umbrella, breakfast eaten standing (no cloth)", async (p) => {
    await install(p);
    await until(p, () => __grassFrame() === 2, null, 15000);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
    assert.equal(await ever(p, () => T.decor("dauw-picnic").length > 0, 20000), false);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", temperature: 11 }), ...forced({ step: 0 }), timeout: 60000 });

  h.test("snow: no grass, snow caps on the cards, snow on the walker's cap", async (p) => {
    await install(p);
    await until(p, () => T.match().ok, null, 15000);
    await until(p, () => __seen("walker").some((a) => a.querySelector('[data-look="snow"]')), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("dauw-grass").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -2 }), timeout: 60000 });

  h.test("frost: the grass is white with rime", async (p) => {
    await install(p);
    await until(p, () => __grassFrame() === 3, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", temperature: -3 }), timeout: 60000 });

  h.test("storm: the pair hurry across; no cyclists and no cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length === 1, null, 20000);
    assert.equal(await ever(p, () => __seen("cyclist").length > 0 || T.decor("dauw-picnic").length > 0, 20000), false);
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "dawn", temperature: 12 }), ...forced({ step: 1 }), timeout: 60000 });

  h.test("no cards: the walker walks along the bottom of the screen and nothing throws", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 20000);
  }, { mode: "window", cfg: cfg(), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (6 May 2027, this show alone): it plays at dawn", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "dawn"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-06", condition: "sunny", phase: "dawn" } }, timeout: 60000 });

  for (const [date, phase] of [["2027-05-06", "dusk"], ["2027-05-06", "night"], ["2027-05-06", "afternoon"], ["2027-05-05", "dawn"], ["2027-05-07", "morning"]]) {
    h.test(`${date} at ${phase}: nothing plays`, async (p) => {
      assert.equal(await ever(p, () => !!T.stage(), 8000), false);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase } }, timeout: 30000 });
  }
});
