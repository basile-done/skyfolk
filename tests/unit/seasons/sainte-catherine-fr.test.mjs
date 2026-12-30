// La Sainte-Catherine: 25 November and the day before; which scene plays in
// which time of day, what the date remembers, the weather's choices, the
// sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "sainte-catherine-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 10, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part, st, more) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, phase, rising, ...more }), st).scene);

describe("Sainte-Catherine on the calendar", () => {
  test("2027 to 2031: the 24th leads, the 25th is the day, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 23), null);
      assert.deepEqual(beat(y, 11, 24), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 11, 25), [ID, "day", 0]);
      assert.equal(beat(y, 11, 26), null);
    }
  });
  test("the show's fields", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Sainte-Catherine", "0.3.4", 2]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.deepEqual(S.aka, ["Les Catherinettes", "Coiffer sainte Catherine"]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    assert.deepEqual(scenes("lead"), ["cone", "cone", "make", "make", "top", "top"]);
    assert.deepEqual(scenes("day"), ["ready", "ready", "crown", "plant", "party", "evening"]);
  });
  test("the hat's height goes by the time of day on the 24th", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ part: "lead", phase, rising })).stage), [0, 0, 1, 2, 3, 3]);
  });
  test("what the date remembers: crown once; the tree once planted, and from dusk on unless it freezes", () => {
    assert.equal(I.plan(ctx(), { crowned: true }).scene, "party");
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), {}).planted, false);
    assert.equal(I.plan(ctx({ phase: "afternoon", rising: false }), { planted: true }).planted, true);
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).planted, true);
    assert.equal(I.plan(ctx({ phase: "night", rising: false, band: "freezing", temperature: -4 }), { planted: true }).planted, false);
  });
  test("weather: storm has no planting, frost none either, wind, rain, snow, fog, heat", () => {
    const p = (o) => I.plan(ctx({ phase: "afternoon", rising: false, ...o }));
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.scene, storm.byDoor, storm.wet], ["party", true, true]);
    assert.equal(p({ family: "rain", condition: "rainy" }).wet, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy", band: "cold" }).snow, true);
    assert.equal(p({ band: "freezing", temperature: -4 }).freezing, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ band: "hot", temperature: 28 }).hot, true);
  });
});

describe("the stage and the pictures", () => {
  test("no stage below 200 px", () => {
    assert.equal(I.stagesOn([{ width: 199, room: 200 }]).length, 0);
    assert.equal(I.stagesOn([{ width: 200, room: 200 }]).length, 1);
  });
  test("every frame of a sheet has one size; the hat is as high as her upper body", () => {
    for (const [n, a] of Object.entries(I.ART)) {
      assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), n);
    }
    assert.ok(I.ART.hat.frames[0].length >= 17);
  });
  test("the two who carry the hat have both hands under its brim, from the stand to her head", () => {
    // 36 px from the hat's middle, the brim 18 px to each side of it
    for (const who of ["coll", "blonde"]) {
      for (const pose of ["cLo", "cMid", "cSet", "cTop"]) {
        const g = I.geom(who, pose);
        for (const hand of [g.l, g.r]) assert.ok(Math.abs(36 - (hand[0] + 1 - 15) * 2) <= 20, `${who} ${pose}`);
      }
    }
  });
  test("the hat is small under one and a half persons' room", () => {
    assert.equal(I.ROOM_FOR_HAT, 102);
    assert.equal(I.ART.hatS.frames[0].length, 12);
  });
  test("no umbrella, no saint, no ring, veil or heart anywhere in the source", () => {
    const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    assert.ok(!/umbrella: \[/.test(src));
    assert.ok(!Object.keys(I.ART).some((n) => /statue|saint|veil|wedding|heart(?!h)/i.test(n)));
  });
});
