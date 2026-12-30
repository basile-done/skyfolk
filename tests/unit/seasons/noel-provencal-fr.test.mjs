// Noël en Provence: 17 to 27 December; which scene plays in which part of the
// day; the wheat, the santons, the manger and the table by the day; the
// weather's choices; what a narrow card shows; no figure carries an umbrella.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "noel-provencal-fr";
const S = T.season(ID);
const I = S.internals;
// the six cells of a day: small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const PART = { lead: (d) => ({ part: "lead", daysToDay: 7 - d, dayIndex: d }), eve: () => ({ part: "day", dayIndex: 0 }), christmas: () => ({ part: "day", dayIndex: 1 }), after: (d) => ({ part: "after", dayIndex: d }) };
const ctx = (part, k, more, d = 0) => ({ ...PART[part](d), family: "clear", condition: "sunny", band: "mild", phase: CELLS[k][0], rising: CELLS[k][1], ...more });

describe("Noël en Provence on the calendar", () => {
  test("17 to 27 December, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      const days = [];
      for (let n = T.DAY.num(y, 12, 1); n <= T.DAY.num(y, 12, 31); n++) {
        const [b] = T.resolveAll(n, [S]);
        if (b) days.push([T.DAY.ymd(n)[2], b.part]);
      }
      const want = [];
      for (let d = 17; d <= 27; d++) want.push([d, d < 24 ? "lead" : d < 26 ? "day" : "after"]);
      assert.deepEqual(days, want, String(y));
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [7, 2]);
    assert.equal(S.name, "Noël en Provence");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["Provence-Alpes-Côte d'Azur"]);
    assert.deepEqual(S.aka, ["fêtes calendales", "lou gros soupa"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.version, 2);
  });
});

describe("the plan", () => {
  test("the lead-up: a week of small tasks", () => {
    assert.deepEqual(CELLS.map((_, k) => I.plan(ctx("lead", k)).scenes), [["moonlit"], ["water"], ["water", "santon"], ["santon", "water"], ["santon"], ["moonlit"]]);
  });
  test("24 December: the cupboard, the cloths, the thirteen dishes, then the road", () => {
    assert.deepEqual(CELLS.map((_, k) => I.plan(ctx("eve", k)).scenes), [["moonlit"], ["water"], ["cupboard"], ["cupboard"], ["lay"], ["thirteen", "lamb"]]);
  });
  test("25 December: the manger before day, the feast; 26 and 27: crumbs", () => {
    assert.deepEqual(CELLS.map((_, k) => I.plan(ctx("christmas", k)).scenes), [["manger"], ["manger"], ["feast"], ["feast"], ["feast"], ["moonlit"]]);
    for (const d of [0, 1]) assert.deepEqual(CELLS.map((_, k) => I.plan(ctx("after", k, {}, d)).scenes), [["moonlit"], ["moonlit"], ["crumbs"], ["crumbs"], ["crumbs"], ["moonlit"]]);
  });
  test("in a storm the shepherds stay at home", () => {
    assert.deepEqual(I.plan(ctx("eve", 5, { family: "storm", condition: "lightning-rainy" })).scenes, ["thirteen"]);
  });
  test("the wheat grows from a finger on the 17th to a hand and a half", () => {
    const high = [0, 1, 2, 3, 4, 5, 6].map((d) => I.plan(ctx("lead", 2, {}, d)).wheat);
    high.push(I.plan(ctx("eve", 2)).wheat);
    assert.deepEqual(high, I.WHEAT_H);
    high.forEach((h, i) => assert.ok(i === 0 || h > high[i - 1]));
    assert.equal(I.plan(ctx("after", 2)).wheat, high[7]);
  });
  test("the crib holds the santons of the days before; the day's own once set, and from dusk", () => {
    for (let d = 0; d < 6; d++) {
      assert.equal(I.plan(ctx("lead", 2, {}, d)).santons, d);
      assert.equal(I.plan(ctx("lead", 2, {}, d), { set: true }).santons, d + 1);
      assert.equal(I.plan(ctx("lead", 4, {}, d)).santons, d + 1);
    }
    assert.equal(I.santonsIn(0).length, 0);
    assert.equal(I.santonsIn(6).length, 6);
    assert.equal(I.santonsIn(6.5).length, 7, "Mary before Joseph");
    assert.equal(I.santonsIn(7).length, 8);
  });
  test("the manger is empty until the 25th; the change of date is in the night", () => {
    for (let k = 0; k < 6; k++) {
      assert.equal(I.plan(ctx("eve", k)).manger, false);
      assert.equal(I.plan(ctx("christmas", k)).manger, k >= 2, `cell ${k}`);
      assert.equal(I.plan(ctx("after", k)).manger, true);
    }
    assert.equal(I.plan(ctx("christmas", 0), { child: true }).manger, true);
  });
  test("the table: bare until dusk of the 24th, then three cloths, two, one; six dishes, then three", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((k) => I.plan(ctx("eve", k)).cloths), [0, 0, 0, 0, 0, 3]);
    assert.equal(I.plan(ctx("eve", 4), { laid: true }).cloths, 3);
    assert.equal(I.plan(ctx("christmas", 2)).cloths, 2);
    assert.deepEqual([I.plan(ctx("after", 2)).cloths, I.plan(ctx("after", 2)).dishes], [1, 6]);
    assert.deepEqual([I.plan(ctx("after", 2, {}, 1)).cloths, I.plan(ctx("after", 2, {}, 1)).dishes], [1, 3]);
    assert.equal(I.plan(ctx("eve", 5), { dishes: true }).dishes, 13);
  });
});

