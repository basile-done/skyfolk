// Vodeni ponedeljak: the dates, which scene plays when, the layout and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "vodeni-ponedeljak-rs";
const S = T.season(ID), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (e = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, temperature: 11, ...e });

describe("the calendar", () => {
  test("Western Easter Monday, 2027 to 2031, and nothing around it", () => {
    for (const [y, m, d] of [[2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Vodeni ponedeljak");
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Bunjevac and Croat communities"]);
    assert.deepEqual(S.aka, ["Водени понедељак", "Vodeni ponedjeljak", "Polivači"]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(I.sceneOf(ctx({ phase: "night", rising: true })), ["well"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dawn" })), ["cloth"]);
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), n).scene), ["arrive", "sprinkle", "horse", "sprinkle", "horse"]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx({ phase: "afternoon" }), n).scene), ["buckets", "dance", "buckets"]);
    assert.equal(I.planOf(ctx({ phase: "dusk", lastPhase: "night" }), 1).scene, "home");
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx({ phase: "dusk", lastPhase: "dusk" }), n).scene), ["home", "turnabout", "quiet"]);
    assert.deepEqual([0, 1, 2].map((n) => I.planOf(ctx({ phase: "night", rising: false }), n).scene), ["turnabout", "quiet", "quiet"]);
  });
  test("the weather", () => {
    assert.equal(I.planOf(ctx({ family: "rain" })).coat, true);
    assert.equal(I.planOf(ctx({ family: "snow" })).coat, true);
    assert.equal(I.planOf(ctx({ temperature: 25 })).hot, true);
    assert.equal(I.planOf(ctx({ temperature: 24 })).hot, false);
    assert.equal(I.planOf(ctx({ condition: "windy" })).wind, true);
    assert.equal(I.variantOf({ coat: true }, "girl", { down: true }), "D");
    assert.equal(I.variantOf({ coat: true }, "girl"), "U");
    assert.equal(I.variantOf({ hot: true }, "boy", { tulip: true }), "OT");
  });
  test("the yard: nothing of it below 180 px, no door below 300 px, the parts from gate to house", () => {
    assert.equal(I.stageOn(170), null);
    assert.equal(I.stageOn(220).door, null);
    for (const w of [300, 360, 400, 560, 800]) {
      const a = I.stageOn(w);
      assert.ok(a.well < a.him && a.him < a.her && a.her <= a.table + 10 && a.door <= w - 24, `${w}`);
    }
  });
});

describe("what stands in the yard", () => {
  const P = (more) => ({ snow: false, wet: false, lamp: false, storm: false, wind: false, freezing: false, ...more });
  test("one cloth only: the table is bare while she folds it", () => {
    assert.equal(I.yardFor("turnabout", P()).cloth, false);
    assert.equal(I.yardFor("sprinkle", P()).cloth, true);
  });
  test("ice in the bucket in frost, and the cloth moves in any wind", () => {
    assert.equal(I.yardFor("sprinkle", P({ freezing: true })).ice, true);
    assert.equal(I.yardFor("sprinkle", P()).ice, false);
    assert.ok(I.yardFor("sprinkle", P({ wind: true })).beat);
    assert.equal(I.yardFor("sprinkle", P()).beat, 0);
  });
  test("the tilted bucket is held by its rim, and the empty jug has no water in it", () => {
    const show = I.CAST.old.poses.all.show, [, bx] = show.items[0];
    assert.ok(show.f[0] >= bx + 7, "the hand is right of the egg");
    assert.ok(I.ART.jug.frames[0].every((r) => !r.includes("g")));
  });
  test("the egg and the orange are in her hands on the way to the hat", () => {
    const names = I.CAST.girl.poses.all.bring0.items.map(([n]) => n);
    assert.deepEqual(names.sort(), ["eggB", "orange"]);
    assert.deepEqual(I.CAST.boy.poses.all.hatEO.items.map(([n]) => n), ["eggB", "orange", "hat"]);
  });
});

describe("the sprites", () => {
  test("every sheet: frames of one size, every pose of every figure", () => {
    for (const [k, d] of Object.entries(S.art)) {
      const f = d.frames;
      assert.ok(f.every((x) => x.length === f[0].length && x.every((r) => r.length === f[0][0].length)), k);
    }
    for (const [who, c] of Object.entries(I.CAST)) for (const v of c.v) assert.equal(S.art[`${who}${v}_`].frames.length, c.poses.names.length);
  });
});
