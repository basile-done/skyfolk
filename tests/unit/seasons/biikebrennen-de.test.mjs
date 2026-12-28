// Biikebrennen: the dates, which scene plays when, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "biikebrennen-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && b.part; };
const base = { family: "clear", band: "cool", condition: "sunny", temperature: 4, wet: 0 };
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (part, st) => CELLS.map(([phase, rising]) => I.sceneOf({ ...base, part, phase, rising }, st));

describe(`${ID}: the calendar`, () => {
  test("21 February 2027 to 2031, with the 20th as lead-up and the 22nd as afterglow", () => {
    for (const y of [2027, 2028, 2029, 2030, 2031]) {
      assert.deepEqual([19, 20, 21, 22, 23].map((d) => beat(y, 2, d)), [null, "lead", "day", "after", null], String(y));
    }
  });
});

describe(`${ID}: what plays`, () => {
  test("the lead-up builds, the day lights once, the day after is ash", () => {
    assert.deepEqual(row("lead", {}), ["shore", "brush", "firs", "ready", "check", "shore"]);
    assert.deepEqual(row("day", {}), ["shore", "look", "look", "gather", "torches", "fire"]);
    assert.deepEqual(row("after", {}), ["ash", "ash", "free-morning", "ash", "ash", "shore"]);
    const night = { ...base, part: "day", phase: "night", rising: false };
    assert.deepEqual(I.sceneOf(night), ["fire", "embers", "kale"]);
    assert.equal(I.sceneOf(night, { lit: true }), "embers");
    assert.equal(I.sceneOf(night, { lit: true, turn: 1 }), "kale");
    assert.equal(I.planOf(night, { lit: true }).pile, "embers");
  });
  test("the pile grows in three steps and is finished from the dusk of the 20th", () => {
    const at = (phase, st) => I.planOf({ ...base, part: "lead", phase, rising: phase !== "afternoon" }, st);
    assert.deepEqual(["dawn", "morning", "afternoon"].map((p) => [at(p).pile, at(p).grow]), [["s0", 1], ["s1", 2], ["s2", 3]]);
    assert.equal(at("dawn", { built: 2 }).pile, "s2");
    assert.equal(at("dawn", { built: 2 }).grow, null);
    assert.equal(at("dusk").pile, "s3");
  });
  test("weather: snow and frost on the unlit pile, people upwind and back in the mild, close in a storm", () => {
    const w = (o) => I.weatherOf({ ...base, part: "day", phase: "night", ...o });
    assert.equal(I.pileState("s3", w({ family: "snow", band: "freezing" })), "s3n");
    assert.equal(I.pileState("s3", w({ band: "freezing" })), "s3f");
    assert.equal(I.pileState("s3", w({})), "s3");
    assert.ok(w({ family: "storm" }).gap < w({}).gap);
    assert.ok(w({ temperature: 17 }).back > 0);
    const four = I.spotsOf(190, w({}), false), two = I.spotsOf(120, w({}), true);
    assert.equal(four.villagers.length, 4);
    assert.ok(four.speaker < four.child && four.child < four.villagers[0]);
    assert.equal(two.villagers.length, 2);
    assert.equal(two.child, null);
    const mild = I.spotsOf(170, w({ temperature: 17 }), false);
    assert.equal(mild.villagers.length, 4);
    assert.ok(mild.speaker > four.speaker && mild.child > four.child && mild.villagers[0] > four.villagers[0]);
  });
});

describe(`${ID}: sprites`, () => {
  const filled = (rows) => {
    const ys = [], xs = [];
    rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") { ys.push(y); xs.push(x); } }));
    return { w: Math.max(...xs) - Math.min(...xs) + 1, h: Math.max(...ys) - Math.min(...ys) + 1 };
  };
  test("a broad heap, wider than tall, growing; four people wide and twice a person's height when ready", () => {
    const sizes = [0, 1, 2, 3].map((i) => filled(I.ART.pile.frames[i]));
    for (const s of sizes) assert.ok(s.w > s.h, JSON.stringify(s));
    for (let i = 1; i < 4; i++) assert.ok(sizes[i].h > sizes[i - 1].h && sizes[i].w > sizes[i - 1].w);
    assert.ok(sizes[3].h >= 2 * 17 && sizes[3].w >= 4 * 13);
    assert.ok(filled(I.ART.pile.frames[I.STATES.full[0]]).h <= 3 * 19);
  });
  test("the torch is part of the figure: a fist on the stick in every frame", () => {
    assert.equal(I.TORCHED.length, I.ADULT.length);
    for (const [i, f] of I.TORCHED.entries()) {
      const at = (ch) => f.flatMap((r, y) => [...r].map((c, x) => (c === ch ? [x, y] : null)).filter(Boolean));
      assert.ok(at("q").some(([x, y]) => at("M").some(([a, b]) => Math.abs(a - x) <= 1 && Math.abs(b - y) <= 1)), String(i));
    }
  });
  test("snow covers the upper heap; a laid fir lies in the drawn heap", () => {
    const count = (rows) => rows.join("").split("n").length - 1;
    assert.ok(count(I.ART.pile.frames[I.STATES.s3n]) > 0.35 * I.ART.pile.frames[I.STATES.s3].join("").replace(/\./g, "").length);
    assert.deepEqual(I.HEAPS.map((h) => h.firs), [0, 0, 1, 2]);
  });
  test("the coats on the two chair backs differ from their sitters' clothes and carry a collar and a sleeve", () => {
    const rows = I.ART.table.frames[0];
    for (const [i, [, out, cloth, collar]] of I.COATS.entries()) {
      const sitter = I.PEOPLE[I.DINERS[i ? I.DINERS.length - 1 : 0][0]];
      assert.ok(![sitter.J, sitter.A].includes(cloth) && cloth !== I.COATS[1 - i][2]);
      const part = rows.map((r) => (out < 0 ? r.slice(0, r.length / 2) : r.slice(r.length / 2)));
      assert.ok(part.join("").includes(collar) && part.filter((r) => r.includes(cloth)).length > 18);
    }
  });
  test("no flame in the unlit heap or the ash; flames lean both ways in a wind", () => {
    for (const i of [0, 1, 2, 3, 7, 11, I.STATES.ash, I.STATES.ashn]) assert.ok(!/[EF]/.test(I.ART.pile.frames[i].join("")), String(i));
    const tip = (rows) => { const r = rows.find((l) => /[REF]/.test(l)); return r.search(/[REF]/); };
    const f = I.STATES.full[0];
    assert.ok(tip(I.ART.pileL.frames[f]) < tip(I.ART.pile.frames[f]));
    assert.ok(tip(I.ART.pileR.frames[f]) > tip(I.ART.pile.frames[f]));
  });
});
