// Straô: the second Saturday of February; which scene plays when and what the
// date's record changes; the weather; the row on a card; the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "strao-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 7, phase: "morning", rising: true, noon: false, ...extra });
const noon = (o = {}) => ctx({ phase: "afternoon", rising: false, noon: true, ...o });
const later = (o = {}) => ctx({ phase: "afternoon", rising: false, ...o });

describe("Straô on the calendar", () => {
  test("the second Saturday of February 2027 to 2031, that day alone", () => {
    for (const [y, d] of [[2027, 13], [2028, 12], [2029, 10], [2030, 9], [2031, 8]]) {
      assert.deepEqual(beat(y, 2, d), [ID, "day", 0]);
      assert.equal(beat(y, 2, d - 1), null);
      assert.equal(beat(y, 2, d + 1), null);
    }
  });
  test("one day in Zeeland, morning and afternoon only", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["morning", "afternoon"]);
    assert.deepEqual(S.region, ["Zeeland"]);
  });
});

describe("the story", () => {
  test("judging once, then ready", () => {
    assert.equal(I.sceneOf(ctx(), {}), "judging");
    assert.equal(I.sceneOf(ctx(), { judging: true }), "ready");
  });
  test("the hour after noon is the surf; later the surf first if unseen, then home and cakes in turn", () => {
    assert.equal(I.sceneOf(noon(), { surf: true, turn: 3 }), "surf");
    assert.equal(I.sceneOf(later(), {}), "surf");
    assert.deepEqual([0, 1, 2, 3].map((turn) => I.sceneOf(later(), { surf: true, turn })), ["home", "cakes", "home", "cakes"]);
  });
  test("weather: capes, storm, wind, breath, fog, heat", () => {
    const p = (o) => I.now(noon(o));
    assert.deepEqual([p({}).wear, p({}).horn, p({}).surf, p({}).mane], ["dry", true, "surf", "calm"]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).wear, p({ family: "rain" }).mane], ["cape", "hang"]);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.wear, storm.horn, storm.surf, storm.pace > 1], ["cape", false, "surfhigh", true]);
    assert.deepEqual([p({ condition: "windy", family: "cloudy" }).mane, p({ condition: "windy", family: "cloudy" }).surf], ["wind", "surfmore"]);
    assert.equal(p({ band: "freezing" }).breath, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "hot" }).wear, "hot");
  });
  test("three horses on 260 px, the lead rider and the woman on 200, none below; a gap between them", () => {
    assert.equal(I.rowOf(199), null);
    for (const [w, n] of [[200, 2], [259, 2], [260, 3], [366, 3], [900, 3]]) {
      const row = I.rowOf(w);
      assert.equal(row.n, n, `${w}`);
      assert.ok(row.pitch >= 60, `${w}: a horse is 60 px`);
      assert.ok(row.xs[0] + 50 <= w && row.xs[n - 1] - 30 >= 0, `${w}: ${row.xs}`);
    }
    assert.deepEqual(I.ORDER.map((o) => o[1]), ["brown", "grey", "black"]);
    assert.ok(I.PITCH >= 120);
  });
  test("a long way takes about half a minute", () => {
    assert.equal(I.speedOf(400), 42);
    assert.equal(1920 / I.speedOf(1920), 32);
  });
  test("the storm's water is higher, to the middle of the lower leg", () => {
    const h = (n) => S.art[n].frames[0].length;
    assert.ok(h("surfhigh") > h("surf"));
    assert.ok(h("surfhigh") <= 6);
  });
  test("a cake is flat, two rows high, and a bite takes a piece", () => {
    const [cake] = S.art.cake.frames, [bite] = S.art.bite.frames;
    assert.equal(cake.length, 2);
    const n = (rows) => rows.join("").replace(/\./g, "").length;
    assert.ok(n(bite) < n(cake) * 0.7);
  });
  test("every person frame is 14 by 22", () => {
    for (const who of Object.values(I.WHO)) for (const wear of ["dry", "cape", "hot"]) for (let f = 0; f < 15; f++) {
      const rows = I.personRows(who, wear, f);
      assert.equal(rows.length, 22);
      assert.ok(rows.every((r) => r.length === 14));
    }
  });
});
