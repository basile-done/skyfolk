// Pączki Day: Shrove Tuesday 2027 to 2031, one scene for each time of day,
// the box from the record, the weather, the stage and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "paczki-day-us";
const S = T.season(ID);
const I = S.internals;
const DATES = { 2027: [2, 9], 2028: [2, 29], 2029: [2, 13], 2030: [3, 5], 2031: [2, 25] };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (i, extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("the calendar", () => {
  test("Shrove Tuesday only, 2027 to 2031", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual([at(-1), at(0), at(1)], [null, [ID, "day"], null], y);
      assert.equal(new Date(+y, m - 1, d).getDay(), 2, `${y}: a Tuesday`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how.slice(0, 2), ["westernEaster", -47]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.deepEqual(S.region, ["Polish American communities, Midwest"]);
    assert.deepEqual([S.name, S.since, S.version], ["Pączki Day", "0.3.4", 3]);
  });
});

describe("the story", () => {
  test("one scene for each time of day; the morning takes turns", () => {
    assert.deepEqual(CELLS.map((_, i) => I.planOf(ctx(i)).scene), ["oven", "line", "box", "bite", "last", "sugar"]);
    assert.equal(I.planOf(ctx(2), { morning: 1 }).scene, "line");
    assert.equal(I.planOf(ctx(2), { morning: 2 }).scene, "box");
    for (const k of I.SCENE_AT) assert.equal(typeof I.SCENES[k], "function", k);
  });
  test("six pączki when opened, three the second time, one at dusk, none at night", () => {
    assert.equal(I.planOf(ctx(3)).pz, 6);
    assert.equal(I.planOf(ctx(3), { bites: true }).pz, 3);
    assert.equal(I.planOf(ctx(4)).pz, 1);
    assert.equal(I.planOf(ctx(5)).pz, 0);
  });
  test("the weather rows, the upper one winning", () => {
    const w = (o) => I.planOf(ctx(1, o)).weather;
    assert.equal(w({ family: "rain", condition: "rainy" }), "rain");
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }), "storm");
    assert.equal(w({ condition: "windy", family: "partly" }), "wind");
    assert.equal(w({ family: "snow", condition: "snowy" }), "snow");
    assert.equal(w({ band: "hot" }), "hot");
    assert.equal(w({ band: "hot", family: "rain", condition: "rainy" }), "rain");
    assert.equal(I.planOf(ctx(1, { band: "freezing" })).cold, true);
    assert.equal(I.planOf(ctx(1, { family: "fog", condition: "fog" })).fog, true);
  });
  test("the line: five from 260 px, two from 200, none narrower", () => {
    assert.equal(I.lineOn(199), null);
    assert.equal(I.lineOn(230).n, 2);
    for (const w of [260, 374, 600]) {
      const L = I.lineOn(w);
      assert.equal(L.n, 5);
      L.spots.forEach((x, i) => i && assert.ok(x - L.spots[i - 1] >= 26, `${w}: apart`));
      assert.ok(L.spots[4] <= w - 14, `${w}: on the card`);
    }
    assert.deepEqual(I.lineOf(5, "line"), ["oldman", "mother", "boy", "woman", "young"]);
    assert.deepEqual([I.lineOf(2, "line").length, I.lineOf(2, "box")], [2, ["oldman", "boy"]]);
    assert.ok(I.lineOn(374).spots[1] < 76 + 124, "the first two under the awning");
  });
});

describe("the sprites", () => {
  test("five coats of five colours", () => {
    const coats = I.ORDER.map((k) => I.PEOPLE[k].coat);
    assert.equal(new Set(coats).size, 5);
    assert.ok(!coats.includes(I.PEOPLE.newcomer.coat));
  });
  const rows = (name, f) => I.ART[name].frames[f].join("\n");
  test("feet on the last row, hoods in rain, snow and short sleeves", () => {
    for (const who of I.ORDER) {
      const dry = I.ART[`${who}_`].frames[I.F.stand];
      assert.ok(/B|h/.test(dry[dry.length - 2]), `${who}: boots`);
      assert.notEqual(rows(`${who}_rain`, 0), rows(`${who}_`, 0));
      assert.notEqual(rows(`${who}_snow2`, 0), rows(`${who}_snow1`, 0));
      assert.notEqual(rows(`${who}_hot`, 0), rows(`${who}_`, 0));
    }
  });
  test("no umbrella, no letters; jam only where the dough, chin or cut is", () => {
    const has = (name) => I.ART[name].frames.map((f) => f.join("").includes("J"));
    for (const name of ["kitchen", "house", "box", "awning"]) assert.ok(!has(name).some(Boolean), `${name}: no jam`);
    assert.deepEqual(has("tableBox").map((v, i) => (v ? i : null)).filter((v) => v != null), [I.TB.cut, I.TB.two]);
    assert.ok(has("homeMother")[I.T.jam]);
  });
  test("her arms alone come over the box; the trays in the window add up", () => {
    assert.equal(I.ART.homeArms.frames.length, I.ARMS.length);
    I.ARMS.forEach((k, i) => assert.ok(rows("homeMother", I.T[k]) !== rows("homeArms", i), k));
    const pz = (f) => rows("houseLit", f).split("EEEEEE").length;
    assert.ok(pz(I.HK.full) > pz(I.HK.bake + 2) && pz(I.HK.bake + 2) > pz(I.HK.bake));
  });
  test("the coat stays on the arm in the heat", () => {
    for (const who of ["mother", "woman", "young"]) {
      const coat = I.PEOPLE[who].coat;
      for (const f of [I.F.stand, I.F.lean, I.F.sigh]) assert.ok(rows(`${who}_hot`, f).includes(coat.repeat(2)), `${who} ${f}`);
    }
  });
  test("a pączek is wider than high and narrower than a head", () => {
    const g = rows("tableBox", I.TB.one).split("\n"), band = g.find((r) => r.includes("EEEEEE"));
    assert.equal(/E+/.exec(band)[0].length, 6);
    assert.equal(g.filter((r) => /[DEF]{4}|nnnn/.test(r)).length, 4);
  });
  test("a pączek has its pale stripe and sugar, and no hole", () => {
    const six = rows("tableBox", I.TB.six);
    assert.ok(six.includes("EEEEEE") && six.includes("FDDDDF") && six.includes("nnnn"));
  });
});
