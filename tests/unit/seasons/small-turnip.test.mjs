// The very small turnip, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("small-turnip"), { DOG, CAT, MOUSE, TUFT, F, T_F } = SHOW.internals;
const at = (condition, band = "cool", phase = "afternoon") => {
  const el = card({ ...only("small-turnip"), preview: { date: "2026-03-10" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "small-turnip";
};

describe("small-turnip: when", () => {
  test("a cold to mild, cloudy or windy morning or afternoon; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "windy", "windy-variant"]) for (const b of ["cold", "cool", "mild"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "rainy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("cloudy", "cool", p), p);
  });
});

describe("small-turnip: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [frames, w, h] of [[DOG, 16, 11], [CAT, 14, 10], [MOUSE, 12, 8], [TUFT, 24, 14]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
    }
    assert.equal(MOUSE.length, F.LOOK + 1);
  });
  test("the turnip shows only once the tuft is out, and it is very small", () => {
    const turnip = (f) => f.join("").replace(/[^Pn]/g, "").length;
    assert.equal(turnip(TUFT[T_F.PLANT]) + turnip(TUFT[T_F.BENT]), 0);
    const out = turnip(TUFT[T_F.OUT]), leaves = TUFT[T_F.OUT].join("").replace(/[^eLD]/g, "").length;
    assert.ok(out > 0 && out * 4 < leaves, `${out} turnip, ${leaves} leaves`);
  });
});
