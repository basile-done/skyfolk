// Ants moving house, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("ants-moving"), { CRUMBS, PAIR, LAMPS, SOFAS, SLEEPER } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("ants-moving"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "ants-moving";
};

describe("ants-moving: when", () => {
  test("a mild to hot, sunny to cloudy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy"]) for (const b of ["mild", "warm", "hot"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("ants-moving: art", () => {
  test("the frames of each sprite have one size; loads are at most 17 rows high", () => {
    for (const frames of [CRUMBS, PAIR, LAMPS, SOFAS, SLEEPER]) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length);
        assert.ok(f.length <= 17);
        for (const r of f) assert.equal(r.length, frames[0][0].length);
      }
    }
  });
  test("asleep on the card the sleeper lies on the bottom row", () => {
    assert.match(SLEEPER[1][9], /a/);
  });
});
