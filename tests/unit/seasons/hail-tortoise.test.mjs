// The tortoise and the hail, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("hail-tortoise"), { TORTOISE, BEETLE, T_ } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("hail-tortoise"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "hail-tortoise";
};

describe("hail-tortoise: when", () => {
  test("in hail at any hour and temperature; nothing else", () => {
    for (const b of ["freezing", "cold", "mild", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at("hail", b, p), `${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "pouring", "cloudy", "windy", "fog", "snowy", "snowy-rainy", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("hail-tortoise: art", () => {
  test("the frames of a sprite have one size; drawn in, there are no legs and no head", () => {
    for (const [frames, w, h] of [[TORTOISE, 30, 12], [BEETLE, 14, 13]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    assert.ok(!TORTOISE[T_.SHUT].join("").includes("h"), "only the shell");
    const reach = (f) => Math.max(...TORTOISE[f].map((r) => r.search(/\.*$/)));
    assert.ok(reach(T_.WALK) >= reach(T_.SHUT) + 6, "the head is well out in front when it walks");
  });
});
