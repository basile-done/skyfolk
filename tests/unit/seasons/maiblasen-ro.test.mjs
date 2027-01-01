// Maiblasen: 1 May alone, at dawn, in the morning and in the afternoon; which
// scene plays when, the weather's choices, the band on a card, the hill and
// the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "maiblasen-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 13, phase: "dawn", rising: true, ...extra });

describe("Maiblasen on the calendar", () => {
  test("2027 to 2031: 1 May alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 4, 30), null);
      assert.deepEqual(beat(y, 5, 1), [ID, "day", 0]);
      assert.equal(beat(y, 5, 2), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.aka, S.since, S.region, S.cultures], ["Maiblasen", ["Maisingen"], "0.3.7", ["Transilvania"], ["romania"]]);
    assert.deepEqual(S.parts.day.phases, ["dawn", "morning", "afternoon"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each part of the day", () => {
    assert.deepEqual(I.sceneOf(ctx()), ["climb", "sunrise"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "morning" })), ["sunrise", "march", "serenade"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "afternoon" })), ["rest"]);
    for (const phase of ["dusk", "night"]) assert.deepEqual(I.sceneOf(ctx({ phase })), []);
  });
  test("dawn: the climb, then the sunrise; morning: the sunrise if not seen, then march and serenade in turn, the window first", () => {
    const p = (phase, st) => I.planOf(ctx({ phase }), st);
    assert.equal(p("dawn", {}).scene, "climb");
    assert.equal(p("dawn", { dawns: 1 }).scene, "sunrise");
    assert.equal(p("dawn", { dawns: 5 }).scene, "sunrise");
    assert.equal(p("morning", {}).scene, "sunrise");
    assert.deepEqual([0, 1, 2, 3].map((turns) => p("morning", { seen: true, turns }).scene), ["march", "serenade", "march", "serenade"]);
    assert.deepEqual([0, 1, 2].map((serenades) => p("morning", { seen: true, serenades }).door), ["window", "door", "window"]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).rain, p({}).storm, p({}).coat], [false, false, ""]);
    assert.deepEqual([p({ family: "rain" }).coat, p({ family: "rain" }).storm], ["rain", false]);
    for (const family of ["storm", "exceptional"]) assert.deepEqual([p({ family }).storm, p({ family }).rain], [true, true]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.deepEqual([p({ family: "snow" }).snow, p({ family: "snow" }).frost, p({ family: "snow" }).coat], [true, false, "cold"]);
    assert.deepEqual([p({ band: "freezing", temperature: -3 }).frost, p({ band: "freezing", temperature: -3 }).coat], [true, "cold"]);
    assert.deepEqual([p({ temperature: 24, band: "warm" }).hot, p({ temperature: 25, band: "warm" }).hot], [false, true]);
  });
  test("five men from 300 px, three from 180, none under it; no instrument in the next man", () => {
    assert.equal(I.bandOn(179), null);
    assert.deepEqual(I.bandOn(299).who, [0, 2, 4]);
    assert.deepEqual(I.bandOn(362).who, [0, 1, 2, 3, 4]);
    for (const who of [[0, 2, 4], [0, 1, 2, 3, 4]]) {
      const row = I.rowOf(who), file = I.fileOf(who);
      who.slice(1).forEach((i, k) => {
        assert.ok(row[k + 1] - row[k] > I.REACH[who[k]] + I.BACK[i], `row ${row}`);
        assert.ok(file[k + 1] - file[k] > I.REACH[i] + I.BACK[who[k]], `file ${file}`);
      });
    }
    assert.deepEqual(I.MEN.map((m) => m.inst), ["trumpet", "trumpet", "horn", "trombone", "tuba"]);
    assert.ok(I.MEN[4].stout && I.MEN[0].tash);
    assert.equal(new Set(I.MEN.map((m) => m.wet[0])).size, 5, "five rain coats");
    assert.equal(new Set(I.MEN.map((m) => m.wool[2])).size, 5, "five scarves");
  });
  test("the hill: the card's edge at both ends, round above the band", () => {
    assert.equal(I.hillUp(0, 100, 300), 0);
    assert.equal(I.hillUp(100, 100, 300), I.HH);
    assert.ok(I.hillUp(200, 100, 300) > I.HH);
    assert.equal(I.hillUp(300 + I.RAMP, 100, 300), 0);
  });
});

describe("the sprites", () => {
  test("every man has every pose, on one grid", () => {
    for (let i = 0; i < 5; i++) for (const v of ["", "rain", "hot", "cold"]) {
      const a = I.ART[`m${i}${v}`];
      assert.equal(a.frames.length, I.POSES.length);
      assert.equal(new Set(a.frames.map((f) => `${f[0].length}x${f.length}`)).size, 1);
    }
  });
  test("every mouth is one muted pixel", () => {
    for (const k of ["m0", "m1", "old", "host", "woman", "gran", "k0", "k2"]) I.ART[k].frames.forEach((f) => {
      assert.ok(f.every((r) => !r.includes("NN")), k);
    });
  });
  test("two eyes on every face that is not turned away", () => {
    I.POSES.forEach((p, f) => {
      if (p.view === "back" || p.arm === "blow" || p.arm === "brow" || p.arm === "brow2") return;
      const rows = I.ART.m0.frames[f], eyes = rows.slice(6, 14).some((r) => /ks.k|kssk/.test(r));
      assert.ok(eyes, `pose ${f}`);
    });
  });
});
