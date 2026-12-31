// The dawn chorus, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("dawn-chorus"), { BIRD, WREN, CAT, PILLOW, PEBBLE, B, C } = SHOW.internals;
const at = (condition, band = "mild", phase = "dawn") => {
  const el = card({ ...only("dawn-chorus"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "dawn-chorus";
};

describe("dawn-chorus: when", () => {
  test("a cool to warm dawn under a clear or cloudy sky; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy"]) for (const b of ["cool", "mild", "warm"]) assert.ok(at(c, b), `${c} ${b}`);
    for (const c of ["rainy", "windy", "fog", "snowy", "hail", "lightning"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("dawn-chorus: art", () => {
  test("the frames of each sprite have one size; a singer lifts its head, the wren is the smallest", () => {
    for (const [frames, w, h] of [[BIRD, 10, 10], [WREN, 13, 12], [CAT, 26, 14], [PILLOW, 14, 6], [PEBBLE, 9, 3]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
    }
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(BIRD[B.SING]) < top(BIRD[B.STAND]) && top(BIRD[B.BOW]) > top(BIRD[B.STAND]) + 2);
    assert.ok(top(CAT[C.SIT]) < top(CAT[C.SLEEP]) && top(CAT[C.UNDER]) > top(CAT[C.SLEEP]));
  });
});
