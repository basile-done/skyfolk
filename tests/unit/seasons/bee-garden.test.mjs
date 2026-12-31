// The bee garden, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("bee-garden"), { BEE, BELL, BLOOM, DAISY, POPPY } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("bee-garden"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "bee-garden";
};

describe("bee-garden: when", () => {
  test("a mild or warm, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["mild", "warm"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("bee-garden: art", () => {
  test("the frames of a sprite have one size, none taller than 14", () => {
    for (const frames of [BEE, BELL, BLOOM, DAISY, POPPY]) {
      const w = frames[0][0].length, h = frames[0].length;
      assert.ok(h <= 14);
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
});
