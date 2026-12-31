// The walnut captain, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("walnut-captain"), { BEETLE, BOAT, SEA, SNAILS, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("walnut-captain"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "walnut-captain";
};

describe("walnut-captain: when", () => {
  test("rain or storm from dawn to dusk, cold to hot; nothing else", () => {
    for (const c of ["pouring", "rainy", "lightning", "lightning-rainy"]) for (const b of ["cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "fog", "snowy", "snowy-rainy", "hail"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "freezing"));
    assert.ok(!at("rainy", "mild", "night"));
  });
});

describe("walnut-captain: art", () => {
  test("the frames of a sprite have one size; the sea is two pixels deep under its crests", () => {
    for (const frames of [BEETLE, BOAT, SEA, SNAILS]) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length);
    }
    assert.equal(SEA[0].length, 3);
    for (const f of SEA) { assert.match(f[0], /\./); assert.doesNotMatch(f[1] + f[2], /\./); }
    assert.ok(BOAT[0].length <= 14 && BEETLE[0].length <= 14);
    assert.notDeepEqual(BEETLE[F.BACK], BEETLE[F.FORE], "it leans both ways");
  });
});
