// Carnaval de Dunkerque: the Sunday to Shrove Tuesday with the Saturday
// before; which scene plays in which time of day, the weather's choices, the
// formation and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "carnaval-de-dunkerque-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cold", temperature: 7, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Carnaval de Dunkerque on the calendar", () => {
  test("2027 to 2031: the three days before Ash Wednesday, the Saturday before, nothing after", () => {
    for (const [y, m, d] of [[2027, 2, 7], [2028, 2, 27], [2029, 2, 11], [2030, 3, 3], [2031, 2, 23]]) {
      const n = T.DAY.num(y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.part, b.dayIndex]; };
      assert.deepEqual([-2, -1, 0, 1, 2, 3].map(at), [null, ["lead", 0], ["day", 0], ["day", 1], ["day", 2], null], `${y}`);
    }
    assert.deepEqual(beat(2027, 2, 9), [ID, "day", 2]);
  });
});

describe("the story", () => {
  test("the table: lead", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.scenePlan(ctx({ part: "lead", phase, rising })).scene), ["stand", "stand", "trunk", "trunk", "trunk", "stand"]);
    // the hat has its extra feather on the Saturday night only
    assert.deepEqual(CELLS.map(([phase, rising]) => I.scenePlan(ctx({ part: "lead", phase, rising })).extra), [false, false, false, false, false, true]);
  });
  test("the table: the three days, herrings on the Sunday in turn with the band", () => {
    for (const dayIndex of [0, 1, 2]) assert.deepEqual(CELLS.map(([phase, rising]) => I.scenePlan(ctx({ dayIndex, phase, rising })).scene), ["door", "door", "gather", "band", "rigodon", "ball"]);
    assert.equal(I.scenePlan(ctx(), { last: "band" }).scene, "herrings");
    assert.equal(I.scenePlan(ctx(), { last: "herrings" }).scene, "band");
    assert.equal(I.scenePlan(ctx({ dayIndex: 1 }), { last: "band" }).scene, "band");
  });
  test("the scenes a context may play", () => {
    assert.deepEqual(I.sceneOf(ctx()), ["band", "herrings"]);
    assert.deepEqual(I.sceneOf(ctx({ dayIndex: 1 })), ["band"]);
  });
  test("weather: a storm plays the band in the herrings' place, quicker; wind, snow, fog, hot, freezing", () => {
    const storm = I.scenePlan(ctx({ family: "storm", condition: "lightning-rainy" }), { last: "band" });
    assert.deepEqual([storm.scene, storm.slot, storm.quick, storm.rain], ["band", "herrings", true, true]);
    assert.equal(I.scenePlan(ctx({ condition: "windy" })).wind, true);
    assert.equal(I.scenePlan(ctx({ family: "snow", condition: "snowy" })).snow, true);
    assert.equal(I.scenePlan(ctx({ family: "fog", condition: "fog" })).fog, true);
    assert.equal(I.scenePlan(ctx({ band: "hot" })).hot, true);
    assert.equal(I.scenePlan(ctx({ band: "freezing" })).freezing, true);
    assert.deepEqual(I.lookOf({ rain: true }), { cape: true, wet: true });
  });
  test("the formation: a full band of six, or the drum major, the drum and three; an umbrella at the outer end of each row", () => {
    const full = I.formation(true), small = I.formation(false);
    assert.deepEqual(full.filter((m) => m.row == null).map((m) => m.k), ["major", "drum", "fife", "horn"]);
    assert.deepEqual([full.filter((m) => m.row === 0).length, full.filter((m) => m.row === 1).length], [3, 3]);
    assert.deepEqual(small.map((m) => m.k), ["major", "drum", "grande", "patch", "frac"]);
    assert.equal(full.filter((m) => m.umb).length, 2);
    assert.equal(small.filter((m) => m.umb).length, 1);
  });
  test("the sprites: six who are not alike, faces of plain skin, no two hats the same", () => {
    assert.equal(I.KINDS.length, 6);
    assert.equal(new Set(I.KINDS.map((k) => I.CAST[k].hat)).size, 6);
    // not only the colours differ: each hat has an outline of its own
    const outline = (k) => I.reveller(k, I.FR.st).slice(0, 9).map((r) => r.replace(/[^.]/g, "#")).join();
    assert.equal(new Set(I.KINDS.map(outline)).size, 6);
    for (const k of I.KINDS) {
      const f = I.reveller(k, I.FR.st);
      assert.equal(f[10 + 0].slice(8, 15).replace(/[sk]/g, "").length <= 3, true, k); // the eyes' row: skin, eyes, hair at the sides
    }
  });
  test("the woman in the tail coat has red lips and long hair; the herring is in a silver wrap, its tail out", () => {
    assert.ok(I.CAST.frac.lips && I.CAST.frac.long);
    const caught = I.reveller("frac", I.FR.catch).slice(16, 21).join("");
    assert.ok(/G/.test(caught) && /C/.test(caught) && /W/.test(caught));
  });
  test("in the second hug the two faces stay apart", () => {
    const eyes = I.hugPair("boa", "fleurs")[10];
    assert.ok(/s[^s]*[^sk]{1,}[^s]*s/.test(eyes), eyes);
    assert.equal((eyes.match(/k(?=s+k)/g) || []).length >= 2, true, eyes);
  });
  test("pinning: the bringing hand is at each step's place", () => {
    for (const [first, steps] of [[I.FR.pinF, [[16, 15], [18, 13], [20, 11]]], [I.FR.pinP, [[16, 16], [19, 15], [21, 14]]]]) steps.forEach(([x, y], k) => assert.equal(I.reveller("patch", first + k)[y][x], "s", `${first + k}`));
  });
  test("what is held is drawn with the hands on it: the herring caught in two, under the arm; the calling hands before the mouth", () => {
    for (const k of I.KINDS) {
      const caught = I.reveller(k, I.FR.catch);
      assert.equal(caught[19].slice(3, 7), "ssss", k);
      assert.equal(caught[19].slice(16, 20), "ssss", k);
      assert.ok(caught[18].slice(7, 16).includes("Y"), k);
      assert.ok(I.reveller(k, I.FR.fish)[20].slice(8, 21).includes("s"), k);
      const call = I.reveller(k, I.FR.call);
      assert.ok(call[9].slice(14, 19).includes("s") && call[14].slice(14, 19).includes("s") && call[12].slice(12, 14) === "dd", k);
    }
  });
});
