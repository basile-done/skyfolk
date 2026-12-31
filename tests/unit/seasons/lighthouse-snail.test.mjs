// The lighthouse snail, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("lighthouse-snail"), { SNAILS, MOTH, BEETLE, BOAT, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("lighthouse-snail"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "lighthouse-snail";
};

describe("lighthouse-snail: when", () => {
  test("a foggy or cloudy dusk or night, cold to warm; nothing else", () => {
    for (const c of ["fog", "cloudy"]) for (const b of ["cold", "cool", "mild", "warm"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "hot"]) assert.ok(!at("fog", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("fog", "mild", p), p);
  });
});

describe("lighthouse-snail: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const frames of [SNAILS, MOTH, BEETLE, BOAT]) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length);
    }
    assert.ok(SNAILS[0].length <= 14);
  });
  test("looking back, an eye reaches behind the head", () => {
    const eye = (f) => Math.min(...f.slice(0, 8).map((r) => r.indexOf("k", 10)).filter((i) => i >= 0));
    assert.ok(eye(SNAILS[F.BACK]) <= eye(SNAILS[F.STAND]) - 4);
    for (const r of SNAILS[F.BACK].slice(0, 9)) assert.equal(r.slice(9, 12), "...", "clear of the lighthouse");
  });
});
