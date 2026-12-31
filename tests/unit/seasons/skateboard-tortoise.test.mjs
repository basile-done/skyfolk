// The tortoise with a skateboard, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("skateboard-tortoise"), { TORT, BOARD, DUST, F } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("skateboard-tortoise"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "skateboard-tortoise";
};

describe("skateboard-tortoise: when", () => {
  test("a warm or hot, sunny or partly cloudy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("skateboard-tortoise: art", () => {
  test("every frame of a sprite has one size; stretched out it reaches further forward", () => {
    for (const [frames, w, h] of [[TORT, 26, 14], [BOARD, 18, 4], [DUST, 10, 6]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    const front = (f) => Math.max(...f.map((r) => r.search(/\.*$/)));
    assert.ok(front(TORT[F.FAST]) > front(TORT[F.STAND]));
    assert.ok(front(TORT[F.FAST]) <= 26);
  });
});
