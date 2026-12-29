// Groningens Ontzet (the Netherlands, Groningen): 28 August, the 27th when that
// is a Sunday; which sequence plays when; what the weather changes; the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "groningens-ontzet-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...extra });
const PM = { phase: "afternoon", rising: false };
const src = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
// the sequences a date plays, in turn, from an empty record
const turns = (c, n) => {
  const st = {}, k = c.phase === "afternoon" ? "pm" : "am", out = [];
  for (let i = 0; i < n; i++) { out.push(I.nextScene(c, st)); st[k] = (st[k] | 0) + 1; }
  return out;
};

describe("Groningens Ontzet on the calendar", () => {
  test("28 August; the 27th when the 28th is a Sunday; no other day", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual(beat(y, 8, 28), [ID, "day"], `${y}`);
      assert.equal(beat(y, 8, 27), null, `${y}`);
      assert.equal(beat(y, 8, 29), null, `${y}`);
    }
    assert.deepEqual(beat(2033, 8, 27), [ID, "day"]);
    assert.equal(beat(2033, 8, 28), null);
  });
  test("the facts: morning and afternoon only", () => {
    assert.equal(S.name, "Groningens Ontzet");
    assert.deepEqual(S.aka, ["Bommen Berend", "Gronings Ontzet"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual([S.region].flat(), ["Groningen"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual([...S.parts.day.phases], ["morning", "afternoon"]);
  });
});

describe("the story", () => {
  test("morning: the bells once, then the ride and the boats in turn", () => {
    assert.deepEqual(turns(ctx(), 5), ["bells", "fair", "boats", "fair", "boats"]);
  });
  test("afternoon: horses and the ride in turn, horses first", () => {
    assert.deepEqual(turns(ctx(PM), 4), ["horses", "fair", "horses", "fair"]);
  });
  test("storm: no boat, the ride in its place; horses walk", () => {
    assert.deepEqual(turns(ctx({ family: "storm" }), 4), ["bells", "fair", "fair", "fair"]);
    assert.equal(I.lookOf(ctx({ ...PM, family: "storm" })).trot, false);
    assert.equal(I.lookOf(ctx(PM)).trot, true);
  });
  test("the horses in a fixed order: black, chestnut; grey, black; chestnut, grey", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map(I.coatOf), ["black", "chestnut", "grey", "black", "chestnut", "grey"]);
  });
  test("the weather", () => {
    assert.equal(I.lookOf(ctx({ family: "rain", condition: "rainy" })).outfit, "rain");
    assert.equal(I.lookOf(ctx({ condition: "windy" })).wind, true);
    assert.equal(I.lookOf(ctx()).wind, false);
    assert.equal(I.lookOf(ctx({ family: "snow", band: "freezing" })).snow, true);
    assert.equal(I.lookOf(ctx({ band: "freezing" })).outfit, "cold");
    assert.equal(I.lookOf(ctx({ family: "fog" })).fog, true);
    assert.equal(I.lookOf(ctx({ temperature: 25 })).judges, "hot");
    assert.equal(I.lookOf(ctx({ family: "rain", temperature: 27 })).judges, "rain");
  });
  test("the square: the judges at one end, the handler clear of them, on 200 to 320 px", () => {
    for (const [w, two] of [[200, false], [250, false], [260, true], [320, true]]) {
      const q = I.square(0, w - 8, two);
      assert.ok(q.stop + I.AHEAD + 20 <= (two ? q.woman : q.man), `${w}: the handler into the judge`);
      assert.ok(q.turn - I.AHEAD >= q.L && q.turn < q.stop, `${w}: the trot`);
    }
  });
});

describe("the pictures", () => {
  test("a horse's back is at a grown-up's shoulder; the tower is five grown-ups tall", () => {
    const back = I.HG.h - I.HG.bodyTop; // rows over the hooves
    assert.ok(back >= 10 && back <= 13, `${back}`);
    assert.ok(I.TOWER.h >= 5 * 16);
  });
  test("three coats; boats, horses and canopy have their frames", () => {
    assert.deepEqual(I.COATS.map((c) => c.name), ["black", "chestnut", "grey"]);
    assert.equal(I.ART.black_0_1.frames.length, 8);
    assert.equal(I.ART.boat.frames.length, 4);
    assert.equal(I.ART.canopy.frames.length, 4);
  });
  test("the rope is in no horse's picture (it runs to the hand); children have jackets in the cold", () => {
    assert.ok(!I.ART.black_0_1.frames.flat().join("").includes("i"));
    assert.notDeepEqual(I.ART.mountCold.frames[1], I.ART.mount.frames[1]);
    assert.notDeepEqual(I.ART.carrier_cold.frames[0], I.ART.carrier_summer.frames[0]);
    assert.equal(I.ART.pair_summer.frames.length, 11);
  });
  test("snow lies on each figure's own head, also crouching", () => {
    const head = (f) => f.findIndex((r) => /[^.]/.test(r));
    for (const role of ["jm", "jw"]) assert.ok(head(I.ART[`snow_${role}`].frames[7]) > head(I.ART[`snow_${role}`].frames[4]), role);
  });
  test("no umbrella, no weapon, no bishop, no fireworks in the code", () => {
    const code = src.replace(/\/\/.*$/gm, "");
    assert.doesNotMatch(code, /umbrella|cannon|bishop|soldier|fwRocket|fwVolley|fwBurst/i);
  });
});
