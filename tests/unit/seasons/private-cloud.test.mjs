// The private cloud, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("private-cloud"), { SNAIL, CLOUD, LEAF, DROP } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("private-cloud"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "private-cloud";
};

describe("private-cloud: when", () => {
  test("a cool to hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["cool", "mild", "warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("private-cloud: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [sprite, w, h] of [[SNAIL, 22, 14], [CLOUD, 18, 8], [LEAF, 22, 16], [DROP, 2, 4]]) {
      for (const f of sprite) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
    }
  });
});
