// The eggs helper family (src/helpers/eggs.js) on a real page, through the
// test-only show that uses it (tests/fixtures/seasons/test-eggs.js, the
// fixtures build): at dawn the hare with its pannier hops over the cards
// and hides eggs half behind them, one fewer in the pannier for each, and
// the hidden eggs glint softly (up and down over two seconds each way); by
// day a child with a basket hunts them by sight, each egg flying into the
// basket as it is found, no glint; at dusk by the glint, each glint going
// with its egg; in fog coming upon them; a scroll fades the eggs and hops
// the child out, and the found ones stay found; the afterglow's shells and
// full basket, the hare's stop at it, and eggs falling from a flyer; all of
// it under the keep-clear line, and nothing is left when the window ends.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { SRC } from "./lib/conformance.mjs";
import { LATER, until } from "./lib/helpers.mjs";

const h = harness();
const ID = "test-eggs";
const O = { query: { src: SRC }, mode: "inner", timeout: 150000 };
const FAMILY = '[data-sf-decor="eggs"],[data-sf-decor="shells"],[data-sf-decor="basket"],[data-sf-decor="standing-eggs"],[data-sf-actor="hare"],[data-sf-actor="child"],[data-sf-actor="egg"],[data-sf-actor="flyer"]';

const play = (p, part, w, ms = 600000) => p.evaluate(async ([id, part, w, ms]) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  sfTest.SHOW.runMs = () => ms;
  wb.setPreview(w);
  await T.until(T.decorSettled, 30000, 50);
  const s = wb.shadowRoot.querySelector("ha-card");
  T.zoneHits = () => {
    const r = __rect(s);
    return sfTest.zoneHits(sfTest.showRects(__rect), { bottom: Math.max(56, r.bottom), under: Infinity, strip: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } }, innerWidth).map((x) => `${x.why}:${x.kind}:${x.name}`);
  };
  T.eggs = () => document.querySelectorAll('[data-sf-decor="eggs"] .egg').length;
  T.glints = () => [...document.querySelectorAll('[data-sf-decor="eggs"] [data-egg-glint]')];
  T.fill = (look) => { const i = document.querySelector(`[data-look="${look}"] img`); return i ? Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)) : -1; };
  T.done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { T.done = true; });
}, [ID, part, w, ms]);
// Sample every 100 ms for ms (or until the sequence ends): the zone, and what each sample(…) records.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const bad = new Set(), t0 = performance.now(), seen = { eggs: [], glints: [], pannier: [], basket: [], flying: 0, hare: false, child: false, flyer: false, fell: 0 };
  while (performance.now() - t0 < ms && !T.done) {
    for (const x of T.zoneHits()) bad.add(x);
    seen.eggs.push(T.eggs());
    seen.glints.push(T.glints().length);
    seen.pannier.push(T.fill("pannier"));
    seen.basket.push(T.fill("basket"));
    seen.flying = Math.max(seen.flying, document.querySelectorAll('#skyfolk-show [data-sf-actor="egg"]').length);
    seen.hare ||= !!document.querySelector('#skyfolk-show [data-sf-actor="hare"]');
    seen.child ||= !!document.querySelector('#skyfolk-show [data-sf-actor="child"]');
    seen.flyer ||= !!document.querySelector('#skyfolk-show [data-sf-actor="flyer"]');
    seen.fell = Math.max(seen.fell, document.querySelectorAll('[data-sf-decor="standing-eggs"] .egg').length);
    await T.sleep(100);
  }
  return { bad: [...bad], ...seen };
}, ms);

