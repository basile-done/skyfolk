// The crow on a lid, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("crow-lid"), { CROW, LID } = SHOW.internals;
const at = (condition, phase = "morning", band = "freezing") => {
  const el = card({ ...only("crow-lid"), preview: { date: "2026-02-10" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "crow-lid";
};

describe("crow-lid: when", () => {
  test("a snowy dawn, morning or afternoon; nothing else", () => {
    for (const p of ["dawn", "morning", "afternoon"]) for (const b of ["freezing", "cold"]) assert.ok(at("snowy", p, b), `${p} ${b}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "windy", "fog", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const p of ["dusk", "night"]) assert.ok(!at("snowy", p), p);
  });
});

describe("crow-lid: art", () => {
  test("every crow frame 20 × 12, every lid frame 12 × 8", () => {
    for (const f of CROW) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 20); }
    for (const f of LID) { assert.equal(f.length, 8); for (const r of f) assert.equal(r.length, 12); }
  });
});
