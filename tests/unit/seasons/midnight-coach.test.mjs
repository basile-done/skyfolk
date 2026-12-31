// The coach at midnight, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("midnight-coach"), { MOUSE, PUMPKIN, TRIM, SLIPPER } = SHOW.internals;
const at = (condition, phase = "night", band = "mild") => {
  const el = card({ ...only("midnight-coach"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "midnight-coach";
};

describe("midnight-coach: when", () => {
  test("a dry night at any temperature; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, "night", b), `${c} ${b}`);
    for (const c of ["rainy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("clear-night", p), p);
  });
});

describe("midnight-coach: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [frames, w, h] of [[MOUSE, 16, 11], [PUMPKIN, 17, 11], [TRIM, 17, 14], [SLIPPER, 11, 7]])
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
  });
});
