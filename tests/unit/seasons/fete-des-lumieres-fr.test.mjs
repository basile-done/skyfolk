// Le 8 décembre (Lyon): the lead-up of one day and the evening of the 8th
// (dusk and night only), the scene for each time of day, the answer to every
// weather (the glasses behind the panes in rain and storm, the first candle
// after the sky clears, the shielded flame, the brushed ledge, the soft
// discs in fog), and the sprite rules (the glasses, the windows).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "fete-des-lumieres-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const PHASES = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", phase: "dusk", rising: false, wet: 0, ...extra });
const chars = (rows) => rows.join("");

describe("Le 8 décembre on the calendar", () => {
  test("2027 to 2031: the lead-up on 7 December, the day on the 8th, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 6), null, `${y}`);
      assert.deepEqual(beat(y, 12, 7), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 8), [ID, "day", 0]);
      assert.equal(beat(y, 12, 9), null, `${y}`);
    }
  });
  test("the facts: fixed 8 Dec, the 8th at dusk and night only, France, Auvergne-Rhône-Alpes, its names", () => {
    assert.deepEqual(S.date.how.slice(0, 3), ["fixed", 12, 8]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.equal(S.parts.lead.phases, undefined);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Auvergne-Rhône-Alpes"]);
    assert.equal(S.name, "Le 8 décembre");
    assert.deepEqual(S.aka, ["Fête des Lumières", "Les Illuminations", "lumignons"]);
  });
});

describe("the story", () => {
  test("the lead-up is ready at every time; the 8th waits in the small hours, lights at dusk, glows at night", () => {
    assert.deepEqual(PHASES.map(([phase, rising]) => I.sceneOf(ctx({ part: "lead", phase, rising }))), Array(6).fill("ready"));
    assert.deepEqual(PHASES.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["waiting", "none", "none", "none", "lighting", "evening"]);
  });
  test("rain and storm: behind the panes, unlit at dusk, lit indoors at night, nobody strolling", () => {
    for (const f of ["rain", "storm", "exceptional"]) {
      const at = (extra) => I.plan(ctx({ family: f, condition: FAMILIES[f], ...extra }));
      assert.deepEqual([at({}).inside, at({}).lit, at({}).street], [true, false, null], f);
      assert.deepEqual([at({ phase: "night" }).inside, at({ phase: "night" }).lit, at({ phase: "night" }).street], [true, true, null], f);
      assert.equal(at({ phase: "night", rising: true }).lit, false, f);
    }
  });
  test("the sky has cleared (dry, the cards still wet): one candle first; not while it rains, not on the lead-up", () => {
    assert.equal(I.plan(ctx({ wet: 3 })).clearing, true);
    assert.equal(I.plan(ctx({ wet: 3, phase: "night" })).clearing, true);
    assert.equal(I.plan(ctx({ wet: 3, family: "rain", condition: "rainy" })).clearing, false);
    assert.equal(I.plan(ctx({ wet: 3, part: "lead" })).clearing, false);
    assert.equal(I.plan(ctx()).clearing, false);
  });
  test("wind, snow and fog", () => {
    assert.equal(I.plan(ctx({ condition: "windy", family: "partly" })).wind, true);
    assert.equal(I.plan(ctx({ condition: "windy", family: "partly", part: "lead" })).wind, false, "no flame to shield on the lead-up");
    assert.equal(I.plan(ctx()).wind, false);
    assert.equal(I.plan(ctx({ family: "snow", condition: "snowy" })).snow, true);
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).fog, true);
  });
  test("who is in the street: the neighbour with the bag, the late passer, the family at night", () => {
    assert.equal(I.plan(ctx({ part: "lead" })).street, "carrier");
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).street, "passer");
    assert.equal(I.plan(ctx()).street, null);
    assert.equal(I.plan(ctx({ phase: "night" })).street, "family");
  });
  test("every weather, band and phase has a plan", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of PHASES) for (const part of ["lead", "day"]) {
      const P = I.plan(ctx({ family, condition, band, phase, rising, part }));
      assert.ok(["ready", "waiting", "lighting", "evening", "none"].includes(P.scene));
    }
  });
  test("one to three house fronts, never wider than the card", () => {
    for (const w of [90, 150, 210, 370, 900]) {
      const n = I.unitsFor(w);
      assert.ok(n >= 1 && n <= 3);
      assert.ok(I.streetW(n) <= Math.max(w, I.streetW(1)));
    }
  });
});

describe("the pictures", () => {
  test("the glass: five colours, each unlit and lit; only the lit ones have a flame", () => {
    assert.equal(I.GLASSES.length, 10);
    I.GLASSES.forEach((g, i) => {
      assert.equal(g.length, 9);
      assert.ok(g.every((r) => r.length === 7));
      assert.equal(/[fI]/.test(chars(g)), i % 2 === 1, `glass ${i}`);
      assert.match(chars(g), /K/, "the candle is there unlit too");
    });
  });
  test("the house fronts: three walls, dark, warm and open, with and without snow", () => {
    assert.equal(I.HOUSES.length, 18);
    assert.ok(I.HOUSES.every((h) => h.length === 30 && h.every((r) => r.length === 32)));
    for (const t of [0, 1, 2]) for (const face of [0, 1, 2]) {
      assert.doesNotMatch(chars(I.HOUSES[I.houseFrame(t, face, false)]), /n/);
      assert.match(chars(I.HOUSES[I.houseFrame(t, face, true)]), /n/);
    }
  });
  test("the people in the street: one size per figure, nobody with a flame", () => {
    for (const [name, [frames]] of Object.entries(I.WALKERS)) {
      assert.equal(frames.length, 9, name);
      assert.ok(frames.every((f) => f.length === frames[0].length && f.every((r) => r.length === frames[0][0].length)), name);
      assert.ok(frames.every((f) => !/[fI]/.test(chars(f))), name);
    }
  });
});
