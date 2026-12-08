// The tree helper family (src/helpers/tree.js) on a real page, through the
// test-only show that uses it (tests/fixtures/seasons/test-tree-sleigh.js,
// the fixtures build): the tree stands on a card top with the show's gifts
// at its foot, under the keep-clear line; its lights glow at dusk, at night
// and in fog, never by day; it is dressed a step further during the lead-up;
// the wrappings lie on the cards afterwards; a scroll fades it all and it
// comes back on its card; nothing of it is left when the window ends; and a
// screenshot shows the fir and the gifts (not only elements in the DOM).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, decodePng } from "./lib/browser.mjs";
import { SRC } from "./lib/conformance.mjs";
import { LATER, until } from "./lib/helpers.mjs";

const h = harness();
const ID = "test-tree-sleigh";
const O = { query: { src: SRC }, mode: "inner", timeout: 120000 };
const CLEAR_DAY = { condition: "sunny", phase: "afternoon" };

// In the page: no automatic windows; the weather w; then one window of the
// part (ms long: one sequence with 1). Page helpers for the checks below.
const play = (p, part, w, ms = 600000) => p.evaluate(async ([id, part, w, ms]) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => ms;
  wb.setPreview(w);
  await T.until(T.decorSettled, 30000, 50);
  T.deco = (d) => sfTest.DECOR.list.find((x) => x.id === d && !x.dead) || null;
  T.boxOf = (d) => { const b = T.decor(d)[0]; return b ? __rect(b) : null; };
  // the keep-clear zone measured independently of the card's own (the strip at the top)
  T.zoneHits = () => {
    const s = __rect(wb.shadowRoot.querySelector("ha-card"));
    return sfTest.zoneHits(sfTest.showRects(__rect), { bottom: Math.max(56, s.bottom), under: Infinity, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } }, innerWidth).map((x) => `${x.why}:${x.kind}:${x.name}`);
  };
  // standing on a card top: the box's bottom sink px under a card's top, over the card
  T.onCard = (r, sink) => !!r && T.cards().some((c) => Math.abs(r.bottom - (c.t + sink)) <= 1.5 && r.left >= c.l - 1 && r.right <= c.r + 1);
  T.done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { T.done = true; });
}, [ID, part, w, ms]);
// Count the pixels of a screenshot of rect r that pass ok([r, g, b]).
async function pixels(p, r, ok) {
  const img = decodePng(await p.screenshot({ clip: { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.ceil(r.width), height: Math.ceil(r.height) } }));
  let n = 0;
  for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (ok(img.px(x, y))) n++;
  return n;
}
const green = ([r, g, b]) => g > r + 40 && g > b + 25; // the fir
const red = ([r, g, b]) => r > 170 && g < 90 && b < 90; // a red gift box

