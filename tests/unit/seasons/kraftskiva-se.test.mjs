// Kräftskiva: the first Wednesday of August; which scene plays when; the
// heap's steps; the weather's choices; the stage on a card; sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "kraftskiva-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "dusk", rising: false, lastPhase: "night", ...extra });

describe("Kräftskiva on the calendar", () => {
  test("the first Wednesday of August, 2027 to 2031, that day alone", () => {
    for (const [y, d] of [[2027, 4], [2028, 2], [2029, 1], [2030, 7], [2031, 6]]) {
      assert.deepEqual(beat(y, 8, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 8, d - 1) || null, null);
      assert.equal(beat(y, 8, d + 1), null);
    }
  });
  test("nationwide in Sweden, with its other name", () => {
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scene of each time of day; no dusk: lay and party in turn in the last light; the night ends on clear", () => {
    const of = (o) => I.sceneOf(ctx(o));
    assert.deepEqual(of({ phase: "night", rising: true }), ["quiet"]);
    assert.deepEqual(of({ phase: "dawn", rising: true }), ["dill"]);
    assert.deepEqual(of({ phase: "morning", rising: true }), ["dill"]);
    assert.deepEqual(of({ phase: "afternoon" }), ["lay"]);
    assert.deepEqual(of({ phase: "dusk" }), ["party"]);
    const last = ctx({ phase: "afternoon", lastPhase: "afternoon" });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.sceneAt(last, n)), ["lay", "party", "lay", "party"]);
    const night = ctx({ phase: "night" });
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => I.sceneAt(night, n)), ["party", "party", "party", "clear", "clear", "clear"]);
  });
  test("the heap: full at dusk, half at the start of the night, a step lower each party, never to nothing", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => I.heapAt(ctx(), n)), [4, 3, 2, 1, 0, 0]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.heapAt(ctx({ phase: "night" }), n)), [2, 1, 0, 0]);
    assert.equal(I.heapAt(ctx({ phase: "afternoon" }), 0), 4);
  });
  test("weather: the canopy, the hand on the hat, coats, mittens, heat from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).canopy, p({}).storm, p({}).outfit], [false, false, "plain"]);
    assert.equal(p({ family: "rain", condition: "rainy" }).canopy, true);
    assert.equal(p({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).canopy, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).outfit, "coat");
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "rain", condition: "rainy" }).wind, false);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.deepEqual([p({ band: "freezing", temperature: -2 }).outfit, p({ band: "freezing", temperature: -2 }).breath], ["mitt", true]);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
  });
  test("the stage: a short table and no cook on 200 to 280 px, none below", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 230, 279]) assert.deepEqual(Object.keys(I.stageOn(w).at), ["exact", "new", "happy"]);
    for (const w of [280, 358, 900]) assert.deepEqual(Object.keys(I.stageOn(w).at), ["cook", "exact", "new", "happy"]);
    assert.ok(I.stageOn(230).half < I.stageOn(280).half);
    for (const w of [230, 358]) { const at = I.stageOn(w), xs = Object.values(at.at).sort((a, b) => a - b); for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 30, `${xs}`); }
  });
  test("sprites: one size per sheet; a hat for every pose; no lantern, no umbrella", () => {
    for (const [name, { frames }] of Object.entries(I.ART)) for (const f of frames) assert.deepEqual([f.length, f[0].length], [frames[0].length, frames[0][0].length], name);
    assert.equal(I.ART.hat.frames.length, I.NAMES.length);
    assert.equal(I.ART["new-plain"].frames.length, I.NAMES.length);
    assert.ok(Object.keys(I.ART).every((n) => !/lantern|umbrella/i.test(n)));
    assert.equal(I.DISH_FRAMES.length, I.ART.dish.frames.length);
  });
  test("the hat: a point one pixel wide, straight sides, a dark edge, no brim", () => {
    assert.equal(I.CONE[0], 0);
    for (let i = 1; i < I.CONE.length; i++) assert.ok(I.CONE[i] - I.CONE[i - 1] >= 0 && I.CONE[i] - I.CONE[i - 1] <= 1);
    const rows = I.ART.hat.frames[I.F.stand].map((r) => [...r].join("")).filter((r) => /[^.]/.test(r));
    assert.equal(rows[0].replace(/\./g, ""), "k");
    assert.equal(rows[1].replace(/\./g, ""), "kPk");
    assert.ok(rows.every((r) => r.replace(/\./g, "").length <= 11));
  });
  test("the claws on the rim: four apart from each other, large to small, on the plate", () => {
    const frame = I.ART.plate.frames[7], above = frame.slice(0, 9), w = frame[0].length;
    const used = Array.from({ length: w }, (_, x) => above.some((r) => r[x] !== "."));
    const groups = [];
    for (let x = 0; x < w; x++) if (used[x]) { if (!used[x - 1]) groups.push([x, x]); else groups.at(-1)[1] = x; }
    assert.equal(groups.length, 4);
    const tall = groups.map(([a, b]) => above.filter((r) => /[^.]/.test(r.slice(a, b + 1))).length);
    for (let i = 1; i < 4; i++) assert.ok(tall[i] < tall[i - 1], `${tall}`);
    assert.ok(groups[0][0] > 0 && groups[3][1] < w - 1 && frame[9][groups[0][0]] !== "." && frame[9][groups[3][1]] !== ".");
  });
  test("the happy one's resting face is a laugh with teeth", () => {
    const rows = I.ksFigure(I.FOLK.happy, I.POSES.stand, {});
    assert.ok(rows.some((r) => [...r].join("").includes("nnnn")), "a row of teeth");
  });
});
