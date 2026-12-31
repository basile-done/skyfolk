// The snail race, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("snails"), { RACERS, STARTER, F, ST } = SHOW.internals;
const at = (condition, band = "mild", phase = "dawn") => {
  const el = card({ ...only("snails"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "snails";
};

describe("snails: when", () => {
  test("a wet or foggy dawn, dusk or night, cold to warm; nothing else", () => {
    for (const c of ["rainy", "pouring", "snowy-rainy", "fog"]) for (const b of ["cold", "cool", "mild", "warm"]) for (const p of ["dawn", "dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "hot"]) assert.ok(!at("rainy", b), b);
    for (const p of ["morning", "afternoon"]) assert.ok(!at("rainy", "mild", p), p);
  });
});

describe("snails: art", () => {
  test("racers 26 × 14, the starter 20 × 14; drawn in, only the shell is left", () => {
    for (const [frames, w] of [[RACERS, 26], [STARTER, 20]]) for (const f of frames) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, w); }
    assert.equal(RACERS.length, Object.keys(F).length);
    const front = (f) => Math.max(...f.map((r) => r.search(/[^.]\.*$/)));
    assert.ok(front(RACERS[F.REACH]) > front(RACERS[F.GLIDE]), "the neck is stretched further");
    assert.ok(front(RACERS[F.SHELL]) < 15 && front(STARTER[ST.SHELL]) < 9);
  });
});