describe("tree", () => {
  h.test("the day, by day: the tree on a card top and the gifts at its foot on the same card, under the keep-clear line; no glow by day; the screenshot shows the fir and the gifts", async (p) => {
    await play(p, "day", CLEAR_DAY);
    // on their card tops (the mock's cards move now and then: the decorations follow at the next check)
    await until(p, () => T.capOpacity() > 0.99 && T.onCard(T.boxOf("tree"), 3) && T.onCard(T.boxOf("tree-under"), 2), null, LATER);
    await p.waitForTimeout(900); // the grow-in (700 ms) finished
    const r = await p.evaluate(() => {
      const t = T.boxOf("tree"), u = T.boxOf("tree-under"), card = T.cards().find((c) => t.left >= c.l - 1 && t.right <= c.r + 1 && Math.abs(t.bottom - (c.t + 3)) <= 1.5);
      const same = T.deco("tree-under").data.el === T.deco("tree").data.el;
      return { t: { left: t.left, top: t.top, right: t.right, bottom: t.bottom, width: t.width, height: t.height }, u: { left: u.left, top: u.top, width: u.width, height: u.height, right: u.right, bottom: u.bottom },
        onCard: T.onCard(t, 3), underOn: T.onCard(u, 2), same: same && (!card || (u.left >= card.l && u.right <= card.r)), glow: !!T.decor("tree")[0].querySelector(".glow"), hits: T.zoneHits(), stage: T.deco("tree").data.stage };
    });
    assert.ok(r.onCard, `the tree stands on a card top (${JSON.stringify(r.t)})`);
    assert.ok(r.underOn && r.same, "the gifts on the same card top");
    assert.ok(r.u.right <= r.t.left + 1, "left of the tree, at its foot");
    assert.equal(r.stage, 3, "the day's tree is finished");
    assert.equal(r.glow, false, "no glow by day");
    assert.deepEqual(r.hits, [], "nothing in the keep-clear zone");
    const fir = await pixels(p, r.t, green), gifts = await pixels(p, r.u, red);
    assert.ok(fir > 300, `the fir is on screen (${fir} green pixels)`);
    assert.ok(gifts > 40, `the red gift is on screen (${gifts} red pixels)`);
  }, O);

  h.test("the lights glow at dusk, at night and in fog (lamps lit; at dusk a character's lantern does not), and the glow stays clear of the strip", async (p) => {
    for (const w of [{ condition: "sunny", phase: "dusk" }, { condition: "clear-night", phase: "night" }, { condition: "fog", phase: "morning" }]) {
      await play(p, "day", w);
      await until(p, () => T.boxOf("tree"), null, LATER);
      const r = await p.evaluate(() => ({ glow: !!T.decor("tree")[0].querySelector(".glow"), lit: sfTest.TOOLKIT.lampsLit(sfTest.seasonCtx(wb)), look: sfTest.TOOLKIT.LOOKS.of(sfTest.seasonCtx(wb)).glow, hits: T.zoneHits() }));
      assert.equal(r.glow, true, `${w.phase} ${w.condition}: glowing`);
      assert.equal(r.lit, true);
      if (w.phase === "dusk") assert.equal(r.look, false, "at dusk only the lamps");
      assert.deepEqual(r.hits, [], `${w.phase}: nothing in the zone`);
    }
  }, O);

  // issue #108: with one row of cards under the strip, the decorations stand
  // in on those cards, lowered to the keep-clear line: the tree's glow (lit
  // at night) and the drop-in of what stands under it once reached over it.
  // Sampled every frame from before they appear, through the drop-in.
  h.test("one row of cards under the strip, at night: the tree lowered to the line, its glow and the gifts' drop-in never reach over it (every frame)", async (p) => {
    await play(p, "day", { condition: "clear-night", phase: "night" });
    const r = await p.evaluate(async () => {
      const t0 = performance.now(), hits = new Set(), over = { glow: 0, other: 0, glowEdge: -Infinity }, seen = { tree: 0, glow: 0, under: 0 };
      let frames = 0, standIn = false, last = 0;
      await new Promise((done) => (function f() {
        const now = performance.now(), zone = sfTest.keepClear(wb), rects = sfTest.showRects(__rect);
        frames++;
        standIn = standIn || !!sfTest.DECOR.cards.standIn;
        if (rects.some((x) => x.name === "tree")) seen.tree = seen.tree || now;
        if (rects.some((x) => x.name === "tree glow")) seen.glow = seen.glow || now;
        if (rects.some((x) => x.name === "tree-under")) seen.under = seen.under || now;
        for (const x of sfTest.zoneHits(rects, zone, innerWidth)) {
          hits.add(`${x.why}:${x.kind}:${x.name}`);
          const k = /glow$/.test(x.name) ? "glow" : "other";
          over[k] = Math.max(over[k], Math.round(zone.bottom - x.t));
        }
        // the glow as it can be seen: a round element, its gradient reaching
        // nearly to its edge (the core's measure takes less of it), its
        // pulse included in the rect
        const t = T.deco("tree");
        for (const g of t && t.g ? t.g.querySelectorAll(".glow") : []) {
          const q = g.getBoundingClientRect();
          if (q.height) over.glowEdge = Math.max(over.glowEdge, Math.round(zone.y - q.top));
        }
        last = Math.max(seen.tree, seen.glow, seen.under);
        if ((seen.tree && seen.glow && seen.under && now - last > 1500) || now - t0 > 60000) return done();
        requestAnimationFrame(f);
      })());
      return { frames, standIn, seen: { tree: !!seen.tree, glow: !!seen.glow, under: !!seen.under }, hits: [...hits], over };
    });
    assert.equal(r.standIn, true, "one row: the cards stand in, the boxes lowered to the line");
    assert.deepEqual(r.seen, { tree: true, glow: true, under: true }, `the tree, its glow and the gifts were seen (${r.frames} frames)`);
    assert.deepEqual(r.hits, [], `nothing over the line (at most ${JSON.stringify(r.over)} px)`);
    assert.ok(r.over.glowEdge <= 0, `the glow's whole disc, pulsing, under the line (${r.over.glowEdge} px over)`);
  }, { ...O, mode: "window", query: { src: SRC, sections: "4", tiles: "1", cols: "1", stack: "0" } }); // a row of wide cards (room for the tree)

  h.test("the lead-up: the tree starts a step back and is dressed one step further, with a sparkle", async (p) => {
    await play(p, "lead", CLEAR_DAY);
    await until(p, () => T.deco("tree"), null, LATER);
    const first = await p.evaluate(() => T.deco("tree").data.stage);
    await until(p, () => T.deco("tree") && T.deco("tree").data.stage === 2, null, LATER);
    assert.equal(first, 1, "it started at stage 1");
    await until(p, () => T.onCard(T.boxOf("tree"), 3), null, LATER); // still on its card
  }, O);

  h.test("a scroll fades the tree and its gifts at once; when it stops they come back, re-measured, on their card", async (p) => {
    await play(p, "day", CLEAR_DAY);
    await until(p, () => T.boxOf("tree") && T.boxOf("tree-under") && T.capOpacity() > 0.99, null, LATER);
    const r = await p.evaluate(async () => {
      const t0 = await T.scrollBy(120);
      let low = 1;
      while (performance.now() - t0 < 400) { low = Math.min(low, T.capOpacity()); await T.sleep(10); }
      const back = await T.until(() => T.capOpacity() > 0.99 && T.boxOf("tree"), 10000);
      await T.until(() => T.onCard(T.boxOf("tree"), 3) && T.onCard(T.boxOf("tree-under"), 2), 10000);
      return { low, back: !!back, on: T.onCard(T.boxOf("tree"), 3), under: T.onCard(T.boxOf("tree-under"), 2), hits: T.zoneHits() };
    });
    assert.ok(r.low < 0.05, `faded while scrolling (lowest opacity ${r.low})`);
    assert.equal(r.back, true, "back after the scroll");
    assert.ok(r.on && r.under, "on their card top again");
    assert.deepEqual(r.hits, []);
  }, O);

  h.test("the afterglow: the wrappings on two cards, the tree's first; when the window ends nothing of the family is left", async (p) => {
    await play(p, "after", { condition: "clear-night", phase: "night" }, 1);
    await until(p, () => T.decor("gift-wraps").length >= 2, null, LATER);
    const r = await p.evaluate(() => {
      const w = T.deco("gift-wraps"), t = T.deco("tree");
      return { cards: w.data.els.length, drawn: w.boxes.size, first: w.data.els[0] === t.data.el && w.boxes.has(t.data.el) };
    });
    assert.deepEqual(r, { cards: 2, drawn: 2, first: true }, "two cards, the tree's first");
    await until(p, () => T.done, null, 60000);
    const left = await p.evaluate(async () => {
      await T.until(() => !document.querySelector('[data-sf-decor="tree"],[data-sf-decor="tree-under"],[data-sf-decor="gift-wraps"]') && !T.stage(), 10000);
      return { decor: document.querySelectorAll('[data-sf-decor="tree"],[data-sf-decor="tree-under"],[data-sf-decor="gift-wraps"]').length, stage: !!T.stage(), run: __count_by("run") };
    });
    assert.deepEqual(left, { decor: 0, stage: false, run: 0 });
  }, O);
});
