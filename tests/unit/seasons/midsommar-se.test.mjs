// Midsommar (Sweden): the dates, which scene plays when and in what order, the
// pole as the date remembers it, the weather, the room on a card and the
// figures' sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "midsommar-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "afternoon", rising: false, lastPhase: "night", ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const lists = (extra) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising, ...extra })));

describe("Midsommar on the calendar", () => {
  test("the eve is the Friday from 19 June, then Midsummer Day", () => {
    for (const [y, d] of [[2027, 25], [2028, 23], [2029, 22], [2030, 21], [2031, 20]]) {
      assert.equal(beat(y, 6, d - 1), null, `${y}`);
      assert.deepEqual(beat(y, 6, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, d + 1), [ID, "day", 1]);
      assert.equal(beat(y, 6, d + 2), null, `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.name, S.since], ["Midsommar", "0.3.7"]);
    assert.deepEqual(S.aka, ["Midsommarafton", "Midsommardagen"]);
    assert.deepEqual(S.cultures, ["sweden"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the eve by the time of day", () => {
    assert.deepEqual(lists(), [["twigs"], ["twigs"], ["dress", "raise", "dance"], ["table", "dance"], ["dance"], ["flowers"]]);
  });
  test("Midsummer Day: flowers in the small hours, then rest", () => {
    assert.deepEqual(lists({ dayIndex: 1 }), [["flowers"], ["rest"], ["rest"], ["rest"], ["rest"], ["rest"]]);
  });
  test("where the eve has no night, the flowers join its last light", () => {
    assert.deepEqual(lists({ lastPhase: "dusk" })[4], ["dance", "flowers"]);
    assert.deepEqual(lists({ lastPhase: "afternoon" })[3], ["table", "dance", "flowers"]);
  });
  test("A then B, and in turn", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.nthScene(["dress", "raise", "dance"], n)), ["dress", "raise", "dance", "dance", "dance"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.nthScene(["table", "dance"], n)), ["table", "dance", "table", "dance"]);
  });
  test("the pole lies bare before it is dressed, and always stands from the afternoon on", () => {
    const at = (phase, rising, st) => I.planOf(ctx({ phase, rising }), st).pole;
    assert.equal(at("night", true), "bare");
    assert.equal(at("dawn", true), "bare");
    assert.equal(at("morning", true), "bare");
    assert.equal(at("morning", true, { "0-2": 1 }), "daisy");
    assert.equal(at("morning", true, { "0-2": 2, raised: true }), "up");
    for (const p of ["afternoon", "dusk", "night"]) assert.equal(at(p, false), "up", p);
    assert.equal(I.planOf(ctx({ dayIndex: 1, phase: "dawn", rising: true })).pole, "up");
  });
  test("the flag flies on the second day only", () => {
    assert.equal(I.planOf(ctx()).flag, false);
    assert.equal(I.planOf(ctx({ dayIndex: 1 })).flag, true);
  });
  test("coats, mittens, the wind and the handkerchief from 25 degrees", () => {
    const look = (e) => I.planOf(ctx(e)).look;
    assert.equal(look(), "d--");
    assert.equal(look({ family: "rain", condition: "rainy" }), "r--");
    assert.equal(look({ family: "snow", condition: "snowy", band: "freezing" }), "sm-");
    assert.equal(look({ condition: "windy" }), "d-w");
    assert.equal(I.planOf(ctx({ temperature: 24 })).hot, false);
    assert.equal(I.planOf(ctx({ temperature: 25 })).hot, true);
  });
  test("a shorter pole where there is less room, never a cut one", () => {
    assert.equal(I.lengthFor(200, 360), 57);
    assert.equal(I.lengthFor(100, 360), 42);
    assert.equal(I.lengthFor(200, 230), 42);
    assert.equal(I.lengthFor(60, 360), 32);
  });
  test("six in the ring: three before the pole and three behind, a little higher, on the rise of meadow", () => {
    const at = I.RING6.map((_, i) => I.ringAt(1 / 24 + i / 6, 6, 36));
    assert.equal(at.filter((p) => p.back).length, 3);
    for (const p of at) assert.ok(p.back ? p.y >= -10 && p.y <= -7 : p.y > -3);
    assert.equal(new Set(at.map((p) => Math.round(p.x))).size, 6);
    assert.equal(I.RING4.length, 4);
  });
});

describe("the figures", () => {
  test("every pose of every one is the same size, and its hands are on the sheet", () => {
    for (const who of Object.keys(I.PEOPLE)) for (const pose of I.NAMES) {
      const rows = I.figure(who, pose, { coat: "d" });
      assert.deepEqual([rows.length, rows[0].length], [28, 25], `${who} ${pose}`);
      for (const side of [0, 1]) {
        const [x, y] = I.handAt(who, pose, side);
        assert.ok(Number.isInteger(x) && Number.isInteger(y) && x >= 0 && x < 25 && y >= 0 && y < 28, `${who} ${pose} ${side}: ${x},${y}`);
      }
    }
  });
  test("raising the pole, every pair of hands is on the shaft where it is in reach", () => {
    for (const [slant, xs] of [[0, [-68, -48, -28, -8, 10]], [30, [-48, -28, -8, 10]], [60, [-28, -8, 10]]]) for (const x of xs) {
      const arms = I.POSES[`h${slant}_${x}`].arms;
      for (const { abs: [col, row] } of arms) {
        const u = x + 2 * col - 24;
        assert.ok(u <= 2, `${slant} ${x}: the hand is past the foot`);
        const want = slant ? 26 + (slant === 30 ? 0.3125 : 0.94) * Math.min(0, u) : 17;
        assert.ok(Math.abs(row - want) <= 1, `${slant} ${x}: ${col},${row}`);
      }
    }
  });
  test("rain puts a hood on, heat a handkerchief on the grandfather", () => {
    assert.notDeepEqual(I.figure("mother", "ring", { coat: "r" }), I.figure("mother", "ring", { coat: "d" }));
    assert.notDeepEqual(I.figure("grandpaHot", "ring", { coat: "d" }), I.figure("grandpa", "ring", { coat: "d" }));
  });
});
