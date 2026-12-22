// Lazarice on the mock dashboard: in the morning the girls come in at the gate,
// sing, and are handed eggs, sweets and coins into the basket; in the
// afternoon the basket starts fuller; at dawn a mother dresses her daughter;
// before dawn she hangs the dress by the door; at dusk the eggs go into the
// bowl; in the evening a girl goes indoors; rain; a narrow dashboard with no
// card for the yard; its real date. (Scrolling, dialogs, keep-clear, teardown,
// reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lazarice-rs";
const ONLY = only(ID);
const cfg = (wx) => ({ ...ONLY, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const T_OUT = 120000;

// What one sequence shows, sampled until the stage is empty again after
// someone was seen: who, gifts in the air, the basket's frames, notes, the
// bowl, the dress, gate and door (the yard's frame), the girls' left edges.
const watch = (p, ms = 60000) => p.evaluate(async (ms) => {
  const S = sfTest.season("lazarice-rs").internals.sprites();
  const out = { who: new Set(), gifts: 0, basket: [], notes: false, bowl: [], dress: [], frames: new Set(), sashed: new Set(), bottom: true };
  const t0 = performance.now(), gifts = new Set();
  const push = (a, v) => { if (v != null && a[a.length - 1] !== v) a.push(v); };
  let seen = false, empty = 0;
  while (performance.now() - t0 < ms) {
    let n = 0;
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const rc = a.getBoundingClientRect();
      if (+getComputedStyle(a).opacity < 0.5 || rc.right < 0 || rc.left > innerWidth || rc.bottom < 0) continue;
      n++;
      out.who.add(a.dataset.who);
      if (rc.bottom < innerHeight - 24) out.bottom = false;
      const b = a.querySelector('[data-look="basket"] img');
      if (b) push(out.basket, Math.abs(Math.round(new DOMMatrix(getComputedStyle(b).transform).m41 / S.basket.w)));
      if (a.dataset.who === "daughter") {
        const src = a.querySelector("img.st").src;
        out.sashed.add(src === S.bare.url ? "bare" : src === S.sashed.url ? "sashed" : "dressed");
      }
    }
    for (const g of document.querySelectorAll("[data-sf-gift]")) gifts.add(g);
    if (document.querySelector("#skyfolk-show .lz-note")) out.notes = true;
    const bowl = document.querySelector("[data-bowl]"), dress = document.querySelector("[data-dress]");
    push(out.bowl, bowl && +bowl.dataset.bowl);
    push(out.dress, dress && +dress.dataset.dress);
    const y = document.querySelector('[data-sf-decor="yard"] [data-spot] img, [data-sf-stage-yard] [data-spot] img');
    if (y) out.frames.add(Math.round(-new DOMMatrix(getComputedStyle(y).transform).m41 / S.yard.w));
    if (n) { seen = true; empty = 0; } else if (seen && ++empty > 25) break;
    await T.sleep(60);
  }
  return { ...out, gifts: gifts.size, who: [...out.who].sort(), sashed: [...out.sashed], frames: [...out.frames].sort() };
}, ms);
const yard = (p) => until(p, () => T.decor("yard").length === 1, null, 20000);
const has = (o, bit) => o.frames.some((f) => f & bit);
// full-width tiles: a card wide enough for the yard
const opts = (wx) => ({ mode: "window", cfg: cfg(wx), query: { cols: "1" }, timeout: T_OUT });

describe("lazarice-rs", () => {
  h.test("a sunny morning: in at the gate, a song, eggs, sweets and coins into the basket", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "b", "host", "s1", "s2"]);
    assert.ok(has(o, 1), "the gate opened");
    assert.ok(has(o, 2), "the door opened");
    assert.ok(has(o, 4), "blossom");
    assert.ok(o.notes, "singing");
    assert.equal(o.gifts, 3, "eggs, sweets, coins");
    assert.deepEqual(o.basket, [0, 1, 2, 3]);
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("the afternoon: the round goes on with a fuller basket", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.basket, [3, 4]);
    assert.ok(o.notes);
  }, opts({ condition: "partlycloudy", phase: "afternoon" }));

  h.test("dawn: the daughter comes out bareheaded, the red is tied on, then the headscarf; friends come", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["a", "daughter", "mother", "s1"]);
    assert.deepEqual(o.sashed, ["bare", "sashed", "dressed"]);
    assert.equal(o.gifts, 1, "the red");
  }, opts({ condition: "cloudy", phase: "dawn" }));

  h.test("before dawn: the mother alone hangs the dress and ties the red to it", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["mother"]);
    assert.deepEqual(o.dress, [0, 1]);
    assert.equal(await p.evaluate(() => !!document.querySelector("[data-pane]")), true, "the window lit");
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("dusk: the eggs go from the basket into the bowl and the girls go", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.bowl, [0, 1]);
    assert.deepEqual(o.basket, [4, 2, 0]);
    assert.ok(!o.notes, "no song");
  }, opts({ condition: "cloudy", phase: "dusk" }));

  h.test("the evening: a girl goes indoors, the eggs waiting in the bowl", async (p) => {
    await yard(p);
    const o = await watch(p);
    assert.deepEqual(o.who, ["daughter", "mother"]);
    assert.deepEqual(o.bowl, [1]);
    assert.ok(!o.notes);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("rain: the song is under the porch", async (p) => {
    await yard(p);
    await until(p, () => document.querySelector("#skyfolk-show .lz-note"), null, 30000);
    const under = await p.evaluate(() => {
      const d = document.querySelector('[data-sf-decor="yard"] [data-spot]').getBoundingClientRect();
      return [...document.querySelectorAll('#skyfolk-show [data-sf-actor="lazarka"]')].map((a) => { const r = a.getBoundingClientRect(); return (r.left + r.width / 2 - d.left) / d.width; });
    });
    assert.equal(under.length, 4);
    for (const x of under) assert.ok(x > 0.33 && x < 0.67, `${under}`);
  }, opts({ condition: "rainy", phase: "morning" }));

  h.test("no card wide enough: the yard stands on the bottom edge and the round plays there", async (p) => {
    await until(p, () => document.querySelector("[data-sf-stage-yard]"), null, 20000);
    const o = await watch(p);
    assert.equal(await p.evaluate(() => T.decor("yard").length), 0);
    assert.deepEqual(o.who, ["a", "b", "host", "s1", "s2"]);
    assert.ok(o.bottom, "along the bottom edge");
    assert.equal(o.gifts, 3);
  }, { ...opts({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" } });

  h.test("on its real date (this show alone): Lazarus Saturday 2027 plays the day", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-04-24", condition: "cloudy", phase: "morning" } }, timeout: T_OUT });
});
