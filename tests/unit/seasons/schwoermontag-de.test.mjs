// Schwörmontag: the second-to-last Monday of July only; which scene plays in
// which part of the day, the weather's choices, the parts of the raft, the
// sprite rules and what the source must never hold.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { T } from "../env.mjs";

const ID = "schwoermontag-de";
const S = T.season(ID);
const I = S.internals;
const SRC = fs.readFileSync(new URL(`../../../src/seasons/${ID}.js`, import.meta.url), "utf8");
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 20, phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Schwörmontag on the calendar", () => {
  test("2027 to 2031: the second-to-last Monday of July, one day", () => {
    for (const [y, d] of [[2027, 19], [2028, 24], [2029, 23], [2030, 22], [2031, 21]]) {
      assert.equal(beat(y, 7, d - 1), null);
      assert.deepEqual(beat(y, 7, d), [ID, "day", 0]);
      assert.equal(beat(y, 7, d + 1), null);
    }
  });
  test("Ulm, the Nabada as its other name, no lead-up and no afterglow", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Ulm"]);
    assert.deepEqual(S.aka, ["Nabada"]);
  });
});

describe("the story", () => {
  test("build, ready, square, nabada, ashore, dry through the day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.plan(ctx({ phase, rising })).scene), ["build", "ready", "square", "nabada", "ashore", "dry"]);
  });
  test("weather: coats in the rain, an empty river in a storm, nobody swims when cold", () => {
    const p = (o) => I.plan(ctx(o));
    assert.deepEqual([p({}).river, p({}).coat, p({}).crew, p({}).hot, p({}).cold], [true, "", "", false, false]);
    assert.equal(p({ temperature: 28 }).hot, true);
    assert.equal(p({ temperature: 13 }).cold, true);
    assert.equal(p({ temperature: 13 }).crew, "Coat");
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).coat, p({ family: "rain", condition: "rainy" }).river], ["Coat", true]);
    const storm = p({ family: "storm", condition: "lightning-rainy", temperature: 30 });
    assert.deepEqual([storm.river, storm.hot, storm.coat], [false, false, "Coat"]);
    const snow = p({ family: "snow", condition: "snowy", band: "freezing", temperature: -1 });
    assert.deepEqual([snow.coat, snow.crew, snow.cold], ["Warm", "Warm", false]);
    assert.equal(p({ family: "rain", condition: "rainy", temperature: 30 }).hot, true);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
  });
  test("the raft: two barrels and half a deck, then a plank and a barrel in turn, until one plank is missing", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 9].map((n) => [I.partsAt(n).barrels, I.partsAt(n).planks]), [[2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 5]]);
    assert.deepEqual(I.PARTS, ["plank", "barrel", "plank", "barrel"]);
    for (let n = 0; n <= 4; n++) assert.ok(I.raftFrame(I.partsAt(n).barrels, I.partsAt(n).planks, false, false) >= 0);
    assert.notEqual(I.raftFrame(4, 6, true, true), I.raftFrame(4, 6, true, false));
  });
  test("the builder's part is laid on the raft's edge, a place further than the raft reached", () => {
    for (const narrow of [false, true]) for (let n = 0; n < 4; n++) {
      const at = I.partsAt(n), after = I.partsAt(n + 1), slot = I.slotAt(narrow, after, I.PARTS[n]);
      assert.ok(slot > 0 && slot <= I.raftEnd(narrow, after), `${narrow} ${n}`);
      assert.ok(slot >= I.raftEnd(narrow, at) - 16, `${narrow} ${n}: no gap back`);
    }
  });
  test("the builder ties a cord: it stays on the raft, one place for each length", () => {
    for (const narrow of [false, true]) {
      const c = I.lashes(narrow, 4);
      assert.ok(c.length >= 2 && c.every((x, i) => x > 0 && x < I.raftEnd(narrow, I.partsAt(4)) && (!i || x > c[i - 1])), `${narrow}: ${c}`);
    }
    for (const f of [I.F.cordA, I.F.cordB]) assert.ok(I.ART.p0.frames[f].some((r) => r.includes("T")), "a light cord in the frame");
  });
  test("the tub seen from the side, end on, from the other side and end on again", () => {
    const wide = (k) => Math.max(...I.tubRows(k).map((r) => r.replace(/^\.+|\.+$/g, "").length));
    assert.ok(wide(1) <= wide(0) * 0.65 && wide(3) <= wide(2) * 0.65, "clearly narrower end on");
    assert.equal(new Set([0, 1, 2, 3].map((k) => I.tubRows(k).join())).size, 4);
  });
  test("the craft are all on screen together at 390 px, and across in under 35 s on any width", () => {
    for (const w of [390, 1280, 1920]) {
      const at = I.paths(w);
      for (const [k, width] of [["raft", 96], ["tub", 56], ["boat", 76]]) assert.ok(I.xAt(at[k], 28) <= -width + 8 && at[k][at[k].length - 1][0] === 28, `${k} ${w}`);
      assert.ok(I.xAt(at.band, 34) < -128, "the band raft too");
      for (let s = 9; s <= 28; s++) assert.ok(I.xAt(at.tub, s) >= I.xAt(at.raft, s) + 90 && I.xAt(at.boat, s) >= I.xAt(at.tub, s) + 56, `nobody runs into the one ahead, ${w} at ${s} s`);
    }
    // a hot day: the raft waits for the ring to be fished, after the swim
    assert.ok(I.xAt(I.paths(390, true).raft, 24) > 0 && I.xAt(I.paths(390, true).raft, 31.5) <= -88);
    const at = I.paths(390);
    for (const [k, width] of [["raft", 96], ["tub", 56], ["boat", 76]]) {
      const x = I.xAt(at[k], 15);
      assert.ok(x >= -4 && x + width <= 394, `${k}: ${x}`);
    }
  });
  test("five people in the square, three on a narrow card, a child among them, nobody inside another", () => {
    for (const [w, narrow, n] of [[358, false, 4], [200, true, 2]]) {
      const spots = I.squareSpots(w, narrow);
      assert.equal(spots.length, n);
      assert.equal(spots[0].who, "kid");
      assert.ok(spots.every((s, i) => !i || s.x - spots[i - 1].x >= 26));
    }
  });
});

