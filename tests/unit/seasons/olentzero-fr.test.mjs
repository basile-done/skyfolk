// Olentzero: 23 and 24 December; which scene plays when, the turns of the dusk
// and the night, the weather's choices, the carriers on a card, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "olentzero-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 7, phase: "dusk", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (part, st) => CELLS.map(([phase, rising]) => I.plan(ctx({ part, phase, rising }), st).now);

describe("Olentzero on the calendar", () => {
  test("2027 to 2031: the 23rd and the 24th, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 22), null);
      assert.deepEqual(beat(y, 12, 23), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.equal(beat(y, 12, 25), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Olentzero", "0.3.4", 2]);
    assert.deepEqual(S.region, ["Nouvelle-Aquitaine"]);
    assert.deepEqual(S.aka, ["Olentzaro", "Orentzaro", "Onentzaro"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("the story", () => {
  test("the day before: the mound, the stuffing by day", () => {
    assert.deepEqual(scenes("lead", {}), ["stack", "stack", "stuff", "stuff", "stack", "stack"]);
  });
  test("24 December: the round by day; at dusk his way down and the round in turn; the news once, then the log", () => {
    assert.deepEqual(scenes("day", {}), ["stack", "stack", "round", "round", "down", "news"]);
    assert.equal(I.plan(ctx(), { turn: 1 }).now, "round");
    assert.equal(I.plan(ctx(), { turn: 2 }).now, "down");
    assert.equal(I.plan(ctx({ phase: "night" }), { news: true }).now, "log");
  });
  test("weather: rain and storm cover, the wind not in a storm, heat from 25 degrees", () => {
    const p = (o) => I.plan(ctx(o));
    assert.equal(p({ family: "rain", condition: "rainy" }).wet, true);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.wet, storm.storm, storm.wind], [true, true, false]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(p({ band: "freezing" }).cold, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
  });
  test("the carriers: four in two pairs from 260 px, two below", () => {
    assert.equal(I.carriersOn(259).length, 2);
    for (const w of [260, 358]) {
      const list = I.carriersOn(w);
      assert.equal(list.length, 4);
      assert.equal(list.filter((c) => c[1] < 0).length, 2);
      assert.equal(list.filter((c) => c[2]).length, 2);
    }
  });
  test("no umbrella anywhere; every face has eyes; the sprites keep one size per sheet", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      assert.ok(!/umbrella/i.test(name));
      const w = a.frames[0][0].length, h = a.frames[0].length;
      assert.ok(a.frames.every((f) => f.length === h && f.every((row) => row.length === w)), name);
    }
    for (const n of Object.keys(I.ART).filter((n) => /^(oz|kid|woman)/.test(n))) for (const f of I.ART[n].frames) assert.ok(f.join("").includes("k"), n);
  });
  test("breath about 10 by 6 px with a darker edge; no blue pane, warm yellow from dusk", () => {
    const b = I.ART.breath.frames[0];
    assert.deepEqual([b[0].length * 2, b.length * 2], [12, 6]);
    assert.notEqual(I.OL_PAL["7"], I.OL_PAL["8"]);
    assert.ok(!I.ART.house.frames[0].join("").includes("u"));
    assert.ok(I.ART.houseLit.frames[0].join("").includes("1"));
    assert.equal(I.plan(ctx()).eve, true);
    assert.equal(I.plan(ctx({ phase: "morning" })).eve, false);
  });
  test("the poles reach past every carrier's shoulder", () => {
    for (const w of [230, 260, 358]) {
      const list = I.carriersOn(w), half = w >= 300 ? 72 : w >= 260 ? 58 : 44;
      const pole = I.ART["pole" + (half + 8)].frames[0][0].length; // cells: px from the middle to an end
      for (const [, dx] of list) assert.ok(Math.abs(dx) <= pole && Math.abs(dx - 14) <= pole, `${w}: ${dx}`);
    }
  });
  test("snow on the straw man's beret, straight or askew; the rock is higher and wider than he is far off", () => {
    for (const f of I.ART.beretSnow.frames) assert.ok(f.join("").includes("n"));
    const rock = I.ART.rock.frames[0], oz = I.ART.oz.frames[0];
    assert.ok(rock.length >= oz.length * 0.5 + 8 && rock[0].length >= oz[0].length * 0.5 + 12);
  });
  test("the looks of the figures by weather", () => {
    assert.equal(I.ozName({ snow: true, cold: true }), "ozSnowCold");
    assert.equal(I.ozName({ hot: true }, true), "ozWipedHot");
    assert.equal(I.kidName({ wet: true, cold: true }, 2), "kid2WetCold");
    assert.equal(I.kidName({ hot: true }, 0), "kid0Hot");
  });
});
