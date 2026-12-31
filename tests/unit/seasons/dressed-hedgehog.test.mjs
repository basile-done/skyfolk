// The overdressed hedgehog, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("dressed-hedgehog"), { HOG, FRIEND, SOCK, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("dressed-hedgehog"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "dressed-hedgehog";
};
const DRY = ["clear-night", "sunny", "partlycloudy", "cloudy", "windy", "windy-variant"];

describe("dressed-hedgehog: when", () => {
  test("a cool or mild, dry dusk or night; nothing else", () => {
    for (const c of DRY) for (const b of ["cool", "mild"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "pouring", "fog", "snowy", "hail", "lightning"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("cloudy", "mild", p), p);
  });
});

describe("dressed-hedgehog: art", () => {
  test("every frame of the hedgehog 22 × 14, of the other sock 16 × 12", () => {
    for (const f of HOG) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 22); }
    for (const f of FRIEND) { assert.equal(f.length, 12); for (const r of f) assert.equal(r.length, 16); }
  });
  test("the two socks are a pair", () => {
    assert.deepEqual(SOCK, FRIEND[0].slice(2).map((r) => r.replace("nk", "rr")));
  });
  test("looking at you, it has two eyes", () => {
    assert.equal(HOG[F.LOOK].join("").split("k").length - 1 >= 4, true);
  });
});
