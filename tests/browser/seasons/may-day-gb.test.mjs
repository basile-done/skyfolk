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
  window.__ribbons = () => [...document.querySelectorAll('#skyfolk-show [data-md="ribbon"]')].filter((r) => +getComputedStyle(r).opacity > 0.5);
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

  h.test("rain: the children plait on under hoods", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 4, null, 40000);
    assert.equal(await p.evaluate(() => __seen("dancer").filter((a) => a.querySelector('[data-look="hood"]')).length), 4);
  }, { mode: "window", cfg: cfg({ ...AFTERNOON, condition: "rainy" }), timeout: 90000 });

  h.test("dusk: the plaited pole, the Queen and a friend stop by it; no dancers", async (p) => {
    await install(p);
    await until(p, () => __seen("queen").length === 1 && __seen("friend").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__seen("dancer").length, __pole()]), [0, [1, 4]]);
  }, { mode: "window", cfg: cfg({ phase: "dusk" }), timeout: 90000 });

  h.test("evening: a grown-up walks home, a steady glow at the pole", async (p) => {
    await install(p);
    await until(p, () => __seen("walker").length >= 1 && !!document.querySelector('[data-md="glow"]'), null, 30000);
    assert.equal(await p.evaluate(() => __pole()[1]), 4);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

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
