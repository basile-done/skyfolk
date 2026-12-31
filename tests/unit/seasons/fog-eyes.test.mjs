// Eyes in the fog, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("fog-eyes"), { SNAIL, EYES, LITTLE, LITTLE_EYES } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("fog-eyes"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "fog-eyes";
};

describe("fog-eyes: when", () => {
  test("fog at any time of day, from cold to hot; nothing else", () => {
    for (const b of ["cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at("fog", b, p), `${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("fog", "freezing"));
  });
});

describe("fog-eyes: art", () => {
  test("every frame of a sprite has one size, and the eyes are where they are on the whole snail", () => {
    for (const [whole, eyes, w, h] of [[SNAIL, EYES, 21, 13], [LITTLE, LITTLE_EYES, 13, 9]]) {
      assert.equal(whole.length, eyes.length);
      whole.forEach((f, i) => {
        for (const g of [f, eyes[i]]) { assert.equal(g.length, h); for (const r of g) assert.equal(r.length, w); }
        eyes[i].forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") assert.equal(f[y][x], c, `frame ${i} at ${x},${y}`); }));
      });
    }
  });
});
