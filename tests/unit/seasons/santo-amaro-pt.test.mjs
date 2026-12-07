// Santo Amaro (Madeira, 15 January): one day on the calendar, one scene for
// each time of day (the look in at the full cupboard, the lapinha taken
// down, the visit with the broom, the last broa and the empty tin, the doors
// closed and the broom leaned against them), the plan in every weather, and
// the sprite rules (no Child on the stand, a plain bottle and two tiny
// glasses that never leave the shelf, the broom in hand).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "santo-amaro-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, dark: false, ...extra });
// the six cells of the day: the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");

describe("Santo Amaro on the calendar", () => {
  test("2027 to 2031: 15 January only, no lead-up, no afterglow", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 1, 14), null, `${y}`);
      assert.deepEqual(beat(y, 1, 15), [ID, "day", 0]);
      assert.equal(beat(y, 1, 16), null, `${y}`);
    }
  });
  test("the facts: fixed 15 Jan, no lead or after, Portugal, Madeira (a regional holiday), snow caps, its name", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 1, 15]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["portugal"]);
    assert.deepEqual(S.region, ["Madeira"]);
    assert.notEqual(S.region[0], "nationwide");
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Santo Amaro");
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part, b.dayIndex], [ID, "day", 0]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; an unknown rising at night is the evening", () => {
    assert.deepEqual(cells().map(I.sceneOf), ["espreitar", "espreitar", "desmanchar", "visita", "ultima", "fechar"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), I.SCENE_OF);
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: null })), "fechar");
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...new Set(I.SCENE_OF)].sort(), "every scene played is written, and every scene written is played");
  });
  test("the stand is dressed until the morning's packing and bare after; the cupboard full until the visits, empty in the evening", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).lap), [0, 0, 0, 4, 4, 4]);
    assert.deepEqual(cells().map((c) => I.plan(c).cup), [0, 0, 0, 0, 0, 5]);
    assert.deepEqual(cells().map((c) => I.plan(c).main), ["armario", "armario", "lapinha", "armario", "armario", "armario"]);
  });
  test("the plan, named cases: the window, the short visit, the umbrella shaken, out of the fog", () => {
    const at = (family, band, phase, rising = false) => I.plan(ctx({ family, condition: FAMILIES[family], band, phase, rising }));
    assert.equal(I.windowOf(at("clear", "mild", "afternoon")), 0, "a sunny mild afternoon: the window plain");
    assert.equal(I.windowOf(at("fog", "mild", "afternoon")), 1, "fog by day: lit");
    assert.equal(I.windowOf(at("snow", "mild", "morning", true)), 2, "snow by day: misted");
    assert.equal(I.windowOf(at("clear", "cold", "night")), 3, "a cold night: misted and lit");
    assert.equal(I.windowOf(at("clear", "freezing", "dusk")), 3, "a freezing dusk: misted and lit");
    assert.equal(I.windowOf(at("clear", "warm", "dusk")), 1, "a warm dusk: lit");
    const storm = at("storm", "mild", "afternoon"), wild = at("exceptional", "mild", "afternoon"), calm = at("partly", "mild", "afternoon");
    assert.deepEqual([storm.broas, storm.cake], [1, false], "a storm: one broa and no cake");
    assert.deepEqual([wild.broas, wild.cake], [1, false], "exceptional weather: the same");
    assert.deepEqual([calm.broas, calm.cake], [2, true], "otherwise two broas and the cake");
    assert.deepEqual([at("rain", "mild", "afternoon").shake, storm.shake, calm.shake], [true, true, false], "the umbrella shaken in rain and storm");
    assert.deepEqual([at("fog", "mild", "dusk").appear, calm.appear], [true, false], "out of the fog");
  });
  test("every weather, band and time of day has a plan for a written scene", () => {
    for (const [f, cond] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family: f, condition: cond, band })) {
      const P = I.plan(c);
      assert.ok(I.SCENES[P.scene], `${f} ${band} ${c.phase}`);
      assert.ok([0, 1, 2, 3].includes(I.windowOf(P)));
    }
  });
});

