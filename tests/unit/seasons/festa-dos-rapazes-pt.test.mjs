// Festa dos Rapazes: 25 December, Bragança; which scene a sequence plays from
// the part of the day and what the date has seen, the weather's choices and
// the sprite rules (a brown mask and no devil, four bells, the pole's gifts).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "festa-dos-rapazes-pt";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 5, phase: "morning", rising: true, ...extra });
const night = { phase: "night", rising: false };
// n sequences in one part of the day, the date remembering
const play = (o, n, st = {}) => {
  const c = ctx(o), out = [];
  for (let i = 0; i < n; i++) { const s = I.nextScene(c, st); out.push(s); st = I.marked(c, st, s); }
  return out;
};

describe("Festa dos Rapazes on the calendar", () => {
  test("2027 to 2031: 25 December alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 24), null);
      assert.deepEqual(beat(y, 12, 25), [ID, "day", 0]);
      assert.equal(beat(y, 12, 26), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Festa dos Rapazes", "0.3.4", 3]);
    assert.deepEqual([S.cultures, S.region, S.aka], [["portugal"], ["Bragança"], ["Festa de Natal", "Festa dos Caretos"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the day", () => {
  test("small hours, dawn and dusk", () => {
    assert.deepEqual(play({ phase: "night" }, 2), ["masks", "masks"]);
    assert.deepEqual(play({ phase: "dawn" }, 2), ["leap", "leap"]);
    assert.deepEqual(play({ phase: "dusk", rising: false }, 2), ["fire", "fire"]);
  });
  test("morning: the loas once, then the leap and the round in turn", () => {
    assert.deepEqual(play({}, 5), ["loas", "leap", "round", "leap", "round"]);
  });
  test("afternoon: the round and the leap in turn; night: the fire once, then supper and fire", () => {
    assert.deepEqual(play({ phase: "afternoon", rising: false }, 4), ["round", "leap", "round", "leap"]);
    assert.deepEqual(play(night, 4), ["fire", "supper", "fire", "supper"]);
  });
  test("what a date has seen does not depend on an earlier scene", () => {
    assert.deepEqual(play(night, 1, { loas: true, m: "leap" }), ["fire"]);
    assert.deepEqual(play({}, 1, { fire: true, a: "round" }), ["loas"]);
  });
  test("storm: nobody at the fire", () => {
    assert.deepEqual(play({ ...night, family: "storm" }, 3), ["supper", "supper", "supper"]);
    assert.deepEqual(play({ phase: "dusk", rising: false, family: "storm" }, 1), ["supper"]);
  });
  test("sceneOf lists a part's scenes in order", () => {
    assert.deepEqual(I.sceneOf(ctx()), ["loas", "leap", "round"]);
    assert.deepEqual(I.sceneOf(ctx({ phase: "afternoon", rising: false })), ["round", "leap"]);
    assert.deepEqual(I.sceneOf(ctx(night)), ["fire", "supper"]);
  });
});

describe("the weather", () => {
  const p = (o) => I.look(ctx(o));
  test("rain and storm: limp, coats and hoods; lower leaps in a storm", () => {
    assert.deepEqual([p({ family: "rain" }).wet, p({ family: "rain" }).dress], [true, "rain"]);
    assert.ok(p({ family: "storm", condition: "lightning-rainy" }).lift < p({}).lift);
  });
  test("wind, snow, frost, fog, heat", () => {
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.deepEqual([p({ family: "snow" }).snow, p({ family: "snow" }).frost], [true, true]);
    assert.equal(p({ band: "freezing" }).frost, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.deepEqual([p({ band: "hot" }).hot, p({ band: "hot" }).dress], [true, "shirt"]);
  });
  test("two gifts on the pole in the morning, four in the afternoon", () => {
    assert.deepEqual([p({}).gifts, p({ phase: "afternoon" }).gifts], [2, 4]);
    assert.ok(I.GIFTS.length >= p({ phase: "afternoon" }).gifts + 2);
  });
});

describe("the sprites", () => {
  test("the mask is brown, with eyes, mouth and a straight nose; no horns, no red", () => {
    const chars = new Set(I.FR_MASK.join(""));
    assert.deepEqual([...chars].sort(), [".", "W", "k", "q"].sort());
    assert.deepEqual([3, 4].map((y) => I.FR_MASK[y].slice(2, 4)), ["qq", "qq"]);
    assert.equal(I.ART.mask.pal.W, "#8a5a32");
  });
  test("three rag colours, a sheet each; every weather's sheet has every pose", () => {
    assert.deepEqual(I.FR_KINDS, ["red", "green", "ochre"]);
    for (let i = 0; i < 3; i++) for (const [head, m] of Object.entries(I.FR_SHEETS)) for (const cloth of Object.keys(m)) assert.equal(I.ART[I.frName(i, cloth, head)].frames.length, 40);
  });
  test("the pole has five side twigs and six places for gifts", () => {
    assert.equal(I.POLE_TWIGS.length, 5);
    assert.equal(I.POLE_HANG.length, 6);
    // what the householders bring is what is hung: the woman's sausage, the man's loaf
    assert.deepEqual(I.GIFT_NAMES.slice(4), ["sausage", "loaf"]);
  });
});
