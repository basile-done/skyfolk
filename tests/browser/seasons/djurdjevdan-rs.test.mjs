// Đurđevdan on the mock dashboard: the eve's small hours (the herbs looked
// over, none picked), the herbs picked into the basket and the wreath woven
// in her lap at dusk; on the day two wreaths carried, one hung on the gate
// and one on the cow in the small hours, the mill wheel turning at dawn
// with the jug under its drops, the swing by day (she sits on it and it
// turns, then he does), one short turn in a storm, the wreath taken down by
// the child in the evening; a swing halted by a scroll left empty; a scene
// change inside a window (the cow leaves the stage card for the mill); with
// no cards the walk along the bottom edge, props in hand and no decoration;
// and its real dates. (Scrolling, dialogs, teardown, reduced motion, the
// keep-clear zone: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "djurdjevdan-rs";
const ONLY = only(ID);
const cfg = (pick, wx) => ({ ...ONLY, seasonal_preview: `${ID}:${pick}`, preview: { date: "2026-12-01", temperature: 14, ...wx } });
const T_OUT = 90000;
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// The frame an image shows in its window (its translateX over the frame's width).
const FRAME = "(img, w) => Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / w) || 0";
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });

describe(ID, () => {
  h.test("the eve, a sunny morning: herb clumps on a card and the cow; the young woman picks one (it turns to a stub)", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-herbs", 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-cow").length), 1, "the cow stands on the card");
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="basket"]')), "she carries the basket");
    await until(p, (f) => { const fn = eval(f); return [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="djurdjevdan-herbs"] [data-herb] img')].some((i) => fn(i, 20) === 1); }, FRAME, 30000);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-gate").length + T.decor("djurdjevdan-swing").length), 0, "nothing of the day yet");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("the eve's small hours: the herbs on the card and the cow lying; she walks past with the basket empty and picks nothing", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-herbs", 15000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-cow"] [data-cow] img'); return i && fn(i, 48) === 2; }, FRAME, 15000);
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    const seen = await p.evaluate(async (f) => {
      const fn = eval(f), t0 = performance.now(), out = { picked: false, basket: new Set() };
      while (performance.now() - t0 < 12000) {
        if ([...document.querySelectorAll('#skyfolk-decor [data-sf-decor="djurdjevdan-herbs"] [data-herb] img')].some((i) => fn(i, 20) === 1)) out.picked = true;
        const b = document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="basket"] img');
        if (b) out.basket.add(fn(b, 20));
        await new Promise((r) => setTimeout(r, 100));
      }
      return { picked: out.picked, basket: [...out.basket] };
    }, FRAME);
    assert.equal(seen.picked, false, "no clump picked");
    assert.deepEqual(seen.basket, [0], "the basket stays empty");
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("the eve at dusk: no herbs; she sits and the wreath in her lap grows", async (p) => {
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    await until(p, (f) => { const fn = eval(f), w = document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="wreath"] img'); return w && fn(w, 22) >= 2; }, FRAME, 30000);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-herbs").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("the day's small hours: she carries two wreaths; the gate goes from bare to wreathed (one left with her), then the cow gets the other; a warm glow", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-gate", 15000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]')), false, "bare at first");
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    const held = () => p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="girl"] [data-look="wreath"]').length);
    assert.equal(await held(), 2, "two wreaths");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="girl"] .glow')), "a warm glow at night");
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]'), null, 30000);
    assert.equal(await held(), 1, "one left for the cow");
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-cow"] [data-cow] img'); return i && fn(i, 48) >= 3; }, FRAME, 30000);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="wreath"]'), null, 5000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("a scene change inside a window (small hours to dawn): the gate goes, the cow leaves the stage card for the mill", async (p) => {
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-cow"] [data-cow] img'); return i && fn(i, 48) >= 3; }, FRAME, 40000);
    assert.ok(await p.evaluate(() => { T.run0 = sfTest.SHOW.run; return !!(T.run0 && T.run0.dj.el); }), "a stage card");
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 10, condition: "sunny", phase: "dawn" }));
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-mill", 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === T.run0), true, "the same window");
    // The show's own record of the stage: a cow still standing (not dead,
    // not leaving) is never on the stage card that holds the mill.
    const seen = await p.evaluate(async () => {
      const W = T.run0.dj, t0 = performance.now(), out = { shared: 0, gate: 0 };
      while (performance.now() - t0 < 4000) {
        const c = W.d.cow;
        if (c && !c.dead && !c.leaving && c.data.el === W.el) out.shared++;
        await new Promise((r) => setTimeout(r, 100));
      }
      const g = W.d.gate;
      out.gate = g && !g.dead && !g.leaving ? 1 : 0;
      return out;
    });
    assert.deepEqual(seen, { shared: 0, gate: 0 });
  }, { mode: "window", cfg: { ...cfg("day", { condition: "clear-night", phase: "night", rising: true }), breaks: true, play_minutes: 3 }, timeout: 150000 });

  h.test("dawn: the mill wheel turns at the end of the card; the young man comes with the jug, the young woman with her bowl", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-mill", 15000);
    const seen = await p.evaluate(async (f) => {
      const fn = eval(f), got = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 2500) {
        const i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-mill"] [data-mill] img');
        if (i) got.add(Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / 64));
        await new Promise((r) => requestAnimationFrame(r));
      }
      return got.size;
    }, FRAME);
    assert.ok(seen >= 3, `the wheel turns (${seen} frames seen)`);
    await until(p, (sel) => document.querySelector(sel), actor("lad"), 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="lad"] [data-look="jug"]')), "the jug in his hand");
    await until(p, (sel) => document.querySelector(sel), `${actor("girl")} [data-look="bowl"]`, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: T_OUT });

  // The swing's frames seen over ms: 0 empty, 1 hers, 2 his.
  const RIG = '#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img';
  const rigFrames = (p, ms, stop) => p.evaluate(async ([f, sel, ms, stop]) => {
    const fn = eval(f), t0 = performance.now(), seq = [];
    while (performance.now() - t0 < ms) {
      const i = document.querySelector(sel), k = i ? fn(i, 28) : null;
      if (k !== null && seq[seq.length - 1] !== k) seq.push(k);
      if (stop && seq.join() === stop) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    return seq;
  }, [FRAME, RIG, ms, stop]);

  h.test("a sunny afternoon: the tree and the swing; she sits on it and it swings, then he does, then it hangs empty; the wreathed cow on another card", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-swing", 15000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img'); return i && fn(i, 28) === 1; }, FRAME, 30000);
    await until(p, () => { const r = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-rig]'); return r && r.getAnimations().length > 0; }, null, 5000);
    const [cow, swing] = await p.evaluate(() => [T.decor("djurdjevdan-cow")[0], T.decor("djurdjevdan-swing")[0]].map((b) => b && __rect(b)));
    assert.ok(cow && swing && Math.abs(cow.bottom - swing.bottom) + Math.abs(cow.left - swing.left) > 4, "the cow stands apart from the swing");
    assert.deepEqual(await rigFrames(p, 30000, "1,0,2,0"), [1, 0, 2, 0], "her turn, then his, then empty");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("a storm in the afternoon: the swing still, one short turn (hers only), then they go", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-swing", 15000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img'); return i && fn(i, 28) === 1; }, FRAME, 30000);
    const seq = await rigFrames(p, 15000);
    assert.deepEqual(seq.slice(0, 2), [1, 0], "her one turn, then the swing hangs empty");
    assert.ok(!seq.includes(2), `never his turn (${seq})`);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: T_OUT });

  h.test("a swing halted by a scroll: the rig goes back to empty", async (p) => {
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img'); return i && fn(i, 28) === 1; }, FRAME, 30000);
    await p.evaluate(async () => { await T.scrollBy(120); await new Promise((r) => setTimeout(r, 400)); await T.scrollBy(-120); });
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img'); return i && fn(i, 28) === 0; }, FRAME, 3000); // her turn alone would hold it for 5 s and more
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("no cards, the day's small hours: she walks the bottom edge with both wreaths in hand; no gate, no cow", async (p) => {
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 20000);
    const seen = await p.evaluate(async () => {
      const t0 = performance.now(), out = [];
      while (performance.now() - t0 < 6000) {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="girl"]');
        if (a) out.push({ by: a.getBoundingClientRect().bottom, wreaths: a.querySelectorAll('[data-look="wreath"]').length });
        await new Promise((r) => setTimeout(r, 200));
      }
      return out;
    });
    const vh = await p.evaluate(() => innerHeight);
    assert.ok(seen.length > 5);
    assert.ok(seen.every((s) => Math.abs(s.by - vh) < 8 && s.wreaths === 2), JSON.stringify(seen.slice(0, 3)));
    assert.equal(await p.evaluate(() => ["gate", "cow", "herbs", "mill", "swing"].reduce((n, k) => n + T.decor(`djurdjevdan-${k}`).length, 0)), 0, "no decoration");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("no cards, a sunny afternoon: the two walk the bottom edge; no tree, no cow", async (p) => {
    await until(p, (sel) => document.querySelector(sel), actor("lad"), 20000);
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 5000);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-swing").length + T.decor("djurdjevdan-cow").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("dusk on the day: the child takes the wreath down from the gate and carries it off", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]'), null, 15000);
    await until(p, (sel) => document.querySelector(sel), actor("child"), 15000);
    await until(p, () => T.decor("djurdjevdan-gate").length === 1 && !document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]'), null, 30000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="child"] [data-look="wreath"]')), "the wreath in the child's hands");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("on its real dates: the eve on 5 May, the day on 6 May", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "djurdjevdan-rs", null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-05-05", condition: "sunny", phase: "morning" } }, timeout: T_OUT });
  h.test("on its real dates: 6 May is the day", async (p) => {
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run.ctx().season === "djurdjevdan-rs", null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-05-06", condition: "sunny", phase: "afternoon" } }, timeout: T_OUT });
});
