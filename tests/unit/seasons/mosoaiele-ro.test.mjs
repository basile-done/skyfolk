// Moșoaiele (the masked carollers of Luncavița, Christmas Eve): its dates,
// which scene plays when, what the date remembers, the gate's places and the
// sprites' rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("mosoaiele-ro");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (phase, extra = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", phase, rising: phase === "dawn" || phase === "morning", temperature: 3, ...extra });

describe("Moșoaiele on the calendar", () => {
  test("24 December 2027 to 2031, no day before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 12, 24), ["mosoaiele-ro", "day", 0], `${y}`);
      assert.equal(beat(y, 12, 23), null);
      assert.equal(beat(y, 12, 25), null);
    }
  });
  test("its facts", () => {
    assert.equal(S.name, "Moșoaiele");
    assert.deepEqual(S.aka, ["Moșoii"]);
    assert.deepEqual([].concat(S.region), ["Dobrogea"]);
    assert.deepEqual(S.cultures, ["romania"]);
  });
});

describe("which scene plays", () => {
  test("by the time of day, the scenes taking turns", () => {
    assert.deepEqual(I.sceneOf(ctx("night", { rising: true })), ["nail"]);
    assert.deepEqual(I.sceneOf(ctx("dawn")), ["nail"]);
    assert.deepEqual(I.sceneOf(ctx("morning")), ["mend"]);
    assert.deepEqual(I.sceneOf(ctx("afternoon")), ["mend", "try-on"]);
    assert.deepEqual(I.sceneOf(ctx("dusk")), ["parade"]);
    assert.deepEqual(I.sceneOf(ctx("night")), ["gate", "parade"]);
    const night = [0, 1, 2, 3].map((n) => I.planOf(ctx("night"), n, 0).scene);
    assert.deepEqual(night, ["gate", "parade", "gate", "parade"]);
    assert.equal(I.planOf(ctx("afternoon"), 1).scene, "try-on");
  });
  test("the two gates in turn, the bag flat at dusk and fuller by a step, three at most", () => {
    assert.deepEqual([0, 1, 2].map((g) => I.planOf(ctx("night"), 0, g).second), [false, true, false]);
    assert.deepEqual([0, 1, 2, 3, 5].map((g) => I.planOf(ctx("night"), 0, g).bag), [0, 1, 2, 3, 3]);
    assert.equal(I.planOf(ctx("dusk"), 0, 2).bag, 0);
  });
  test("the walk along the bottom edge: the band in the evening, the lad by day, the hen before sunrise", () => {
    assert.equal(I.walkOf(ctx("dusk")), "band");
    assert.equal(I.walkOf(ctx("night")), "band");
    assert.equal(I.walkOf(ctx("morning")), "lad");
    assert.equal(I.walkOf(ctx("afternoon")), "lad");
    assert.equal(I.walkOf(ctx("dawn")), "hen");
    assert.equal(I.walkOf(ctx("night", { rising: true })), "hen");
  });
  test("the weather: wet, wind, storm, snow, fog, frost, mild, hot", () => {
    const p = (extra) => I.planOf(ctx("night", extra));
    assert.equal(p({ family: "rain" }).wet, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "storm" }).storm, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "freezing" }).cold, true);
    assert.equal(p({ temperature: 8 }).mild, true);
    assert.equal(p({ temperature: 7 }).mild, false);
    assert.equal(p({ temperature: 25 }).hot, true);
    assert.equal(p({ temperature: 24 }).hot, false);
  });
});

describe("the places at a gate", () => {
  test("from 260 px the carollers come into the yard, nobody within a body of the next", () => {
    for (const w of [260, 300, 380, 520]) for (const second of [false, true]) {
      const G = I.gateSpots(w, second, true);
      const inYard = [G.aside, ...G.row.slice().sort((a, b) => a - b), G.host, ...(second ? [G.daughter] : [])];
      for (let i = 1; i < inYard.length; i++) assert.ok(inYard[i] - inYard[i - 1] >= 16, `${w} ${second}: ${inYard}`);
      assert.ok(G.row[0] > G.row[3], "the first of them stands nearest the householder");
    }
  });
  test("a narrower card holds the masker and the householder", () => {
    const G = I.gateSpots(200, false, true);
    assert.equal(G.row, null);
    assert.ok(G.host - G.mid >= 40);
  });
});

describe("sprites", () => {
  test("no umbrella anywhere, no red on the mask's skin or horns", () => {
    assert.ok(!Object.keys(S.art).some((k) => /umbrella/i.test(k)));
    for (const k of ["H", "I", "F", "G"]) {
      const [r, g] = [1, 3].map((i) => parseInt(I.MS_PAL[k].slice(i, i + 2), 16));
      assert.ok(g > r * 0.7, `${k} is not red`);
    }
  });
  test("the masker's poses are all in every sheet", () => {
    const n = Object.keys(I.MF).length;
    for (const k of ["masker", "maskerL", "maskerR", "maskerWet", "maskerWetL", "maskerWetR"]) assert.equal(S.art[k].frames.length, n, k);
  });
  test("the two gates differ, and the fur caps are not the colour of the hair", () => {
    const [ajar, open, ajar2, open2] = S.art.gate.frames.map((f) => f.join("\n"));
    assert.notEqual(ajar, ajar2);
    assert.notEqual(open, open2);
    assert.notEqual(ajar, open);
    assert.notEqual(I.MS_PAL.V, I.MS_PAL["5"]);
  });
});