describe("the pictures", () => {
  test("every frame of a sheet has one size; every land figure has every pose", () => {
    for (const [name, a] of Object.entries(I.ART)) {
      const [h, w] = [a.frames[0].length, a.frames[0][0].length];
      assert.ok(a.frames.every((f) => f.length === h && f.every((r) => r.length === w)), name);
    }
    for (const n of ["p0", "p1Coat", "p2Down", "p3Warm", "p2Bare", "p2BareCoat"]) assert.equal(I.ART[n].frames.length, I.POSES.length, n);
  });
  test("a whole figure to jump in, with legs; one sitter's arm for the paddle", () => {
    assert.equal(I.ART.l2Bath.frames[0].length, 22);
    assert.ok(I.ART.l2Bath.frames[0].slice(16, 22).every((r) => /[^.]/.test(r)));
    assert.equal(I.ART.c2Bath.frames.length, 15);
    for (const n of ["oarBare", "oarCoat"]) assert.equal(I.ART[n].frames.length, 8, n);
  });
  test("no umbrella anywhere, no writing, banner or flag, the balcony empty", () => {
    for (const m of SRC.matchAll(/umbrella: *([^,})]+)/g)) assert.equal(m[1].trim(), "null");
    assert.ok(!/fillText|textContent|innerText|<text/.test(SRC));
    assert.ok(!Object.keys(I.ART).some((k) => /flag|banner|mayor|umbrella/i.test(k)));
  });
  test("the latecomer and the ring: once a record, and from the water to a hand", () => {
    assert.match(SRC, /if \(!D\.st\.late\) \{\s*diaryMark\(D, "late"\)/);
    assert.match(SRC, /data-sm="floating"[\s\S]*pose\(m, 7\)[\s\S]*pose\(m, 8\)/);
  });
});
