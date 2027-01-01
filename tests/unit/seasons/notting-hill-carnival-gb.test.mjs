// Notting Hill Carnival: the Sunday and Monday of the August bank holiday
// weekend; which scene plays when, what the date remembers, the widths, the
// sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "notting-hill-carnival-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Notting Hill Carnival on the calendar", () => {
  test("2027 to 2031: the Sunday and the Monday of the August bank holiday weekend", () => {
    for (const [y, d] of [[2027, 29], [2028, 27], [2029, 26], [2030, 25], [2031, 24]]) {
      assert.equal(beat(y, 8, d - 1), null);
      assert.deepEqual(beat(y, 8, d), [ID, "day", 0]);
      assert.deepEqual(beat(y, 8, d + 1), [ID, "day", 1]);
      assert.equal(beat(y, 8, d + 2), null);
    }
  });
  test("London, the United Kingdom, no lead-up or afterglow", () => {
    assert.deepEqual([S.region, S.cultures, S.parts.lead.days, S.parts.after.days], [["London"], ["uk"], 0, 0]);
  });
});

describe("the story", () => {
  const scenes = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
  test("the scenario's table", () => {
    assert.deepEqual(scenes(0), [["rest"], ["tune"], ["wings", "children"], ["children", "kerb"], ["lastpass"], ["rest"]]);
    assert.deepEqual(scenes(1), [["rest"], ["tune"], ["parade"], ["parade", "kerb"], ["lastpass"], ["rest"]]);
  });
  test("Sunday: A once, then B; Monday afternoon: A and B in turn", () => {
    const at = (dayIndex, n) => I.planOf(ctx({ dayIndex }), { n3: n }).scene;
    assert.deepEqual([0, 1, 2, 3].map((n) => at(0, n)), ["children", "kerb", "kerb", "kerb"]);
    assert.deepEqual([0, 1, 2, 3].map((n) => at(1, n)), ["parade", "kerb", "parade", "kerb"]);
  });
  test("the record: the cloth in the first tune and in every rest; the feather; the wings on Sunday only", () => {
    const p = (o, st) => I.planOf(ctx(o), st);
    assert.equal(p({ phase: "dawn", rising: true }, {}).covered, true);
    assert.equal(p({ phase: "dawn", rising: true }, { tuned: true }).covered, false);
    assert.equal(p({ phase: "night" }, { tuned: true }).covered, true);
    assert.equal(p({ phase: "morning", rising: true }, {}).feather, false);
    assert.equal(p({ phase: "morning", rising: true }, { feather: true }).feather, true);
    assert.equal(p({ phase: "afternoon" }, {}).feather, true);
    assert.equal(p({ dayIndex: 1, phase: "morning", rising: true }, {}).feather, true);
    assert.deepEqual([p({}).wings, p({ dayIndex: 1 }).wings], [true, false]);
  });
  test("weather: capes, jackets, gloves, the storm; heat from 25 degrees", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).cover, p({ family: "snow", condition: "snowy" }).cover, p({}).cover], ["r", "s", ""]);
    const storm = p({ family: "storm", condition: "lightning-rainy" });
    assert.deepEqual([storm.cover, storm.storm, storm.windy], ["r", true, true]);
    assert.equal(p({ family: "exceptional", condition: "exceptional" }).storm, true);
    assert.equal(p({ condition: "windy" }).windy, true);
    assert.equal(p({ band: "freezing", temperature: -2 }).cold, true);
    assert.equal(p({ family: "fog", condition: "fog" }).lamp, true);
    assert.deepEqual([p({ temperature: 24 }).hot, p({ temperature: 25 }).hot], [false, true]);
  });
  test("widths: the whole rack from 260 px, half of it from 200, wings and kerb from 160", () => {
    for (const s of ["children", "parade", "lastpass", "tune", "rest"]) assert.deepEqual([374, 260, 259, 200, 199].map((w) => I.sizeOn(s, w)), ["full", "full", "half", "half", null], s);
    for (const s of ["wings", "kerb"]) assert.deepEqual([160, 159].map((w) => I.sizeOn(s, w)), ["full", null], s);
  });
});

describe("the sprites", () => {
  const PEOPLE = Object.entries(I.ART).filter(([n]) => /^(p_|up_|c_)/.test(n));
  test("three browns, each on somebody, and no other skin", () => {
    assert.deepEqual([...new Set(Object.values(I.WHO).map((w) => w.skin))].sort(), ["D", "L", "M"]);
    assert.deepEqual([I.WHO.gran.skin, I.WHO.leader.skin, I.WHO.second.skin, I.WHO.third.skin, I.WHO.pusher.skin, I.WHO.youngest.skin, I.WHO.man.skin, I.WHO.woman.skin], ["D", "D", "M", "D", "L", "M", "D", "L"]);
  });
  test("every standing face has eyes; every sheet's frames are one size", () => {
    for (const [n, a] of PEOPLE) {
      for (const [i, f] of a.frames.entries()) {
        assert.equal(f.length, a.frames[0].length, n);
        if (/^c_/.test(n) && Object.keys(I.POSES[n.split("_")[1]])[i] === "back") continue; // seen from behind
        if (!/^up_.*/.test(n) || !/^shut|^nodDown/.test(I.PLAYER_KEYS[i])) assert.ok(/[mq]/.test(f.join("")), `${n} ${i}: a mouth`) /* q: in the beard */;
        if (n.startsWith("p_")) assert.ok(/X|mm/.test(f.join("")), `${n} ${i}: eyes`);
      }
    }
  });
  test("no umbrella, no flag, no cup, no letters: the art is the rack, the people, the feathers and the street", () => {
    assert.ok(Object.keys(I.ART).every((n) => !/umbrella|flag|cup|police|sign/i.test(n)));
  });
});
