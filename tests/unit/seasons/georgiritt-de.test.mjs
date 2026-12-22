// Georgiritt (Germany, Bavaria): Easter Monday, no lead-up or afterglow; the
// scene per time of day; the sword chain that links every dancer to the
// next; the priest who only stands; the column that keeps its distance.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "georgiritt-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Georgiritt on the calendar", () => {
  test("2027 to 2031: Easter Monday is the day, nothing the day before or after", () => {
    for (const [y, m, d] of [[2027, 3, 29], [2028, 4, 17], [2029, 4, 2], [2030, 4, 22], [2031, 4, 14]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day", 0], `${y}`);
      assert.equal(beat(y, m, d - 1), null, `${y}: Easter Sunday`);
      assert.equal(beat(y, m, d + 1), null, `${y}: the Tuesday`);
    }
  });
  test("the facts: Germany, Bavaria, 0.3.4, no lead-up and no afterglow", () => {
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Traunsteiner Georgiritt"]);
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    const b = T.seasonFor(card({ shows: { cultures: ["germany"] }, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("the scene table: doze, plaits, the ride, the dance, home, the last horse", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [...I.SCENES]);
  });
  test("the priest stands only while the horses pass; the hill is gone while the square dances", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).priest), [false, false, true, false, false, false]);
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).hill), [true, true, true, false, true, true]);
  });
  test("the weather: blankets, arcades, a slower climb on snow, breath in the cold", () => {
    for (const family of ["rain", "storm", "snow", "exceptional"]) assert.equal(I.plan(ctx({ family })).blanket, true, family);
    assert.equal(I.plan(ctx()).blanket, false);
    const dance = (family) => I.plan(ctx({ family, phase: "afternoon" })).arcade;
    assert.deepEqual(["clear", "rain", "storm", "exceptional", "snow"].map(dance), [false, true, true, true, false]);
    assert.ok(I.plan(ctx({ family: "snow" })).climb < I.plan(ctx()).climb);
    assert.equal(I.plan(ctx({ band: "freezing" })).breath, true);
    assert.equal(I.plan(ctx({ band: "mild" })).breath, false);
    assert.equal(I.plan(ctx({ family: "fog" })).lantern, true);
  });
  test("the flowers go in one by one, up to the tail's", () => {
    assert.deepEqual([undefined, 0, 1, 2, 3, 4].map(I.nextFlowers), [1, 1, 2, 3, 4, 4]);
  });
});

describe("the pictures", () => {
  const count = (rows, ch) => [...rows.join("")].filter((c) => c === ch).length;
  test("a horse's mane gets its flowers; the tail its own last", () => {
    const bare = I.horseRows({ flowers: 0 }), mane = I.horseRows({ flowers: 3 }), all = I.horseRows({ flowers: 4 });
    for (const ch of ["r", "n", "P"]) assert.ok(count(mane, ch) > count(bare, ch), ch);
    assert.ok(count(all, "r") > count(mane, "r"));
  });
  test("the swords link the dancers point to hilt: each from one hand to the next dancer's", () => {
    for (const [shape, turn] of [["chain", 0], ["ring", 0], ["ring", 0.5]]) {
      const at = I.dancePlaces(shape, turn), swords = I.swordsOf(shape, at);
      assert.equal(swords.length, I.DANCE.n);
      const links = shape === "ring" ? I.DANCE.n : I.DANCE.n - 1;
      for (let i = 0; i < links; i++) {
        const q = at[(i + 1) % I.DANCE.n], s = swords[i];
        assert.ok(Math.abs(s.from[0] - at[i].x) === 4 && s.from[1] === at[i].y - 6, `${shape} ${i}: the hilt in his hand`);
        assert.ok(Math.abs(s.to[0] - q.x) === 4 && s.to[1] === q.y - 6, `${shape} ${i}: the point in the next one's`);
      }
    }
  });
  test("no sword is ever raised: each stays at or below its dancers' hands", () => {
    for (const shape of ["chain", "ring"]) for (const s of I.swordsOf(shape, I.dancePlaces(shape, 0.3, 1))) {
      const low = Math.min(s.from[1], s.to[1]);
      assert.ok(s.from[1] >= low && s.to[1] >= low && low >= I.DANCE.h - 2 * I.DANCE.ry - 9);
    }
    // hands at chest height: 6 px over the feet, well under the face (9 px up)
    assert.ok(I.DANCER[7].startsWith("s") && I.DANCER[3].includes("k"));
  });
  test("the church carries its cross on every hill; the priest only on the ride's", () => {
    for (const snow of [false, true]) {
      const plain = I.hillRows({ snow }), priest = I.hillRows({ snow, priest: true });
      assert.ok(plain.join("").includes("C"), "the cross");
      assert.notDeepEqual(plain, priest);
      assert.deepEqual(I.ART.hill.frames[I.hillFrame(snow, false, true)], priest);
    }
    assert.equal(I.PRIEST.length, 13);
  });
  test("the path rises from both ends; the knoll stands behind it", () => {
    assert.equal(I.pathHeight(0), 0);
    assert.equal(I.pathHeight(I.HILL.w), 0);
    assert.equal(I.pathHeight(I.HILL.w / 2), I.HILL.path);
    assert.ok(I.knollHeight(I.HILL.church[0] + 10) > I.HILL.path);
  });
  test("a dozing horse hangs its head lower than a standing one, the eye shut", () => {
    const top = (rows) => rows.findIndex((r) => r.includes("c"));
    assert.ok(top(I.horseRows({ doze: true })) > top(I.horseRows({})) + 3);
  });
  test("the column keeps its order, nobody on top of another; the wagon up to its team", () => {
    const at = I.offsets(I.TRAIN);
    assert.equal(at[0], 0);
    for (let i = 1; i < at.length; i++) assert.ok(at[i] > at[i - 1] + 30, `member ${i}`);
    assert.equal(I.TRAIN.at(-1).name, "wagon");
  });
});
