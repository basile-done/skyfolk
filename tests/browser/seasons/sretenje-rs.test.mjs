// Sretenje on the mock dashboard: the den on a card and the bear that comes
// out of it to look for its shadow (there at once on a sunny morning, on the
// side away from the sun; growing in at a sunny dawn; late under a partly
// cloudy sky; none under clouds, when the bear walks off over the cards past
// a first shoot), the night in the den, the second day's tracks and lower
// candle, the cottage's glow in a storm, no umbrella in the rain, and the
// stroll along the bottom edge without cards. The den stands at the end of
// its card on the sun's side; the den and the cottage fade in; the second
// day's look down; the dusk visit to the cottage; the small hours.
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sretenje-rs";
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
// The den: which end of its card it stands on, and its mouth's x (screen).
const denAt = (p) => p.evaluate(() => {
  const b = T.decor("den")[0];
  if (!b) return null;
  const r = __rect(b), x = r.left + r.width / 2, c = T.cards().find((k) => Math.abs(k.t + 2 - r.bottom) < 4 && x >= k.l && x <= k.r);
  const left = !!c && x < (c.l + c.r) / 2;
  return { left, mouth: left ? r.left + 47 : r.right - 47 };
});
// Sample a decoration's sprite frame (data-den 68 px, data-cottage 52 px) every
// frame for ms → the frames in the order they came (repeats dropped).
const frames = (p, sel, w, ms, stop) => p.evaluate(async ({ sel, w, ms, stop }) => {
  const out = [], t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const img = document.querySelector(`#skyfolk-decor ${sel} img`);
    if (img) {
      const f = Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / w) || 0;
      if (out[out.length - 1] !== f) out.push(f);
      if (stop != null && f === stop) break;
    }
    await new Promise((r) => requestAnimationFrame(r));
  }
  return out;
}, { sel, w, ms, stop });
const D = { EMPTY: 0, ASLEEP: 1, STIR: 2, HEAD: 3, NOSE: 4, DOWN: 5 };
const glowSize = (p) => p.evaluate(() => { const b = T.decor("cottage")[0], g = b && b.querySelector(".glow"); return g ? parseFloat(g.style.width) : null; });

describe("sretenje-rs", () => {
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
    // the den on the card's left end (the sun's side): the bear walks out to the right, its shadow ahead, never over the den
    const den = await denAt(p);
    assert.equal(den.left, true, "the den at the left end in the morning");
    assert.ok(lit.every((s) => s.bx > den.mouth - 8), "the bear (and its shadow) stay right of the mouth");
    // it went back in at the mouth: its last steps there, fading, not just vanishing on the card
    const end = out[out.length - 1], fin = list[list.length - 1];
    assert.ok(Math.abs(end.bx - den.mouth) < 24, `its last steps at the den's mouth (${end.bx} vs ${den.mouth})`);
    assert.ok(Math.abs(fin.bx - den.mouth) < 24 && fin.op < 0.5, `it faded at the mouth (${JSON.stringify(fin)})`);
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
    const den = await denAt(p);
    assert.equal(den.left, false, "the den at the right end at dusk: the bear walks out to the left, the way its shadow points");
    assert.ok(lit.every((s) => s.bx < den.mouth + 8), "the bear (and its shadow) stay left of the mouth");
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

  h.test("the den and the cottage fade in (no redraw cuts the fade), then the candle is lit: the window goes from dark to lit", async (p) => {
    const r = await p.evaluate(async () => {
      const op = { den: [], cottage: [] }, cot = [], t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        for (const id of ["den", "cottage"]) {
          const b = T.decor(id)[0];
          if (b && op[id].length < 400) op[id].push({ el: b, op: +getComputedStyle(b).opacity });
        }
        const img = document.querySelector('#skyfolk-decor [data-cottage] img');
        if (img) { const f = Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / 52) || 0; if (cot[cot.length - 1] !== f) cot.push(f); }
        await new Promise((r) => requestAnimationFrame(r));
      }
      const fade = (l) => ({ boxes: new Set(l.map((s) => s.el)).size, mid: l.some((s) => s.op > 0.1 && s.op < 0.9), end: l.length ? l[l.length - 1].op : null });
      return { den: fade(op.den), cottage: fade(op.cottage), cot };
    });
    for (const id of ["den", "cottage"]) {
      assert.equal(r[id].boxes, 1, `${id}: drawn once, not replaced`);
      assert.ok(r[id].mid, `${id}: seen half faded in`);
      assert.equal(r[id].end, 1, `${id}: then fully there`);
    }
    assert.deepEqual(r.cot, [0, 1], "the candle lit on the first sequence: frame 0, then 1");
    await until(p, () => { const g = T.decor("cottage")[0].querySelector(".glow"); return g && +getComputedStyle(g.parentNode).opacity > 0.9; }, null, 10000);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "morning" }), timeout: T_OUT });

  h.test("day 2, sunny: the second look; back in the den, it looks down once more at where the shadow was", async (p) => {
    await until(p, () => T.decor("den").length === 1, null, 15000);
    const seq = await frames(p, "[data-den]", 68, 40000, D.DOWN);
    assert.ok(seq.includes(D.HEAD), JSON.stringify(seq));
    assert.equal(seq[seq.length - 1], D.DOWN, `the look down (${JSON.stringify(seq)})`);
    assert.ok(seq.lastIndexOf(D.ASLEEP) > seq.indexOf(D.EMPTY), "it was out, then back asleep before the look");
  }, { mode: "window", cfg: cfg("day:1", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("a cloudy dusk: on its walk off the bear sits by the cottage", async (p) => {
    await until(p, () => T.decor("den").length === 1 && T.decor("cottage").length === 1, null, 15000);
    const cot = await p.evaluate(() => { const r = __rect(T.decor("cottage")[0]); return { x: r.left + r.width / 2, y: r.bottom }; });
    await until(p, (sel) => document.querySelector(sel), BEAR, 20000);
    const list = shown(await watch(p, 60000));
    const near = list.filter((s) => Math.abs(s.bx - cot.x) < 26 + 40 + 30 && Math.abs(s.by - cot.y) < 8);
    // ~2 s still beside it (60 fps; generous for a loaded machine)
    const still = near.filter((s, i) => i && Math.abs(s.bx - near[i - 1].bx) < 0.5).length;
    assert.ok(still > 20, `it sat by the cottage (${near.length} frames near, ${still} still)`);
  }, { mode: "window", cfg: cfg("day:1", { condition: "cloudy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("the small hours (night, the sun to come): the bear stirs and puts its head out, but never comes out; a Z rises", async (p) => {
    await until(p, () => T.decor("den").length === 1, null, 15000);
    const seq = await frames(p, "[data-den]", 68, 12000, D.HEAD);
    assert.ok(seq.includes(D.STIR) && seq[seq.length - 1] === D.HEAD, JSON.stringify(seq));
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="bear"]')), false, "no bear out");
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="den"] .zed'), null, 10000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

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
