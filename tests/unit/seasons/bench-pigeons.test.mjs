// The pigeon bench, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("bench-pigeons"), { MAN, BIRD } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("bench-pigeons"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "bench-pigeons";
};

describe("bench-pigeons: when", () => {
  test("a dry, cold to warm morning or afternoon; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "sunny", "windy-variant", "fog"]) for (const b of ["cold", "cool", "mild", "warm"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "pouring", "windy", "snowy", "hail", "lightning", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("cloudy", "mild", p), p);
  });
});

describe("bench-pigeons: art", () => {
  test("every frame of the neighbour is 14 × 14, every frame of a pigeon 16 × 14", () => {
    for (const [frames, w] of [[MAN, 14], [BIRD, 16]]) for (const f of frames) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, w); }
  });
});
