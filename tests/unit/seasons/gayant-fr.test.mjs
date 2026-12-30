// Fêtes de Gayant: the Sunday to Tuesday after 5 July with two days before and
// one after; which scene plays in which part of the day, the storm, what the
// date remembers, who of the family fits a screen, and the giants' sizes.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "gayant-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 19, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o, n = 0, st = {}) => CELLS.map(([phase, rising]) => I.sceneFor(ctx({ ...o, phase, rising }), n, st));

describe("Gayant on the calendar", () => {
  test("2027 to 2031: the Sunday after 5 July, two days before it, the day after the Tuesday", () => {
    for (const [y, d] of [[2027, 11], [2028, 9], [2029, 8], [2030, 7], [2031, 6]]) {
      assert.equal(beat(y, 7, d - 3), null, `${y}`);
      assert.deepEqual(beat(y, 7, d - 2), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 7, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 7, d + 2), [ID, "day", 2]);
      assert.deepEqual(beat(y, 7, d + 3), [ID, "after", 0]);
      assert.equal(beat(y, 7, d + 4), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.version], ["Fêtes de Gayant", "0.3.4", 2]);
    assert.deepEqual(S.aka, ["Gayant", "faire Gayant"]);
    assert.deepEqual([S.cultures, S.region], [["france"], ["Hauts-de-France"]]);
  });
});

describe("the story", () => {
  test("the table of the scenario", () => {
    assert.deepEqual(row({ part: "lead" }), ["asleep", "asleep", "fair", "fair", "peep", "peep"]);
    assert.deepEqual(row({}), ["asleep", "out", "dance", "parade", "parade", "asleep"]);
    assert.deepEqual(row({}, 1), ["asleep", "out", "kiss", "parade", "parade", "asleep"]);
    assert.deepEqual(row({ dayIndex: 1 }), ["asleep", "asleep", "skirts", "doors", "lanterns", "lanterns"]);
    assert.deepEqual(row({ dayIndex: 1 }, 1), ["asleep", "asleep", "doors", "skirts", "lanterns", "lanterns"]);
    assert.deepEqual(row({ dayIndex: 2 }), ["asleep", "asleep", "skirts", "doors", "home", "home"]);
    assert.deepEqual(row({ part: "after" }), ["asleep", "feather", "feather", "fair", "fair", "asleep"]);
    assert.equal(I.sceneFor(ctx({ part: "after" }), 1), "fair");
  });
  test("what the date remembers: home once at night, the feather once", () => {
    assert.equal(I.sceneFor(ctx({ dayIndex: 2, phase: "night", rising: false }), 1, { home: true }), "asleep");
    assert.equal(I.sceneFor(ctx({ dayIndex: 2, phase: "dusk", rising: false }), 3, { home: true }), "home");
    assert.equal(I.sceneFor(ctx({ part: "after" }), 0, { feather: true }), "fair");
  });
  test("a storm keeps the giants in; home and the fair stay", () => {
    const storm = { family: "storm", condition: "lightning-rainy" };
    for (const [n, o] of [[0, {}], [1, {}], [0, { dayIndex: 1 }], [1, { dayIndex: 1 }]]) for (const s of row({ ...o, ...storm }, n)) assert.ok(["asleep", "peep"].includes(s), s);
    assert.equal(I.sceneFor(ctx({ ...storm, dayIndex: 2, phase: "dusk", rising: false })), "home");
  });
  test("weather", () => {
    const p = (o) => I.plan(ctx(o), 0, {});
    assert.equal(p({ family: "rain", condition: "rainy" }).wx, "droop");
    assert.equal(p({ condition: "windy" }).wx, "wind");
    assert.equal(p({ family: "snow", condition: "snowy" }).wx, "snow");
    assert.equal(p({ band: "hot" }).hot, true);
    assert.equal(p({ band: "freezing" }).freezing, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("who fits: all from 700 px, three from 400, Gayant and Binbin below, he three persons high", () => {
    assert.deepEqual(I.family(700).list, ["binbin", "fillon", "jacquot", "marie", "gayant"]);
    assert.deepEqual(I.family(699).list, ["binbin", "marie", "gayant"]);
    assert.deepEqual(I.family(399).list, ["binbin", "gayant"]);
    assert.equal(I.family(399).gayant, "small");
  });
  test("sizes beside a person (22 rows)", () => {
    const H = (k) => I.DIMS[k].H / 22;
    assert.equal(H("gayant"), 4);
    assert.equal(H("small"), 3);
    assert.equal(H("marie"), 3);
    assert.ok(Math.abs(H("jacquot") - 1.75) < 0.05 && H("fillon") < H("jacquot"));
    assert.ok(Math.abs(H("binbin") - 1.25) < 0.15);
  });
  test("the porters' shoes stand apart: six under a parent, two under a child", () => {
    for (const [who, n] of [["gayant", 6], ["small", 6], ["marie", 6], ["jacquot", 2], ["binbin", 2]]) {
      const sole = I.giantFrame(who, I.GI.stand).at(-1);
      assert.equal(sole.match(/4+/g).length, n, who);
      assert.ok(!/4o|o4/.test(sole), who);
    }
  });
  test("sweets two art pixels wide, a feather no longer than a forearm", () => {
    for (const k of ["sweet0", "sweet1", "sweet2"]) assert.deepEqual([I.ART[k].frames[0][0].length, I.ART[k].frames[0].length], [2, 2]);
    assert.ok(I.ART.feather.frames[0][0].length <= 8);
  });
  test("going in, the plume trails behind everything else, so that it is the last behind the frame", () => {
    for (const who of ["gayant", "small", "marie"]) for (let f = 0; f < 4; f++) {
      const rows = I.giantFrame(who, I.GI.in + f);
      const right = (re) => Math.max(...rows.map((r) => Math.max(-1, ...[...r].map((c, x) => (re.test(c) ? x : -1)))));
      const top = rows.slice(0, rows.length >> 1);
      const plume = Math.max(...top.map((r) => Math.max(r.lastIndexOf("w"), r.lastIndexOf("r"))));
      assert.ok(plume >= right(/[^.]/) - 1, `${who} ${f}: ${plume} ${right(/[^.]/)}`);
    }
  });
});
