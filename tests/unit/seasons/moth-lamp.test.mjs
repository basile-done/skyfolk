// The porch lamp, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("moth-lamp"), { LAMP, L, MOTH, M, RIVAL } = SHOW.internals;
const at = (condition, band = "mild", phase = "night") => {
  const el = card({ ...only("moth-lamp"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "moth-lamp";
};

describe("moth-lamp: when", () => {
  test("a mild to hot, cloudy or windy night; nothing else", () => {
    for (const c of ["cloudy", "windy-variant"]) for (const b of ["mild", "warm", "hot"]) assert.ok(at(c, b), `${c} ${b}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("cloudy", "mild", p), p);
  });
});

describe("moth-lamp: art", () => {
  test("one size a sprite; the shade comes down over the lamp's face; the other moth's flower is much bigger", () => {
    for (const [frames, w] of [[LAMP, 18], [MOTH, 29], [RIVAL, 29]]) for (const f of frames) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, w); }
    assert.match(LAMP[L.STILL].join(""), /k/, "it has eyes");
    assert.doesNotMatch(LAMP[L.HIDE].join(""), /k/, "none to be seen under the shade");
    const petals = (f, ch) => f.join("").split(ch).length - 1;
    assert.ok(petals(RIVAL[1], "y") > 5 * petals(MOTH[M.OFFER], "p"));
  });
});
