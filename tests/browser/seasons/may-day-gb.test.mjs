// May Day on the mock dashboard: the wait under the tower, the choir, the
// crowning and the plait, the walk home, rain, one row of cards, no cards and
// a phone. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "may-day-gb";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["uk"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 16, condition: "sunny", ...wx } });
const AFTERNOON = { phase: "afternoon" };
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.6 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the pole's frame as drawn: [hang, plait stage]
  window.__pole = () => {
    const img = document.querySelector('[data-md="pole"] img');
    if (!img) return null;
    const m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform), w = parseFloat(img.parentElement.parentElement.style.width);
    const f = m ? Math.round(-m[1] / w) : 0;
    return [f % 4, Math.floor(f / 4) % 5];
  };
  window.__ribbons = () => [...document.querySelectorAll('#skyfolk-show [data-md="ribbon"][data-half="0"]')].filter((r) => +getComputedStyle(r).opacity > 0.5);
  // how each held ribbon bows, as drawn now: its middle (where its two pieces
  // meet) against the straight line from the plait to the hand, px (dx > 0:
  // downwind to the right, dy < 0: lifted)
  window.__bows = () => __ribbons().map((up) => {
    const lo = up.parentElement.querySelectorAll('[data-md="ribbon"][data-half="1"]')[[...up.parentElement.querySelectorAll('[data-md="ribbon"][data-half="0"]')].indexOf(up)];
    const ends = (el) => { const m = new DOMMatrix(getComputedStyle(el).transform); return [{ x: m.e + 1.5, y: m.f }, { x: m.e + 1.5 + m.c * 100, y: m.f + m.d * 100 }]; };
    const [top, mid] = ends(up), [, hand] = ends(lo);
    return { dx: mid.x - (top.x + (hand.x - top.x) * 0.55), dy: mid.y - (top.y + (hand.y - top.y) * 0.55) };
  });
  // the bows sampled n times, every 150 ms
  window.__sample = async (n) => { const out = []; for (let i = 0; i < n; i++) { out.push(...__bows()); await new Promise((r) => requestAnimationFrame(() => r())); await new Promise((r) => { const t = performance.now(); const f = () => (performance.now() - t > 150 ? r() : requestAnimationFrame(f)); f(); }); } return out; };
  // the widest overlap (px each way) between any two of the standing figures, or one and the maypole
  window.__clash = () => {
    const els = ["queen", "friend", "jack", "crowd", "walker"].flatMap((n) => __seen(n));
    const boxes = els.map((e) => e.getBoundingClientRect());
    const pole = document.querySelector('[data-md="pole"]');
    if (pole && (__seen("jack").length || __seen("queen").length)) { const r = pole.getBoundingClientRect(); boxes.push({ left: r.left + 14, right: r.right - 14, top: r.top, bottom: r.bottom }); }
    let worst = 0;
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      worst = Math.max(worst, Math.min(Math.min(a.right, b.right) - Math.max(a.left, b.left), Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)));
    }
    return worst;
  };
  window.__bottom = (name) => __seen(name).every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 12);
});

