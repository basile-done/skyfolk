// mid-autumn-us on the mock dashboard: the table and the walkers at each time
// of day, the cake cut in the evening and kept cut, the umbrellas in rain, and
// no walker on the table where there is one card or none. Scrolling, dialogs,
// keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mid-autumn-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, temperature: 16, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// The table as it stands: each layer's frame, null where it is hidden.
const table = async (p) => {
  await until(p, () => T.decor("table").length === 1, null, 20000);
  return p.evaluate(() => Object.fromEntries([...T.decor("table")[0].querySelectorAll("[data-l]")].map((e) => [e.dataset.l, e.style.display === "none" ? null : +e.dataset.frame])));
};
const win = (c, o = {}) => ({ mode: "window", cfg: c, timeout: 90000, ...o });
// Samples every walker against the table for ms: the most walkers at once and
// the overlaps seen.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const out = { most: 0, on: 0, samples: 0 }, t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const box = T.decor("table")[0] || document.querySelector("#skyfolk-show [data-ma-table]");
    const list = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    out.most = Math.max(out.most, list.length);
    if (box) {
      const b = box.getBoundingClientRect();
      for (const a of list) {
        const r = a.getBoundingClientRect();
        out.samples++;
        if (r.left < b.right - 1 && r.right > b.left + 1 && r.top < b.bottom - 1 && r.bottom > b.top + 1) out.on++;
      }
    }
    await T.sleep(100);
  }
  return out;
}, ms);

describe(ID, () => {
  h.test("the small hours: the bare table, dark lanterns, one grown-up; a neighbour walks, no child", async (p) => {
    const t = await table(p);
    assert.deepEqual([t.table, t.cake, t.gp, t.kid, t.par !== null, t.l0], [0, null, null, null, true, 0]);
    await seen(p, actor("neighbour"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("child")), 0);
  }, win(cfg("clear-night", "night", { rising: true })));

  h.test("dawn: the cloth is on and a grandparent carries the plates", async (p) => {
    const t = await table(p);
    assert.deepEqual([t.table, t.cake], [1, null]);
    await seen(p, `${actor("grandparent")} img[data-look="stack"]`);
  }, win(cfg("sunny", "dawn", { rising: true })));

  h.test("morning: plates laid, a child with an unlit lantern", async (p) => {
    const t = await table(p);
    assert.deepEqual([t.saucerGp, t.cake], [0, null]);
    await seen(p, `${actor("child")} [data-look="lantern"][data-frame="0"]`);
  }, win(cfg("sunny", "morning", { rising: true })));

  h.test("afternoon: the whole mooncake stands ready, the morning's plates still laid", async (p) => {
    const t = await table(p);
    assert.deepEqual([t.cake, t.plate, t.kid, t.saucerGp, t.saucerKid], [0, 0, null, 0, 0]);
    await seen(p, actor("child"));
  }, win(cfg("partlycloudy", "afternoon")));

  h.test("dusk: lanterns lit, four children in a line, the star first", async (p) => {
    const t = await table(p);
    assert.equal(t.l0, 1);
    await until(p, (s) => document.querySelectorAll(s).length === 4, actor("child"), 30000);
    const kinds = await p.evaluate((s) => [...document.querySelectorAll(s)].map((a) => { const l = a.querySelector('[data-look="lantern"]'); return [l.dataset.kind, l.dataset.frame]; }), actor("child"));
    assert.deepEqual(kinds, [["carryStar", "1"], ["carryRound", "1"], ["carryDrum", "1"], ["carryTube", "1"]]);
  }, win(cfg("sunny", "dusk", { rising: false })));

  h.test("evening: the cake is cut and marked as it shows, a wedge goes to the child, then the line; the cake stays cut", async (p) => {
    const t = await table(p);
    assert.equal(t.cake, 0);
    const got = await p.evaluate(async () => {
      const cakes = new Set(), t0 = performance.now();
      let hand = false, marked = null;
      const at = (l) => { const e = T.decor("table")[0].querySelector(`[data-l="${l}"]`); return e.style.display === "none" ? null : +e.dataset.frame; };
      while (performance.now() - t0 < 30000) {
        const c = at("cake");
        // the moment the first cut is on view, the date has seen it
        if (c === 1 && marked === null) marked = !!(wb.maDiary && wb.maDiary.st.cut);
        cakes.add(c);
        hand = hand || at("hand") !== null;
        if (at("wedge") !== null) break;
        await T.sleep(50);
      }
      return { cakes: [...cakes], hand, marked, after: at("hand"), knife: at("knife") };
    });
    assert.deepEqual(got.cakes, [0, 1, 2, 3, 4]);
    assert.equal(got.marked, true, "the cut is marked as it shows, not when the beat ends");
    assert.deepEqual([got.hand, got.after, got.knife], [true, null, 0]);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("child"), 30000);
    await until(p, (s) => !document.querySelector(s), actor("child"), 40000);
    // the next sequence: already cut
    const later = await p.evaluate(async (s) => {
      const seen = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 40000 && !document.querySelector(s)) {
        for (const l of ["cake", "hand"]) { const e = T.decor("table")[0] && T.decor("table")[0].querySelector(`[data-l="${l}"]`); if (e) seen.add(`${l}:${e.style.display === "none" ? "-" : e.dataset.frame}`); }
        await T.sleep(50);
      }
      return [...seen].sort();
    }, actor("child"));
    assert.deepEqual(later, ["cake:4", "hand:-"]);
  }, win(cfg("clear-night", "night", { rising: false }), { timeout: 150000 }));

  h.test("rain: an umbrella over the table and on the walkers", async (p) => {
    const t = await table(p);
    assert.equal(t.canopy, 0);
    await seen(p, `${actor("child")} [data-look="umbrella"]`);
  }, win(cfg("rainy", "dusk", { rising: false })));

  h.test("one card: the walkers keep beside the table", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 20000);
    const r = await watch(p, 14000);
    assert.ok(r.most >= 1 && r.samples > 20, JSON.stringify(r));
    assert.equal(r.on, 0, JSON.stringify(r));
  }, win(cfg("sunny", "dusk", { rising: false }), { query: { sections: "1", tiles: "2", cols: "1", stack: "0", gap: "150" } }));

  h.test("no cards: the table stands at the foot of the screen and the walkers stop short of it", async (p) => {
    await seen(p, "#skyfolk-show [data-ma-table]");
    const r = await watch(p, 14000);
    assert.ok(r.most >= 2 && r.samples > 20, JSON.stringify(r));
    assert.equal(r.on, 0, JSON.stringify(r));
    assert.equal(await p.evaluate(() => T.decor("table").length), 0);
  }, win(cfg("sunny", "dusk", { rising: false }), { query: { tiles: "0", stack: "0" } }));
});
