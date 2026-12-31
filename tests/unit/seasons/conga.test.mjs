// The caterpillar conga, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("conga"), { LEADER, WORM, WINGS, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("conga"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "conga";
};

describe("conga: when", () => {
  test("a mild or warm, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["mild", "warm"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("conga: art", () => {
  test("every frame 22 × 12; only the leader has the bow; the butterfly's frames have one size", () => {
    for (const f of [...LEADER, ...WORM]) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 22); }
    assert.ok(LEADER.every((f) => f.some((r) => r.includes("r"))));
    assert.ok(WORM.every((f) => !f.some((r) => r.includes("r"))));
    for (const f of WINGS) { assert.equal(f.length, 13); for (const r of f) assert.equal(r.length, 18); }
  });
  test("the back rises and falls, and a ducked one is half as high", () => {
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.equal(new Set(WORM.slice(0, 4).map((f) => f.join())).size, 4);
    assert.equal(12 - top(WORM[F.DUCK]), 7);
  });
});
