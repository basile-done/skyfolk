// Sretenje on the mock dashboard: the den on a card and the bear that comes
// out of it to look for its shadow (there at once on a sunny morning, on the
// side away from the sun; growing in at a sunny dawn; late under a partly
// cloudy sky; none under clouds, when the bear walks off over the cards past
// a first shoot), the night in the den, the second day's tracks and lower
// candle, the cottage's glow in a storm, no umbrella in the rain, and the
// stroll along the bottom edge without cards.
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sretenje";
const ONLY = only(ID); // independent of the other seasons
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 10, ...wx } });
const T_OUT = 120000;
const BEAR = '#skyfolk-show [data-sf-actor="bear"]';

// Every animation frame while the bear is on the stage (from when it first
// is, until it is gone or ms pass): its opacity, centre and feet, its
// shadow's opacity and centre, and what it wears.
const watch = (p, ms = 40000) => p.evaluate(async (ms) => {
  const out = [], t0 = performance.now();
  let seen = false;
  while (performance.now() - t0 < ms) {
    const b = document.querySelector('#skyfolk-show [data-sf-actor="bear"]');
    if (b) {
      seen = true;
      const s = b.querySelector('[data-look="shadow"]'), r = __rect(b), sr = s && __rect(s);
      out.push({ op: +getComputedStyle(b).opacity, sh: s ? +getComputedStyle(s).opacity : null, bx: r.left + r.width / 2, by: r.bottom, sx: sr ? sr.left + sr.width / 2 : null,
        umbrella: !!b.querySelector('[data-look="umbrella"]'), snow: !!b.querySelector('[data-look="snow"]'), glow: !!b.querySelector(".glow") });
    } else if (seen) break;
    await new Promise((r) => requestAnimationFrame(r));
  }
  return out;
}, ms);
const shown = (list) => list.filter((s) => s.op >= 0.5);
// The card the den stands on (its top within 3 px of the box's bottom − 2).
const denCard = (p) => p.evaluate(() => {
  const b = T.decor("den")[0];
  if (!b) return null;
  const r = __rect(b), x = r.left + r.width / 2;
  return T.cards().find((c) => Math.abs(c.t + 2 - r.bottom) < 4 && x >= c.l && x <= c.r) || null;
});
const glowSize = (p) => p.evaluate(() => { const b = T.decor("cottage")[0], g = b && b.querySelector(".glow"); return g ? parseFloat(g.style.width) : null; });

