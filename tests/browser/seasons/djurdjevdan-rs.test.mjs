// Đurđevdan on the mock dashboard: the eve's herbs picked into the basket
// and the wreath woven in her lap at dusk; on the day the wreath hung on
// the gate and the cow in the small hours, the mill wheel turning at dawn
// with the jug under its drops, the swing by day (she sits on it and it
// turns), the straw burned in a storm instead, the wreath taken down by the
// child in the evening; and its real dates. (Scrolling, dialogs, teardown,
// reduced motion, the keep-clear zone: the conformance suites.)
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

  h.test("the eve at dusk: no herbs; she sits and the wreath in her lap grows", async (p) => {
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    await until(p, (f) => { const fn = eval(f), w = document.querySelector('#skyfolk-show [data-sf-actor="girl"] [data-look="wreath"] img'); return w && fn(w, 22) >= 2; }, FRAME, 30000);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-herbs").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk", rising: false }), timeout: T_OUT });

  h.test("the day's small hours: the gate goes from bare to wreathed, then the cow gets its wreath; she carries a lantern", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-gate", 15000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]')), false, "bare at first");
    await until(p, (sel) => document.querySelector(sel), actor("girl"), 15000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="girl"] .glow')), "a lantern glow at night");
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-gate"] [data-wreath]'), null, 30000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-cow"] [data-cow] img'); return i && fn(i, 48) >= 3; }, FRAME, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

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

  h.test("a sunny afternoon: the tree and the swing; she sits on it and it swings; the wreathed cow on another card", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-swing", 15000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-sway] img'); return i && fn(i, 28) === 1; }, FRAME, 30000);
    await until(p, () => { const r = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-swing"] [data-rig]'); return r && r.getAnimations().length > 0; }, null, 5000);
    const [cow, swing] = await p.evaluate(() => [T.decor("djurdjevdan-cow")[0], T.decor("djurdjevdan-swing")[0]].map((b) => b && __rect(b)));
    assert.ok(cow && swing && Math.abs(cow.bottom - swing.bottom) + Math.abs(cow.left - swing.left) > 4, "the cow stands apart from the swing");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("a storm in the afternoon: no swing; the straw is laid and lit", async (p) => {
    await until(p, (id) => T.decor(id).length === 1, "djurdjevdan-straw", 15000);
    await until(p, (f) => { const fn = eval(f), i = document.querySelector('#skyfolk-decor [data-sf-decor="djurdjevdan-straw"] .ember-f img'); return i && fn(i, 36) >= 2; }, FRAME, 30000);
    assert.equal(await p.evaluate(() => T.decor("djurdjevdan-swing").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: T_OUT });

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
