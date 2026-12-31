// Still a frog, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("still-a-frog"), { FROG, SNAIL, F, ART } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("still-a-frog"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "still-a-frog";
};

describe("still-a-frog: when", () => {
  test("a mild to hot, cloudy, rainy or clear dusk or night; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "clear-night", "rainy", "pouring"]) for (const b of ["mild", "warm", "hot"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("rainy", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("rainy", "mild", p), p);
  });
});

describe("still-a-frog: art", () => {
  test("every frame of a sprite has one size", () => {
    for (const [name, a] of Object.entries(ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, name);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, name);
    }
    assert.equal(FROG[0].length, 14);
    assert.equal(SNAIL[0].length, 14);
  });
  test("with its eyes closed the frog has no eye, and the peek opens it", () => {
    assert.ok(!FROG[F.SHUT].some((r) => r.includes("k")));
    assert.ok(FROG[F.PEEK].some((r) => r.includes("k")));
  });
});
