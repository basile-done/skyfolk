// Focul lui Sumedru: the dates, which sequence plays when, the weather's choices, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "focul-lui-sumedru-ro";
const S = T.season(ID);
const I = S.internals;
const on = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "clear-night", band: "cool", temperature: 9, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const days = (o) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising, ...o })));

describe("Focul lui Sumedru on the calendar", () => {
  test("25 and 26 October, no days before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(on(y, 10, 25), [ID, "day"]);
      assert.deepEqual(on(y, 10, 26), [ID, "day"]);
      assert.equal(on(y, 10, 24), null);
      assert.equal(on(y, 10, 27), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Muntenia", "Oltenia", "Transilvania"]);
  });
});

describe("the story", () => {
  test("the eve", () => {
    assert.deepEqual(days(), [["hill"], ["gather"], ["gather"], ["gather", "baskets-ready"], ["light", "call"], ["gifts", "call", "gifts", "ember"]]);
  });
  test("the day itself", () => {
    assert.deepEqual(days({ dayIndex: 1 }), [["ember"], ["ash"], ["down"], ["down", "home"], ["coat"], ["fold"]]);
  });
  test("by day in turn in the afternoon; at night the last one stays", () => {
    const run = (o, n) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), i).scene);
    assert.deepEqual(run({ phase: "afternoon" }, 4), ["gather", "baskets-ready", "gather", "baskets-ready"]);
    assert.deepEqual(run({}, 6), ["gifts", "call", "gifts", "ember", "ember", "ember"]);
  });
  test("the pile grows over the eve", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.pileOf(ctx({ phase, rising }))), [0, 1, 2, 3, 4, 4]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).fire, p({ family: "rain" }).variant], [I.FS.smoky, "hood"]);
    assert.equal(p({ family: "storm" }).fire, I.FS.flat);
    assert.equal(p({ temperature: 27 }).variant, "hot");
    assert.deepEqual([p({ temperature: 2 }).smoke, p({ temperature: 9 }).smoke, p({ temperature: 14 }).smoke], [2, 1, 0]);
    assert.deepEqual([p({ temperature: 2 }).fold, p({ temperature: 9 }).fold, p({ temperature: 14 }).fold], ["huddled", "loose", "scattered"]);
    assert.equal(p({ dayIndex: 1, temperature: 4 }).cold, true);
    assert.equal(p({ temperature: 4 }).cold, false);
    assert.equal(p({ band: "freezing", temperature: -9 }).cold, true);
    assert.deepEqual([p({}).sky, p({ family: "cloudy" }).sky, p({ phase: "dusk" }).sky], ["stars", "scarf", null]);
  });
  test("the walk when no card fits", () => {
    const w = (o) => I.walkOf(ctx(o));
    assert.deepEqual([w({ rising: true }), w({ phase: "morning" }), w({ phase: "dusk" }), w({})], ["fox", "brush", "gifts", "giftsPot"]);
    assert.deepEqual([w({ dayIndex: 1, rising: true }), w({ dayIndex: 1, phase: "dawn" }), w({ dayIndex: 1 })], ["giftsPot", "sheep", "sheep"]);
  });
});

describe("the stage", () => {
  test("the givers stand two body widths and more from the pile", () => {
    for (const w of [280, 320, 374, 500]) {
      const spots = I.giftSpots(w);
      assert.ok(spots.every((u, i) => i === 0 || u - spots[i - 1] >= 34), `${w}: one body width apart`);
      assert.ok(I.PILE_EDGE(w) - spots[3] >= I.CLEAR, `${w}: clear of the fire`);
    }
  });
});

describe("the pictures", () => {
  test("every front face has two eyes, and every person the same frames", () => {
    let n = 0;
    for (const who of Object.keys(I.WHO)) for (const key of Object.keys(I.ART).filter((k) => k.startsWith(`${who}_`))) {
      const frames = I.ART[key].frames;
      n++;
      assert.equal(frames.length, I.ART[`${Object.keys(I.WHO)[0]}_base`].frames.length, key);
      for (const [f, rows] of frames.entries()) assert.ok(rows.some((r) => /ks+k/.test(r)), `${key} frame ${f}: two eyes`);
    }
    assert.ok(n >= Object.keys(I.WHO).length);
  });
  test("snow on a person lies on the shoulders, not on the head", () => {
    for (const who of Object.keys(I.WHO)) for (const [f, rows] of I.ART[`${who}Snow`].frames.entries()) {
      const first = rows.findIndex((r) => r.includes("n"));
      const top = I.ART[`${who}_base`].frames[f].findIndex((r) => /[^.]/.test(r));
      if (first >= 0) assert.ok(first - top >= 7, `${who} frame ${f}: snow at row ${first}`);
    }
  });
  test("the unlit pile is chest high: lower than a grown person", () => {
    const tall = (rows) => rows.length - rows.findIndex((r) => /[^.]/.test(r));
    const person = tall(I.ART.lad_base.frames[I.POSE.stand]);
    assert.ok(tall(I.ART.fire.frames[I.FS.full]) < person);
    assert.ok(tall(I.ART.fire.frames[I.FS.half]) < tall(I.ART.fire.frames[I.FS.full]));
    for (let f = I.FS.catch; f < I.FS.red; f++) assert.ok(tall(I.ART.fire.frames[f]) < person, `frame ${f}: the flames no higher than a grown person`);
  });
});
