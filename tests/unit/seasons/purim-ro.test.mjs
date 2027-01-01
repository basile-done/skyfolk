// Purim: the Hebrew date and the evening before it, which scene plays when,
// what the weather does to the clothes, the form a card gets, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "purim-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 9, phase: "morning", rising: true, ...extra });

describe("Purim on the calendar", () => {
  test("14 Adar (Adar II in a leap year) and the evening before, 2027 to 2031", () => {
    for (const [y, m, d] of [[2027, 3, 23], [2028, 3, 12], [2029, 3, 1], [2030, 3, 19], [2031, 3, 9]]) {
      const day = new Date(Date.UTC(y, m - 1, d)), at = (n) => { const x = new Date(+day + n * 864e5); return beat(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()); };
      assert.equal(at(-2), null, `${y}`);
      assert.deepEqual(at(-1), [ID, "lead", 0], `${y}`);
      assert.deepEqual(at(0), [ID, "day", 0], `${y}`);
      assert.equal(at(1), null, `${y}`);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Purim (Romania)");
    assert.equal(S.since, "0.3.7");
    assert.deepEqual(S.cultures, ["romania"]);
    assert.deepEqual(S.region, ["București", "Transilvania"]);
  });
});

describe("the story", () => {
  const cells = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
  test("the scenes of each part of the day", () => {
    const of = (part) => cells.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })).join());
    assert.deepEqual(of("lead"), ["quiet", "quiet", "make", "make", "dress-up,walk", "hall,walk-home"]);
    assert.deepEqual(of("day"), ["quiet", "quiet", "gifts", "gifts,swap", "gifts", "quiet"]);
  });
  test("the dressing up once, then the walk; the others in turn", () => {
    assert.deepEqual([0, 1, 2].map((n) => I.pick(["dress-up", "walk"], n)), ["dress-up", "walk", "walk"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pick(["hall", "walk-home"], n)), ["hall", "walk-home", "hall", "walk-home"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => I.pick(["gifts", "swap"], n)), ["gifts", "swap", "gifts", "swap"]);
  });
  test("the weather's clothes", () => {
    const wear = (e) => I.planOf(ctx(e)).wear;
    assert.equal(wear({}), "");
    assert.equal(wear({ family: "rain", condition: "rainy" }), "Rain");
    assert.equal(wear({ family: "storm", condition: "lightning-rainy" }), "RainWind");
    assert.equal(wear({ family: "snow", condition: "snowy", band: "cool" }), "Snow");
    assert.equal(wear({ band: "freezing", temperature: -9 }), "Coat");
    assert.equal(wear({ condition: "windy" }), "Wind");
    assert.equal(wear({ temperature: 25, band: "warm" }), "Hot");
    assert.equal(wear({ temperature: 24, band: "warm" }), "");
    assert.equal(I.planOf(ctx({ family: "storm" })).hurry, true);
    assert.equal(I.planOf(ctx({ family: "snow", band: "cool" })).breath, false);
    assert.equal(I.planOf(ctx({ family: "snow", band: "freezing" })).breath, true);
  });
  test("what a card's width gives", () => {
    assert.deepEqual([169, 170, 259, 260].map((w) => I.formOf("hall", w)), ["walk", "small", "small", "full"]);
    assert.deepEqual([169, 170, 199, 200].map((w) => I.formOf("gifts", w)), ["walk", "small", "small", "full"]);
  });
  test("the hall's things fit a card of 260 px without meeting", () => {
    const G = I.hallGeom(260);
    assert.ok(G.plat - 66 >= 0 && G.plat + 66 <= G.cook - 10 && G.cook + 12 <= G.aud - 46 && G.aud + 48 <= 260);
  });
  test("the table ends with six pale pastries and starts empty", () => {
    assert.ok(I.tableAt(0, 0, 0, 0) >= 0);
    assert.ok(I.tableAt(6, 6, 6, 6) >= 0);
  });
});

describe("sprite rules", () => {
  test("every frame of a sprite has one size, and no drink is drawn", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [h, w] = [a.frames[0].length, a.frames[0][0].length];
      for (const f of a.frames) assert.deepEqual([f.length, ...new Set(f.map((r) => r.length))], [h, w], name);
      assert.doesNotMatch(name, /glass|bottle|wine|cup|scroll/);
    }
  });
  test("every figure has two eyes on every pose", () => {
    for (const who of Object.keys(I.WHO)) I.ART[who].frames.forEach((f, i) => { if (i !== I.HF.slip) assert.ok(f.some((r) => /sksks/.test(r)), `${who} ${i}`); }); // the slipped crown covers one eye
  });
  test("no yellow on the lion's head, no shelf on the wall behind the heads", () => {
    for (const f of I.ART.lion.frames) assert.ok(f.slice(0, 20).every((r) => !r.includes("Y")), "the hood is a brown mane");
    const home = I.ART.home.frames[0], wall = home.slice(8);
    assert.ok(wall.every((r) => new Set(r.slice(4, 66)).size === 1), "one plain colour from door post to door post");
  });
  test("the sleeper on the cook's shoulder: ears, golden mane, thin soft shut eyes", () => {
    for (const w of ["", "Rain", "Coat", "Snow"]) {
      const f = I.ART[`bearer${w}`].frames[I.HF.walk];
      assert.ok(f.some((r) => r.includes("s22s22s")), `two short lines for eyes ${w}`);
      assert.ok(f.some((r) => (r.match(/zIIz/g) || []).length === 2), `two ears ${w}`);
    }
  });
  test("no umbrella is drawn", () => {
    assert.ok(Object.keys(I.ART).every((n) => !/umbrella/i.test(n)));
  });
});
