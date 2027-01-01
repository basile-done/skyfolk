// Korinđanje: 6 January (2027 to 2031 and the days around), the afternoon to
// the small hours; which scene plays when; the bag's fullness by scene and
// the date's record; dress by weather; and the figures' frames.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "korindjanje-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 2, phase: "dusk", rising: false, lastPhase: "night", ...extra });
const small = ctx({ phase: "night", rising: true });
const SEQ = (c, st, n) => Array.from({ length: n }, (_, i) => I.planOf(c, { ...st, seq: { [c.phase === "night" && c.rising ? "small" : c.phase]: i } }).scene);

describe("Korinđanje on the calendar", () => {
  test("6 January 2027 to 2031, and nothing on 5 or 7 January", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 5), null, `${y}`);
      assert.deepEqual(beat(y, 1, 6), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 1, 7), null, `${y}`);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual(S.date.how, ["fixed", 1, 6, 1, 6]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.parts.day.phases, ["afternoon", "dusk", "night"]);
    assert.deepEqual(S.cultures, ["serbia"]);
    assert.deepEqual(S.region, ["Vojvodina"]);
    assert.equal(S.name, "Korinđanje");
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("Korinđanje: which scene plays when", () => {
  test("nothing at dawn or in the morning", () => {
    for (const phase of ["dawn", "morning"]) assert.equal(I.planOf(ctx({ phase, rising: true })).scene, null, phase);
  });
  test("small hours, afternoon, dusk, evening", () => {
    assert.deepEqual(SEQ(small, {}, 3), ["dog", "dog", "dog"]);
    assert.deepEqual(SEQ(ctx({ phase: "afternoon" }), {}, 3), ["setout", "street", "street"]);
    assert.deepEqual(SEQ(ctx(), {}, 5), ["gate", "flats", "gate", "flats", "gate"]);
    assert.deepEqual(SEQ(ctx({ phase: "night" }), {}, 3), ["lastgate", "home", "home"]);
  });
  test("where the date has no night, dusk plays gate, flats, lastgate and then home", () => {
    assert.deepEqual(SEQ(ctx({ lastPhase: "dusk" }), {}, 5), ["gate", "flats", "lastgate", "home", "home"]);
  });
  test("the bag at the start of each scene, and at the end of the first gate", () => {
    const at = (c, st) => { const p = I.planOf(c, st); return [p.scene, p.bag, p.bagEnd]; };
    const aft = ctx({ phase: "afternoon" });
    assert.deepEqual(at(aft, {}), ["setout", 0, 0]);
    assert.deepEqual(at(aft, { seq: { afternoon: 1 } }), ["street", 0, 0]);
    assert.deepEqual(at(ctx(), {}), ["gate", 1, 2]);
    assert.deepEqual(at(ctx(), { seq: { dusk: 1 }, gates: 1 }), ["flats", 2, 2]);
    assert.deepEqual(at(ctx(), { seq: { dusk: 2 }, gates: 1, flats: 1 }), ["gate", 3, 3]);
    assert.deepEqual(at(ctx(), { seq: { dusk: 3 }, gates: 2, flats: 1 }), ["flats", 3, 3]);
    assert.deepEqual(at(ctx({ phase: "night" }), {}), ["lastgate", 4, 4]);
    assert.deepEqual(at(ctx({ phase: "night" }), { seq: { night: 1 } }), ["home", 4, 4]);
  });
  test("the record: in a later gate the dog already lies flat", () => {
    assert.equal(I.planOf(ctx(), {}).flat, false);
    assert.equal(I.planOf(ctx(), { seq: { dusk: 2 }, gates: 1 }).flat, true);
  });
  test("the window is lit in gate and lastgate, dark in dog and street, lit in a foggy street", () => {
    assert.equal(I.planOf(ctx()).lit, true);
    assert.equal(I.planOf(ctx({ phase: "night" })).lit, true);
    assert.equal(I.planOf(small).lit, false);
    const street = { seq: { afternoon: 1 } };
    assert.equal(I.planOf(ctx({ phase: "afternoon" }), street).lit, false);
    assert.equal(I.planOf(ctx({ phase: "afternoon", family: "fog", condition: "fog" }), street).lit, true);
  });
});

describe("Korinđanje: dress and figures", () => {
  const v = (extra, d = 1) => I.variantOf(I.planOf(ctx(extra)), d);
  test("hoods up in rain and storm, open coats from 25 degrees, the wind to one side", () => {
    assert.equal(v({}), "plain");
    assert.equal(v({ family: "rain", condition: "rainy" }), "hood");
    assert.equal(v({ family: "storm", condition: "lightning-rainy" }), "hoodF");
    assert.equal(v({ family: "storm", condition: "lightning-rainy" }, -1), "hoodB");
    assert.equal(v({ condition: "windy" }), "windF");
    assert.equal(v({ temperature: 24, band: "warm" }), "plain");
    assert.equal(v({ temperature: 25, band: "warm" }), "hot");
    assert.equal(v({ temperature: 26, family: "rain", condition: "rainy" }), "hotwet");
  });
  test("in snow the shoulders are snowed on, also to the windward side", () => {
    assert.equal(v({ family: "snow", condition: "snowy" }), "snow");
    assert.equal(v({ family: "snow", condition: "windy" }, -1), "snowB");
  });
  test("the smallest sleeps with his head low on the table's side, and his legs are two", () => {
    const top = (rows) => rows.findIndex((r) => r.includes("Y"));
    assert.ok(top(I.SIT[2]) > top(I.SIT[0]) && top(I.SIT[1]) > top(I.SIT[0]));
    assert.ok(I.SIT[3].join("").split("2").length > I.SIT[2].join("").split("2").length, "the open mitten shows a walnut");
    for (const f of I.LEGS) assert.ok(f.slice(2, 8).every((r) => r.split(/[^YZ]+/).filter(Boolean).length === 2), "a gap between the legs");
  });
  test("the father lifts by the collar, under the smallest one's chin; the shout's breath is one big cloud", () => {
    // he stands 22 art px up out of the bag (11), his neck 10 above his feet
    assert.ok(I.POSES.father.hoist.f[1] < 11 + I.PEOPLE.small.h - 8);
    assert.ok(I.ART.cloud.frames[0].length >= 10 && I.ART.cloud.frames[0][0].length >= 18);
  });
  test("every person has a four-step walk and every frame is of the grid", () => {
    for (const [kind, names] of Object.entries(I.NAMES)) {
      assert.deepEqual(names.slice(0, 4), ["w0", "w1", "w2", "w3"], kind);
      const rows = I.ART[kind].frames;
      assert.equal(rows.length, names.length, kind);
      for (const f of rows) assert.ok(f.every((r) => r.length === f[0].length), kind);
    }
  });
  test("the dog and the bag have their frames", () => {
    assert.equal(I.ART.dog.frames.length, I.DOGS.length);
    assert.equal(I.BAG.length, 13); // the last two: standing on the floor, no hands on it
  });
});
