// Midwinterhoornblazen (Overijssel and Gelderland, the first Sunday of
// Advent): one day on the calendar, one scene for each time of day (the horn
// wetted and laid on the well, the maker at the bench, the call over the
// well and its answer at dusk, the walk home in the evening), the plan in
// every weather, and the sprite rules (the horn longer than the blower is
// wide, the call a pale arc and nothing else).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "midwinterhoorn-nl";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "dusk", rising: false, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
// the first Sunday of Advent, worked out by hand: the Sunday on or after 27 November
const SUNDAYS = { 2027: [11, 28], 2028: [12, 3], 2029: [12, 2], 2030: [12, 1], 2031: [11, 30] };

describe("Midwinterhoornblazen on the calendar", () => {
  test("2027 to 2031: the first Sunday of Advent only, no lead-up, no afterglow", () => {
    const at = (y, m, d, n) => { const t = new Date(Date.UTC(y, m - 1, d + n)); return beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); };
    for (const [ys, [m, d]] of Object.entries(SUNDAYS)) {
      const y = +ys;
      assert.equal(new Date(Date.UTC(y, m - 1, d)).getUTCDay(), 0, `${y}: a Sunday`);
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}-${m}-${d}`);
      assert.equal(at(y, m, d, -1), null, `${y}: the Saturday before`);
      assert.equal(at(y, m, d, 1), null, `${y}: the Monday after`);
      assert.equal(at(y, m, d, -7), null, `${y}: the Sunday before`);
      assert.equal(at(y, m, d, 7), null, `${y}: the second Sunday of Advent`);
    }
    assert.equal(beat(2027, 11, 27), null, "27 November 2027 is a Saturday");
    assert.equal(beat(2030, 11, 27), null, "27 November 2030 is a Wednesday");
  });
  test("the facts: the Sunday on or after 27 November, no lead or after, every phase, the Netherlands, Overijssel and Gelderland, snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 4), ["weekdayOnOrAfter", 11, 27, 0]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["Overijssel", "Gelderland"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Midwinterhoornblazen");
    assert.equal(S.since, "0.3.0");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; an unknown rising at night is the evening", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["nat", "nat", "maken", "maken", "blazen", "thuis"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), I.SCENE_OF);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "thuis");
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...new Set(I.SCENE_OF)].sort(), "every scene played is written, and every scene written is played");
  });
  test("a day with no dusk still plays: a polar night has the wetting and the walk home, a polar day the wetting and the maker", () => {
    const night = [ctx({ phase: "night", rising: true }), ctx({ phase: "night", rising: false })].map(I.sceneOf);
    assert.deepEqual(night, ["nat", "thuis"]);
    const day = [ctx({ phase: "morning", rising: true }), ctx({ phase: "afternoon", rising: false })].map(I.sceneOf);
    assert.deepEqual(day, ["maken", "maken"]);
  });
  test("what stands where: the horn waits on the well at dusk only; the far farm at dusk and in the evening, its blower out at dusk only; the afternoon carries on the morning's groove", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).well), [0, 0, 0, 0, 2, 0]);
    assert.deepEqual(cells().map((c) => I.plan(c).farm), [false, false, false, false, true, true]);
    assert.deepEqual(cells().map((c) => I.plan(c).who), [0, 0, 0, 0, 1, 0]);
    assert.deepEqual(cells().map((c) => I.plan(c).bench), [0, 0, 0, 1, 0, 0]);
  });
  test("the plan, named cases: two rounds of call and answer, one in wild weather; the far farm faint in fog, lit from dusk and in fog; snow on the scenery", () => {
    const at = (family, band, phase, rising = false) => I.plan(ctx({ family, condition: FAMILIES[family], band, phase, rising }));
    assert.equal(at("clear", "cold", "dusk").rounds, 2);
    assert.equal(at("storm", "cool", "dusk").rounds, 1);
    assert.equal(at("exceptional", "mild", "dusk").rounds, 1);
    assert.equal(at("fog", "cold", "dusk").faint, true);
    assert.equal(at("clear", "cold", "dusk").faint, false);
    assert.equal(at("clear", "cold", "dusk").lit, true);
    assert.equal(at("clear", "cold", "night").lit, true);
    assert.equal(at("clear", "cold", "afternoon").lit, false);
    assert.equal(at("fog", "cold", "afternoon").lit, true);
    assert.equal(at("snow", "freezing", "dusk").snow, true);
    assert.equal(at("rain", "mild", "dusk").snow, false);
    assert.equal(at("clear", "freezing", "dusk").slip, true, "ice: one slip on the way");
    assert.equal(I.farmFrame(at("snow", "cold", "dusk"), 2), 2 + 3 + 6);
    assert.equal(I.farmFrame(at("clear", "cold", "afternoon"), 1), 1);
  });
  test("every weather, band and time of day has a plan for a written scene", () => {
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${f} ${band} ${c.phase}`);
      assert.ok([1, 2].includes(P.rounds));
      assert.ok(I.farmFrame(P, 2) < I.FARM.length);
    }
  });
});

