// The paddling pool, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("paddling-pool"), { CHILD, DOG, DUCK, BACKS, FRONTS } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("paddling-pool"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "paddling-pool";
};

describe("paddling-pool: when", () => {
  test("a warm or hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("paddling-pool: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [frames, w, h] of [[CHILD, 20, 14], [DOG, 24, 14], [DUCK, 11, 10], [BACKS, 24, 8], [FRONTS, 24, 8]]) for (const f of frames) {
      assert.equal(f.length, h);
      for (const r of f) assert.equal(r.length, w, r);
    }
  });
});
