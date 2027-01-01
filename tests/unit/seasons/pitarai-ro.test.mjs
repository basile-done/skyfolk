// Pițărăi: 24 December only; which scene plays at which time of day and in
// which order, what the weather and the date's record change, who comes on a
// card, and the sprite rules (no umbrella, no note, no flat flag, no fire).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "pitarai-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 2, phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const src = readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");

describe("Pițărăi on the calendar", () => {
  test("2027 to 2031: 24 December alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 23), null);
      assert.deepEqual(beat(y, 12, 24), [ID, "day", 0]);
      assert.equal(beat(y, 12, 25), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka], ["Pițărăi", "0.3.7", ["Oltenia", "Transilvania", "Banat"], ["romania"], ["Colindeți", "Pițăratul"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day, in order", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })).join(" ")), ["bake gather", "round", "round embers poles", "share", "stick", "stick"]);
  });
  test("A then B in the small hours, in turn in the morning", () => {
    const run = (phase, rising) => [0, 1, 2, 3].map((i) => I.planOf(ctx({ phase, rising }), {}, i).scene);
    assert.deepEqual(run("night", true), ["bake", "gather", "gather", "gather"]);
    assert.deepEqual(run("morning", true), ["round", "embers", "poles", "round"]);
  });
  test("the record: the gate in turn, the bags a step fuller, at least one in the morning, full in the afternoon", () => {
    const p = (o, st) => I.planOf(ctx(o), st);
    assert.deepEqual([p({}, {}).gate, p({}, { gate: 1 }).gate, p({}, { gate: 2 }).gate], ["woman", "oldman", "woman"]);
    assert.deepEqual([p({ phase: "dawn" }, {}).bag, p({ phase: "dawn" }, { bag: 2 }).bag, p({}, {}).bag, p({}, { bag: 9 }).bag, p({ phase: "afternoon", rising: false }, {}).bag], [0, 2, 1, 3, 3]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).wear, p({ family: "storm" }).wear, p({ family: "exceptional" }).wear, p({ family: "snow" }).wear], ["Rain", "Storm", "Storm", "Snow"]);
    assert.equal(p({ condition: "windy" }).wear, "Wind");
    assert.deepEqual([p({ temperature: 8 }).wear, p({ temperature: 7 }).wear], ["Mild", ""]);
    assert.deepEqual([p({ temperature: 25 }).wear, p({ temperature: 24 }).hot], ["Hot", false]);
    assert.deepEqual([p({ band: "freezing" }).frost, p({ family: "snow" }).frost], [true, false]);
  });
  test("the walk: a call by day, none in the small hours, eating after noon, the cat after dark", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["cross", "call", "call", "eat", "cat", "cat"]);
  });
  test("who comes on a card: the girl's part falls away below 215 px", () => {
    assert.deepEqual(I.castFor(180), ["boy", "tot"]);
    assert.deepEqual(I.castFor(360), ["boy", "girl", "tot"]);
    for (const w of [172, 222, 360]) {
      const s = I.gateSpots(w), xs = s.who.map((k) => s.x[k]);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] >= 44, `${w}: ${xs}`);
      assert.ok(xs[0] >= 20 && s.door < w, `${w}`);
    }
  });
});

describe("the sprites", () => {
  const rows = (name, f) => S.art[name].frames[f].filter((r) => /[^.]/.test(r)).length;
  test("every frame of a sheet has one size", () => {
    for (const [name, d] of Object.entries(S.art)) for (const f of d.frames) assert.ok(f.length === d.frames[0].length && f.every((r) => r.length === d.frames[0][0].length), name);
  });
  test("three children of three heights, grown-ups taller; a pole about twice a person", () => {
    assert.ok(rows("boy", I.K.stand) > rows("tot", I.K.stand) && rows("girl", I.K.stand) > rows("tot", I.K.stand) && rows("woman", I.A.stand) > rows("boy", I.K.stand));
    const person = rows("bearer", I.A.stand);
    assert.ok(rows("pole", 0) >= 1.8 * person && rows("pole", 0) <= 2.3 * person, `${rows("pole", 0)} / ${person}`);
  });
  test("the stick is banded cream and dark, as high as the chin", () => {
    const f = S.art.tot.frames[I.K.stand], col = f.map((r) => r.slice(21, 23)).join("");
    assert.ok(col.includes("Z") && col.includes("z"));
    const top = f.findIndex((r) => /Z|z/.test(r.slice(21, 23))), eye = f.findIndex((r) => r.includes("k"));
    assert.ok(top > eye, "under the eyes");
  });
  test("a child's hood is never red; a child who sits keeps the bag", () => {
    for (const n of ["girl", "vchild"]) assert.doesNotMatch(S.art[`${n}Rain`].frames.join(""), /[MR]/, n);
    for (const n of ["boy", "girl", "tot"]) for (const v of ["Bag3", "Wet3", "Hot3"]) assert.match(S.art[n + v].frames[I.K.sit].join(""), /h/, n + v);
  });
  test("the pole never shows blue, yellow and red cloth: no national flag", () => {
    for (const f of S.art.pole.frames) assert.doesNotMatch(f.join(""), /[uCr]/);
  });
  test("no umbrella, no note, no flame, no drink, no star in the code", () => {
    assert.match(src, /umbrella: null/);
    assert.doesNotMatch(src, /sprites\(\)\.note|S\.note|flame\(|emberFire|wine/);
  });
});
