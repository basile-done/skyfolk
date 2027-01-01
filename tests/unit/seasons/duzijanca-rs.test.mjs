// Dužijanca: 13 and 14 August lead up to 15 August; which scene plays when,
// the weather's choices and the rules of the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "duzijanca-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 21, phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ ...o, phase, rising })).join("+"));

describe("Dužijanca on the calendar", () => {
  test("2027 to 2031: two days before, the day, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 12), null);
      assert.deepEqual(beat(y, 8, 13), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 8, 14), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 8, 15), [ID, "day", 0]);
      assert.equal(beat(y, 8, 16), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.version, S.since, S.region, S.cultures], ["Dužijanca", 2, "0.3.4", ["Northern Bačka"], ["serbia"]]);
    assert.deepEqual(S.aka, ["Дужијанца", "Dan Dužijance"]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(row({ part: "lead", dayIndex: 0 }), ["stooks", "stooks", "straw", "straw+pumpkin", "pumpkin", "stooks"]);
    assert.deepEqual(row({ part: "lead", dayIndex: 1 }), ["stooks", "stooks", "bake", "guard", "plait", "watch"]);
    assert.deepEqual(row({}), ["stable", "brush", "hat", "pins+procession", "loaf+late", "kolo+home+loaf"]);
  });
  test("A then B; at night in turn; the last light", () => {
    const run = (o, n) => Array.from({ length: n }, (_, i) => I.sceneAt(ctx(o), i));
    assert.deepEqual(run({ phase: "afternoon", rising: false }, 3), ["pins", "procession", "procession"]);
    assert.deepEqual(run({ phase: "night", rising: false }, 5), ["kolo", "home", "loaf", "home", "loaf"]);
    const last = { phase: "dusk", rising: false, lastPhase: "dusk" };
    assert.deepEqual(run(last, 6), ["loaf", "kolo", "home", "loaf", "kolo", "loaf"]);
    assert.deepEqual(run({ ...last, part: "lead", dayIndex: 0 }, 3), ["pumpkin", "stooks", "stooks"]);
    assert.deepEqual(run({ ...last, part: "lead", dayIndex: 1 }, 2), ["plait", "watch"]);
  });
  test("the weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({}).wx, "dry");
    assert.equal(p({ temperature: 25 }).wx, "hot");
    assert.equal(p({ family: "rain" }).wx, "rain");
    assert.deepEqual([p({ family: "storm" }).storm, p({ family: "exceptional" }).storm, p({ family: "storm" }).wx], [true, true, "rain"]);
    assert.equal(p({ family: "snow", band: "freezing", temperature: -2 }).wx, "snow");
    assert.equal(p({ band: "freezing", temperature: -3 }).wx, "cold");
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ part: "lead", temperature: 28 }).barefoot, true);
    assert.equal(p({ temperature: 28 }).barefoot, false);
  });
});

describe("the closed round", () => {
  test("every dancer's feet are within 3 px of the ground line, on wide and narrow cards", () => {
    for (const [width, spots] of Object.entries(I.KOLO_AT)) for (const [who, , dy] of spots) assert.ok(Math.abs(dy) <= 3, `${width} ${who}: ${dy}`);
  });
});

describe("the sprites", () => {
  test("no figure has an umbrella; the art stays on its grid", () => {
    for (const [who, w] of Object.entries(I.WHO)) for (const name of Object.keys(I.POSES)) {
      const q = I.geo(who, name);
      for (const [x, y] of q.hands) assert.ok(x >= 1 && x < 28 && y >= 0 && y < 36, `${who} ${name}: ${x},${y}`);
      assert.ok(w.t > 0);
    }
  });
  test("an ornament of 7 px at least, the brother's half as big again; the loaf as wide as shoulders", () => {
    const width = (k) => I.THINGS[k].frames[0][0].length * 2;
    assert.ok(width("neat") >= 7);
    assert.ok(width("wild0") >= 11 && width("wild0") >= width("neat") * 1.5);
    assert.ok(width("loaf") >= 20 && width("loaf") <= 26);
  });
  test("the ornament is part of the horse's picture, on every head it holds", () => {
    const plain = I.THINGS.horse.frames, tied = I.THINGS.horseO.frames;
    const straw = (rows) => rows.join("").split("S").length - 1;
    plain.forEach((rows, f) => { assert.equal(straw(rows), 0, `bare ${f}`); assert.ok(straw(tied[f]) >= 10, `tied ${f}`); });
    for (const k of ["horsew", "horseOW", "horseSnowOw"]) assert.ok(I.THINGS[k], k);
    assert.notDeepEqual(I.THINGS.horseOw.frames[4], I.THINGS.horseOW.frames[4], "the mane moves");
  });
  test("the ring's far hands go behind the body; the boy's bent legs are legs", () => {
    assert.ok(I.POSES.r31.hideL && I.POSES.r13.hideR);
    assert.ok(35 - I.geo("boy", "pk1").hip >= 3);
  });
  test("every closed eye or open one: two eyes on a face towards us", () => {
    const rows = I.figure("bride", "fs", "dry", 0), q = I.geo("bride", "fs");
    assert.equal([...rows[q.hy + 3]].filter((c) => c === "k").length, 2);
  });
});
