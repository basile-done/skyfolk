// Malanca's dates, the scenes of each part of the day, their turns, what the
// date leaves on the thresholds, the weather's looks and the sprite rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const S = T.season("melanca-ro"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (day, phase, o = {}) => ({ part: "day", dayIndex: day, phase, rising: phase === "night" ? false : null, family: "clear", condition: "sunny", band: "cold", temperature: 2, ...o });
const small = { rising: true };

test("13 and 14 January 2027-2031, nothing before or after", () => {
  for (const y of [2027, 2028, 2029, 2030, 2031]) {
    assert.deepEqual(beat(y, 1, 13), ["melanca-ro", "day", 0]);
    assert.deepEqual(beat(y, 1, 14), ["melanca-ro", "day", 1]);
    assert.equal(beat(y, 1, 12), null);
    assert.equal(beat(y, 1, 15), null);
  }
});

test("the scenario's table of scenes", () => {
  const row = (d) => [ctx(d, "night", small), ctx(d, "dawn"), ctx(d, "morning"), ctx(d, "afternoon"), ctx(d, "dusk"), ctx(d, "night")].map(I.sceneOf);
  assert.deepEqual(row(0), [["yard"], ["bake"], ["bake"], ["pockets"], ["wishes"], ["wishes", "pie"]]);
  assert.deepEqual(row(1), [["first-sower"], ["first-sower"], ["sow"], ["sow", "gather"], ["hens"], ["yard"]]);
  assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(ctx(1, "afternoon"), n)), ["sow", "gather", "sow", "gather"]);
});

test("the walk at the bottom edge by day and part of the day", () => {
  const row = (d) => [ctx(d, "night", small), ctx(d, "dawn"), ctx(d, "morning"), ctx(d, "afternoon"), ctx(d, "dusk"), ctx(d, "night")].map(I.roadOf);
  assert.deepEqual(row(0), ["hens", "woman", "woman", "woman", "children", "children"]);
  assert.deepEqual(row(1), ["sower", "sower", "sower", "sower", "hens", "hens"]);
});

test("the doors take turns; what lies on them and on the sill", () => {
  assert.deepEqual([0, 1, 2].map((sows) => I.doorOf({ sows })), [0, 1, 0]);
  assert.deepEqual(I.leftOf(ctx(1, "morning"), {}), { grain: [0, 0], tied: false });
  assert.deepEqual(I.leftOf(ctx(1, "morning"), { g0: true }).grain, [6, 0]);
  assert.deepEqual(I.leftOf(ctx(1, "afternoon"), {}).grain, [0, 6]);
  assert.equal(I.leftOf(ctx(1, "afternoon"), { tied: true }).tied, true);
  assert.deepEqual(I.leftOf(ctx(1, "dusk"), {}), { grain: [6, 6], tied: true });
  assert.deepEqual(I.leftOf(ctx(1, "night"), {}), { grain: [4, 4], tied: true });
  assert.deepEqual(I.leftOf(ctx(0, "night"), {}), { grain: [0, 0], tied: false });
});

test("weather: what is worn", () => {
  const L = (o) => I.looksOf(ctx(1, "morning", o));
  assert.equal(L({}).wear, "cold");
  assert.equal(L({ temperature: 8 }).wear, "open");
  assert.equal(L({ temperature: 25 }).wear, "hot");
  assert.equal(L({ temperature: 24 }).wear, "open");
  assert.equal(L({ family: "snow" }).wear, "snow");
  assert.equal(L({ family: "rain" }).wear, "hood");
  assert.equal(L({ family: "storm" }).wear, "hood");
  assert.equal(L({ family: "exceptional" }).storm, true);
  assert.equal(L({ condition: "windy", family: "cloudy" }).wind, true);
  assert.equal(L({ band: "freezing" }).frost, true);
});

test("widths: the sowing has a narrow form", () => {
  assert.deepEqual(I.need.sow, [220, 170]);
});

test("every sheet's frames are one size; no umbrella, no mask", () => {
  for (const [name, a] of Object.entries(S.art)) for (const f of a.frames) {
    assert.equal(f.length, a.frames[0].length, name);
    assert.ok(f.every((r) => r.length === a.frames[0][0].length), name);
  }
  const src = readFileSync(new URL("../../../src/seasons/melanca-ro.js", import.meta.url), "utf8");
  assert.ok(!/umbrella:|\.umbrella\b/.test(src));
  assert.ok(!Object.keys(S.art).some((k) => /mask|bride|sabre|flag/.test(k)));
});

test("a grain is one pixel; a hooded old man and small boy hold no cap", () => {
  for (const n of ["grain", "grain2"]) assert.equal(S.art[n].frames[0].join("").replaceAll(".", "").length, 1);
  for (const who of ["old", "small"]) {
    const cap = who === "old" ? "F" : "l", pose = S.art[`${who}_hood`].frames[I.poses.capHold];
    assert.ok(!pose.some((r) => r.includes(cap)), who);
  }
});
