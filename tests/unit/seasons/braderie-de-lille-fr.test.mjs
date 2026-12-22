// Braderie de Lille (the Saturday before the first Sunday of September, and
// that Sunday; the Friday before): the dates, the scene of each part, day and
// phase, what the weather changes, the heap's sizes and the art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("braderie-de-lille-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };

describe("Braderie de Lille on the calendar", () => {
  test("2027–2031: the Friday, Saturday and Sunday; nothing before or after", () => {
    for (const [y, m, d] of [[2027, 9, 4], [2028, 9, 2], [2029, 9, 1], [2030, 8, 31], [2031, 9, 6]]) {
      const sat = T.DAY.num(y, m, d), at = (n) => beat(...T.DAY.ymd(sat + n));
      assert.equal(T.DAY.weekday(sat), 6, `${y}`);
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), ["braderie-de-lille-fr", "lead", 0], `${y}`);
      assert.deepEqual(at(0), ["braderie-de-lille-fr", "day", 0], `${y}`);
      assert.deepEqual(at(1), ["braderie-de-lille-fr", "day", 1], `${y}`);
      assert.equal(at(2), null, `${y}`);
    }
  });
  test("2030 crosses the month: Friday 30 August, Saturday 31 August, Sunday 1 September", () => {
    assert.deepEqual(beat(2030, 8, 30), ["braderie-de-lille-fr", "lead", 0]);
    assert.deepEqual(beat(2030, 8, 31), ["braderie-de-lille-fr", "day", 0]);
    assert.deepEqual(beat(2030, 9, 1), ["braderie-de-lille-fr", "day", 1]);
  });
  test("always the weekend of the first Sunday of September (1950–2100)", () => {
    for (let y = 1950; y <= 2100; y++) {
      const [o] = S.date.occ(y), [, m, d] = T.DAY.ymd(o.end);
      assert.equal(o.end - o.start, 1, `${y}`);
      assert.equal(T.DAY.weekday(o.end), 0, `${y}`);
      assert.ok(m === 9 && d <= 7, `${y}: ${m}/${d}`);
    }
  });
  test("the rule, the parts, the facts", () => {
    assert.deepEqual([...S.date.how], ["weekdayOnOrAfter", 9, 1, 0, 2, -1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.region, ["Hauts-de-France"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.equal(S.name, "Braderie de Lille");
    assert.equal(S.snowCaps, true);
    const pick = (pv) => { const b = T.seasonFor(card({ seasonal_preview: pv, preview: { date: "2027-01-10" } })); return b && [b.id, b.part]; };
    assert.deepEqual(pick("braderie-de-lille-fr:lead"), ["braderie-de-lille-fr", "lead"]);
    assert.deepEqual(pick("braderie-de-lille-fr"), ["braderie-de-lille-fr", "day"]);
  });
});

const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (o) => CELLS.map(([phase, rising]) => I.plan(ctx({ ...o, phase, rising })).scene);

describe("the story", () => {
  test("a scene for every part, day and phase", () => {
    assert.deepEqual(scenes({ part: "lead" }), ["quiet", "mark", "mark", "mark", "early", "early"]);
    assert.deepEqual(scenes({ dayIndex: 0 }), ["keen", "keen", "rummage", "mussels", "lamps", "lamps"]);
    assert.deepEqual(scenes({ dayIndex: 1 }), ["lamps", "finds", "finds", "heap", "fold", "home"]);
    assert.equal(I.plan(ctx({ dayIndex: 1, phase: "night", rising: null })).scene, "home");
  });
  test("the heap grows from Saturday afternoon to Sunday afternoon, in every weather", () => {
    const h = (o) => CELLS.map(([phase, rising]) => I.heapOf(ctx({ ...o, phase, rising })));
    assert.deepEqual(h({ part: "lead" }), [0, 0, 0, 0, 0, 0]);
    assert.deepEqual(h({ dayIndex: 0 }), [0, 0, 0, 2, 2, 2]);
    assert.deepEqual(h({ dayIndex: 1 }), [2, 2, 3, 4, 4, 4]);
    for (const family of ["rain", "storm", "snow", "fog", "exceptional"]) assert.equal(I.heapOf(ctx({ family, dayIndex: 1, phase: "afternoon" })), 4, family);
    // the largest is far over a seated diner's head, and over the hunter's
    assert.ok(I.HEAPS[3][1] >= 2 * I.ART.dinerA.frames[0].length);
    assert.ok(I.HEAPS[3][1] > I.ART.hunter.frames[0].length + 8);
  });
  test("by Sunday she carries all three things", () => {
    const has = (o) => I.plan(ctx(o)).has;
    assert.equal(has({ dayIndex: 0, phase: "morning" }), 0);
    assert.equal(has({ dayIndex: 0, phase: "afternoon" }), 1);
    assert.equal(has({ dayIndex: 1, phase: "morning" }), 1, "she takes the other two in the scene");
    assert.equal(has({ dayIndex: 1, phase: "afternoon" }), 3);
  });
  test("the weather: sheets, snow, hat, pages, parasol, lamps, steam", () => {
    const F = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
    for (const [family, condition] of Object.entries(F)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      const p = I.plan(ctx({ family, condition, band, phase: "afternoon", rising: false })), at = `${family} ${band}`;
      const wet = ["rain", "storm", "exceptional"].includes(family);
      assert.equal(p.sheet, wet || family === "snow", at);
      assert.equal(p.snow, family === "snow", at);
      assert.equal(p.hat, wet, at);
      assert.equal(p.parasol, band === "hot" && !wet && family !== "snow", at);
      assert.equal(p.lamps, family === "fog", at);
      assert.equal(p.steam, band === "hot" ? 0 : ["freezing", "cold", "cool"].includes(band) ? 2 : 1, at);
    }
    assert.equal(I.plan(ctx({ family: "partly", condition: "windy" })).pages, true);
    assert.equal(I.plan(ctx({ family: "rain", condition: "rainy" })).pages, false);
    assert.equal(I.plan(ctx({ phase: "dawn" })).lamps, true, "before light on Saturday");
    assert.equal(I.plan(ctx({ phase: "dusk", rising: false })).lamps, true);
  });
});

describe("the art", () => {
  const A = I.ART, size = (n) => [A[n].frames[0][0].length, A[n].frames[0].length, A[n].frames.length];
  test("sizes and frame counts", () => {
    for (const n of ["hunter", "hunterLaden", "holder", "cook"]) {
      assert.deepEqual(size(n), [14, 22, 12], n);
      for (const k of ["Snow", "Shades"]) assert.deepEqual(size(n + k), [16, 24, 12], n + k);
    }
    for (const n of ["dinerA", "dinerB"]) assert.deepEqual(size(n), [11, 17, 4], n);
    assert.deepEqual(size("heap"), [54, 40, 8]);
    assert.deepEqual(size("floorLamp")[2], 2);
  });
  test("no flag, no drink, no sign among the things; skin is skin", () => {
    for (const name of Object.keys(A)) assert.doesNotMatch(name, /flag|beer|glass|cup|bottle|sign|banner/i);
    assert.equal(I.BL_PAL.s, T.PAL.s, "skin is the shared skin");
  });
});