describe("sretenje", () => {
  h.test("day 1, a sunny morning: out of the den on a card, the shadow ahead of it (the sun on the left), a fright, back in, and a Z rises", async (p) => {
    await until(p, () => T.decor("den").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, (sel) => document.querySelector(sel), BEAR, 15000);
    const list = await watch(p);
    const out = shown(list), c = await denCard(p);
    assert.ok(out.length > 10, "the bear was seen");
    assert.ok(c, "the den stands on a card");
    assert.ok(out.some((s) => Math.abs(s.by - (c.t + 2)) < 4 && s.bx >= c.l && s.bx <= c.r), "the bear stands on the den's card");
    const lit = out.filter((s) => s.sh > 0.3);
    assert.ok(lit.length > 5, "its shadow is shown");
    assert.ok(lit.every((s) => s.sx > s.bx), "in the morning the shadow lies to the right of the bear");
    assert.ok(list.every((s) => !s.umbrella && !s.glow), "nothing carried");
    // the bear is gone, the den stays, the Zs rise from it
    assert.equal(await p.evaluate(() => T.decor("den").length), 1, "the den is still there");
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="den"] .zed'), null, 5000);
    assert.equal(await glowSize(p), 44, "the candle's glow by day");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("a sunny dusk: the shadow lies to the left (the sun sets on the right)", async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const lit = shown(await watch(p)).filter((s) => s.sh > 0.3);
    assert.ok(lit.length > 5, "its shadow is shown");
    assert.ok(lit.every((s) => s.sx < s.bx), "at dusk the shadow lies to the left of the bear");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: T_OUT });

  h.test("a sunny dawn: the shadow grows in while the bear is out", async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const out = shown(await watch(p));
    assert.ok(out.length > 10);
    assert.ok(out[0].sh < 0.05, `no shadow as it steps out (${out[0].sh})`);
    const max = Math.max(...out.map((s) => s.sh));
    assert.ok(max > 0.3, `then it is there (${max})`);
    assert.ok(out.some((s) => s.sh > 0.05 && s.sh < max - 0.05), "it came up gradually");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: T_OUT });

  h.test("partly cloudy: no shadow as it steps out, then the cloud moves off the sun and it is there", async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const out = shown(await watch(p));
    assert.ok(out.length > 10);
    assert.equal(out[0].sh, 0, "none at first");
    assert.ok(out.some((s) => s.sh > 0.3), "later it is there");
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "morning" }), timeout: T_OUT });

  h.test("a cloudy afternoon: no shadow at all; a shoot comes up by the den and the bear walks off over the cards", async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const list = await watch(p, 60000);
    const c = await denCard(p);
    assert.ok(shown(list).length > 10);
    assert.ok(list.every((s) => s.sh < 0.05), "no shadow");
    const vw = await p.evaluate(() => innerWidth), last = list[list.length - 1];
    const left = last.bx < 0 || last.bx > vw || !(Math.abs(last.by - (c.t + 2)) < 4 && last.bx >= c.l && last.bx <= c.r);
    assert.ok(left, `it left the den's card (${JSON.stringify(last)})`);
    assert.ok(await p.evaluate(() => !!T.decor("den")[0].querySelector("[data-sprout]")), "the first shoot");
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("night: the bear stays in its den, the candle glows in the cottage window", async (p) => {
    await until(p, () => T.decor("den").length === 1 && T.decor("cottage").length === 1 && T.decor("cottage")[0].querySelector(".glow"), null, 15000);
    const bear = await p.evaluate(async () => { for (let i = 0; i < 80; i++) { if (document.querySelector('#skyfolk-show [data-sf-actor="bear"]')) return true; await T.sleep(100); } return false; });
    assert.equal(bear, false, "no bear out at night");
    assert.equal(await glowSize(p), 60, "the larger night glow");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night" }), timeout: T_OUT });

  h.test("day 2, cloudy: the old tracks lie in front of the den and the candle has burned lower", async (p) => {
    await until(p, () => T.decor("den").length === 1 && T.decor("cottage").length === 1, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 1]);
    const r = await p.evaluate(() => {
      const den = T.decor("den")[0], img = T.decor("cottage")[0].querySelector("[data-cottage] img");
      return { tracks: !!den.querySelector("[data-tracks]"), frame: Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / 52) };
    });
    assert.deepEqual(r, { tracks: true, frame: 2 });
  }, { mode: "window", cfg: cfg("day:1", { condition: "cloudy", phase: "morning" }), timeout: T_OUT });

  h.test("day 2 in the snow: no tracks (new snow), caps on the cards, snow on the bear's back", async (p) => {
    await until(p, () => T.decor("den").length === 1 && T.caps().length > 0, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("den")[0].querySelector("[data-tracks]")), false);
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const list = await watch(p, 8000);
    assert.ok(list.some((s) => s.snow), "snow on its back");
  }, { mode: "window", cfg: cfg("day:1", { condition: "snowy", phase: "morning", temperature: -3 }), timeout: T_OUT });

  h.test("rain: the bear has no umbrella (it shakes the rain off)", async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const list = await watch(p, 8000);
    assert.ok(list.length && list.every((s) => !s.umbrella), "no umbrella");
    assert.equal(await glowSize(p), 44);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("a storm: no umbrella, and the candle's glow is larger than on a sunny morning", async (p) => {
    await until(p, () => { const b = T.decor("cottage")[0]; return b && b.querySelector(".glow"); }, null, 15000);
    assert.equal(await glowSize(p), 60);
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    assert.ok((await watch(p, 8000)).every((s) => !s.umbrella), "no umbrella in the storm");
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "morning" }), timeout: T_OUT });

  for (const [wx, back] of [["sunny", true], ["cloudy", false]]) h.test(`no cards, ${wx}: the bear strolls the bottom edge and leaves ${back ? "the way it came" : "on the far side"}`, async (p) => {
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const list = await watch(p, 60000), vw = await p.evaluate(() => innerWidth), vh = await p.evaluate(() => innerHeight);
    assert.equal(await p.evaluate(() => T.decor("den").length), 0, "no den");
    assert.ok(list.length > 10);
    assert.ok(list.every((s) => Math.abs(s.by - vh) < 6), "along the bottom edge");
    const side = (s) => Math.sign(s.bx - vw / 2), first = list[0], last = list[list.length - 1];
    assert.ok(Math.abs(last.bx - vw / 2) > vw * 0.3, "it walked off");
    assert.equal(side(last) === side(first), back, JSON.stringify([first.bx, last.bx]));
  }, { mode: "window", cfg: cfg("day", { condition: wx, phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("on its real dates (this show alone): 15 February plays day 1", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("den").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-02-15", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });

  h.test("on its real dates (this show alone): 16 February plays day 2", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 1]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-02-16", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
