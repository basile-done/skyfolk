// The beetle's big ball, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("big-ball"), { BEETLE, BALL } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("big-ball"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "big-ball";
};

describe("big-ball: when", () => {
  test("a warm or hot, clear or partly cloudy morning, afternoon, dusk or night; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!at("sunny", b), b);
    assert.ok(!at("sunny", "warm", "dawn"));
  });
});

describe("big-ball: art", () => {
  test("every beetle frame 16 × 12, every ball frame 14 × 14; the ball turns and is twice as tall as the beetle", () => {
    for (const f of BEETLE) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 16); }
    for (const f of BALL) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 14); }
    assert.equal(new Set(BALL.map((f) => f.join())).size, BALL.length, "eight different frames");
    const tall = BEETLE[0].filter((r) => /[^.]/.test(r)).length;
    assert.ok(BALL[0].length >= 2 * tall);
  });
});