describe("the weather", () => {
  const of = (more) => I.weatherOf(ctx("eve", 5, more));
  test("rain and storm: hoods and a covered lamb; storm: shutters", () => {
    assert.deepEqual([of({ family: "rain" }).road, of({ family: "rain" }).cart, of({ family: "rain" }).fall], ["rain", "rain", 0]);
    assert.equal(of({ family: "storm" }).storm, true);
    assert.equal(of({ family: "rain" }).storm, false);
  });
  test("wind, snow, frost, fog, heat", () => {
    assert.equal(of({ condition: "windy" }).road, "wind");
    assert.equal(of({ family: "snow" }).cart, "snow");
    assert.equal(of({ band: "freezing" }).freezing, true);
    assert.equal(of({ family: "fog" }).fog, true);
    assert.deepEqual([of({ band: "hot" }).road, of({ band: "hot" }).cart, of({ band: "hot" }).hot], ["hot", "hot", true]);
  });
  test("the moon only on a clear night", () => {
    assert.equal(of({}).moon, true);
    assert.equal(of({ family: "rain" }).moon, false);
    assert.equal(I.weatherOf(ctx("eve", 3)).moon, false);
  });
});

describe("the stage and the pictures", () => {
  test("a narrow card shows one piece; a wide one the whole room", () => {
    const full = I.layout(false, "thirteen");
    assert.ok(full.chest != null && full.table != null && full.win != null);
    for (const [scene, piece] of [["water", "win"], ["cupboard", "cup"], ["thirteen", "table"], ["lay", "table"], ["santon", "chest"], ["moonlit", "chest"], ["manger", "chest"], ["crumbs", "chest"]]) {
      const l = I.layout(true, scene);
      assert.deepEqual(["chest", "table", "win", "cup"].filter((k) => l[k] != null), [piece], scene);
    }
  });
  test("thirteen dishes, no two the same", () => {
    assert.equal(I.DISHES.length, 13);
    assert.equal(new Set(I.DISHES.map((d) => JSON.stringify(d))).size, 13);
  });
  test("the road: the drummer first, the cart behind the young woman, the old man last", () => {
    assert.deepEqual(I.ORDER.map((o) => o[0]), ["drum", "young", "cart", "old"]);
    I.ORDER.forEach((o, i) => assert.ok(i === 0 || o[1] - I.ORDER[i - 1][1] >= 30, "a body's width apart"));
  });
  test("the crib leaves the ass and the ox to be seen; the saucers and candles keep one end of the table", () => {
    // a santon is 12 wide; the stable is at 21 to 69, the ass at its first 14, the ox at its last 14
    for (const [x] of I.PLACE) assert.ok(x + 12 <= 21 + 6 || x >= 69 - 6 || (x >= 32 && x + 12 <= 61), `a santon at ${x} covers an animal`);
    const end = Math.max(...I.BACK) + 14, candles = Math.max(...I.CANDLE_X) + 3;
    assert.ok(end <= 43 && candles <= 64, "the rest of the table is free");
    assert.ok(Math.min(...I.CANDLE_X) - 3 >= end - 1, "the candles beside the saucers");
  });
  test("no umbrella: the show names none", () => {
    assert.ok(!JSON.stringify(Object.keys(S.art)).includes("umbrella"));
    assert.ok(!String(S.play).includes("umbrella"));
  });
});
