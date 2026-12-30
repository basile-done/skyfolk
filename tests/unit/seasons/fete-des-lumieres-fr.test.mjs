// Le 8 décembre: the dates, which scene plays when, the ledges and the
// weather's choices, the street's layout on a card, the walkers' sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "fete-des-lumieres-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 5, phase: "dusk", rising: false, wet: 0, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Le 8 décembre on the calendar", () => {
  test("2027 to 2031: the 7th leads, the 8th is the day, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 6), null);
      assert.deepEqual(beat(y, 12, 7), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 8), [ID, "day", 0]);
      assert.equal(beat(y, 12, 9), null);
    }
  });
  test("the card's fields", () => {
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual(S.region, ["Auvergne-Rhône-Alpes"]);
    assert.deepEqual(S.aka, ["Fête des Lumières", "Les Illuminations", "lumignons"]);
  });
});

describe("the story", () => {
  test("the lead-up: dark, glasses by day, the line-up in the evening", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ part: "lead", phase, rising })).scene), ["dark", "dark", "glasses", "glasses", "lineup", "lineup"]);
  });
  test("the day: dark in the small hours; first once at dusk, then street; street and stroll in turn at night", () => {
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).scene, "dark");
    assert.deepEqual([I.plan(ctx(), {}).opener, I.plan(ctx(), {}).scene], ["first", "street"]);
    assert.equal(I.plan(ctx(), { first: true }).opener, undefined);
    const night = I.plan(ctx({ phase: "night" }));
    assert.deepEqual([night.opener, night.scene], ["street", "stroll"]);
    const storm = I.plan(ctx({ phase: "night", family: "storm", condition: "lightning-rainy" }));
    assert.deepEqual([storm.opener, storm.scene], [undefined, "street"]);
  });
  test("the ledges: bare until dusk of the 7th, then unlit, lit from dusk of the 8th", () => {
    const at = (part) => CELLS.map(([phase, rising]) => I.ledges(ctx({ part, phase, rising })));
    assert.deepEqual(at("lead"), ["bare", "bare", "bare", "bare", "unlit", "unlit"]);
    assert.deepEqual([at("day")[0], at("day")[4], at("day")[5]], ["unlit", "lit", "lit"]);
  });
  test("weather and heat", () => {
    const w = (o) => I.weatherOf(ctx(o)), v = (o) => I.variantOf(w(o));
    assert.equal(v({ family: "rain", condition: "rainy" }), "hood");
    assert.equal(v({ family: "snow", condition: "snowy", band: "freezing", temperature: -3 }), "snow");
    assert.equal(v({ band: "freezing", temperature: -3 }), "cold");
    assert.equal(v({ condition: "windy" }), "wind");
    assert.equal(v({ temperature: 27, band: "hot" }), "hot");
    assert.equal(w({ temperature: 24 }).hot, false);
    assert.equal(w({ wet: 3 }).cleared, true);
    assert.equal(w({ wet: 3, family: "rain", condition: "rainy" }).cleared, false);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
  });
});

describe("the stage and the sprites", () => {
  test("three fronts from 260 px, two from 200, one floor in a low gap, none on a small card", () => {
    assert.equal(I.stageOn(199, 300), null);
    assert.equal(I.stageOn(366, 80), null);
    assert.deepEqual([I.stageOn(230, 300).n, I.stageOn(230, 300).floors], [2, 2]);
    assert.deepEqual([I.stageOn(366, 300).n, I.stageOn(366, 100).floors], [3, 1]);
    for (const w of [200, 230, 260, 366, 600]) for (const room of [100, 300]) {
      const at = I.stageOn(w, room);
      assert.ok(at.w <= w, `${w}`);
      for (const id of ["gran", "bearded"]) assert.ok(at.windows.some((x) => x.id === id), `${w} ${id}`);
    }
  });
  test("five glasses to a wide window, three to a small one", () => {
    assert.equal(I.slotsOf(32).length, 5);
    assert.equal(I.slotsOf(22).length, 3);
  });
  test("the cat: a forepaw over a glass, then a hind paw, the body level", () => {
    assert.ok(I.CAT[2][2].includes("w"), "a forepaw as high as a glass");
    assert.ok(I.CAT[4][5].startsWith("w"), "a hind paw lifted behind");
    for (const f of I.CAT) assert.ok(f[f.length - 1].includes("w"), "a paw on the ledge in every frame");
    assert.ok(I.CAT.every((f) => f.length === I.CAT[0].length && f[0] === I.CAT[0][0]), "the head at one height");
    for (const w of [260, 366]) {
      const at = I.stageOn(w, 300), zones = I.catZones(at);
      assert.equal(zones.length, at.windows.filter((x) => x.floor === 1).length);
      for (const [a, b] of zones) for (let x = a - 20; x <= b - 20; x += 4) assert.ok(I.catOver(zones, x), `steps at ${x}`);
    }
  });
  test("a breath is on the side the face looks to", () => {
    for (const who of ["gran", "boy"]) {
      const at = (look) => I.puffAt({ who, cx: 16, look });
      assert.ok(at("left").dir < 0 && at("left").x + 10 <= 32, `${who} left`);
      assert.ok(at("right").dir > 0 && at("right").x >= 32, `${who} right`);
    }
  });
  test("a breath starts at the mouth", () => {
    assert.deepEqual(I.mouthOf({ who: "boy", cx: 23, look: "down" }), [23, 10]);
    assert.deepEqual(I.mouthOf({ who: "gran", cx: 9, look: "front" }), [9, 7]);
  });
  test("warm-faced strollers in every dress", () => {
    for (const who of ["old", "mother", "father"]) for (const v of Object.keys(I.VARS)) assert.equal(I.ART[`${who}-${v}-warm`].frames.length, 9);
  });
  test("every walker has all nine frames in every dress; no umbrella in the show's art", () => {
    for (const who of Object.keys(I.FOLK)) for (const v of Object.keys(I.VARS)) assert.equal(I.ART[`${who}-${v}`].frames.length, 9);
    assert.ok(Object.keys(I.ART).every((n) => !n.includes("umbrella")));
  });
});
