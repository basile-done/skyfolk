// The sheep that won't jump, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("sheep-jump"), { SHEEP, F, FENCE, DOG } = SHOW.internals;
const at = (condition, phase = "night", band = "mild") => {
  const el = card({ ...only("sheep-jump"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "sheep-jump";
};

describe("sheep-jump: when", () => {
  test("a clear, cloudy or foggy night of any warmth; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, "night", b), `${c} ${b}`);
    for (const c of ["rainy", "windy", "snowy", "hail", "lightning"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("cloudy", p), p);
  });
});

describe("sheep-jump: art", () => {
  test("the frames of a sprite have one size; a lying sheep is low", () => {
    for (const set of [SHEEP, FENCE, DOG]) for (const f of set) {
      assert.equal(f.length, set[0].length);
      for (const r of f) assert.equal(r.length, set[0][0].length);
    }
    const top = (f) => f.findIndex((r) => /w/.test(r));
    assert.ok(top(SHEEP[F.LIE]) >= top(SHEEP[F.STAND]) + 3);
  });
});
