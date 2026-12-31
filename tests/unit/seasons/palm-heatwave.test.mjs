// The palm in the heatwave, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("palm-heatwave"), { PALM, MAN, CHAIR, CAMEL } = SHOW.internals;
const at = (condition, band = "hot", phase = "afternoon") => {
  const el = card({ ...only("palm-heatwave"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "palm-heatwave";
};

describe("palm-heatwave: when", () => {
  test("a hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, "hot", p), `${c} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild", "warm"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "hot", p), p);
  });
});

describe("palm-heatwave: art", () => {
  test("the frames of a sprite have one size, none taller than 14 rows", () => {
    for (const [frames, w] of [[PALM, 16], [MAN, 12], [CHAIR, 32], [CAMEL, 22]])
      for (const f of frames) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, w, r); }
  });
});
