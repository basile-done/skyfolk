// Bele poklade: the date, the plan per time of day and what the date has
// seen, the weather, and the sprite rules (pale paper and bright cloth on
// every mask, a short row of bean teeth, a low fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "bele-poklade-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (cell, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[cell][0], rising: CELLS[cell][1], ...extra });
const DATES = [[2027, 3, 14], [2028, 2, 27], [2029, 2, 18], [2030, 3, 10], [2031, 2, 23]];

describe("Bele poklade on the calendar", () => {
  test("the Sunday seven weeks before Orthodox Easter, 2027 to 2031, one day only", () => {
    for (const [y, m, d] of DATES) {
      const n = T.DAY.num(y, m, d);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(T.resolveDate(n - 1, [S]), null, `${y} the day before`);
      assert.equal(T.resolveDate(n + 1, [S]), null, `${y} the day after`);
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 0);
    }
  });
  test("the facts: Serbia, nationwide, no lead-up or afterglow, its names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Bele poklade");
  });
});

describe("the plan", () => {
  test("one scene for each time of day", () => {
    assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i), {}).scene), ["masks", "straw", "dress", "visit", "jump", "home"]);
  });
  test("what stands for a first visitor: masks made, worn, hung again; heap built, then embers", () => {
    const p = CELLS.map((_, i) => I.plan(ctx(i), {}));
    assert.deepEqual(p.map((x) => x.fence), [1, 3, 3, 0, 0, 0]);
    assert.deepEqual(p.map((x) => x.heap), ["small", "small", "full", "full", "flames", "dim"]);
    assert.deepEqual(p.map((x) => x.swing), ["posts", "posts", "rope", "use", "still", "still"]);
  });
  test("what the date has seen is kept", () => {
    assert.equal(I.plan(ctx(0), { hung: true }).fence, 2);
    assert.equal(I.plan(ctx(0), { hung: true, hungAll: true }).fence, 3, "the third mask, once hung, stays");
    assert.equal(I.plan(ctx(1), { bundles: true }).heap, "half");
    assert.equal(I.plan(ctx(1), { bundles: true, bundles2: true }).heap, "full");
    assert.equal(I.plan(ctx(1), { basket: true }).basket, 1);
    assert.equal(I.plan(ctx(2), { dressed: true }).fence, 0);
    assert.equal(I.plan(ctx(4), { lit: true }).heap, "embers", "lit once, the flames do not come back");
    assert.deepEqual([I.plan(ctx(5), { home: true }).fence, I.plan(ctx(5), { home: true }).basket], [3, 1], "masks hung, basket not yet handed");
    assert.equal(I.plan(ctx(5), { home: true, handed: true }).basket, 2);
  });
  test("two visitors on a phone, three on a wide screen", () => {
    assert.equal(I.plan(ctx(3), {}, true).visitors, 2);
    assert.equal(I.plan(ctx(3), {}, false).visitors, 3);
  });
  test("weather: snow lies on the unlit straw, the swing is gentler in rain and a storm; no scene is cancelled", () => {
    assert.equal(I.plan(ctx(3, { family: "snow" }), {}).heap, "snowFull");
    const deg = (family) => I.plan(ctx(3, { family }), {}).swayDeg;
    assert.ok(deg("storm") < deg("rain") && deg("rain") < deg("clear"));
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i, { family }), {}).scene), ["masks", "straw", "dress", "visit", "jump", "home"], family);
    }
  });
});

describe("sprite rules", () => {
  test("every mask is pale paper or orange cloth; the bean teeth are two beside the wool moustache", () => {
    for (const [i, m] of I.MASKS.entries()) {
      const s = m.join("");
      assert.ok(s.includes(i === 2 ? "O" : "M"), `${i}`);
      assert.ok((s.match(/n/g) || []).length <= 3, `${i}: a short row`);
    }
  });
  test("the fire is low: the burning frame rises no higher than the dry heap, and only it has tips above the embers", () => {
    const top = (f) => I.HEAPS[f].findIndex((r) => /[^.]/.test(r));
    const st = I.HEAP_STATES;
    assert.ok(top(st.flames) > top(st.full) && top(st.embers) > top(st.flames));
    assert.ok((14 - top(st.embers)) * 2 <= 12, "embers low enough to clear");
  });
  test("every frame a figure poses exists on its sheet, the hooded walk's two included", () => {
    for (const k of Object.keys(I.KIDS)) assert.ok(I.ART[k].frames.length > Math.max(...Object.values(I.CF)) + 1);
    for (const k of ["mother", "father", "grandfather", "youngman", "youngwoman"]) assert.ok(I.ART[k].frames.length > Math.max(...Object.values(I.AF)));
  });
  test("the hooded frames show no mask: no paper, cloth, teeth or moustache in them", () => {
    for (const k of Object.keys(I.KIDS)) {
      for (const f of [I.CF.back, I.CF.hood, I.CF.hood + 1]) assert.ok(!/[MOn]/.test(I.ART[k].frames[f].join("")), `${k} ${f}`);
      for (const f of [I.CF.stand, I.CF.walk]) assert.ok(/[MO]/.test(I.ART[k].frames[f].join("")), `${k} ${f} shows the mask`);
    }
  });
  test("a shared box leaves a gap between the swing and the yard", () => {
    assert.ok(I.SHARED >= I.SIZE.swing[0] + 8);
  });
  test("a box opens towards the side of its card with more room", () => {
    const card = { l: 0, r: 1000 };
    assert.equal(I.openOf(10, 200, card), 1);
    assert.equal(I.openOf(780, 200, card), -1);
    assert.equal(I.at(10, 20, 200, 1), 10);
    assert.equal(I.at(10, 20, 200, -1), 170);
  });
});
