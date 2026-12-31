// The crow and the pitcher, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("crow-pitcher"), { CROW, JUG, SPARROW } = SHOW.internals;
const on = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("crow-pitcher"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "crow-pitcher";
};

describe("crow-pitcher: when", () => {
  test("a warm or hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(on(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!on(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!on("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!on("sunny", "warm", p), p);
  });
});

describe("crow-pitcher: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [frames, w, h] of [[CROW, 24, 14], [JUG, 12, 11], [SPARROW, 10, 10]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
  test("every pebble raises the water, to the brim", () => {
    const wet = JUG.slice(0, 6).map((f) => f.join("").split("W").length - 1);
    assert.ok(wet.every((n, i) => !i || n > wet[i - 1]), wet.join(" "));
    assert.equal(wet[0], 0);
    assert.match(JUG[5][0], /W/);
  });
});
