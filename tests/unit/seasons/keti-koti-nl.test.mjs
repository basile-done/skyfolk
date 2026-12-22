// Keti Koti (1 July, with 30 June): the dates, the scene of each part and
// time of day, what stands and stays, where figures stand, the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("keti-koti-nl");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (o) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, ...o });
const at = (part, i, o = {}) => ctx({ part, phase: CELLS[i][0], rising: CELLS[i][1], ...o });

describe("Keti Koti on the calendar", () => {
  test("2027–2031: 30 June before, 1 July the day, nothing on 29 June or 2 July", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.equal(beat(y, 6, 29), null, `${y}`);
      assert.deepEqual(beat(y, 6, 30), ["keti-koti-nl", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 7, 1), ["keti-koti-nl", "day", 0], `${y}`);
      assert.equal(beat(y, 7, 2), null, `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.cultures, ["netherlands"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.snowCaps, true);
  });
});

describe("the story", () => {
  test("a scene for every part and time of day", () => {
    const want = {
      lead: ["paper", "paper", "garlands", "pot", "pot", "resting"],
      day: ["ready", "gather", "wreath", ["walk", "share"], "table", "supper"],
    };
    for (const part of ["lead", "day"]) CELLS.forEach((_, i) => assert.deepEqual(I.sceneOf(at(part, i)), want[part][i], `${part} ${i}`));
  });
  test("the wreath: absent at dawn, there in the morning once seen, then it stays", () => {
    assert.equal(I.stateOf(at("day", 1)).wreath, false);
    assert.equal(I.stateOf(at("day", 2)).wreath, false);
    assert.equal(I.stateOf(at("day", 2), { laid: true }).wreath, true);
    for (const i of [3, 4, 5]) assert.equal(I.stateOf(at("day", i)).wreath, true, `${i}`);
  });
  test("the garland only grows, and stays up once seen up", () => {
    const g = CELLS.map((_, i) => I.stateOf(at("lead", i)).garland);
    assert.deepEqual(g, [0, 1, 1, 2, 2, 2]);
    assert.equal(I.stateOf(at("lead", 2), { hung: true }).garland, 2);
  });
  test("the weather: lid, parasol, window, lamps", () => {
    assert.equal(I.stateOf(at("day", 3, { family: "rain" })).lid, true);
    assert.equal(I.stateOf(at("day", 3, { family: "rain" })).parasol, 2);
    assert.equal(I.stateOf(at("day", 3, { family: "snow" })).parasol, 1);
    assert.equal(I.stateOf(at("lead", 3, { family: "rain" })).window, "rain");
    assert.equal(I.stateOf(at("day", 4)).lamp, true);
    assert.equal(I.stateOf(at("day", 3)).lamp, false);
  });
  test("places: left, middle and right end of a card, nobody on a box or on another", () => {
    const card = { l: 0, r: 500 };
    for (const x of [8, 202, 396]) for (const w of [44, 96]) {
      const box = { x, w }, slots = I.slotsFor(card, box, 4);
      assert.equal(slots.length, 4, `${x} ${w}`);
      for (const s of slots) {
        assert.ok(s.x >= 16 && s.x <= 484, `${x}: ${s.x} on the card`);
        assert.ok(s.x <= box.x - 30 || s.x >= box.x + box.w + 30, `${x}: ${s.x} off the box`);
        assert.equal(s.d, s.x > box.x ? -1 : 1, "faces the box");
      }
      const xs = slots.map((s) => s.x).sort((a, b) => a - b);
      xs.forEach((v, i) => i && assert.ok(v - xs[i - 1] >= 40, `${x}: ${xs}`));
    }
  });
  test("places keep off a second decoration on the card", () => {
    const other = { x: 150, w: 44 };
    for (const s of I.slotsFor({ l: 0, r: 500 }, { x: 8, w: 96 }, 4, [other])) assert.ok(s.x <= other.x - 30 || s.x >= other.x + other.w + 30, `${s.x}`);
  });
});

describe("the bowl to the next card", () => {
  const from = { el: 1, l: 100, r: 400, top: 200 }, B = { x: 110, w: 96 };
  test("a card beside: she lands on the near side, her host beyond", () => {
    const to = I.visitSpots({ x: 300, d: -1 }, B, from, { el: 2, l: 420, r: 700, top: 200 });
    assert.deepEqual([to.guest, to.host], [444, 488]);
  });
  test("a card across the table is not taken; one below is, away from the table", () => {
    assert.equal(I.visitSpots({ x: 300, d: -1 }, B, from, { el: 2, l: 0, r: 90, top: 200 }), null);
    const to = I.visitSpots({ x: 300, d: -1 }, B, from, { el: 3, l: 100, r: 400, top: 400 });
    assert.deepEqual([to.guest, to.host], [300, 344]);
    assert.equal(I.visitSpots({ x: 300, d: -1 }, B, from, { el: 4, l: 100, r: 220, top: 400 }), null);
  });
});

describe("the sprites", () => {
  test("every figure has all nine frames of one size", () => {
    for (const k of ["auntie", "neighbour", "man", "child"]) {
      const f = I.ART[k].frames;
      assert.equal(f.length, 9, k);
      for (const fr of f) assert.deepEqual([fr.length, fr[0].length], [f[0].length, f[0][0].length], k);
    }
  });
  test("skin of several tones", () => {
    const skins = new Set(["auntie", "neighbour", "man", "child"].map((k) => [..."1234"].find((c) => I.ART[k].frames[4].join("").includes(c))));
    assert.ok(skins.size >= 3);
  });
  test("garland, paper strips, beads and necklace colours: many, none of four kept out", () => {
    const used = (k) => new Set(I.ART[k].frames.flatMap((f) => [...f.join("")]).filter((c) => c !== "."));
    const sets = { garland: used("garland"), paper: used("paper"), beads: new Set([...used("beads")].filter((c) => c !== "m")), necklace: used("necklace"), letters: new Set([...I.STRIPS, ...I.BEAD_C]) };
    for (const [k, set] of Object.entries(sets)) {
      assert.ok(set.size >= 4, k);
      for (const c of set) assert.ok(!["e", "z", "n", "w", "r", "y"].includes(c), `${k}: ${c}`);
    }
  });
});
