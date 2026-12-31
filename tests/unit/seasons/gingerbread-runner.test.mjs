// The gingerbread runner, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("gingerbread-runner"), { GINGER, PANCAKE, F } = SHOW.internals;
const at = (condition, band = "cold", phase = "afternoon") => {
  const el = card({ ...only("gingerbread-runner"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "gingerbread-runner";
};

describe("gingerbread-runner: when", () => {
  test("a freezing to cool, dry or snowy dawn, morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "snowy"]) for (const b of ["freezing", "cold", "cool"]) for (const p of ["dawn", "morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "windy", "fog", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dusk", "night"]) assert.ok(!at("sunny", "cold", p), p);
  });
});

describe("gingerbread-runner: art", () => {
  test("every frame of a sprite has one size; sunk, he is two rows lower", () => {
    for (const f of GINGER) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 23); }
    for (const f of PANCAKE) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 12); }
    const top = (f) => f.findIndex((r) => /h/.test(r));
    assert.equal(top(GINGER[F.SLUMP]) - top(GINGER[F.STAND]), 2);
    assert.match(GINGER[F.SLUMP][13], /h/, "feet on the edge");
  });
});
