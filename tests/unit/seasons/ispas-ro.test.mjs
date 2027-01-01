// Ispas: the Thursday 39 days after Orthodox Easter; which scene plays when,
// the weather's choices, the widths and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "ispas-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 20, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Ispas on the calendar", () => {
  test("2027 to 2031: that Thursday alone", () => {
    for (const [y, m, d] of [[2027, 6, 10], [2028, 5, 25], [2029, 5, 17], [2030, 6, 6], [2031, 5, 22]]) {
      assert.equal(beat(y, m, d - 1), null);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Înălțarea Domnului (Ispas)");
    assert.deepEqual(S.aka, ["Ziua Eroilor"]);
    assert.deepEqual([S.since, S.cultures, S.region], ["0.3.7", ["romania"], ["nationwide"]]);
  });
});

describe("the story", () => {
  test("each part of the day's scenes", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["quiet"], ["green"], ["dye", "give"], ["give", "greet"], ["greet"], ["quiet"]]);
  });
  test("the morning keeps the round, the afternoon takes turns", () => {
    const seq = (o) => [0, 1, 2, 3].map((n) => I.planOf(ctx(o), n));
    assert.deepEqual(seq({}), ["dye", "give", "give", "give"]);
    assert.deepEqual(seq({ phase: "afternoon", rising: false }), ["give", "greet", "give", "greet"]);
  });
  test("the house is dressed from the morning on", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.dressed(ctx({ phase, rising }))), [false, false, true, true, true, true]);
  });
  test("six eggs in the morning's round, four with the bread broken in the afternoon's", () => {
    assert.deepEqual(I.roundStart(ctx()), { eggs: 6, gone: 0 });
    assert.deepEqual(I.roundStart(ctx({ phase: "afternoon", rising: false })), { eggs: 4, gone: 2 });
  });
  test("the widths", () => {
    assert.equal(I.formOf("give", 374, ctx()), "house");
    assert.equal(I.formOf("give", 190, ctx()), "narrow");
    assert.equal(I.formOf("dye", 190, ctx()), "narrow");
    assert.equal(I.formOf("green", 190, ctx({ phase: "dawn" })), "walk");
    assert.equal(I.formOf("quiet", 190, ctx({ phase: "night" })), "walk");
    assert.equal(I.formOf("greet", 190, ctx({ phase: "dusk" })), "meet");
    assert.equal(I.formOf("give", 140, ctx()), "walk");
  });
  test("the weather: hoods, heat from 25 degrees, breath in the frost", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(I.sheetOf("kid", w({ family: "rain" })), "kidHood");
    assert.equal(I.sheetOf("gran", w({ family: "storm" }), true), "granHoodApron");
    assert.equal(I.sheetOf("om", w({ family: "rain" })), "om");
    assert.deepEqual([w({ temperature: 24 }).hot, w({ temperature: 25 }).hot], [false, true]);
    assert.equal(w({ family: "snow", temperature: -3 }).breath, true);
    assert.equal(w({ family: "snow", temperature: 2 }).breath, false);
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ family: "exceptional" }).storm, true);
  });
  test("no hand is ever raised on a straight arm", () => {
    for (const who of ["gran", "gpa", "kid", "om", "ow"]) for (const [name] of I.POSES) for (const far of [false, true]) {
      const { sh, elbow, hand } = I.armOf(who, name, far);
      if (hand[1] <= sh[1]) continue;
      const at = `${who} ${name} ${far ? "far" : "near"}`;
      assert.ok(elbow, at);
      const dx = hand[0] - sh[0], dy = hand[1] - sh[1];
      assert.ok(Math.abs(dx * (elbow[1] - sh[1]) - dy * (elbow[0] - sh[0])) / Math.hypot(dx, dy) >= 1.5, `${at}: bent`);
      assert.ok(elbow[1] < sh[1] || hand[1] <= elbow[1], `${at}: the elbow below the shoulder, or the hand coming down from it`);
    }
  });
  test("every figure sheet has every pose, and the basket every count", () => {
    for (const [name, frames] of Object.entries(I.SHEETS)) assert.equal(frames.length, I.POSES.length, name);
    assert.equal(I.BASKET.length, 6 * 7 + 1);
    assert.equal(I.HOUSE.length, 16);
  });
});
