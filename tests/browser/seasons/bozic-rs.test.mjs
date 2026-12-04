// Božić on the mock dashboard: the cutting at dawn (the axe, the sapling
// gone, the oak on the shoulder), the oak leaning at a card's top-right
// corner in the morning, the fire lit and the straw spread at dusk, the
// straw hunt with its cheeps in the evening, the first visitor's sparks
// (more embers, the glow unchanged) and his towel, the bread and the coin,
// snow's punchline, the neighbours at their table, the bundles on the fruit
// tree, the walk along the bottom without cards. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "bozic-rs";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 4 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 4, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); the
// frame a picture shows; whether something an actor carries is shown.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__bodyFrame = (a) => __frame(a.querySelector("img.st"), parseFloat(a.style.width));
  window.__carries = (a, look) => [...a.querySelectorAll(`[data-look="${look}"]`)].some((e) => e.style.opacity !== "0");
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 6 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  // Where the actors stand round a thing (its box: decoration id, or sel inside it):
  // their centres, at least 20 px apart, none inside the thing's box.
  window.__around = (names, id, sel) => {
    const d = T.decor(id)[0], el = d && (sel ? d.querySelector(sel) : d), t = el && el.getBoundingClientRect();
    const cs = names.flatMap((n) => __seen(n).map((a) => { const r = __rect(a); return { n, x: r.left + r.width / 2 }; }));
    const close = cs.flatMap((a, i) => cs.slice(i + 1).filter((b) => Math.abs(a.x - b.x) < 20).map((b) => `${a.n}~${b.n}`));
    const inside = t ? cs.filter((a) => a.x > t.left && a.x < t.right).map((a) => a.n) : ["(no box)"];
    return { cs, box: t && [Math.round(t.left), Math.round(t.right)], close, inside };
  };
  window.__overlaps = (a, names) => { const r = __rect(a); return names.flatMap((n) => __seen(n)).filter((b) => b !== a).some((b) => { const q = __rect(b); return q.left < r.right - 1 && q.right > r.left + 1; }); };
  window.__tableFrame = () => { const el = T.decor("bozic-table")[0] && T.decor("bozic-table")[0].querySelector(".pc img"); return el ? __frame(el, 52) : null; };
});

