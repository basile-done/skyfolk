// Dia di Rincon (Bonaire): 30 April, one main day; the scene per time of
// day (the morning's and the afternoon's two in turn); the places beside a
// decoration, the lines' step and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "dia-di-rincon-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (cell, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", phase: CELLS[cell][0], rising: CELLS[cell][1], date: new Date(2027, 3, 30), ...extra });

describe("Dia di Rincon on the calendar", () => {
  test("2027 to 2031: 30 April, nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 4, 30), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 4, 29), null, `${y}: the day before`);
      assert.equal(beat(y, 5, 1), null, `${y}: the day after`);
    }
  });
  test("the facts: the Netherlands, Bonaire, its other name", () => {
    assert.deepEqual(S.date.how, ["fixed", 4, 30, 4, 30]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Bonaire"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Rincon Day"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
  });
});

describe("the story", () => {
  test("a fresh page at each time of day", () => {
    assert.deepEqual(CELLS.map((_, c) => I.sceneOf(ctx(c))), ["setup", "gather", "pennant", "simadan", "simadan", "lamps"]);
  });
  test("what the date has seen: the pennant stays up, the scenes take turns", () => {
    assert.equal(I.plan(ctx(2)).pennantUp, false);
    assert.equal(I.plan(ctx(2), { raised: true }).pennantUp, true);
    assert.equal(I.sceneOf(ctx(2), { raised: true, last: "pennant" }), "stalls");
    assert.equal(I.sceneOf(ctx(2), { raised: true, last: "stalls" }), "pennant");
    assert.equal(I.sceneOf(ctx(2), { last: "pennant" }), "pennant", "a hoist not seen to the top plays again");
    for (const c of [3, 4]) assert.equal(I.sceneOf(ctx(c), { last: "simadan" }), "stage");
    for (const c of [0, 1]) assert.equal(I.plan(ctx(c), { raised: true }).pennantUp, false, "bare before the morning");
    for (const c of [3, 4, 5]) assert.equal(I.plan(ctx(c)).pennantUp, true);
  });
  test("a hoist cut short goes on from where it was seen; up is up, bare is bare", () => {
    assert.equal(I.plan(ctx(2)).hoist, 0);
    assert.equal(I.plan(ctx(2), { h: 6 }).hoist, 6);
    assert.equal(I.plan(ctx(2), { h: 6, raised: true }).hoist, I.HOISTS);
    for (const c of [0, 1]) assert.equal(I.plan(ctx(c), { h: 6 }).hoist, 0);
    for (const c of [3, 4, 5]) assert.equal(I.plan(ctx(c)).hoist, I.HOISTS);
  });
  test("the stall fills and the stage is played later in the day; no child in the small hours", () => {
    assert.deepEqual(CELLS.map((_, c) => I.plan(ctx(c)).stall), [0, 1, 2, 2, 2, 2]);
    assert.deepEqual(CELLS.map((_, c) => I.plan(ctx(c)).stage), [null, 0, 0, 1, 1, 1]);
    assert.ok(I.SETUP_CAST.length >= 1 && I.SETUP_CAST.every(([n]) => n.startsWith("adult")), "the small hours' cast: adults only");
  });
  test("weather changes how, never whether", () => {
    for (const condition of ["rainy", "lightning-rainy", "snowy", "exceptional", "fog", "windy"]) {
      const family = { rainy: "rain", "lightning-rainy": "storm", snowy: "snow", exceptional: "exceptional", fog: "fog", windy: "clear" }[condition];
      CELLS.forEach((_, c) => assert.equal(I.sceneOf(ctx(c, { condition, family })), I.sceneOf(ctx(c)), condition));
    }
    assert.equal(I.plan(ctx(3, { family: "storm" })).pairs, 1);
    assert.equal(I.plan(ctx(3, { family: "rain", condition: "rainy" })).wind, 0);
    assert.equal(I.plan(ctx(3, { condition: "windy" })).wind, 2);
  });
});

