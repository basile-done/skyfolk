// The frozen puddle, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("ice-puddle"), { SPARROW, KID, PENGUIN, ICE } = SHOW.internals;
const at = (condition, band = "freezing", phase = "afternoon") => {
  const el = card({ ...only("ice-puddle"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "ice-puddle";
};

describe("ice-puddle: when", () => {
  test("a freezing dry or foggy day, dawn to dusk; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, "freezing", p), `${c} ${p}`);
    for (const c of ["rainy", "windy", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const b of ["cold", "cool", "mild", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    assert.ok(!at("sunny", "freezing", "night"));
  });
});

describe("ice-puddle: art", () => {
  test("the frames of each sprite have one size, and the figures stay within 14 rows", () => {
    for (const [frames, w, h] of [[SPARROW, 18, 14], [KID, 20, 14], [PENGUIN, 22, 11], [ICE, 76, 4]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
});
