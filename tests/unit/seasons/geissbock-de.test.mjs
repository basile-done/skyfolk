// Geißbockversteigerung: the Tuesday after Whitsun; which scene plays in which
// time of day, what the date remembers, the weather's choices, the stage on a
// card, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "geissbock-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 16, phase: "dusk", rising: false, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (st) => CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising }), st).scene);

describe("Geißbockversteigerung on the calendar", () => {
  test("2027 to 2031: the Tuesday after Whitsun alone", () => {
    for (const [y, m, d] of [[2027, 5, 18], [2028, 6, 6], [2029, 5, 22], [2030, 6, 11], [2031, 6, 3]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("one day, Rhineland-Palatinate, its other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Rhineland-Palatinate"]);
    assert.deepEqual(S.aka, ["Geißbock", "Pfingstdienstag", "Tributbock"]);
  });
});

describe("the story", () => {
  test("a scene for every time of day; the goat is sold once", () => {
    assert.deepEqual(scenes(), ["setout", "handover", "road", "arrive", "auction", "supper"]);
    assert.deepEqual(scenes({ sold: true }), ["setout", "handover", "road", "arrive", "sold", "supper"]);
  });
  test("the flower: eaten in the afternoon's first sequence; bare at dusk and night, seen or not", () => {
    const bare = (phase, st) => I.plan(ctx({ phase }), st).bare;
    assert.deepEqual([bare("afternoon"), bare("afternoon", { flower: true }), bare("dusk"), bare("night")], [false, true, true, true]);
  });
  test("weather: strokes, quicker in a storm, lying down in rain or heat, a second mouthful when warm, the lantern", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({}).strokes, p({ family: "storm" }).strokes], [12, 6]);
    assert.ok(p({ family: "storm" }).pace > 1);
    assert.equal(p({ family: "rain" }).lies, true);
    assert.deepEqual([p({ temperature: 28, band: "hot" }).lies, p({ temperature: 28, band: "hot" }).tied], [true, true]);
    assert.equal(p({ family: "rain", temperature: 30, band: "hot" }).tied, false);
    assert.deepEqual([p({ temperature: 19 }).mouthfuls, p({ temperature: 20 }).mouthfuls, p({ temperature: 28 }).mouthfuls], [1, 2, 1]);
    assert.equal(p({ band: "freezing", temperature: -2 }).frost, true);
    assert.equal(p({ family: "fog" }).lantern, true);
    assert.equal(p({ phase: "night", rising: true }).lantern, true);
    assert.equal(p({ condition: "windy" }).wind, true);
  });
  test("the stage: two flights and four below from 240 px, one and two from 170 px, none below", () => {
    assert.equal(I.stageOn(169), null);
    assert.deepEqual([I.stageOn(170).flights, I.stageOn(239).crowd], [1, 2]);
    assert.deepEqual([I.stageOn(240).flights, I.stageOn(358).crowd], [2, 4]);
    for (const w of [170, 200, 240, 358, 600]) assert.ok(I.stageOn(w).width <= w, `${w}`);
  });
  test("the steps rise to a landing at head height", () => {
    const at = I.stageOn(358), top = at.x0 + 88;
    assert.deepEqual([0, 4, 12, 20, 40, 60].map((d) => I.stepUp(at, top + d)), [40, 32, 24, 16, 8, 0]);
  });
  test("the hammer's head comes down onto the railing's top edge", () => {
    const hand = I.ART.pointArm.frames[0], edge = I.ART.auc.frames[4].length - I.ART.rail.frames[0].length;
    const rows = hand.map((r, y) => (/q/.test(r.slice(0, 3)) ? y : -1)).filter((y) => y >= 0);
    assert.equal(Math.max(...rows), edge);
  });
  test("sprites: a goat frame for every collar point; no umbrella in the show's art", () => {
    assert.equal(I.COLLAR.length, I.GOAT_POSES.length);
    assert.equal(I.ART.goat.frames.length, I.GOAT_POSES.length);
    assert.ok(Object.keys(I.ART).every((n) => !/umbrella/i.test(n)));
  });
});
