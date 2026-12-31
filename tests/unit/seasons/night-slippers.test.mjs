// Slippers at 3 a.m., an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("night-slippers"), { RIGHT, LEFT, BISCUIT, HALF, F } = SHOW.internals;
const at = (condition, phase = "night", band = "mild") => {
  const el = card({ ...only("night-slippers"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "night-slippers";
};

describe("night-slippers: when", () => {
  test("any night, whatever the weather; never by day", () => {
    for (const c of ["clear-night", "cloudy", "rainy", "snowy", "fog", "windy"]) assert.ok(at(c), c);
    for (const b of ["freezing", "cold", "warm", "hot"]) assert.ok(at("clear-night", "night", b), b);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("clear-night", p), p);
  });
});

describe("night-slippers: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const frames of [RIGHT, LEFT]) for (const f of frames) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 16); }
    for (const [f, w] of [[BISCUIT, 9], [HALF, 5]]) for (const r of f) assert.equal(r.length, w);
  });
  test("a matching pair with a pompom, and the heel lifts", () => {
    assert.deepEqual(LEFT[F.FLAT].slice(0, 11), RIGHT[F.FLAT].slice(0, 11), "alike above the sole");
    assert.notEqual(LEFT[F.FLAT][11], RIGHT[F.FLAT][11], "a left and a right sole");
    assert.match(RIGHT[F.FLAT][3], /nnnnn/);
    const heel = (f) => f.findIndex((r) => r[0] !== ".");
    assert.ok(heel(RIGHT[F.HIGH]) < heel(RIGHT[F.TIP]) && heel(RIGHT[F.TIP]) < heel(RIGHT[F.FLAT]));
  });
});
