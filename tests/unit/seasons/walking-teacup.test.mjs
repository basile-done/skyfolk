// The walking teacup, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("walking-teacup"), { FRAMES, F } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("walking-teacup"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "walking-teacup";
};

describe("walking-teacup: when", () => {
  test("thunderstorm, hail or pouring rain, at any hour; nothing else", () => {
    for (const c of ["lightning", "lightning-rainy", "hail", "pouring"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "windy", "fog", "snowy", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("walking-teacup: art", () => {
  test("every frame 20 × 16; a bow and a peek change the outline; the mouse only in the peek and under the lifted cup", () => {
    for (const f of FRAMES) { assert.equal(f.length, 16); for (const r of f) assert.equal(r.length, 20); }
    assert.notDeepEqual(FRAMES[F.BOW], FRAMES[F.STAND]);
    FRAMES.forEach((f, i) => assert.equal(f.some((r) => r.includes("m")), i === F.PEEK || i === F.HAT, `frame ${i}`));
  });
});
