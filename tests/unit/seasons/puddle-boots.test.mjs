// The puddle jumper, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("puddle-boots"), { KID, FROG, F } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("puddle-boots"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "puddle-boots";
};

describe("puddle-boots: when", () => {
  test("rain, pouring or sleet from dawn to dusk; nothing else", () => {
    for (const c of ["rainy", "pouring", "snowy-rainy"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "night"), "night");
  });
});

describe("puddle-boots: art", () => {
  test("the frames of a sprite have one size, at most 14 rows", () => {
    for (const [frames, w, h] of [[KID, 22, 14], [FROG, 12, 13]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    for (const f of Object.values(F)) assert.ok(KID[f], `frame ${f}`);
  });
});
