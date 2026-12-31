// The cockerel who overslept, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("late-cockerel"), { COCK, CHICK, R, C } = SHOW.internals;
const at = (condition, phase = "dawn", band = "mild") => {
  const el = card({ ...only("late-cockerel"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "late-cockerel";
};

describe("late-cockerel: when", () => {
  test("a sunny, cloudy or windy dawn; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "windy-variant"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, "dawn", b), `${c} ${b}`);
    for (const c of ["rainy", "pouring", "fog", "snowy", "hail", "lightning"]) assert.ok(!at(c), c);
    for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(!at("sunny", p), p);
  });
});

describe("late-cockerel: art", () => {
  test("the frames of a sprite have one size; asleep on one leg with the head low, crowing with it high", () => {
    for (const f of COCK) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 22); }
    for (const f of CHICK) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 12); }
    const comb = (f) => f.findIndex((r) => r.includes("r"));
    assert.ok(comb(COCK[R.SLEEP]) > comb(COCK[R.PROUD]));
    const feet = (f) => (f[12].match(/[yY]/g) || []).length;
    assert.equal(feet(COCK[R.SLEEP]), 1);
    assert.equal(feet(COCK[R.PROUD]), 2);
    assert.notDeepEqual(CHICK[C.PUFF], CHICK[C.STAND]);
  });
});
