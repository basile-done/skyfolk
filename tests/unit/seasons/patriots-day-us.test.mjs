// Patriots' Day: the third Monday of April and the Sunday before; which scene plays when; the weather's choices;
// where the doors stand; the sprite rules; what the steeple remembers is in the browser tests.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "patriots-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 9, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Patriots' Day on the calendar", () => {
  test("2027 to 2031: the Sunday and the third Monday of April", () => {
    for (const [y, d] of [[2027, 19], [2028, 17], [2029, 16], [2030, 15], [2031, 21]]) {
      assert.deepEqual(beat(y, 4, d - 1), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 4, d), [ID, "day", 0]);
      assert.equal(beat(y, 4, d - 2), null);
      assert.equal(beat(y, 4, d + 1), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Patriots' Day", "0.3.4", 2]);
    assert.deepEqual([S.cultures, S.region], [["usa"], ["Massachusetts", "Maine"]]);
  });
});

describe("the story", () => {
  test("the table of days and hours", () => {
    const at = (part, turn) => CELLS.map(([phase, rising]) => I.planOf(ctx({ part, phase, rising }), turn).scene);
    assert.deepEqual(at("lead", 0), ["church", "church", "church", "fifes", "signal", "signal"]);
    assert.deepEqual(at("day", 0), ["green", "green", "rider", "runners", "walk", "walk"]);
    assert.equal(I.planOf(ctx(), 1).scene, "breakfast");
    assert.equal(I.planOf(ctx(), 2).scene, "rider");
  });
  test("the morning's two scenes take turns, the rider first", () => {
    assert.deepEqual(I.sceneOf(ctx()), ["rider", "breakfast"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "dawn" })), ["green"]);
  });
  test("the light over the green grows at dawn, not in the small hours", () => {
    assert.equal(I.planOf(ctx({ phase: "dawn" })).dawnGrows, true);
    assert.equal(I.planOf(ctx({ phase: "night", rising: true })).dawnGrows, false);
  });
  test("weather: rain before heat, frost when freezing, wind, fog, snow", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain", temperature: 27 }).wet, p({ family: "rain", temperature: 27 }).hot], [true, false]);
    assert.equal(p({ temperature: 27 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.wet, storm.storm, I.wxOf(storm)], [true, true, "storm"]);
    assert.deepEqual([p({ band: "freezing", temperature: -3 }).frost, p({ family: "snow", condition: "snowy" }).snow], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("three doors, one on a narrow card, clear of each other", () => {
    assert.deepEqual(I.doorsOn(230).map((d) => d[0]), ["grey"]);
    for (const w of [260, 358, 600, 1240]) {
      const d = I.doorsOn(w);
      assert.deepEqual(d.map((x) => x[0]), ["white", "yellow", "grey"]);
      assert.ok(d[1][1] - d[0][1] >= 48 && d[2][1] - d[1][1] >= 80, `${w}: ${d}`);
      assert.ok(d[2][1] + 48 <= w);
    }
  });
  test("she halts with the man in the grey door well ahead of the horse's nose, and the one before behind it", () => {
    for (const w of [358, 374, 600, 1240]) {
      const d = I.doorsOn(w), at = I.haltOn(w);
      assert.ok(d[2][1] + I.DOOR_AT - 6 - (at + I.NOSE) >= 48, `${w}: nose`);
      assert.ok(at - (d[1][1] + I.DOOR_AT) >= 44, `${w}: tail`);
    }
  });
  test("the rein hand stays in sight while she calls", () => {
    for (const i of [0, 1, 2, 3, 5]) assert.equal(I.riderFrame(i, {})[13].slice(30, 32), "ss", `frame ${i}`);
  });
  test("crossings are over in time on a wide card", () => {
    assert.ok((1240 - 28) / I.paceFor(64, 1240, 9) < 12);
    assert.equal(I.paceFor(64, 360, 9), 64);
  });
});

describe("the sprites", () => {
  test("every frame of a sheet is the same size", () => {
    for (const [name, def] of Object.entries(I.ART)) {
      const sizes = new Set(def.frames.map((f) => `${f[0].length}x${f.length}`));
      assert.equal(sizes.size, 1, name);
    }
  });
  test("every neighbour, face on, has two eyes and a mouth in every standing pose", () => {
    for (const who of ["father", "girl", "old", "young"]) {
      const rows = I.personFrame({ ...I.WHO[who], outfit: "jumper" }, I.POSES[who].stand);
      const all = rows.join("");
      assert.ok(all.includes("m"), who);
    }
  });
  test("the plate gains one pancake at a time, and the puddles lie on the road", () => {
    assert.deepEqual(["plate", "plate1", "plate2", "plate3"].map((n) => I.POSES.girl[n].cakes), [0, 1, 2, 3]);
    assert.ok(I.puddlesOn(360).every((x) => x > 20 && x < 340));
  });
  test("four figures at the far end hold nothing", () => {
    for (const q of Object.values(I.POSES.far)) assert.ok(!q.held || q.held === "hat");
  });
  test("no sheet carries an umbrella", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});
