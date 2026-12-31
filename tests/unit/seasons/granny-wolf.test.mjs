// Granny, what big ears, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("granny-wolf"), { WOLF, W, LADIES } = SHOW.internals;
const at = (condition, phase = "night") => {
  const el = card({ ...only("granny-wolf"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band: "mild", phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "granny-wolf";
};

describe("granny-wolf: when", () => {
  test("a dusk or night that is cloudy, clear, foggy or wet; nothing else", () => {
    for (const c of ["cloudy", "clear-night", "partlycloudy", "fog", "rainy", "pouring"]) for (const p of ["dusk", "night"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "windy", "snowy", "hail", "lightning"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("cloudy", p), p);
  });
});

describe("granny-wolf: art", () => {
  test("every frame of a sprite has one size; the tail shows behind until it is stuffed away", () => {
    for (const f of WOLF) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 28); }
    for (const f of LADIES) { assert.equal(f.length, 11); for (const r of f) assert.equal(r.length, 16); }
    const behind = (f) => f.some((r) => /[GLD]/.test(r.slice(0, 4)));
    assert.ok(behind(WOLF[W.STAND]));
    assert.ok(!behind(WOLF[W.HID0]));
  });
});
