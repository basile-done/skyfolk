// Braderie de Lille (the Saturday before the first Sunday of September, and
// that Sunday; the Friday before): the dates, the scene of each part, day and
// phase, what the weather changes, the heap's height as drawn, where she stands
// beside a thing, and the art.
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
  });
  test("as drawn, Sunday's heap is far taller than a seated diner and than the hunter; Saturday's is not", () => {
    // rows from the top one with anything in it down to the foot
    const tall = (f) => f.length - f.findIndex((r) => /[^.]/.test(r));
    const heap = I.ART.heap.frames.map(tall), diner = Math.max(...["dinerA", "dinerB"].flatMap((n) => I.ART[n].frames.map(tall)));
    assert.ok(heap[3] >= 1.9 * diner, `${heap[3]} rows against ${diner}`);
    assert.ok(heap[3] > tall(I.ART.hunter.frames[9]) + 8, `${heap[3]}`);
    assert.ok(heap[1] <= diner, `${heap[1]} rows against ${diner}`);
    for (let k = 0; k < 3; k++) assert.ok(heap[k] < heap[k + 1], `${heap}`);
    assert.deepEqual(heap.slice(4), heap.slice(0, 4), "snow does not change its height");
  });
  test("one stall on Saturday morning; more on Friday evening, at night and on Sunday morning", () => {
    const n = (o) => CELLS.map(([phase, rising]) => I.plan(ctx({ ...o, phase, rising })).stalls);
    assert.deepEqual(n({ part: "lead" }), [0, 0, 0, 0, 2, 2]);
    assert.deepEqual(n({ dayIndex: 0 }), [1, 1, 1, 1, 2, 2]);
    assert.deepEqual(n({ dayIndex: 1 }), [2, 2, 2, 1, 1, 0]);
  });
  test("where she stands beside a thing: on her side of it, on the other where only that is free, never in front of it where there is room", () => {
    const R = I.REACH[3], at = (it, others, side, l = 20, r = 340) => I.standBy(l, r, it, [it, ...others], side, R);
    const clear = ([x, end], it) => (end > 0 ? x + R[0] <= it[0] : x - R[0] >= it[1]);
    for (const side of [1, -1]) {
      const got = at([120, 240], [], side);
      assert.deepEqual([got[1], got[2]], [side, 0]);
      assert.ok(clear(got, [120, 240]), `${got}`);
    }
    // the diners' table on the right: from either side she stands on the left
    for (const side of [1, -1]) assert.deepEqual(at([120, 242], [[250, 340]], side).slice(1), [1, 0]);
    // a narrow card, the heap at its left end: on the right, whichever way she comes
    for (const side of [1, -1]) assert.deepEqual(at([24, 146], [], side, 20, 220).slice(1), [-1, 0]);
    // no room at all: the end where she covers least, inside the card
    const tight = at([24, 146], [], 1, 20, 160);
    assert.ok(tight[0] >= 32 && tight[0] <= 148 && tight[2] > 0, `${tight}`);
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
    for (const n of ["hunter", "hunterLaden", "hunterFull", "holder", "cook"]) {
      assert.deepEqual(size(n), [18, 22, 12], n);
      for (const k of ["Snow", "Shades"]) assert.deepEqual(size(n + k), [20, 24, 12], n + k);
    }
    for (const n of ["dinerA", "dinerB"]) assert.deepEqual(size(n), [11, 17, 4], n);
    assert.deepEqual(size("heap"), [54, 40, 8]);
    assert.deepEqual(size("floorLamp")[2], 2);
  });
  test("a mouth on the smile (frame 8) of the hunter and the stallholder, none on their other faces", () => {
    const mouth = (n, f) => A[n].frames[f].slice(0, 8).join("").split("d").length - 1;
    for (const n of ["hunter", "holder"]) for (let f = 0; f < 12; f++) assert.equal(mouth(n, f), f === 8 ? 5 : 0, `${n} ${f}`);
    // once she has a find she keeps smiling, but for the look up
    for (const n of ["hunterLaden", "hunterFull"]) for (let f = 0; f < 12; f++) assert.equal(mouth(n, f), f === 10 ? 0 : 5, `${n} ${f}`);
  });
  test("the things drawn are these and no others", () => {
    // any new picture must be held against the brief's "must not show" first: no flag, drink, sign or price
    assert.deepEqual(Object.keys(A).filter((n) => !/(Snow|Shades)$/.test(n)).sort(), ["books", "bowl", "box", "cage", "chair", "chairUp", "chalk", "coin", "cone", "cook", "dinerA", "dinerB", "door",
      "floorLamp", "heap", "holder", "hunter", "hunterFull", "hunterLaden", "parasol", "pot", "shade", "sheet", "shell", "stall", "table", "tableLamp", "teddy", "torch", "wisp"]);
    assert.equal(I.BL_PAL.s, T.PAL.s, "skin is the shared skin");
  });
});
