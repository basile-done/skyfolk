// The bird feeder, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("bird-feeder"), { F, ART } = SHOW.internals;
const at = (condition, band = "cold", phase = "afternoon") => {
  const el = card({ ...only("bird-feeder"), preview: { date: "2026-01-20" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "bird-feeder";
};

describe("bird-feeder: when", () => {
  test("a freezing to cool dawn, morning or afternoon that is not wet; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "fog", "windy"]) for (const b of ["freezing", "cold", "cool"]) for (const p of ["dawn", "morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "pouring", "snowy", "hail", "lightning", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dusk", "night"]) assert.ok(!at("sunny", "cold", p), p);
  });
});

describe("bird-feeder: art", () => {
  test("the frames of each sprite have one size, the figures at most 14 rows", () => {
    for (const { frames } of Object.values(ART)) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length);
        for (const r of f) assert.equal(r.length, frames[0][0].length);
      }
    }
    const { squirrel, tit } = ART;
    assert.equal(squirrel.frames[0].length, 14);
    assert.ok(tit.frames[0].length <= 14);
    assert.equal(squirrel.frames.length, F.FULL + 2);
  });
});