describe("the pictures", () => {
  const span = (rows, re) => { let a = Infinity, b = -Infinity; rows.forEach((r) => [...r].forEach((c, x) => { if (re.test(c)) { a = Math.min(a, x); b = Math.max(b, x); } })); return b - a + 1; };
  test("the horn held out to blow is well over twice as long as the blower is wide, and its mouthpiece is at the mouth", () => {
    const horn = span(I.LOAD[I.LD.blow], /[Hhmq]/), wide = span(I.BLAZER[I.BF.blow], /[CSsLkcN]/);
    assert.ok(horn >= 2 * wide, `horn ${horn} px, blower ${wide} px`);
    const mouth = I.LOAD[I.LD.blow][I.LOAD_OY + I.HORN.blow[1]][I.LOAD_OX + I.HORN.blow[0]];
    assert.equal(mouth, "m", "the elder mouthpiece at the lips");
    assert.ok(span(I.LOAD[I.LD.carry], /[Hhmq]/) >= 2 * wide, "on the shoulder too");
  });
  test("what is carried: the bucket with the horn on the way and tipped when pouring, the horn alone after, nothing when it is laid down", () => {
    const L = I.LOAD, has = (f, re) => re.test(chars(f));
    assert.ok(L.every((f) => f.length === L[0].length && f.every((r) => r.length === L[0][0].length)));
    assert.ok(has(L[I.LD.carry], /I/) && has(L[I.LD.carry], /H/));
    assert.ok(has(L[I.LD.pour], /I/) && has(L[I.LD.pour], /W/), "the bucket tipped, the water running");
    assert.ok(!has(L[I.LD.horn], /I/) && has(L[I.LD.horn], /H/));
    assert.ok(!has(L[I.LD.blow], /[IW]/));
    assert.doesNotMatch(chars(L[I.LD.none]), /[^.]/);
  });
  test("the well: bare, the bucket at its foot, then the horn across the rim; snow on the same; a dark opening", () => {
    const W = I.WELL;
    assert.equal(W.length, 6);
    assert.ok(!/I/.test(chars(W[0])) && /I/.test(chars(W[1])) && /H/.test(chars(W[2])) && !/H/.test(chars(W[1])));
    for (let f = 0; f < 3; f++) { assert.match(chars(W[f]), /q{10}/); assert.match(chars(W[f + 3]), /n{10}/); assert.doesNotMatch(chars(W[f]), /n/); }
  });
  test("the far farm: nobody, a blower with the horn down, blowing; the window dark or lit; snow on the roof", () => {
    const F = I.FARM, figure = (f) => /C/.test(chars(f));
    assert.equal(F.length, 12);
    for (let f = 0; f < 12; f++) {
      assert.equal(figure(F[f]), f % 3 > 0, `frame ${f}`);
      assert.equal(/F/.test(chars(F[f])), Math.floor(f / 3) % 2 === 1, `window in frame ${f}`);
      assert.equal(/n/.test(chars(F[f])), f >= 6, `snow in frame ${f}`);
    }
    assert.notEqual(chars(F[1]), chars(F[2]), "the horn raised to blow");
  });
  test("the bench: the split trunk's hollow grows; the maker holds a gouge at work", () => {
    const g = (f) => (chars(f).match(/G/g) || []).length;
    assert.equal(g(I.BENCH[0]), 0);
    assert.ok(g(I.BENCH[1]) > 0 && g(I.BENCH[2]) > g(I.BENCH[1]));
    I.MF.work.forEach((f) => assert.match(chars(I.MAKER[f]), /i/));
  });
  test("the call is a pale arc only, growing; nothing written anywhere", () => {
    assert.equal(I.ARC.length, 3);
    I.ARC.forEach((f) => assert.doesNotMatch(chars(f), /[^.A]/));
    const n = I.ARC.map((f) => (chars(f).match(/A/g) || []).length);
    assert.ok(n[0] < n[1] && n[1] < n[2]);
  });
  test("every sprite's frames are one size", () => {
    for (const [k, a] of Object.entries(I.ART)) assert.ok(a.frames.every((f) => f.length === a.frames[0].length && f.every((r) => r.length === a.frames[0][0].length)), k);
  });
});