describe("Božić", () => {
  h.test("lead-up at dawn: the grandfather with the axe; the sapling is felled and gone; he carries the oak", async (p) => {
    await install(p);
    await until(p, () => T.decor("bozic-sapling").some((b) => b.querySelector(".pc")), null, 15000);
    await until(p, () => __seen("deda").some((a) => __carries(a, "axe")), null, 20000);
    await until(p, () => T.decor("bozic-sapling").length && !T.decor("bozic-sapling").some((b) => b.querySelector(".pc")), null, 40000);
    await until(p, () => __seen("deda").some((a) => __carries(a, "oak") && !__carries(a, "axe")), null, 10000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn" }), timeout: 90000 });

  h.test("lead-up in the morning: the oak comes to lean at a card's top-right corner", async (p) => {
    await install(p);
    await until(p, () => T.decor("bozic-oak").some((b) => b.querySelector(".pc")), null, 50000);
    const r = await p.evaluate(() => {
      const b = T.decor("bozic-oak").find((x) => x.querySelector(".pc")).getBoundingClientRect();
      return T.cards().some((c) => Math.abs(b.right - (c.r - 6)) <= 2 && b.bottom >= c.t && b.bottom <= c.t + 4);
    });
    assert.equal(r, true);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up at dusk: the fire goes from laid to lit while the grandfather is on the hearth card; the straw is spread", async (p) => {
    await install(p);
    await until(p, () => T.decor("bozic-hearth").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("bozic-hearth")[0].querySelector(".hf")), false, "laid");
    const onHearth = await p.evaluate(async () => {
      const t0 = performance.now();
      while (performance.now() - t0 < 50000) {
        const b = T.decor("bozic-hearth")[0];
        if (b && b.querySelector(".hf")) {
          const hb = b.getBoundingClientRect();
          return __seen("deda").some((a) => { const r = __rect(a); return Math.abs(r.bottom - hb.bottom) <= 8 && r.right > hb.left - 60 && r.left < hb.right + 60; });
        }
        await new Promise((res) => setTimeout(res, 50));
      }
      return null;
    });
    assert.equal(onHearth, true);
    await until(p, () => T.decor("bozic-straw").length === 1, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("lead-up in the evening: the children hunt in the straw on the hearth card and cheeps rise", async (p) => {
    await install(p);
    await until(p, () => __seen("unuk").some(__onCard) && __seen("unuka").some(__onCard), null, 25000);
    await until(p, () => T.decor("bozic-straw").some((b) => b.querySelector(".pp")), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("day 0 morning: the first visitor reaches the hearth and stirs it: more embers, the glow unchanged; then he wears the towel", async (p) => {
    await install(p);
    await until(p, () => __seen("polozajnik").some((a) => [7, 8].includes(__bodyFrame(a)) && __onCard(a)), null, 40000);
    const at = await p.evaluate(() => __around(["polozajnik", "deda", "baka"], "bozic-hearth", ".hb"));
    assert.equal(at.cs.length, 3, JSON.stringify(at));
    assert.deepEqual([at.close, at.inside], [[], []], JSON.stringify(at));
    const [v, g] = ["polozajnik", "deda"].map((n) => at.cs.find((c) => c.n === n).x), mid = (at.box[0] + at.box[1]) / 2;
    assert.ok(Math.sign(v - mid) === -Math.sign(g - mid), `the grandfather on the hearth's far side: ${JSON.stringify(at)}`);
    const r = await p.evaluate(async () => {
      const b = T.decor("bozic-hearth")[0], g = b.querySelector(".hg"), t0 = performance.now(), ops = new Set();
      let most = 0;
      while (performance.now() - t0 < 2800) {
        most = Math.max(most, b.querySelectorAll(".em").length);
        ops.add(getComputedStyle(g).opacity);
        await new Promise((res) => setTimeout(res, 50));
      }
      return { most, ops: [...ops] };
    });
    assert.ok(r.most >= 5, JSON.stringify(r));
    assert.deepEqual(r.ops, ["0.25"], "the glow does not change with the strike");
    await until(p, () => __seen("polozajnik").some((a) => __carries(a, "towel")), null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("day 0 afternoon: the bread on the table is broken and the coin is seen", async (p) => {
    await install(p);
    await until(p, () => __tableFrame() === 0, null, 15000);
    await until(p, () => __tableFrame() === 1, null, 50000);
    const at = await p.evaluate(() => __around(["deda", "baka", "unuk", "unuka"], "bozic-table", ".pc"));
    assert.equal(at.cs.length, 4, JSON.stringify(at));
    assert.deepEqual([at.close, at.inside], [[], []], JSON.stringify(at));
    assert.ok(at.cs.some((c) => c.x < at.box[0]) && at.cs.some((c) => c.x > at.box[1]), `on both sides: ${JSON.stringify(at)}`);
    await until(p, () => __seen("coin").length > 0, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("day 0 in snow: the grandfather looks up, palm out, then jumps for joy", async (p) => {
    await install(p);
    await until(p, () => __seen("deda").some((a) => __bodyFrame(a) === 10), null, 60000);
    assert.equal(await p.evaluate(() => __seen("deda").some((a) => __bodyFrame(a) === 10 && __overlaps(a, ["deda", "baka", "polozajnik", "unuk", "unuka"]))), false, "the grandfather is seen on his own");
    await until(p, () => __seen("deda").some((a) => __bodyFrame(a) === 4), null, 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "morning", temperature: -2 }), timeout: 90000 });

  h.test("day 1: the neighbours at their table (the covered dish, the jug, the cups)", async (p) => {
    await install(p);
    await until(p, () => __tableFrame() === 2, null, 15000);
    await until(p, () => __seen("polozajnik").length > 0 && __seen("komsinica").length > 0, null, 25000);
    // seated: the guests on one side of the table, the grandfather on the other
    await until(p, () => __seen("komsinica").some((a) => __bodyFrame(a) === 9) && __seen("deda").some((a) => __bodyFrame(a) === 11), null, 30000);
    const at = await p.evaluate(() => __around(["polozajnik", "komsinica", "deda"], "bozic-table", ".pc"));
    assert.equal(at.cs.length, 3, JSON.stringify(at));
    assert.deepEqual([at.close, at.inside], [[], []], JSON.stringify(at));
  }, { mode: "window", cfg: cfg(`${ID}:day:1`), timeout: 90000 });

  h.test("day 2: the straw strip shrinks and the fruit tree gains a bundle", async (p) => {
    await install(p);
    await until(p, () => T.decor("bozic-tree").length === 1 && T.decor("bozic-straw").length === 1, null, 15000);
    const w0 = await p.evaluate(() => T.decor("bozic-straw")[0].firstChild.getBoundingClientRect().width);
    assert.equal(await p.evaluate(() => T.decor("bozic-tree")[0].querySelectorAll(".bu").length), 0);
    await until(p, () => __seen("bundle").length > 0, null, 50000);
    const at = await p.evaluate(() => __around(["deda", "baka", "unuk", "unuka"], "bozic-tree", null));
    assert.equal(at.cs.length, 3, JSON.stringify(at));
    assert.deepEqual([at.close, at.inside], [[], []], JSON.stringify(at));
    await until(p, () => T.decor("bozic-tree")[0] && T.decor("bozic-tree")[0].querySelectorAll(".bu").length >= 1, null, 10000);
    assert.ok(await p.evaluate((w) => T.decor("bozic-straw")[0].firstChild.getBoundingClientRect().width < w - 4, w0));
  }, { mode: "window", cfg: cfg(`${ID}:day:2`), timeout: 90000 });

  h.test("no cards, lead-up: the grandfather strolls along the bottom edge with the oak", async (p) => {
    await install(p);
    await until(p, () => __seen("deda").some((a) => Math.abs(__rect(a).bottom - innerHeight) <= 4 && __carries(a, "oak")), null, 25000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards, day 0: the first visitor strolls along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("polozajnik").some((a) => Math.abs(__rect(a).bottom - innerHeight) <= 4), null, 25000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});
