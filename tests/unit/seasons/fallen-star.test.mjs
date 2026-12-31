// The star that fell off, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("fallen-star"), { STARS, BUGS, F, B } = SHOW.internals;
const at = (condition, phase = "night", band = "mild") => {
  const el = card({ ...only("fallen-star"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "fallen-star";
};

describe("fallen-star: when", () => {
  test("a clear or partly cloudy night, at any temperature; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, "night", b), `${c} ${b}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("sunny", p), p);
  });
});

describe("fallen-star: art", () => {
  test("every frame of the star 15 × 13, of the beetle 19 × 12; crouched it is lower, offering its back the beetle is flat", () => {
    for (const f of STARS) { assert.equal(f.length, 13); for (const r of f) assert.equal(r.length, 15); }
    for (const f of BUGS) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 19); }
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(STARS[F.CROUCH]) > top(STARS[F.STAND]));
    assert.ok(top(STARS[F.SIT]) > top(STARS[F.STAND]));
    assert.ok(top(BUGS[B.BACK]) > top(BUGS[B.WALK]));
  });
});
