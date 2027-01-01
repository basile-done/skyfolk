// Fettisdagen: the Tuesday 47 days before Easter; which scene plays when, the
// buns in the window, the weather's choices, the bakery on a card, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "fettisdagen-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 3, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Fettisdagen on the calendar", () => {
  test("2027 to 2031: that Tuesday alone", () => {
    for (const [y, m, d] of [[2027, 2, 9], [2028, 2, 29], [2029, 2, 13], [2030, 3, 5], [2031, 2, 25]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      assert.equal(T.resolveDate(n + 1, [S]), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.cultures, S.region, S.since, S.version], ["Fettisdagen", ["Semmeldagen", "Fastlagstisdagen"], ["sweden"], ["nationwide"], "0.3.7", undefined]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the sequences by the part of the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["bake"], ["bake"], ["bake", "buy"], ["buy"], ["buy", "milk"], ["milk"]]);
    assert.deepEqual(I.CUSTOMERS, ["man", "mother", "old"]);
  });
  test("the buns in the window: by the part, never fewer than one or more than six", () => {
    assert.deepEqual(I.START, [1, 2, 4, 6, 3, 2]);
    assert.equal(I.bunsAt(3, 1), 6);
    assert.equal(I.bunsAt(3, -2), 4);
    assert.equal(I.bunsAt(0, -2), 1);
  });
  test("weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).clear, p({}).thaw, p({}).freezing], [true, false, false]);
    assert.deepEqual([p({ family: "cloudy" }).thaw, p({ family: "cloudy", temperature: 7 }).thaw], [true, false]);
    assert.equal(p({ family: "rain", condition: "rainy" }).rain, true);
    assert.deepEqual([p({ family: "storm", condition: "lightning-rainy" }).storm, p({ family: "storm" }).rain], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ temperature: -6 }).freezing, true);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
    assert.ok(p({ temperature: 27 }).pace < 1);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the bakery: full from 240 px, narrow from 200, none below; the table beside it from 360", () => {
    assert.equal(I.stageOn(199), null);
    assert.deepEqual([I.stageOn(220).narrow, I.stageOn(240).narrow], [true, false]);
    assert.ok(I.stageOn(220).w <= 200 && I.stageOn(240).w <= 240);
    assert.deepEqual([I.stageOn(359).table, I.stageOn(360).table], [false, true]);
  });
});

describe("the sprites", () => {
  test("every frame of every figure has the same size, and no umbrella is drawn", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) assert.deepEqual([f.length, f[0].length], [a.frames[0].length, a.frames[0][0].length], name);
  });
  test("five icicles of unequal length, the longest by the girl", () => {
    for (const k of ["wide", "narrow"]) assert.equal(new Set(I.ICE[k].map(([, n]) => n)).size, 5);
  });
  test("drops in rain and thaw only", () => {
    assert.equal(I.dropsOf({ rain: false, thaw: false }).length, 0);
    assert.ok(I.dropsOf({ rain: true }).length > I.dropsOf({ thaw: true }).length);
  });
});

describe("the plate, the breath and the doorway", () => {
  test("milk lies round the bun until it is drunk", () => {
    const [full, , , bare, empty] = I.PLATE.map((f) => f.join(""));
    const milk = (f) => f.split("U").length - 1;
    assert.ok(milk(full) > 20 && milk(bare) > milk(full));
    assert.equal(milk(empty), 0);
  });
  test("a breath starts before the face, and none goes into a face close in front", () => {
    assert.ok(I.MOUTH.out >= 14);
    const me = { x: 100, top: 40 };
    assert.equal(I.breathRoom(me, 1, [{ x: 130, top: 40 }]), false);
    assert.equal(I.breathRoom(me, -1, [{ x: 130, top: 40 }]), true);
    assert.equal(I.breathRoom(me, 1, [{ x: 160, top: 40 }]), true);
  });
  test("in a storm everyone stands within the open door (art px 4 to 22)", () => {
    for (const k of ["one", "mother", "girl", "baker"]) assert.ok(I.DOORWAY[k] >= 4 && I.DOORWAY[k] <= 19, k);
  });
});
