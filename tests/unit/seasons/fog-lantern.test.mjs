// The lost lamp, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("fog-lantern"), { MAN, EWE, LANTERN } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("fog-lantern"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "fog-lantern";
};

describe("fog-lantern: when", () => {
  test("in fog, at any time of day and any temperature; nothing else", () => {
    for (const b of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at("fog", b, p), `${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "rainy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("fog-lantern: art", () => {
  test("each sprite's frames have one size, at most 14 rows", () => {
    for (const [frames, w, h] of [[MAN, 24, 14], [EWE, 18, 13], [[LANTERN], 5, 6]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
});
