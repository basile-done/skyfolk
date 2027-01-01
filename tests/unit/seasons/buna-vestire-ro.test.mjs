// Buna Vestire: 25 March only; which scene plays at which time of day and in
// which order, what the weather and the date's record change, the tree a card
// takes and the sprite rules (no umbrella, no fire, no stops in the code).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { T } from "../env.mjs";

const ID = "buna-vestire-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 10, phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Buna Vestire on the calendar", () => {
  test("2027 to 2031: 25 March alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 24), null);
      assert.deepEqual(beat(y, 3, 25), [ID, "day", 0]);
      assert.equal(beat(y, 3, 26), null);
    }
  });
  test("the fields of the show", () => {
    assert.deepEqual([S.name, S.since, S.region, S.cultures, S.aka], ["Buna Vestire", "0.3.7", ["nationwide"], ["romania"], ["Blagoveștenia", "Ziua Cucului"]]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day, in order", () => {
    const got = CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising })).join(" "));
    assert.deepEqual(got, ["hawk", "ready", "first-call count", "count ask fish", "fish", "fish perch"]);
  });
  test("A then B, and in turn", () => {
    const run = (phase, rising, n = 4) => Array.from({ length: n }, (_, i) => I.planOf(ctx({ phase, rising }), {}, i).scene);
    assert.deepEqual(run("morning", true), ["first-call", "count", "count", "count"]);
    assert.deepEqual(run("afternoon", false), ["count", "ask", "fish", "count"]);
    assert.deepEqual(run("night", false), ["fish", "perch", "perch", "perch"]);
  });
  test("the coin: tossed once, in the morning only; lying there later", () => {
    assert.deepEqual([I.planOf(ctx()).toss, I.planOf(ctx(), { coin: true }).toss, I.planOf(ctx(), { coin: true }).coin], [true, false, true]);
    for (const [phase, rising] of [["afternoon", false], ["night", false]]) assert.deepEqual([I.planOf(ctx({ phase, rising })).toss, I.planOf(ctx({ phase, rising })).coin], [false, true]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.equal(p({ family: "rain" }).wear, "Rain");
    assert.deepEqual([p({ family: "storm" }).wear, p({ family: "exceptional" }).wear], ["Storm", "Storm"]);
    assert.deepEqual([p({ family: "snow" }).fluff, p({ family: "snow" }).frost, p({ family: "snow", band: "freezing" }).frost], [true, false, true]);
    assert.equal(p({ family: "rain" }).close, true);
    assert.equal(p({ condition: "windy" }).wear, "Wind");
    assert.deepEqual([p({ temperature: 25 }).hot, p({ temperature: 24 }).hot], [true, false]);
  });
  test("the walk along the bottom: a call by day, a crossing at dawn and dusk, the bird alone in the dark", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).walk), ["fly", "cross", "call", "call", "cross", "fly"]);
  });
  test("the tree a card takes", () => {
    assert.deepEqual([I.treeOn(360, 200), I.treeOn(360, 100), I.treeOn(180, 200), I.treeOn(149, 200), I.treeOn(360, 80)], ["big", "small", "small", null, null]);
  });
});

describe("the sprites", () => {
  test("every frame of a sheet has one size; the tree is about three people high and budded", () => {
    for (const [name, d] of Object.entries(S.art)) for (const f of d.frames) assert.ok(f.length === d.frames[0].length && f.every((r) => r.length === d.frames[0][0].length), name);
    const person = S.art.girl.frames[4].filter((r) => /[^.]/.test(r)).length;
    assert.ok(I.TREE.big.h >= 2.5 * person, `${I.TREE.big.h} / ${person}`);
    for (const f of I.TREES.big) assert.ok(f.join("").includes("i"), "buds");
  });
  test("the house front is a head taller than a person and its doorway wider than one", () => {
    const person = S.art.girl.frames[I.P.stand].filter((r) => /[^.]/.test(r));
    const wide = Math.max(...person.map((r) => r.replace(/^\.+|\.+$/g, "").length)), door = S.art.door.frames[2];
    assert.ok(door.length >= person.length + 8, `${door.length} / ${person.length}`);
    assert.ok(Math.max(...door.map((r) => (r.match(/k+/g) || [""]).reduce((a, b) => (b.length > a.length ? b : a)).length)) >= wide);
  });
  test("the sleeping cuckoo keeps a head with a shut eye; the hawk has another outline", () => {
    const [cuckoo, , hawk] = I.BIRD, asleep = I.BIRD[6];
    assert.ok(asleep.slice(1, 5).some((r) => r.slice(13, 17).includes("kk")), "a shut eye above the breast");
    const shape = (f) => f.map((r) => r.replace(/[^.]/g, "#")).join();
    assert.notEqual(shape(cuckoo), shape(hawk));
  });
  test("the window has a picture for every light and weather", () => {
    assert.equal(S.art.window.frames.length, 4 * 6);
    const pane = (o) => I.planOf(ctx({ phase: "dusk", rising: false, ...o })).pane;
    assert.deepEqual([pane({ family: "clear" }), pane({ family: "partly" })], [12, 17]);
  });
  test("no fire and no umbrella anywhere in the code", () => {
    const src = readFileSync(new URL("../../../src/seasons/buna-vestire-ro.js", import.meta.url), "utf8").split("// ---- art")[1];
    assert.ok(!/ember|flame|bonfire|umbrella(?!: null)/i.test(src));
  });
});
