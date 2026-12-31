// The toad crossing, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("toad-crossing"), { SNAIL, BEETLE, TOADS, CARRY, LEAFY, F, S_, B_ } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("toad-crossing"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "toad-crossing";
};

describe("toad-crossing: when", () => {
  test("a cool or mild dusk or night with rain or fog; nothing else", () => {
    for (const c of ["rainy", "pouring", "fog"]) for (const b of ["cool", "mild"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "warm", "hot"]) assert.ok(!at("rainy", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("rainy", "mild", p), p);
  });
});

describe("toad-crossing: art", () => {
  test("the frames of a figure have one size, at most 14 rows", () => {
    for (const frames of [SNAIL, BEETLE, [...TOADS, ...CARRY, ...LEAFY]]) {
      for (const f of frames) {
        assert.equal(f.length, 14);
        for (const r of f) assert.equal(r.length, frames[0][0].length);
      }
    }
  });
  test("the sign is red, then green; the covering beetle rears up; the loads sit on top", () => {
    const has = (f, ch) => f.some((r) => r.includes(ch));
    assert.ok(has(SNAIL[S_.RED], "r") && !has(SNAIL[S_.RED], "e"));
    assert.ok(has(SNAIL[S_.GREEN], "e") && !has(SNAIL[S_.GREEN], "r"));
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(BEETLE[B_.COVER]) <= top(BEETLE[B_.STAND]) - 2);
    assert.ok(top(CARRY[F.SIT]) < top(TOADS[F.SIT]), "the little one");
    assert.ok(top(LEAFY[F.SIT]) < top(TOADS[F.SIT]), "the leaf");
  });
});
