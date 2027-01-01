// Probejenia: 6 August only; which scene plays at which time of day and in
// which turn; the leaves, the basket, the storks; the stage on a card; the
// sprite rules (no umbrella, hoods in rain, nobody eats before the sharing).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "probejenia-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 22, phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, o, turn, shares) => I.planOf(ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...o }), turn, shares);

describe("Probejenia on the calendar", () => {
  test("2027 to 2031: 6 August alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 8, 5), null);
      assert.deepEqual(beat(y, 8, 6), [ID, "day", 0]);
      assert.equal(beat(y, 8, 7), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures], ["Probejenia", "0.3.7", ["nationwide"], ["romania"]]);
    assert.deepEqual(S.aka, ["Schimbarea la Față a Domnului", "Pobrejenia", "Probojenia"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes by time of day and in turn", () => {
    const run = (i) => [0, 1, 2, 3].map((t) => at(i, {}, t).scene);
    assert.deepEqual(run(0), ["nest", "nest", "nest", "nest"]);
    assert.deepEqual(run(1), ["pick", "pick", "pick", "pick"]);
    assert.deepEqual(run(2), ["carry", "share", "share", "share"]);
    assert.deepEqual(run(3), ["share", "river", "share", "river"]);
    assert.deepEqual(run(4), ["porch", "porch", "porch", "porch"]);
    assert.deepEqual(run(5), ["nest", "nest", "nest", "nest"]);
  });
  test("yellow leaves: 0, 1, 2, 4, 5, 6", () => assert.deepEqual(CELLS.map((_, i) => at(i).leaves), [0, 1, 2, 4, 5, 6]));
  test("storks on the nest until the afternoon; from dusk only in rain and storm", () => {
    assert.deepEqual(CELLS.map((_, i) => at(i).storks), [true, true, true, true, false, false]);
    for (const family of ["rain", "storm", "exceptional"]) {
      assert.deepEqual(CELLS.map((_, i) => at(i, { family }).storks), Array(6).fill(true), family);
      assert.equal(at(3, { family }).flying, false, family);
    }
  });
  test("the basket: heaped at the first sharing, then a step emptier, never empty", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 9].map((n) => at(2, {}, 1, n).basket), [3, 4, 2, 1, 1, 1]);
  });
  test("the walk along the bottom", () => {
    assert.deepEqual(CELLS.map((_, i) => at(i).walk), ["pillow", "notyet", "notyet", "share", "sharedusk", "pillow"]);
    assert.equal(at(2, {}, 1).walk, "share");
  });
  test("weather and temperature", () => {
    assert.deepEqual([at(2, { temperature: 9 }).cold, at(2, { temperature: 10 }).cold], [true, false]);
    assert.deepEqual([at(2, { temperature: 24 }).hot, at(2, { temperature: 25 }).hot], [false, true]);
    assert.deepEqual([at(2, { condition: "windy" }).fall, at(2).fall], [2, 1]);
  });
  test("the stage on a card and where the sharing stands", () => {
    assert.deepEqual([I.formOf(159), I.formOf(160), I.formOf(239), I.formOf(240)], [null, "narrow", "narrow", "wide"]);
    for (const w of [240, 370, 900]) {
      const s = I.spotsOf(w, "wide", false);
      assert.ok(s.mother > 38 && s.woman + 14 <= w && s.man - s.grandma === 36 && s.grandma - s.child === 31, `${w} ${JSON.stringify(s)}`);
    }
    const n = I.spotsOf(200, "narrow", false);
    assert.ok(!n.woman && !n.mother && n.child > 40 && n.man < 200);
  });
});

describe("sprites", () => {
  const letters = (name) => I.ART[name].frames.map((f) => f.join(""));
  test("a hooded cape for everybody in rain; no umbrella anywhere", () => {
    for (const k of ["grandma", "mother", "child", "man", "woman"]) assert.ok(letters(`${k}Rain`).every((f) => f.includes("B")), k);
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
  test("the neighbours' grapes are eaten only after the bunch is theirs", () => assert.deepEqual(Object.keys(I.NP).filter((k) => /^eat/.test(k)), ["eat", "eatH"]));
  test("faces: one muted mouth pixel inside the face, above the jaw, also when smiling", () => {
    const [man, woman] = [I.ART.man, I.ART.woman].map((a) => a.frames);
    const k = Object.keys(I.NP).indexOf("sayH");
    for (const f of [man[k], woman[k]]) assert.equal(f.join("").split("m").length - 1, 1);
  });
  test("standing storks: a straight beak longer than the head is wide", () => {
    const row = I.ART.stork.frames[0].find((r) => r.includes("R") && r.includes("n"));
    assert.ok(/R{6}/.test(row) && !/n{6}/.test(row), row);
  });
  test("at the water: trousers to the knee with a light roll, then bare shins; the shoes are carried in every walking pose", () => {
    const f = I.ART.childBare.frames[Object.keys(I.CP).indexOf("stand")].join("\n");
    assert.ok(/D/.test(f) && /tt/.test(f));
    for (const k of ["w0", "w1", "w2", "w3", "stand", "shoes"]) assert.ok(I.ART.motherShoes.frames[Object.keys(I.MP).indexOf(k)].join("").includes("aa"), k);
  });
});
