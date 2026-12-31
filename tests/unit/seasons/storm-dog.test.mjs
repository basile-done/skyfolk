// The brave little dog, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("storm-dog"), { RUG, BIG, DOG, NIGHT } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("storm-dog"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "storm-dog";
};

describe("storm-dog: when", () => {
  test("any thunderstorm, at any hour and temperature; no other weather", () => {
    for (const c of ["lightning", "lightning-rainy"]) for (const b of ["freezing", "mild", "hot"]) for (const p of ["dawn", "afternoon", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "pouring", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("storm-dog: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [frames, w, h] of [[RUG, 40, 14], [BIG, 30, 13], [DOG, 16, 11], [NIGHT, 20, 11]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
});
