// Kronenfest: 29 June only; which scene plays at which time of day and turn;
// the climb of the date, the weather rows, the stage on a card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "kronenfest-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "warm", temperature: 22, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (phase, rising, n = 6) => Array.from({ length: n }, (_, i) => I.planOf(ctx({ phase, rising }), i).scene);

describe("Kronenfest on the calendar", () => {
  test("2027 to 2031: 29 June alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 28), null);
      assert.deepEqual(beat(y, 6, 29), [ID, "day", 0]);
      assert.equal(beat(y, 6, 30), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Kronenfest", "0.3.7", ["Transilvania"], ["romania"]]);
    assert.deepEqual(S.aka, ["Johannisfest", "Peter-und-Pauls-Tag"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the table of section 6", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => scenes(phase, rising, 1)[0]), ["green", "raise", "bind", "march", "dance", "green"]);
    assert.deepEqual(scenes("morning", true, 4), ["bind", "green", "bind", "green"]);
    assert.deepEqual(scenes("afternoon", false), ["march", "climb", "dance", "climb", "dance", "climb"]);
    assert.deepEqual(scenes("dusk", false, 4), ["dance", "coffee", "dance", "coffee"]);
  });
  test("the climb of the date: in full once, then one handful, from the fourth an empty crown", () => {
    const p = (climbs) => I.planOf(ctx(), 1, { climbs });
    assert.deepEqual([0, 1, 2, 3].map((n) => [p(n).full, p(n).handfuls, p(n).empty]), [[true, 3, false], [false, 1, false], [false, 1, false], [false, 1, true]]);
  });
  test("sweets in the grass at dusk and at night", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).grass), [false, false, false, false, true, true]);
  });
  test("weather and temperature", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ temperature: 30 }).heat, true);
    assert.equal(p({ temperature: 27 }).heat, false);
    assert.deepEqual([p({}).outfit, p({ temperature: 27 }).outfit, p({ band: "cold", temperature: 6 }).outfit], ["s", "h", "c"]);
    assert.equal(p({ family: "rain", condition: "rainy" }).outfit, "r");
    assert.equal(p({ family: "storm", condition: "lightning-rainy", temperature: 33 }).storm, true);
    assert.equal(p({ family: "exceptional" }).storm, true);
    assert.equal(p({ family: "snow", band: "freezing", temperature: -3 }).outfit, "n");
  });
});

describe("the stage", () => {
  const card = (width, top) => ({ el: {}, width, top, l: 8, r: 8 + width });
  const view = { y: 60, w: 390 };
  test("three persons tall, two where the room is short, none below", () => {
    assert.equal(I.stageOn([card(374, 400)], view).h, I.TALL);
    assert.equal(I.stageOn([card(374, 180)], view).h, I.LOWER);
    assert.equal(I.stageOn([card(374, 120)], view).mode, "walk");
    assert.equal(I.TALL, 3 * 46);
  });
  test("a card under 240 px: the walk, so that the climber is never cut off", () => {
    for (const w of [390, 500, 1280]) {
      const s = I.stageOn([card(230, 400)], { y: 60, w });
      assert.equal(s.mode, "walk");
      assert.equal(I.formOf("climb", s), "walk");
    }
  });
  test("the trunk and the climber's head stay below the top of the free space", () => {
    for (let top = 120; top < 600; top++) {
      const s = I.stageOn([card(374, top)], view);
      if (s.mode === "wide") assert.ok(top - s.h - 4 >= view.y, `${top}`);
    }
  });
});

describe("the sprites", () => {
  test("no figure has an umbrella place, every outfit of a figure is one size", () => {
    const art = S.art;
    for (const who of Object.keys(I.WHO)) {
      for (const o of ["s", "h", "c", "r", "n"]) {
        const f = art[`${who}_${o}`].frames;
        assert.equal(f.length, art[`${who}_s`].frames.length);
        assert.equal(f[0].length, art[`${who}_s`].frames[0].length);
      }
    }
  });
});
