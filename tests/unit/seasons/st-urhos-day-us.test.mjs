// St. Urho's Day: 16 March alone, which scene plays in which part of the day
// and the two that take turns, the stage on a card, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "st-urhos-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 11, phase: "morning", rising: true, ...extra });

describe("St. Urho's Day on the calendar", () => {
  test("16 March, no lead-up and no afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 3, 15), null);
      assert.deepEqual(beat(y, 3, 16), [ID, "day", 0]);
      assert.equal(beat(y, 3, 17), null);
    }
  });
  test("its fields", () => {
    assert.equal(S.name, "St. Urho's Day");
    assert.deepEqual([S.since, S.version, S.cultures, S.region], ["0.3.4", 2, ["usa"], ["Finnish American communities", "Minnesota", "Michigan"]]);
    assert.deepEqual(S.aka, ["St. Urho Days", "Pyhän Urhon päivä"]);
  });
});

describe("the story", () => {
  const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  const play = (i, st) => I.plan(ctx({ phase: CELLS[i][0], rising: CELLS[i][1] }), st).play;
  test("the day's table", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => play(i, {})), ["peek", "munch", "colours", "parade", "soup", "peek"]);
  });
  test("colours and shout, parade and shout take turns", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => play(2, { n2: n })), ["colours", "shout", "colours", "shout"]);
    assert.deepEqual([0, 1, 2].map((n) => play(3, { n3: n })), ["parade", "shout", "parade"]);
  });
  test("what the date remembers: the grapes eaten, the hat set on (C17, C19)", () => {
    assert.deepEqual([I.plan(ctx(), {}).eaten, I.plan(ctx(), { eaten: true }).eaten, I.plan(ctx(), { hatted: true }).hatted], [false, true, true]);
    assert.notEqual(I.vineAt(0, false, false, false), I.vineAt(0, true, false, false));
  });
  test("weather's choices", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({ family: "storm" }).rain, p({ family: "storm" }).storm, p({ family: "rain" }).storm], [true, true, false]);
    assert.deepEqual([p({ band: "freezing" }).cold, p({ band: "hot" }).hot, p({ band: "hot", family: "rain" }).hot, p({ condition: "windy" }).wind], [true, true, false, true]);
    assert.equal(I.variantOf(p({ family: "rain" })), "Rain");
    assert.deepEqual([I.variantOf(p({ condition: "windy" }), 1), I.variantOf(p({ condition: "windy" }), -1)], ["WindF", "WindB"], "everything streams to the right (C22)");
  });
  test("the stage: four grasshoppers and four seats from 260 px, two from 200, none below (C12, C15)", () => {
    assert.deepEqual([I.fits(366), I.fits(260), I.fits(230), I.fits(180)], [{ hoppers: 4, seats: 4 }, { hoppers: 4, seats: 4 }, { hoppers: 2, seats: 2 }, null]);
    for (const w of [230, 260, 366, 900]) {
      const v = I.vineOn(w), nearest = Math.min(...v.list.map((s) => s.x));
      assert.equal(v.list.length, I.fits(w).hoppers);
      assert.ok(w < 260 || nearest - v.stop >= (w >= 360 ? 165 : 80), `Urho stops well away, three body widths where the card allows (${w})`);
    }
  });
  test("speed is tied to the length (never a minute on a wide dashboard)", () => {
    assert.ok(3000 / I.pace(3000, 62, 9) <= 9.01);
  });
});

describe("the sprites", () => {
  test("Urho is a head taller and broader; every frame of a sheet has one size", () => {
    const wh = (n) => [I.ART[n].frames[0][0].length, I.ART[n].frames[0].length];
    assert.ok(wh("urho")[1] > wh("man")[1]);
    for (const a of Object.values(I.ART)) for (const f of a.frames) assert.deepEqual([f[0].length, f.length], [a.frames[0][0].length, a.frames[0].length]);
  });
  test("no umbrella in the show", () => {
    const code = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
    assert.ok(!/UMBRELLA|umbrella: \[/.test(code));
    assert.ok(!/umbrella(?!: null)\s*:/.test(code));
  });
});
