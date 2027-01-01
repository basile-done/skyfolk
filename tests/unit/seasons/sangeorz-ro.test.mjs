// Sângeorz: 23 April only; which scene plays at which time of day and after
// what the date has seen; what is dressed; where the household stands; the
// sprite rules (arms, hands, no umbrella place, the branches).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "sangeorz-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 15, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]].map(([phase, rising]) => ({ phase, rising }));

describe("Sângeorz on the calendar", () => {
  test("2027 to 2031: 23 April alone, Holy Week in 2030 too", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 22), null);
      assert.deepEqual(beat(y, 4, 23), [ID, "day", 0]);
      assert.equal(beat(y, 4, 24), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka], ["Sângeorz", "0.3.7", ["nationwide"], ["romania"], ["Sfântul Gheorghe", "Sân-George"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(CELLS.map((c) => I.sceneOf(ctx(c))), [["still"], ["cut"], ["gate", "house"], ["nettle", "awake"], ["stable"], ["still"]]);
  });
  test("morning: the gate first, then the house; afternoon: in turn", () => {
    assert.equal(I.planOf(ctx(), {}).scene, "gate");
    assert.equal(I.planOf(ctx(), { gate: true }).scene, "house");
    const pm = (turn) => I.planOf(ctx({ phase: "afternoon", rising: false }), { turn }).scene;
    assert.deepEqual([0, 1, 2, 3].map(pm), ["nettle", "awake", "nettle", "awake"]);
  });
  test("what is dressed, by the part of the day and the record", () => {
    const d = (c, st) => Object.values(I.dressedOf(ctx(CELLS[c]), st));
    assert.deepEqual(d(0), [0, 0, 0, 0, 0]);
    assert.deepEqual(d(1), [0, 0, 0, 0, 0]);
    assert.deepEqual(d(2, {}), [0, 0, 0, 0, 0]);
    assert.deepEqual(d(2, { gate: true }), [2, 0, 0, 0, 0]);
    assert.deepEqual(d(2, { gate: true, house: 1 }), [2, 1, 1, 0, 0]);
    assert.deepEqual(d(2, { gate: true, house: 2 }), [2, 1, 1, 1, 0]);
    assert.deepEqual(d(3), [2, 1, 1, 1, 0]);
    assert.deepEqual(d(4), [2, 1, 1, 1, 0]);
    assert.deepEqual(d(5), [2, 1, 1, 1, 1]);
  });
  test("weather, warmth and the walk along the bottom", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ temperature: 25 }).hot, p({ temperature: 24 }).hot], [true, false]);
    assert.equal(p({ band: "freezing", temperature: -9 }).frost, true);
    assert.deepEqual([p({ family: "rain" }).wet, p({ family: "exceptional" }).storm, p({}).dry, p({ family: "cloudy" }).dry], [true, true, true, false]);
    assert.deepEqual(CELLS.map((c) => p(c).walk), ["dog", "alone", "chase", "chase", "alone", "dog"]);
  });
  test("the household over the cards", () => {
    assert.deepEqual(I.layoutOf([366, 366, 366]), { gate: 0, house: 1, stable: 2, single: false });
    assert.deepEqual(I.layoutOf([240]), { gate: 0, house: null, stable: null, single: true });
    assert.deepEqual(I.layoutOf([150, 180]), { gate: null, house: null, stable: null, single: false });
    assert.equal(I.layoutOf([366, 366]).stable, 1);
  });
});

describe("the nettle", () => {
  // the height of the tip over the ground, in art rows (the ground is row 27 of a figure)
  const tipRow = (pose) => I.handsOf(pose).n[1] + (I.NETTLE_TIP[1] - I.ITEM.nettle[2]);
  test("its tip touches at chest height, on an outstretched hand held away from the body", () => {
    for (const [stalk, lad, hand] of [["toe", "offer", "f"], ["hold", "give", "n"]]) {
      const [x, y] = I.handsOf(lad)[hand];
      assert.ok(tipRow(stalk) >= 12 && tipRow(stalk) <= 15, `${stalk}: row ${tipRow(stalk)}`);
      assert.ok(Math.abs(tipRow(stalk) - y) <= 1, `${stalk} on ${lad}: ${tipRow(stalk)} / ${y}`);
      assert.ok(hand === "f" ? x + 1 <= 2 : x >= 14, `${lad}: the hand is clear of the body, ${x}`);
    }
  });
  test("every pose that carries it or shakes the hand stays above the waist", () => {
    for (const pose of ["toe", "stalk", "hold", "chase"]) assert.ok(tipRow(pose) <= 15, `${pose}: ${tipRow(pose)}`);
    for (const [pose, hand] of [["offer", "f"], ["shakeA", "f"], ["shakeB", "f"], ["give", "n"], ["shakeNA", "n"], ["shakeNB", "n"]]) {
      assert.ok(I.handsOf(pose)[hand][1] <= 15, pose);
    }
  });
});

describe("the sprites", () => {
  test("no arm is longer than its owner, and the hands at rest are two", () => {
    for (const [name, [near, far]] of Object.entries(I.ARM)) {
      for (const [shoulder, [e, h]] of [[[10, 13], near], [[6, 13], far]]) {
        const len = Math.hypot(e[0] - shoulder[0], e[1] - shoulder[1]) + Math.hypot(h[0] - e[0], h[1] - e[1]);
        assert.ok(len <= 14, `${name}: ${len}`);
      }
    }
    const h = I.handsOf("down");
    assert.ok(h.n[0] - h.f[0] >= 4);
  });
  test("shut eyes are soft brown lines, no dark band under a raised head", () => {
    for (const who of ["man", "girl", "lad", "granny"]) {
      I.POSES.forEach(([name, o], i) => {
        const f = I.ART[who].frames[i * 4];
        if (o.eyes === "shut") assert.ok(f.some((r) => r.includes("BB")), `${who} ${name}`);
        if (o.dy < 0 && !o.sit) { // the row under the chin, in the outlined frame
          const x = (o.dx || 0) + 8;
          assert.equal(f[11][x], "s", `${who} ${name}`);
        }
      });
    }
  });
  test("every pose has its four frames, of one size", () => {
    for (const who of ["man", "girl", "lad", "granny"]) {
      for (const k of [who, `${who}Wet`]) assert.equal(I.ART[k].frames.length, I.POSES.length * 4, k);
    }
  });
});
