// Easter (United Kingdom): the dates, which sequence plays when, the weather's
// choices, the figures and the bank.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "easter-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 10, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const list = (part, dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, dayIndex, phase, rising })).join("+"));

describe("Easter (United Kingdom) on the calendar", () => {
  test("Good Friday to Easter Monday, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 3, 28], [2028, 4, 16], [2029, 4, 1], [2030, 4, 21], [2031, 4, 13]]) {
      const day = (k) => { const t = new Date(Date.UTC(y, m - 1, d + k)); return beat(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()); };
      assert.equal(day(-3), null);
      assert.deepEqual(day(-2), [ID, "lead", 0]);
      assert.deepEqual(day(-1), [ID, "lead", 1]);
      assert.deepEqual(day(0), [ID, "day", 0]);
      assert.deepEqual(day(1), [ID, "day", 1]);
      assert.equal(day(2), null);
    }
  });
});

describe("the story", () => {
  test("each day by the parts of the day", () => {
    assert.deepEqual(list("lead", 0), ["dark", "bun", "bun", "quiet", "bun", "quiet"]);
    assert.deepEqual(list("lead", 1), ["dark", "wrap", "wrap", "boil", "boil", "polish"]);
    assert.deepEqual(list("day", 0), ["dark", "give", "give+hunt", "hunt+share", "share", "share"]);
    assert.deepEqual(list("day", 1), ["dark", "climb", "roll", "roll", "gather", "gather"]);
  });
  test("A then B: the first sequence of a part of the day, then the second", () => {
    const c = ctx({ part: "day", dayIndex: 0 });
    assert.equal(I.planOf(c, {}).scene, "give");
    assert.equal(I.planOf(c, { "sun:2": true }).scene, "hunt");
    assert.equal(I.planOf(ctx({ phase: "afternoon", rising: false }), { "sun:2": true }).scene, "hunt");
  });
  test("weather: the crowd, the hoods, the hats, hot", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({}).crowd, 6);
    assert.equal(w({ family: "cloudy", condition: "cloudy" }).crowd, 4);
    assert.equal(w({ family: "rain", condition: "rainy" }).crowd, 2);
    assert.equal(w({ family: "rain", condition: "rainy" }).wear("r"), "hood");
    assert.equal(w({ family: "snow", condition: "snowy" }).wear("b"), "hat");
    assert.equal(w({ temperature: 26 }).wear("r"), "hot");
    assert.equal(w({ temperature: 26 }).indoor("g"), "cool");
    assert.ok(w({ family: "exceptional", condition: "exceptional" }).storm);
  });
});

describe("the eggs", () => {
  const count = (scene, beat, place) => I.eggsAt(scene, beat, place);
  test("every egg is somewhere at every beat, and one egg moves at a time", () => {
    for (const [name, { eggs, beats }] of Object.entries(I.EGGS)) {
      for (const [i, [beat, places]] of beats.entries()) {
        assert.equal(places.length, eggs.length, `${name} ${beat}`);
        assert.ok(places.every(Boolean), `${name} ${beat}`);
        if (i) assert.equal(places.filter((p, k) => p !== beats[i - 1][1][k]).length, 1, `${name} ${beat}`);
      }
    }
  });
  test("the counts of the scenario", () => {
    assert.equal(count("wrap", "start", "bowl"), 3);
    assert.equal(count("wrap", "take", "bowl"), 2);
    assert.equal(count("boil", "start", "pot"), 3);
    assert.equal(count("boil", "spoon", "pot"), 2);
    assert.equal(count("polish", "start", "basket"), 4);
    assert.equal(count("polish", "put5", "basket"), 5);
    assert.equal(count("polish", "sill", "sill"), 1);
    assert.equal(count("polish", "take6", "plate"), 0);
    assert.equal(count("roll", "start", "girl") + count("roll", "start", "boy") + count("roll", "start", "basket"), 5);
    assert.equal(count("roll", "start", "basket"), 1);
    assert.equal(count("gather", "peel4", "peeled"), 4);
    assert.equal(count("gather", "take", "basket"), 0);
    assert.equal(count("again", "third", "girl"), 1);
    assert.equal(count("again", "third", "grass"), 1);
  });
  test("a basket, bowl, pot and plate have a picture for every count", () => {
    assert.equal(I.ART.basket.frames.length, 6);
    assert.equal(I.ART.eggbowl.frames.length, 4);
    assert.equal(I.ART.pot.frames.length, 4);
    assert.equal(I.ART.eggPlate.frames.length, 3);
    assert.equal(I.ART.capUp.frames.length, 5);
    // walking up in a storm his hand stays on the cap
    for (let n = 0; n < 4; n++) assert.deepEqual(I.POSES[`kwalk${n}`].f, I.POSES.cap.f);
  });
});

describe("the pictures", () => {
  test("every pose of every figure is one size, with feet on the bottom row", () => {
    for (const k of Object.keys(I.ART).filter((n) => /^(g|r|b|c\d)_/.test(n))) {
      for (const f of I.ART[k].frames) assert.ok(f.length === 27 && f.every((r) => r.length === 26), k);
    }
  });
  test("faces have eyes in every pose", () => {
    for (const who of ["g", "r", "b"]) for (const pose of I.NAMES) assert.ok(I.figure(who, "in", 0, pose).join("").includes(I.POSES[pose].e === "shut" ? "t" : "k"), `${who} ${pose}`);
  });
  test("the bank is high at one end, flat at the other, and lower on a narrow card", () => {
    const P = I.slopeOf(370, 120, false), Q = I.slopeOf(240, 120, true);
    assert.equal(P.height(0), P.hb);
    assert.equal(P.height(P.w), P.foot);
    for (let u = 4; u <= P.w; u += 4) assert.ok(P.height(u) <= P.height(u - 4));
    assert.ok(Q.hb < P.hb && P.hb >= 48);
  });
  test("the back row stands on the far side of the bank, a step above the near side", () => {
    const P = I.slopeOf(370, 120, false);
    for (let u = 0; u <= P.w; u += 4) assert.ok(P.far(u) >= P.height(u));
    assert.ok(P.far(P.top + P.run * 0.66) - P.height(P.top + P.run * 0.66) >= 10);
  });
  test("no toaster in Good Friday's quiet", () => {
    assert.ok(!String(S.play).includes("toaster"));
    assert.deepEqual(I.sceneOf(ctx({ part: "lead", phase: "afternoon", rising: false })), ["quiet"]);
  });
});