describe("May Day", () => {
  h.test("small hours: grown-ups wait under the tower; no children", async (p) => {
    await install(p);
    await until(p, () => __seen("crowd").length >= 2 && T.decor("tower").length === 1 && T.decor("maypole").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__seen("dancer").length, __seen("queen").length, __pole()[1]]), [0, 0, 0]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn: the choir sings, notes rise, then the bells swing", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector(".md-note"), null, 40000);
    const bells = () => { const img = document.querySelector('[data-md="tower"] img'); const m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(img.parentElement.parentElement.style.width)) % 6 : 0; };
    await until(p, `(${bells})() === 3`, null, 40000);
    await until(p, `(${bells})() === 5`, null, 20000);
  }, { mode: "window", cfg: cfg({ phase: "dawn", rising: true }), timeout: 120000 });

  h.test("morning: the Queen is crowned, then four children plait the ribbons and the Jack walks by, nobody on anybody", async (p) => {
    await install(p);
    await until(p, () => __seen("queen").length === 1 && __seen("friend").length === 2, null, 30000);
    await until(p, () => !!document.querySelector('[data-md="ring"]'), null, 30000);
    await until(p, () => __seen("dancer").length === 4 && __ribbons().length === 4 && __seen("jack").length === 1, null, 40000);
    let worst = 0, last = 0;
    for (let t = 0; t < 60; t++) {
      const [c, s] = await p.evaluate(() => [__clash(), __pole()[1]]);
      worst = Math.max(worst, c);
      assert.ok(s >= last, `the plait went from ${last} to ${s}`);
      last = s;
      await p.waitForTimeout(200);
    }
    assert.ok(worst <= 1, `overlap ${worst}px`);
    await until(p, () => __pole()[1] === 4, null, 30000);
  }, { mode: "window", cfg: cfg({ phase: "morning" }), timeout: 120000 });

  h.test("afternoon: the plait grows from the top to the whole pole and stays", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __pole()[1] === 1, null, 40000);
    await until(p, () => __pole()[1] === 4, null, 40000);
    await until(p, () => __seen("dancer").length === 0, null, 40000);
    assert.equal(await p.evaluate(() => __pole()[1]), 4);
    await until(p, () => __seen("dancer").length === 4, null, 30000);
    assert.equal(await p.evaluate(() => __pole()[1]), 4, "the next sequence keeps it");
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 150000 });

  h.test("a small scroll in the middle of the dance: the pole stays drawn and the dancers come back", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4, null, 40000);
    await p.evaluate(() => T.scrollBy(40));
    await until(p, () => __seen("dancer").length === 0, null, 40000);
    await until(p, () => __seen("dancer").length === 4 && T.decor("maypole").length === 1 && !!__pole(), null, 40000);
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 150000 });

  h.test("rain: the children plait on under hoods, the held ribbons sag heavy and dark", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __ribbons().length === 4, null, 40000);
    assert.equal(await p.evaluate(() => __seen("dancer").filter((a) => a.querySelector('[data-look="hood"]')).length), 4);
    const bows = await p.evaluate(() => __sample(10));
    assert.ok(bows.length >= 20 && bows.every((b) => b.dy >= 6 && Math.abs(b.dx) < 2), JSON.stringify(bows.slice(0, 4)));
    assert.equal(await p.evaluate(() => getComputedStyle(__ribbons()[0]).backgroundColor === "rgb(156, 42, 48)" || __ribbons().some((r) => getComputedStyle(r).backgroundColor === "rgb(156, 42, 48)")), true);
  }, { mode: "window", cfg: cfg({ ...AFTERNOON, condition: "rainy" }), timeout: 90000 });

  h.test("sun: the held ribbons lift and bow upwards", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __ribbons().length === 4, null, 40000);
    const bows = await p.evaluate(() => __sample(10));
    assert.ok(bows.length >= 20 && bows.every((b) => b.dy <= -5 && Math.abs(b.dx) < 2), JSON.stringify(bows.slice(0, 4)));
  }, { mode: "window", cfg: cfg(AFTERNOON), timeout: 90000 });

  h.test("wind: the held ribbons stream to one side", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __ribbons().length === 4, null, 40000);
    const bows = await p.evaluate(() => __sample(10));
    assert.ok(bows.length >= 20 && bows.every((b) => b.dx >= 7), JSON.stringify(bows.slice(0, 4)));
  }, { mode: "window", cfg: cfg({ ...AFTERNOON, condition: "windy" }), timeout: 90000 });

  h.test("storm: the held ribbons whip to and fro downwind", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __ribbons().length === 4, null, 40000);
    const bows = await p.evaluate(() => __sample(14));
    const dx = bows.map((b) => b.dx);
    assert.ok(Math.min(...dx) >= 8 && Math.max(...dx) - Math.min(...dx) >= 8, JSON.stringify(dx.slice(0, 12)));
  }, { mode: "window", cfg: cfg({ ...AFTERNOON, condition: "lightning-rainy" }), timeout: 90000 });

  h.test("dusk: the plaited pole, the Queen and a friend stop by it; no dancers", async (p) => {
    await install(p);
    await until(p, () => __seen("queen").length === 1 && __seen("friend").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__seen("dancer").length, __pole()]), [0, [1, 4]]);
    // on the pole's own card, beside it
    const [qb, pb] = await p.evaluate(() => [__seen("queen")[0].getBoundingClientRect(), document.querySelector('[data-md="pole"]').getBoundingClientRect()].map((r) => ({ b: r.bottom, l: r.left, r: r.right })));
    assert.ok(Math.abs(qb.b - pb.b) < 8 && Math.min(Math.abs(qb.r - pb.l), Math.abs(qb.l - pb.r)) < 60, JSON.stringify([qb, pb]));
  }, { mode: "window", cfg: cfg({ phase: "dusk" }), timeout: 90000 });

  h.test("evening: a grown-up walks home, a steady glow at the pole", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 1 && !!document.querySelector('[data-md="glow"]'), null, 30000);
    assert.equal(await p.evaluate(() => __pole()[1]), 4);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("no cards in the fog: a steady glow at the foot of the maypole along the bottom", async (p) => {
    await install(p);
    await until(p, () => __seen("maypole").length === 1 && !!document.querySelector('#skyfolk-show [data-sf-actor="maypole"] [data-md="glow"]'), null, 40000);
  }, { mode: "window", cfg: cfg({ phase: "morning", condition: "fog" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("no cards: the maypole, the dance, the Queen and the Jack along the bottom of the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("maypole").length === 1 && __seen("dancer").length === 4 && __seen("jack").length === 1, null, 40000);
    assert.ok(await p.evaluate(() => __bottom("maypole") && __bottom("jack") && __bottom("queen")));
    assert.equal(await p.evaluate(() => T.decor("maypole").length), 0);
  }, { mode: "window", cfg: cfg(AFTERNOON), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("one row of cards: the same along the bottom, once", async (p) => {
    await install(p);
    await until(p, () => __seen("maypole").length === 1 && __seen("dancer").length === 4, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("maypole").length), 0);
  }, { mode: "window", cfg: cfg(AFTERNOON), query: { sections: "1", tiles: "1", stack: "0" }, timeout: 90000 });

  h.test("phone: the pole, four children, the Queen and the Jack", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4 && __seen("queen").length === 1 && __seen("jack").length === 1, null, 40000);
    let worst = 0;
    for (let t = 0; t < 30; t++) { worst = Math.max(worst, await p.evaluate(() => __clash())); await p.waitForTimeout(200); }
    assert.ok(worst <= 1, `overlap ${worst}px`);
  }, { mode: "window", cfg: cfg(AFTERNOON), viewport: PHONE, timeout: 90000 });
});
