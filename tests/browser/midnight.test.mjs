// The midnight helper family (src/helpers/midnight.js) on a real page,
// through the test-only show that uses it
// (tests/fixtures/seasons/test-midnight-fireworks.js, the fixtures build):
// in the evening of the eve ("before") the clock stands on a card top a
// little before twelve and strikes; in the small hours of the next date
// ("after") it is a little past twelve, confetti falls and lies on the
// cards and a sweeper sweeps away what it passes, which stays swept
// through a scroll;
// by day paper poppers go off on the card tops; all of it card-tied (faded
// while scrolling) and under the keep-clear line, and nothing is left when
// the window ends.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { SRC } from "./lib/conformance.mjs";
import { LATER, until } from "./lib/helpers.mjs";

const h = harness();
const ID = "test-midnight-fireworks";
const O = { query: { src: SRC }, mode: "inner", timeout: 150000 };
const FAMILY = '[data-sf-decor="clock"],[data-sf-decor="confetti"],[data-popper]';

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
  T.clock = () => { const e = document.querySelector("[data-clock]"); return e ? +e.dataset.clock : -1; };
  T.swept = () => [...document.querySelectorAll('[data-sf-decor="confetti"] rect')].filter((r) => r.style.display === "none").length;
  T.done = false;
  wb.playSeasonal(`${id}:${part}`).then(() => { T.done = true; });
}, [ID, part, w, ms]);
// Sample the zone every 100 ms for ms (or until the sequence ends); seen(): what to record each time.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const bad = new Set(), clocks = new Set(), t0 = performance.now();
  let poppers = 0;
  while (performance.now() - t0 < ms && !T.done) {
    for (const x of T.zoneHits()) bad.add(x);
    clocks.add(T.clock());
    poppers = Math.max(poppers, document.querySelectorAll("[data-popper]").length);
    await T.sleep(100);
  }
  return { bad: [...bad], clocks: [...clocks].sort(), poppers };
}, ms);

describe("midnight", () => {
  h.test("the evening of the eve (before): the clock on a card top a little before twelve, then it strikes twelve; under the strip throughout", async (p) => {
    await play(p, "day:0", { condition: "clear-night", phase: "night", rising: false }, 1);
    await until(p, () => T.clock() === 0, null, LATER);
    assert.equal(await p.evaluate(() => sfTest.TOOLKIT.midnightBeat(sfTest.SHOW.run.ctx(), 0)), "before");
    const r = await watch(p, 15000);
    assert.deepEqual(r.bad, []);
    assert.ok(r.clocks.includes(1), `struck twelve (${r.clocks})`);
  }, O);

  h.test("the small hours after (after): past twelve, confetti on the cards, swept away where the sweeper passes; it fades on a scroll and comes back still swept", async (p) => {
    await play(p, "day:1", { condition: "clear-night", phase: "night", rising: true });
    await until(p, () => T.clock() === 2 && T.decor("confetti").length >= 2, null, LATER);
    assert.equal(await p.evaluate(() => sfTest.TOOLKIT.midnightBeat(sfTest.SHOW.run.ctx(), 0)), "after");
    // confetti falling over the cards: card-tied pieces, under the line
    const fall = await p.evaluate(async () => {
      let most = 0;
      const bad = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 4000) {
        const on = [...document.querySelectorAll("#skyfolk-show [data-confetti-fall]")].filter((e) => +getComputedStyle(e).opacity > 0.05);
        most = Math.max(most, on.length);
        for (const e of on) { if ("sfFixed" in e.dataset) bad.add("fixed"); if (__rect(e).top < Math.max(56, __rect(wb.shadowRoot.querySelector("ha-card")).bottom)) bad.add("over the line"); }
        for (const x of T.zoneHits()) bad.add(x);
        await T.sleep(100);
      }
      return { most, bad: [...bad] };
    });
    assert.ok(fall.most >= 5, `confetti in the air (${fall.most})`);
    assert.deepEqual(fall.bad, []);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="sweeper"]'), null, LATER);
    await until(p, () => T.swept() >= 5, null, 60000);
    const r = await p.evaluate(async () => {
      await T.until(() => !document.querySelector('#skyfolk-show [data-sf-actor="sweeper"]'), 60000); // the walk is over: nothing more is swept
      // per card: the pieces swept on it (the scroll moves some cards out of reach and others in)
      const per = () => { const d = sfTest.DECOR.list.find((x) => x.id === "confetti" && !x.dead), m = new Map(); for (const [el, b] of d.boxes) m.set(el, [...b.el.querySelectorAll("rect")].filter((q) => q.style.display === "none").length); return m; };
      const before = per(), hits = T.zoneHits();
      const t0 = await T.scrollBy(60);
      let low = 1;
      while (performance.now() - t0 < 400) { low = Math.min(low, T.capOpacity()); await T.sleep(10); }
      await T.until(() => T.capOpacity() > 0.99 && T.decor("confetti").length >= 2, 10000);
      const after = per(), same = [...before.keys()].filter((el) => after.has(el)).map((el) => [before.get(el), after.get(el)]);
      return { same, low, hits };
    });
    assert.deepEqual(r.hits, []);
    assert.ok(r.low < 0.05, `faded while scrolling (${r.low})`);
    assert.ok(r.same.some(([a]) => a > 0), `a swept card still drawn after the scroll (${JSON.stringify(r.same)})`);
    for (const [a, b] of r.same) assert.equal(b, a, "the swept part is still swept after the redraw");
  }, O);

  h.test("by day: paper poppers go off on the card tops, under the strip; when the window ends nothing of the family is left", async (p) => {
    await play(p, "lead", { condition: "sunny", phase: "morning" }, 1);
    await until(p, () => T.clock() === 0, null, LATER);
    const r = await watch(p, 20000);
    assert.deepEqual(r.bad, []);
    assert.ok(r.poppers >= 8, `paper in the air (${r.poppers})`);
    await until(p, () => T.done, null, 60000);
    const left = await p.evaluate(async (sel) => {
      await T.until(() => !document.querySelector(sel) && !T.stage(), 10000);
      return { left: document.querySelectorAll(sel).length, stage: !!T.stage(), run: __count_by("run") };
    }, FAMILY);
    assert.deepEqual(left, { left: 0, stage: false, run: 0 });
  }, O);
});
