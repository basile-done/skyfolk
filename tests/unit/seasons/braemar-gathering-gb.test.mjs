// braemar-gathering-gb: the first Saturday of September, morning and
// afternoon; the march in the morning, the caber first in the afternoon
// until it has been seen to land; the onlookers' clothes; the stretch of a
// card beside a piece; the caber's frames.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "braemar-gathering-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });

describe("Braemar Gathering on the calendar", () => {
  test("2027 to 2031: the first Saturday of September and nothing beside it", () => {
    for (const [y, d] of [[2027, 4], [2028, 2], [2029, 1], [2030, 7], [2031, 6]]) {
      assert.deepEqual(beat(y, 9, d), [ID, "day", 0], `${y}`);
      assert.equal(T.resolveDate(T.DAY.num(y, 9, d) - 1, [S]), null, `${y}: the day before`);
      assert.equal(T.resolveDate(T.DAY.num(y, 9, d) + 1, [S]), null, `${y}: the day after`);
    }
  });
  test("the facts: the United Kingdom, Scotland, 0.3.4, morning and afternoon only", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Braemar Royal Highland Gathering"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.deepEqual(S.parts.day.phases, ["morning", "afternoon"]);
    const b = T.seasonFor(card({ shows: { cultures: ["uk"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the morning marches; the afternoon is the caber until it has landed, then dance, caber, race", () => {
    assert.equal(I.plan(ctx({ phase: "morning" }), {}).act, "march");
    assert.equal(I.plan(ctx(), {}).act, "toss");
    assert.equal(I.plan(ctx(), {}, 3).act, "toss", "still the caber while unseen");
    assert.deepEqual([0, 1, 2, 3].map((k) => I.plan(ctx(), { tossed: true }, k).act), ["dance", "toss", "race", "toss"]);
  });
  test("the onlookers: waterproofs in the wet, shirt sleeves in the sun and warmth, coats otherwise", () => {
    assert.equal(I.outfit(ctx({ family: "rain" })), 1);
    assert.equal(I.outfit(ctx({ family: "storm" })), 1);
    assert.equal(I.outfit(ctx()), 0);
    assert.equal(I.outfit(ctx({ family: "cloudy", band: "warm" })), 0);
    assert.equal(I.outfit(ctx({ family: "cloudy" })), 2);
    assert.equal(I.outfit(ctx({ band: "freezing" })), 2);
    assert.equal(I.outfit(ctx({ band: "cold" })), 2, "clear and cold: coats");
    assert.equal(I.outfit(ctx({ family: "snow" })), 2);
  });
  test("weather never changes the scene: every family and band marches and tosses", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
        assert.equal(I.plan(ctx({ family, band, phase: "morning" }), {}).act, "march");
        assert.equal(I.plan(ctx({ family, band }), {}).act, "toss");
      }
    }
  });
  test("the weather in the plan: a quicker step in storms, shades in the heat, the early piper in fog, a slower climb and white pieces in snow, a wet path", () => {
    assert.equal(I.plan(ctx()).pace, 1);
    assert.ok(I.plan(ctx({ family: "storm" })).pace > 1, "storm: quicker");
    assert.ok(I.plan(ctx({ family: "exceptional" })).pace > 1, "exceptional: quicker");
    assert.equal(I.plan(ctx({ band: "hot" })).shades, true);
    assert.equal(I.plan(ctx()).shades, false);
    assert.equal(I.plan(ctx({ family: "fog", phase: "morning" })).fog, true);
    assert.equal(I.plan(ctx({ phase: "morning" })).fog, false);
    const snow = I.plan(ctx({ family: "snow" }));
    assert.ok(snow.climb < 1, "snow: a slower climb");
    assert.deepEqual([snow.house, snow.hill, snow.snow], [1, 1, true]);
    assert.deepEqual([I.plan(ctx({ family: "rain" })).hill, I.plan(ctx({ family: "rain" })).umbrella], [2, true]);
    assert.deepEqual([I.plan(ctx()).house, I.plan(ctx()).hill, I.plan(ctx()).climb], [0, 0, 1]);
  });
  test("a piece only on a card that holds it: the house from 120 px, the hill from 132 px", () => {
    assert.equal(I.fits({ width: 119 }, "house"), false);
    assert.equal(I.fits({ width: 120 }, "house"), true);
    assert.equal(I.fits({ width: 131 }, "hill"), false);
    assert.equal(I.fits({ width: 132 }, "hill"), true);
    assert.equal(I.fits(null, "hill"), false);
  });
  test("the bottom edge is as long as a card's stage at most, so the caber's carry-off stays short on a wide screen", () => {
    // the carry-off: from 128 px along to the far end less 20, at 55 px/s
    assert.ok((I.EDGE - 20 - 128) / 55 < 6, `${I.EDGE}`);
    assert.ok(I.EDGE >= I.NEED.toss && I.EDGE >= I.NEED.march);
  });
  test("each act takes turns of side on its own: the toss goes one way, then the other", () => {
    const n = {};
    assert.deepEqual(["toss", "dance", "toss", "race", "toss", "dance"].map((act) => I.sideOf(n, act)), [1, 1, -1, 1, 1, -1]);
  });
  test("beside a piece: the longer side, clear of its box, at the left end, the middle and the right end", () => {
    for (const x0 of [8, 190, 280]) {
      const [a, b] = I.beside(0, 400, x0, x0 + 112);
      assert.ok(a >= 4 && b <= 396, "on the card");
      assert.ok(b <= x0 - 8 || a >= x0 + 112 + 8, `clear of the box at ${x0}: ${a}..${b}`);
    }
    assert.deepEqual(I.beside(0, 400, 8, 120), [128, 396]);
    assert.deepEqual(I.beside(0, 400, 280, 392), [4, 272]);
  });
  test("the caber: flat in frame 4, upright in frame 0, taller than the athlete's figure", () => {
    const span = (rows) => { const y = [], x = []; rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") { y.push(j); x.push(i); } })); return [Math.max(...x) - Math.min(...x) + 1, Math.max(...y) - Math.min(...y) + 1]; };
    const [w0, h0] = span(I.caberRows(0)), [w4, h4] = span(I.caberRows(4));
    assert.ok(h0 >= 27 && w0 <= 4, `upright ${w0} x ${h0}`);
    assert.ok(w4 >= 27 && h4 <= 4, `flat ${w4} x ${h4}`);
    assert.ok(h0 > 20, "longer than the athlete's 20 rows");
  });
});
