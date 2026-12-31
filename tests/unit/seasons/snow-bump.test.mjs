// The bump in the snow, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("snow-bump"), { HARE, HEAP, H } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "freezing") => {
  const el = card({ ...only("snow-bump"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "snow-bump";
};

describe("snow-bump: when", () => {
  test("snow from dawn to dusk, whatever the temperature; nothing else", () => {
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) for (const b of ["freezing", "cold", "cool"]) assert.ok(at("snowy", p, b), `${p} ${b}`);
    assert.ok(!at("snowy", "night"));
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "windy", "fog", "hail", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("snow-bump: art", () => {
  test("every frame of a sprite has one size; open and flat, the bump is lower", () => {
    for (const [frames, w, h] of [[HARE, 14, 14], [HEAP, 20, 6]]) for (const f of frames) {
      assert.equal(f.length, h);
      for (const r of f) assert.equal(r.length, w);
    }
    const top = (f) => f.findIndex((r) => /[qn]/.test(r));
    assert.ok(top(HEAP[H.OPEN]) > top(HEAP[H.A]) && top(HEAP[H.FLAT]) > top(HEAP[H.OPEN]));
  });
});