describe("the pictures", () => {
  test("the lapinha: dressed, then the box beside it filled and shut; no Child and no lamps on the stand", () => {
    const L = I.LAPINHA;
    assert.equal(L.length, 5);
    assert.ok(L.every((f) => f.length === L[0].length && f.every((r) => r.length === L[0][0].length)));
    assert.match(chars(L[0]), /O/); assert.match(chars(L[0]), /G/);
    assert.doesNotMatch(chars(L[0]), /X/, "no box before the packing");
    const stand = (f) => chars(f.map((r) => r.slice(0, 29)));
    assert.match(stand(L[1]), /O/); assert.doesNotMatch(stand(L[2]), /O/, "the oranges go first");
    assert.match(stand(L[2]), /G/); assert.doesNotMatch(stand(L[3]), /[GD]/, "then the wheat and the greenery");
    assert.equal(stand(L[3]), stand(L[4]), "the bare stand");
    for (const f of L) assert.doesNotMatch(chars(f), /[sFfk]/, "no Child (no skin), no lamp flame, nothing dark on the stand");
  });
  test("the cupboard: three broas, two, one, the cake gone, then the tin tipped over; the bottle and the two glasses in every open frame; nothing written", () => {
    const A = I.ARMARIO, open = [1, 2, 3, 4, 5];
    const broas = (f) => (chars(f).match(/q/g) || []).length;
    for (const i of open) {
      assert.equal((chars(A[i]).match(/V/g) || []).length, (chars(A[1]).match(/V/g) || []).length, `the bottle in frame ${i}`);
      assert.equal((chars(A[i]).match(/g/g) || []).length, 12, `the two glasses in frame ${i}`);
    }
    assert.ok(broas(A[1]) > broas(A[2]) && broas(A[2]) > broas(A[3]));
    assert.match(chars(A[3]), /E{5}/, "the cake on its plate"); assert.doesNotMatch(chars(A[4]), /E{2}/, "only crumbs of it");
    assert.match(chars(A[5]), /k/, "the empty tin's dark inside"); assert.match(chars(A[5]), /I{10}/, "the tin lies long on its side"); assert.doesNotMatch(chars(A[5]), /B{3}/, "no broa left");
    for (const i of [0, 6, 7]) assert.doesNotMatch(chars(A[i]), /[mVgBE]/, `frame ${i} is shut`);
    assert.match(chars(A[6]), /Y/); assert.match(chars(A[7]), /Y/, "the broom leans by the doors");
    assert.ok(A[6].every((r) => !/[Yh]/.test(r.slice(0, 13))) && A[7].every((r) => !/[Yh]/.test(r.slice(13))), "on the right, then on the left");
  });
  test("the people: the broom in the neighbour's hand in every frame, the sweep included, gone from the free sheet; the host carries the box only in her carrying frames and her slip with it", () => {
    const has = (f, c) => chars(f).includes(c);
    I.VIZ.frames.forEach((f, i) => assert.ok(has(f, "Y") && has(f, "h"), `broom in frame ${i}`));
    I.VIZ_FREE.frames.forEach((f, i) => assert.ok(!has(f, "Y") && !has(f, "h"), `no broom in frame ${i}`));
    I.DONA.frames.forEach((f, i) => assert.equal(has(f, "X"), [7, 8, I.DF.slip].includes(i), `box in frame ${i}`));
    assert.equal(I.VIZ.frames.length, I.VIZ_FREE.frames.length, "the broom set down: the same frames without it");
    for (const [k, frames] of Object.entries({ vizinho: I.VIZ.frames, dona: I.DONA.frames })) assert.ok(frames.every((f) => !/[Vg]/.test(chars(f))), `${k} never holds the bottle or a glass`);
  });
  test("the things that fly are biscuits, cake, fruit, wheat and greenery: never the bottle or a glass", () => {
    assert.deepEqual(Object.keys(I.PROPS).sort(), ["broa", "fatia", "laranja", "migalha", "pires", "rama"]);
    for (const [k, f] of Object.entries(I.PROPS)) assert.doesNotMatch(chars(f.flat()), /[Vg]/, k);
  });
});
