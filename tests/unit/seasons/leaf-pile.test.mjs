// The leaf pile, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("leaf-pile"), { KID, HOG, HAT, LEAVES, PILE } = SHOW.internals;
const at = (condition, band = "cold", phase = "afternoon") => {
  const el = card({ ...only("leaf-pile"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "leaf-pile";
};

describe("leaf-pile: when", () => {
  test("a cold or cool, windy or cloudy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["windy", "windy-variant", "cloudy"]) for (const b of ["cold", "cool"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "mild", "warm", "hot"]) assert.ok(!at("windy", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("windy", "cold", p), p);
  });
});

describe("leaf-pile: art", () => {
  test("the frames of each sprite have one size, and the pile grows", () => {
    for (const frames of [KID, HOG, HAT, LEAVES, PILE]) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length);
    }
    const size = (f) => f.join("").replace(/\./g, "").length;
    for (let i = 1; i < 4; i++) assert.ok(size(PILE[i]) > size(PILE[i - 1]), `stage ${i}`);
  });
});
