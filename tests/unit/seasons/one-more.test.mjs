// Room for one more, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("one-more"), { ART } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("one-more"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "one-more";
};

describe("one-more: when", () => {
  test("rain or pouring rain, cool to hot, at any time of day; nothing else", () => {
    for (const c of ["rainy", "pouring"]) for (const b of ["cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold"]) assert.ok(!at("rainy", b), b);
  });
});

describe("one-more: art", () => {
  test("the frames of a sprite have one size; the toad is far the largest; the leaf is wider than all three of its guests", () => {
    for (const [name, { frames }] of Object.entries(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length, name);
      for (const r of f) assert.equal(r.length, frames[0][0].length, name);
    }
    const size = (n) => ART[n].frames[0].length * ART[n].frames[0][0].length;
    for (const n of ["frog", "snail", "beetle"]) assert.ok(size("toad") > 1.5 * size(n), n);
    const w = (n) => ART[n].frames[0][0].length;
    assert.ok(w("leaf") > w("frog") + w("snail") + w("beetle"));
  });
});
