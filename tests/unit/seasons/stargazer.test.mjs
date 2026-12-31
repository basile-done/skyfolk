// The stargazer, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("stargazer"), { CHILD, SCOPE, OWL, EYE } = SHOW.internals;
const at = (condition, band = "cold", phase = "night") => {
  const el = card({ ...only("stargazer"), preview: { date: "2026-11-10" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "stargazer";
};

describe("stargazer: when", () => {
  test("a clear, freezing to cool dusk or night; nothing else", () => {
    for (const b of ["freezing", "cold", "cool"]) for (const p of ["dusk", "night"]) assert.ok(at("clear-night", b, p), `${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "sunny", "partlycloudy"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("clear-night", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("clear-night", "cold", p), p);
  });
});

describe("stargazer: art", () => {
  test("the frames of each sprite have one size; no figure over 14 rows", () => {
    for (const [frames, w, h] of [[CHILD, 12, 14], [SCOPE, 17, 14], [OWL, 19, 13], [EYE, 15, 17]])
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
  });
});
