// Olentzero: 24 December and the day before (2027 to 2031, nothing on 22 or
// 25 December), the scene of every part and time of day, what the weather
// changes, and the sprite rules (soot only as smudges on an ordinary face, no
// red and no white beard on him, a pipe with no smoke, the figure's straw, no
// flame in the hearth).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "olentzero-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...extra });
const cells = (part) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, phase, rising })).scene);
const chars = (frame) => new Set(frame.join(""));

describe("Olentzero on the calendar", () => {
  test("2027 to 2031: the show's own day on 23 Dec, the day on 24 Dec; nothing on 22 or 25 Dec", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 22), null, `${y}`);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, 12, 25), null, `${y}`);
    }
  });
  test("the facts: France, regional, fixed 24 Dec, one day before and none after, the other names", () => {
    assert.deepEqual(S.date.how, ["fixed", 12, 24, 12, 24]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Nouvelle-Aquitaine"]);
    assert.equal(S.name, "Olentzero");
    assert.deepEqual(S.aka, ["Olentzaro", "Orentzaro", "Onentzaro"]);
    assert.equal(S.since, "0.3.4");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `${ID}:${part}`, preview: { date: "2027-12-01" } }));
      assert.deepEqual([b.id, b.part], [ID, part]);
    }
  });
});

describe("the story", () => {
  test("the 23rd: the figure is stuffed by day; the mountain alone by night and at dawn", () => {
    assert.deepEqual(cells("lead"), ["smoke", "smoke", "stuff", "stuff", "stuff", "smoke"]);
  });
  test("the 24th: the round by day, the lamp and the man on the path at dusk, he comes at night", () => {
    assert.deepEqual(cells("day"), ["smoke", "smoke", "round", "round", "lamp", "comes"]);
    assert.equal(I.plan(ctx({ phase: "night", rising: null })).scene, "comes", "an unknown rising is the evening");
  });
  test("every part, phase and weather has a scene; the weather changes only what it should", () => {
    for (const part of ["lead", "day"]) for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const [phase, rising] of CELLS) {
      const p = I.plan(ctx({ part, phase, rising, family: f, condition, band }));
      assert.ok(I.SCENES.includes(p.scene));
      assert.equal(p.sheet, f === "rain" || f === "storm");
      assert.equal(p.snow, f === "snow");
      assert.equal(p.hurry, f === "storm" || f === "exceptional");
      assert.equal(p.low, f === "storm");
    }
    assert.equal(I.plan(ctx({ condition: "windy", family: "clear" })).low, true, "the beret pulled low in wind");
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).lamp, true);
  });
});

describe("the art", () => {
  test("he is not Father Christmas and his face is not darkened: skin with a few smudges, no red coat, no white beard", () => {
    for (const f of I.OLEN) {
      const c = chars(f);
      assert.ok(!c.has("r") && !c.has("w") && !c.has("n"), "no red, no white");
      const all = f.join(""), skin = all.split("s").length - 1, soot = all.split("M").length - 1;
      assert.ok(soot >= 2 && skin > soot * 4, `smudges only: ${soot} of soot on ${skin} of skin`);
      assert.ok(c.has("B") && c.has("J") && c.has("b"), "beret, sack, pipe");
    }
  });
  test("the straw figure: straw, a sackcloth face; the beret and the pipe only when it is finished", () => {
    for (const [i, f] of I.MAKING.entries()) {
      const c = chars(f), stage = i % 3;
      assert.ok(c.has("y") && (c.has("h") || c.has("H")) && !c.has("s"), `${i}: straw and sackcloth, no skin`);
      assert.equal(c.has("B"), stage === 2, `${i}: the beret`);
    }
  });
  test("the round: four children under the figure in every frame", () => {
    for (const f of I.LITTER) assert.ok(chars(f).has("s") && chars(f).has("B"));
    assert.equal(I.BEARERS.length, 4);
  });
  test("the hearth holds embers and no flame sprite that changes: one frame for each look, the man never drawn in it", () => {
    assert.equal(I.ROOM.length, 2);
    for (const f of I.ROOM) assert.ok(chars(f).has("E") && !chars(f).has("s"));
  });
  test("every frame of a sprite has one size, and every character has a colour", () => {
    for (const [n, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, n);
      for (const row of f) {
        assert.equal(row.length, a.frames[0][0].length, n);
        for (const ch of row) if (ch !== ".") assert.ok(a.pal[ch], `${n}: ${ch}`);
      }
    }
  });
});
