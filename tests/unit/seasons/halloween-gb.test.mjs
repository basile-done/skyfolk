// Halloween in Scotland: 31 October only (2027 to 2031), what stands at each
// time of day (never less than the hour before, raised by what the date has
// seen), which stations stand on one, two or three cards, the figures' places
// with a station at the left end, the middle and the right end of a card, the
// plan in every weather, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "halloween-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (ci, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[ci][0], rising: CELLS[ci][1], ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };

describe("Halloween (Scotland) on the calendar", () => {
  test("31 October 2027 to 2031, and nothing the day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 10, 31), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 10, 30), null, `${y}`);
      assert.equal(beat(y, 11, 1), null, `${y}`);
    }
  });
  test("the facts: the day only, from one constant; the United Kingdom calendar, Scotland", () => {
    assert.deepEqual(S.date.how, ["fixed", 10, 31, 10, 31]);
    assert.deepEqual([I.PARTS.lead.days, I.PARTS.after.days], [0, 0]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Scotland"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2027-06-01" } })).id, ID);
  });
});

describe("the day, hour by hour", () => {
  test("a scene for each time of day, the turn at the door at dusk and in the evening", () => {
    assert.deepEqual(CELLS.map((_, ci) => I.plan(ctx(ci)).scene), I.SCENES);
    assert.deepEqual(I.SCENES.slice(4), ["guising", "guisingLate"]);
  });
  test("what stands never falls from one hour to the next: turnip, apples, scones", () => {
    for (const st of [{}, { filled: true }, { hung: true }, { carved: true }, { bitten: 1 }, { bitten: 2 }]) {
      const day = CELLS.map((_, ci) => I.plan(ctx(ci), st));
      for (const k of ["neep", "apples", "scone"]) for (let i = 1; i < 6; i++) assert.ok(day[i][k] >= day[i - 1][k], `${k} ${i} ${JSON.stringify(st)}`);
    }
    assert.deepEqual(CELLS.map((_, ci) => I.plan(ctx(ci)).neep), [0, 0, 1, 1, 3, 3]);
  });
  test("what the date has seen stays: the face once cut, the apples once in, a bitten scone", () => {
    assert.equal(I.plan(ctx(3), { carved: true }).neep, 2);
    assert.equal(I.plan(ctx(1), { filled: true }).apples, 3);
    assert.equal(I.plan(ctx(3), { bitten: 2 }).scone, 3);
    assert.equal(I.plan(ctx(3), { bitten: 1 }).scone, 2);
  });
  test("a plan for every weather and temperature, the same scene in all", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of ["freezing", "cold", "cool", "mild", "warm", "hot"]) {
      for (let ci = 0; ci < 6; ci++) assert.equal(I.plan(ctx(ci, { family, condition, band })).scene, I.SCENES[ci]);
    }
    assert.equal(I.plan(ctx(4, { band: "hot" })).ajar, true);
    assert.equal(I.plan(ctx(3, { family: "fog" })).lit, true);
    assert.equal(I.plan(ctx(3)).lit, false);
  });
});

describe("stations and places", () => {
  test("the doorstep alone keeps one card at dusk; fewer cards than stations take turns by day", () => {
    const dusk = I.plan(ctx(4)), noon = I.plan(ctx(3));
    assert.deepEqual(I.standing(dusk, 3, 0), ["door", "basin", "scones"]);
    for (let t = 0; t < 4; t++) assert.deepEqual(I.standing(dusk, 1, t), ["door"]);
    assert.deepEqual([0, 1, 2].map((t) => I.standing(noon, 1, t)[0]), ["door", "basin", "scones"]);
    assert.deepEqual([0, 1].map((t) => I.standing(noon, 2, t)), [["door", "basin"], ["door", "scones"]]);
    assert.equal(I.standing(noon, 0, 1).length, 1);
  });
  test("at the left end, the middle and the right end of a card the figures stand on the side with room, apart, off the station and on the card", () => {
    const l = 100;
    for (const kind of ["door", "basin", "scones"]) {
      // a card wide enough for the core to slide the station anywhere along it
      const w = I.BOX[kind].w, r = l + w + 2 * I.NEED[kind] + 12;
      for (const x of [l + 6, Math.round((l + r - w) / 2), r - 6 - w]) {
        const s = I.sideOf(x, w, l, r), n = kind === "door" ? 3 : 1;
        const at = I.places(x, w, s, n, kind === "door" ? { first: 22, step: 34 } : {});
        for (const c of at) {
          assert.ok(c + 14 <= x || c - 14 >= x + w, `${kind} at ${x}: ${c} on the station`);
          assert.ok(c - 14 >= l && c + 14 <= r, `${kind} at ${x}: ${c} off the card`);
        }
        for (let i = 1; i < at.length; i++) assert.ok(Math.abs(at[i] - at[i - 1]) >= 28);
      }
    }
  });
});

describe("the sprites", () => {
  test("three guisers and a child of one size, ten and nine frames; no slip frame is used", () => {
    for (const id of I.GUISERS) assert.equal(I.ART[id].frames.length, 10, id);
    assert.equal(I.ART.kid.frames.length, 9);
    assert.equal(I.ART.adult.frames.length, 9);
    assert.equal(I.FR.slip, undefined);
  });
  test("the masks and the sheet show card and cloth where a face would be, no skin and no paint", () => {
    for (const id of I.GUISERS) for (const f of I.ART[id].frames) for (const row of f.slice(0, 6)) {
      assert.ok(!/[rdbuvgeo]/.test(row), `${id}: ${row}`);
      assert.ok((row.match(/[s12]/g) || []).length <= 1, `${id}: a hand at most, ${row}`);
    }
  });
  test("the turnip: sliced off flat, two triangles for eyes, lit only in its last frame", () => {
    const [whole, cut, face, lit] = I.ART.neep.frames.map((f) => f.join(""));
    assert.ok(!whole.includes("K") && cut.includes("K"));
    assert.ok(!cut.includes("k") && face.includes("k"));
    assert.ok(!face.includes("Y") && lit.includes("Y"));
  });
});
