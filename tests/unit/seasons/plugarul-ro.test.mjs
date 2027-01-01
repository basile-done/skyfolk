// Plugarul: Easter Monday (Orthodox) alone, which scene plays in which part of
// the day, the weather's choices, the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "plugarul-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 16, phase: "afternoon", rising: false, ...extra });

describe("Plugarul on the calendar", () => {
  test("Easter Monday 2027 to 2031, that day alone", () => {
    for (const [y, m, d] of [[2027, 5, 3], [2028, 4, 17], [2029, 4, 9], [2030, 4, 29], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("its facts: Transilvania, no lead-up, no afterglow", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Plugarul", "0.3.7", ["Transilvania"], ["romania"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  const CELLS = [["night", true, ["yard"]], ["dawn", true, ["plait"]], ["morning", true, ["search", "deck"]], ["afternoon", false, ["carry", "stream", "to-the-dance"]], ["dusk", false, ["dance"]], ["night", false, ["yard"]]];
  test("the scenes of each part of the day", () => {
    for (const [phase, rising, want] of CELLS) assert.deepEqual(I.sceneOf(ctx({ phase, rising })), want);
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => I.sceneAt(ctx(), n)), ["carry", "stream", "to-the-dance", "stream", "to-the-dance", "stream"]);
    assert.deepEqual([0, 1, 2].map((n) => I.sceneAt(ctx({ phase: "morning" }), n)), ["search", "deck", "deck"]);
  });
  test("the record and the dusk take the bindings off", () => {
    assert.equal(I.planOf(ctx()).dipped, false);
    assert.equal(I.planOf(ctx(), { dipped: true }).later, true);
    assert.equal(I.planOf(ctx({ phase: "dusk" })).dipped, true);
  });
  test("the weather's rows", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).look, p({}).throws, p({}).deep, p({}).sitting], ["plain", 2, 2, false]);
    assert.equal(p({ family: "rain", condition: "rainy" }).look, "rain");
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.sitting, storm.throws, storm.eaves, storm.hurry > 1], [true, 1, true, true]);
    const snow = p({ family: "snow", condition: "snowy", band: "freezing", temperature: -3 });
    assert.deepEqual([snow.look, snow.deep, snow.throws, snow.ice, snow.freezing], ["snow", 1, 1, true, true]);
    assert.equal(p({ condition: "windy" }).look, "wind");
    assert.equal(p({ temperature: 25, band: "warm" }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.deepEqual([p({ phase: "night", rising: false }).wet, p({ phase: "night", rising: true }).wet], [true, false]);
    assert.deepEqual(["night", "dawn", "morning", "afternoon", "dusk"].map((phase) => p({ phase }).walk), ["cat", "girls", "empty", "carried", "home"]);
  });
  test("the stage: the stream, the villagers two bodies from the harrow, no lads on a narrow card", () => {
    for (const w of [300, 360, 480, 700]) {
      const at = I.stageOn(w);
      assert.ok(at.wide && at.folk.length === 3);
      assert.ok(at.folk[0] - at.harrow >= 56 && at.left + at.width < at.folk[0] && at.folk[2] <= w - 12, `${w}`);
    }
    const narrow = I.stageOn(230);
    assert.deepEqual([narrow.wide, narrow.folk.length], [false, 2]);
    assert.ok(narrow.folk[1] <= 218);
  });
});

describe("respect", () => {
  test("no pose of the ploughman has both arms stretched out to the sides", () => {
    // shoulders at columns 11 and 17; a hand at the hip hangs 3 out
    for (const p of I.SETS.plo) {
      const { L = [8, 6], R = [20, 6] } = I.POSES[p];
      assert.ok(!(11 - L[0] >= 4 && R[0] - 17 >= 4), p);
    }
  });
});

describe("the sprites", () => {
  const count = (f, chars) => f.join("").split("").filter((c) => chars.includes(c)).length;
  const frame = (key, pose) => I.ART[key].frames[I.SETS[key.startsWith("plo") ? "plo" : key.split("_")[0]].indexOf(pose)];
  test("the bindings go on and come off one by one, and wet and open have none", () => {
    const green = (s) => count(frame(`plo_plain_${s}`, "stand"), "GFj");
    assert.equal(green("d0"), 0);
    assert.ok(green("d1") < green("d2") && green("d2") < green("d3") && green("d3") < green("d4"));
    assert.equal(green("wet") + green("open"), 0);
  });
  test("two separate eyes under a row of skin, and no umbrella anywhere", () => {
    for (const key of ["plo_plain_d0", "lad_plain", "girl_plain", "woman_rain"]) {
      const f = frame(key, "stand"), y = f.findIndex((r) => r.includes("ksk"));
      assert.ok(y > 0 && f[y - 1].includes("sss"), key);
    }
    assert.ok(!Object.keys(I.ART).some((k) => k.includes("umbrella")));
  });
  test("knee deep in the water, ankle deep in frost", () => {
    const feet = (s) => frame(`plo_plain_${s}`, "stand").findLastIndex((row) => /[^.]/.test(row));
    assert.ok(feet("wetK") < feet("wetA") && feet("wetA") < feet("wet"), "his legs end at the water, higher at the knee");
  });
});
