// The runaway hat, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("runaway-hat"), { WALKER, DOG, F } = SHOW.internals;
const at = (condition, phase = "afternoon") => {
  const el = card({ ...only("runaway-hat"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band: "mild", phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "runaway-hat";
};

describe("runaway-hat: when", () => {
  test("a windy dawn, morning, afternoon or dusk; nothing else", () => {
    for (const c of ["windy", "windy-variant"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "fog", "snowy"]) assert.ok(!at(c), c);
    assert.ok(!at("windy", "night"));
  });
});

describe("runaway-hat: art", () => {
  test("the walker is 20 × 14 in every frame, the dog 16 × 11", () => {
    for (const f of WALKER) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 20); }
    for (const f of DOG) { assert.equal(f.length, 11); for (const r of f) assert.equal(r.length, 16); }
    assert.equal(WALKER.length, F.LIE_HAT + 1);
    const hat = (f) => f.some((r) => r.includes("rrrrrrrr"));
    assert.ok(hat(WALKER[F.WITH]) && hat(WALKER[F.HOLD]) && !hat(WALKER[F.BARE]) && !hat(WALKER[F.LIE]) && hat(WALKER[F.LIE_HAT]));
  });
});
