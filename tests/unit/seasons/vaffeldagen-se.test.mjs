// Våffeldagen (Sweden, 25 March, the day only): the date, which sequence
// plays when, what the weather does, the kitchen's layouts and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("vaffeldagen-se");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 6, phase: "afternoon", rising: false, ...o });

describe("Våffeldagen on the calendar", () => {
  test("25 March 2027–2031, whatever the weekday; nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 3, 25), ["vaffeldagen-se", "day", 0], `${y}`);
      assert.equal(beat(y, 3, 24), null);
      assert.equal(beat(y, 3, 26), null);
    }
  });
  test("the card's facts", () => {
    assert.equal(S.name, "Våffeldagen");
    assert.deepEqual(S.aka, ["Vårfrudagen"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.7");
  });
});

describe("what plays when", () => {
  const seq = (o, n = 4) => Array.from({ length: n }, (_, i) => I.pickScene(ctx(o), i));
  test("each part of the day", () => {
    assert.deepEqual(seq({ phase: "night", rising: true }), ["sneak", "sneak", "sneak", "sneak"]);
    assert.deepEqual(seq({ phase: "dawn" }), ["batter", "batter", "batter", "batter"]);
    assert.deepEqual(seq({ phase: "morning" }), ["batter", "bake", "bake", "bake"]);
    assert.deepEqual(seq({ phase: "afternoon" }), ["bake", "eat", "bake", "eat"]);
    assert.deepEqual(seq({ phase: "dusk" }), ["eat", "eat", "eat", "eat"]);
    assert.deepEqual(seq({ phase: "night" }), ["eat", "sneak", "sneak", "sneak"]);
  });
  test("the stack each part starts with", () => {
    assert.deepEqual(I.START, { small: 1, dawn: 0, morning: 0, afternoon: 3, dusk: 5, night: 2 });
  });
});

describe("the weather", () => {
  test("the window's roof", () => {
    const roof = (o) => I.planOf(ctx(o)).roof;
    assert.equal(roof({ family: "snow" }), "snow");
    assert.equal(roof({ family: "rain" }), "wet");
    assert.equal(roof({ family: "storm" }), "wet");
    assert.equal(roof({ family: "fog" }), "fog");
    assert.equal(roof({}), "dry");
  });
  test("branch, weathercock, frost, thick socks, the open window", () => {
    assert.equal(I.planOf(ctx({ family: "storm", condition: "lightning-rainy" })).branch, true);
    assert.equal(I.planOf(ctx({ condition: "windy", family: "cloudy" })).turning, true);
    const cold = I.planOf(ctx({ band: "freezing", temperature: -5 }));
    assert.deepEqual([cold.frost, cold.socks, cold.open], [true, true, false]);
    assert.equal(I.planOf(ctx({ temperature: 25, band: "warm" })).open, true);
    assert.equal(I.planOf(ctx({ temperature: 24, band: "warm" })).open, false);
    assert.equal(I.planOf(ctx({ temperature: 27, family: "rain" })).open, false);
  });
});

describe("the kitchen", () => {
  test("a narrow card has no grandmother and no window; both layouts fit their card", () => {
    assert.equal(I.NARROW.gran, null);
    assert.equal(I.NARROW.win, null);
    assert.ok(I.NARROW.w * 2 <= 200);
    assert.ok(I.WIDE.w * 2 <= 260);
  });
  test("the father has every pose of the grandmother's part (a narrow card)", () => {
    for (const n of ["rest", "lay", "spoon", "spread", "give", "pluck", "pull", "wipe", "toMouth", "nodUp", "nodDown"]) {
      assert.ok(I.NAMES.dad.includes(n), n);
      assert.ok(I.NAMES.gran.includes(n), n);
    }
  });
  test("every pose's arms are about one length, hands inside the frame", () => {
    for (const kind of ["dad", "gran", "boy"]) for (const [name, pose] of Object.entries(I.POSES[kind])) {
      const [w, h] = I.SIZE[kind];
      for (const [x, y] of I.armsOf(kind, pose)) assert.ok(x >= 0 && x <= w - 2 && y >= 0 && y <= h - 2, `${kind} ${name}`);
    }
  });
  test("a walking step keeps the hands where they were, one foot lifted", () => {
    for (const [kind, n] of [["dad", "rest"], ["dad", "lay"], ["dad", "spread"], ["dad", "fork2"], ["gran", "rest"], ["gran", "lay"], ["gran", "spread"]]) {
      for (const step of [1, 2]) assert.deepEqual(I.armsOf(kind, I.POSES[kind][`${n}${step}`]), I.armsOf(kind, I.POSES[kind][n]), `${kind} ${n}${step}`);
      const f = (p) => I.ART[kind].frames[I.NAMES[kind].indexOf(p)];
      assert.notDeepEqual(f(`${n}1`), f(`${n}2`));
    }
  });
  test("the cream on the waffle leans in the heat, the torn waffle lacks a corner, the storm's steam is upright", () => {
    assert.notDeepEqual(I.ART.plate.frames[2], I.ART.plate.frames[4]);
    assert.notDeepEqual(I.ART.plate.frames[3], I.ART.plate.frames[5]);
    assert.notDeepEqual(I.ART.held.frames[2], I.ART.held.frames[6]);
    assert.notDeepEqual(I.ART.steamUp.frames, I.ART.steam.frames);
  });
  test("the father's sheets differ in the heat, the boy's in pyjamas and frost", () => {
    for (const [a, b] of [["dad", "dadHot"], ["gran", "granHot"], ["boy", "boyPj"], ["boy", "boyCold"]]) assert.notDeepEqual(I.ART[a].frames, I.ART[b].frames);
  });
});