describe("eggs", () => {
  h.test("at dawn the hare with its pannier hides eggs half behind the cards, one fewer in the pannier for each; the hidden eggs glint softly; under the strip throughout", async (p) => {
    await play(p, "lead", { condition: "sunny", phase: "dawn" });
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="hare"] [data-look="pannier"]'), null, LATER);
    const r = await watch(p, 25000);
    assert.deepEqual(r.bad, []);
    assert.ok(r.hare);
    assert.equal(r.eggs[0], 0, "none before the hare");
    assert.ok(Math.max(...r.eggs) >= 2, `hidden (${Math.max(...r.eggs)})`);
    for (let i = 1; i < r.eggs.length; i++) assert.ok(r.eggs[i] >= r.eggs[i - 1] || r.eggs[i] === 0, "an egg hidden stays hidden (a scroll's redraw aside)");
    const pan = r.pannier.filter((f) => f >= 0);
    assert.equal(pan[0], 5, "a full pannier");
    assert.ok(Math.min(...pan) <= 3, `emptier (${pan})`);
    const g = await p.evaluate(() => T.glints().map((el) => { const a = el.getAnimations({ subtree: true }).find((x) => x.effect.getTiming().iterations === Infinity), k = a.effect.getKeyframes(), d = a.effect.getTiming().duration; return { d, ramps: k.slice(1).map((x, i) => (x.computedOffset - k[i].computedOffset) * d).filter((_, i) => k[i + 1].opacity !== k[i].opacity), top: Math.max(...k.map((x) => +x.opacity)), w: __rect(el).width }; }));
    assert.ok(g.length >= 2, `glints (${g.length})`);
    for (const x of g) {
      assert.ok(x.ramps.every((m) => m >= 1999), `up and down over two seconds each way: ${x.ramps}`);
      assert.ok(x.top <= 0.9 && x.w <= 12, "small, never full");
    }
  }, O);

  h.test("by day the child hunts by sight: each egg it reaches flies into its basket and is gone from the card; no glint; a scroll fades the eggs and hops it out, and the found ones stay found", async (p) => {
    await play(p, "day", { condition: "sunny", phase: "morning" });
    await until(p, () => T.eggs() >= 3 && document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, LATER);
    const start = await p.evaluate(() => T.eggs());
    const r = await watch(p, 15000);
    assert.deepEqual(r.bad, []);
    assert.ok(r.flying >= 1, "an egg in the air");
    assert.ok(Math.min(...r.eggs) < start, `found some (${start} → ${Math.min(...r.eggs)})`);
    const b = r.basket.filter((f) => f >= 0);
    assert.ok(b.length && Math.max(...b) > b[0], `the basket fills (${b[0]} → ${Math.max(...b)})`);
    assert.equal(await p.evaluate(() => T.glints().length), 0, "no glint by day");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="child"]') && T.eggs() >= 1, null, 60000);
    const s = await p.evaluate(async () => {
      const before = T.eggs(), t0 = await T.scrollBy(60);
      let low = 1, child = 1;
      while (performance.now() - t0 < 500) {
        low = Math.min(low, T.capOpacity());
        const c = document.querySelector('#skyfolk-show [data-sf-actor="child"]');
        child = Math.min(child, c ? +getComputedStyle(c).opacity : 0);
        await T.sleep(10);
      }
      await T.until(() => T.capOpacity() > 0.99 && T.eggs() > 0, 10000);
      return { before, after: T.eggs(), low, child };
    });
    assert.ok(s.low < 0.05, `the eggs faded while scrolling (${s.low})`);
    assert.ok(s.child < 0.05, `the child hopped out (${s.child})`);
    assert.ok(s.after <= s.before, `found ones stay found (${s.before} → ${s.after})`);
  }, O);

  h.test("at dusk the child hunts by the glint: the eggs glint, and a found egg's glint goes with it (never one over nothing)", async (p) => {
    await play(p, "day", { condition: "sunny", phase: "dusk" });
    await until(p, () => T.eggs() >= 3 && T.glints().length >= 3 && document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, LATER);
    const start = await p.evaluate(() => T.eggs());
    const r = await watch(p, 20000);
    assert.deepEqual(r.bad, []);
    assert.ok(Math.min(...r.eggs) < start, `found some (${start} → ${Math.min(...r.eggs)})`);
    r.eggs.forEach((n, i) => assert.ok(r.glints[i] <= n, `sample ${i}: ${r.glints[i]} glints over ${n} eggs`));
  }, O);

  h.test("in fog the child comes upon the eggs and still finds them", async (p) => {
    await play(p, "day", { condition: "fog", phase: "morning" });
    await until(p, () => T.eggs() >= 3 && document.querySelector('#skyfolk-show [data-sf-actor="child"]'), null, LATER);
    const start = await p.evaluate(() => T.eggs());
    const r = await watch(p, 20000);
    assert.deepEqual(r.bad, []);
    assert.ok(Math.min(...r.eggs) < start, `found some (${start} → ${Math.min(...r.eggs)})`);
    assert.equal(await p.evaluate(() => T.glints().length), 0, "no glint by day in fog");
  }, O);

  h.test("the afterglow: shells and the full basket on the cards, the hare passes; when the window ends nothing of the family is left", async (p) => {
    await play(p, "after", { condition: "snowy", phase: "afternoon" }, 1);
    await until(p, () => T.decor("shells").length >= 2 && T.decor("basket").length === 1, null, LATER);
    assert.equal(await p.evaluate(() => T.fill("basket") === -1 && (() => { const i = document.querySelector('[data-sf-decor="basket"] [data-basket] img'); return Math.round(-parseFloat(/translateX\((-?[\d.]+)px/.exec(i.style.transform)[1]) / (i.width / 6)); })()), 5);
    const r = await watch(p, 60000);
    assert.deepEqual(r.bad, []);
    assert.ok(r.hare, "the hare passed");
    assert.ok(r.flyer, "the flyer passed");
    assert.ok(r.fell >= 1, `eggs fell under it (${r.fell})`);
    await until(p, () => T.done, null, 60000);
    const left = await p.evaluate(async (sel) => {
      await T.until(() => !document.querySelector(sel) && !T.stage(), 10000);
      return { left: document.querySelectorAll(sel).length, stage: !!T.stage(), run: __count_by("run") };
    }, FAMILY);
    assert.deepEqual(left, { left: 0, stage: false, run: 0 });
  }, O);
});
