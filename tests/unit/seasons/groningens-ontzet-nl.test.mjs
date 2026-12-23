// Groningens Ontzet (28 August; the 27th when the 28th is a Sunday): the date
// on the calendar, morning and afternoon only, what each phase and weather
// changes, and the sprite rules (the tower's cross, the frame counts, four
// different horses, no flag, no cannon).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("groningens-ontzet-nl");
const I = S.internals;
const ID = "groningens-ontzet-nl";
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Groningens Ontzet on the calendar", () => {
  test("2027–2032 on 28 August, nothing the day before or after", () => {
    for (let y = 2027; y <= 2032; y++) {
      assert.deepEqual(beat(y, 8, 28), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 8, 27), null, `${y}`);
      assert.equal(beat(y, 8, 29), null, `${y}`);
    }
  });
  test("2033: the 28th is a Sunday, so the 27th", () => {
    assert.deepEqual(beat(2033, 8, 27), [ID, "day", 0]);
    assert.equal(beat(2033, 8, 28), null);
    assert.equal(beat(2033, 8, 26), null);
  });
  test("never a Sunday, one day a year (1950–2100)", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y);
      assert.equal(o.start, o.end, `${y}`);
      assert.notEqual(T.DAY.weekday(o.start), 0, `${y}`);
    }
  });
  test("the rule and the facts", () => {
    assert.deepEqual([...S.date.how], ["fixedMoved", 8, 28, 0, -1, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual([...S.parts.day.phases], ["morning", "afternoon"]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Groningen"]);
    assert.equal(S.name, "Groningens Ontzet");
    const b = T.seasonFor(card({ seasonal_preview: ID, preview: { date: "2027-01-10" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
describe("the story", () => {
  test("the bells in the morning, the horses in the afternoon, the fair in both", () => {
    assert.deepEqual([I.plan(ctx({})).opener, I.plan(ctx({})).scene], ["bells", "fair"]);
    const p = I.plan(ctx({ phase: "afternoon", rising: false }));
    assert.deepEqual([p.opener, p.scene], ["horses", "fair"]);
    assert.deepEqual([...I.SCENES].sort(), ["bells", "fair", "horses"]);
  });
  test("the weather: the merry-go-round, umbrellas, manes, snow, lamps, crowd, horses", () => {
    const F = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
    for (const [family, condition] of Object.entries(F)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = I.plan(ctx({ family, condition, band })), at = `${family} ${band}`;
      const wild = family === "storm" || family === "exceptional";
      assert.equal(p.turning, !wild, at);
      assert.equal(p.horses, wild ? 1 : 2, at);
      assert.equal(p.umbrellas, family === "rain" || family === "storm", at);
      assert.equal(p.snow, family === "snow", at);
      assert.equal(p.lit, family === "fog", at);
      assert.equal(p.cold, band === "freezing", at);
      assert.equal(p.crowd, family === "rain" || family === "storm" ? 1 : family === "snow" ? 2 : 0, at);
    }
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).wind, 1);
    assert.equal(I.plan(ctx({ family: "storm", condition: "lightning-rainy" })).wind, 1);
    assert.equal(I.plan(ctx({})).wind, 0);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts (the loops read exactly these)", () => {
    assert.deepEqual(size("tower"), [42, 54, 10]); // ringing 0–3, at rest 4; then lit
    assert.deepEqual(size("carousel"), [46, 42, 48]); // 12 turns, × riders, × lit
    assert.deepEqual(size("squareWide"), [148, 22, 3]);
    assert.deepEqual(size("squareNarrow"), [82, 22, 3]);
    for (const n of ["judgeA", "judgeB", "grown", "parent"]) assert.deepEqual(size(n), [10, 19, 9], n);
    assert.deepEqual(size("child"), [8, 14, 9]);
    for (let i = 0; i < 4; i++) for (const k of [`rig${i}0`, `rig${i}1`, `rig${i}0Um`, `rig${i}1Um`]) assert.deepEqual(size(k), [41, 22, 9], k);
  });
  test("four different horses, each with two grooms' hands on the rope; the tail streams in the wind", () => {
    const rigs = [0, 1, 2, 3].map((i) => A[`rig${i}0`].frames[5].join("\n"));
    assert.equal(new Set(rigs).size, 4);
    for (const r of rigs) assert.match(r, /r+s|sr|rs/, "the rope ends in his hand");
    assert.notEqual(A.rig00.frames[5].join(), A.rig01.frames[5].join());
  });
  test("the walk frames differ, the standing frames do not", () => {
    const f = A.rig00.frames;
    assert.notEqual(f[0].join(), f[2].join());
    assert.equal(new Set([5, 6, 7, 8].map((i) => f[i].join())).size, 1);
  });
  test("the merry-go-round carries children only when it may turn", () => {
    const skin = (f) => A.carousel.frames[f].join("").split("s").length - 1;
    for (let r = 0; r < 12; r++) {
      assert.equal(skin(r), 0, `empty, turn ${r}`);
      assert.ok(skin(12 + r) > 0, `ridden, turn ${r}`);
    }
  });
  test("the tower carries the plain cross, also under snow; no flag, no cannon, no drink by name", () => {
    for (const f of A.tower.frames) assert.ok(f.slice(0, 3).join("").includes("C"), "the cross");
    const snow = A.towerSnow.frames[0]; // one pixel more each side
    assert.ok(!snow.slice(0, 3).join("").includes("n"), "the cross stays bare");
    for (const n of Object.keys(A)) assert.doesNotMatch(n, /flag|cannon|soldier|bishop|wreath|beer|wine|rocket|firework/i);
  });
});
