// The learner carpet, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("learner-carpet"), { CARPET, MAT, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("learner-carpet"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "learner-carpet";
};

describe("learner-carpet: when", () => {
  test("a mild to hot, clear, partly cloudy or windy dusk or night; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "windy", "windy-variant"]) for (const b of ["mild", "warm", "hot"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "fog", "snowy", "hail", "pouring"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("clear-night", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("learner-carpet: art", () => {
  test("every frame of a sprite has one size; flat it is low, down on its front the back is up", () => {
    for (const f of CARPET) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 28); }
    for (const f of MAT) { assert.equal(f.length, 9); for (const r of f) assert.equal(r.length, 16); }
    const top = (f, x0, x1) => f.findIndex((r) => /[^.]/.test(r.slice(x0, x1)));
    assert.ok(top(CARPET[F.TAIL], 0, 8) < top(CARPET[F.FLAT], 0, 8) - 3, "the back end in the air");
    assert.ok(top(CARPET[F.NOSE2], 20, 28) < top(CARPET[F.FLAT], 20, 28) - 3, "the front end lifted");
    assert.equal(top(CARPET[F.STAND], 0, 28), 0, "it stands tall");
  });
});