describe("places and steps", () => {
  test("with the decoration at the left, the middle or the right, nobody stands in it or on another", () => {
    for (const x of [0, 160, 336]) {
      const box = { x, w: 64 }, spots = I.placeAt(2, 398, [box], x + 32, [24, 18, 30, 24, 30, 30]);
      const got = spots.filter(Boolean);
      assert.ok(got.length >= 5, `${x}: ${got.length}`);
      for (const p of got) {
        assert.ok(p.x - p.w / 2 >= 2 && p.x + p.w / 2 <= 398, `${x}: on the card`);
        assert.ok(p.x + p.w / 2 <= box.x || p.x - p.w / 2 >= box.x + box.w, `${x}: ${p.x} in the box`);
        assert.equal(p.d, p.x < x + 32 ? 1 : -1, "facing it");
      }
      got.forEach((p, i) => got.slice(i + 1).forEach((q) => assert.ok(Math.abs(p.x - q.x) >= (p.w + q.w) / 2, `${x}: two on each other`)));
    }
    assert.deepEqual(I.placeAt(0, 40, [{ x: 0, w: 30 }], 15, [24]), [null]);
  });
  test("the lines step forward and back, and on the whole go forward", () => {
    const v = 0.03, at = (t) => I.stepX(t, v);
    assert.ok(at(I.STEP_MS * 0.7) > at(I.STEP_MS), "a step back");
    assert.equal(Math.round(at(I.STEP_MS * 4)), Math.round(v * I.STEP_MS * 4));
  });
  test("the procession: conch, drum and scraper lead; three lines, two on a narrow street; a gap between all", () => {
    const Sp = Object.fromEntries(Object.entries(I.ART).map(([n, a]) => [n, { w: (a.frames[0][0].length + 2) * 2 }]));
    const full = I.procession(Sp, 500);
    assert.deepEqual(full.map((m) => m.n), ["conch", "drum", "wiri", "line0", "line1", "line2"]);
    assert.equal(I.procession(Sp, 300).length, 5);
    full.slice(1).forEach((m, i) => assert.ok(m.off - full[i].off >= (m.w + full[i].w) / 2 + 12));
  });
});

describe("sprites", () => {
  test("every body has frames 0 to 5 of one size, and every letter a colour", () => {
    for (const [n, a] of Object.entries(I.ART)) {
      assert.equal(new Set(a.frames.map((f) => `${f.length}x${f[0].length}`)).size, 1, n);
      for (const f of a.frames) for (const ch of f.join("")) assert.ok(ch === "." || ch === "o" || (a.pal || T.PAL)[ch], `${n}: ${ch}`);
    }
    for (const n of ["adult0", "kid0", "line0", "drum", "wiri", "conch"]) assert.ok(I.ART[n].frames.length >= 7, n);
  });
  test("in the heat every body and every line wears dark glasses or sweats, whatever its skin", () => {
    for (const n of I.BODIES) {
      const sh = I.ART[`${n}Shades`];
      if (I.SWEAT.includes(n)) { assert.equal(sh, undefined, `${n}: sweats, so no glasses`); continue; }
      assert.ok(sh, `${n}: glasses`);
      sh.frames.forEach((f, i) => assert.ok(f.join("").includes("k"), `${n}, frame ${i}: the glasses are blank and no sweat comes instead`));
    }
    assert.equal(I.ART.line0Shades.frames[0].join("").split("k").length - 1, 18, "three faces in a line, three glasses");
    const skins = (list) => new Set(list.map((n) => I.ART[n].frames[5].join("").match(/[sxz]/)[0]));
    assert.equal(skins(I.SWEAT).size, 3, "sweat on every skin");
    assert.equal(skins(["adult0", "adult2", "adult4"]).size, 3, "glasses on every skin");
  });
  test("the pennant has one colour in every frame", () => {
    assert.deepEqual([...new Set(I.PENNANT.flat().join("").replace(/\./g, ""))], ["A"]);
    assert.equal(I.PENNANT.length, 5);
  });
  test("the pennant climbs from the foot of the pole to the top", () => {
    const ys = Array.from({ length: I.HOISTS + 1 }, (_, h) => I.penY(h));
    ys.slice(1).forEach((y, i) => assert.ok(y < ys[i]));
  });
  test("the dancers' arms are linked: the middle of the line has no gap", () => {
    for (const f of I.LINE) assert.ok(f.some((r) => /^\.*[^.]{32,}\.*$/.test(r)), "a row unbroken from end to end");
  });
});
