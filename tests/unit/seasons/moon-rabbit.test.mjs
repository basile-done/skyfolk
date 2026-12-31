// The rabbit from the moon, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("moon-rabbit"), { RABBIT, MORTAR, KIT, F } = SHOW.internals;
const at = (condition, phase = "night") => {
  const el = card({ ...only("moon-rabbit"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band: "mild", phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "moon-rabbit";
};

describe("moon-rabbit: when", () => {
  test("a clear or partly cloudy night; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy"]) assert.ok(at(c), c);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("clear-night", p), p);
  });
});

describe("moon-rabbit: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [frames, w, h] of [[RABBIT, 28, 22], [MORTAR, 16, 10], [KIT, 11, 14]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
    assert.equal(RABBIT.length, F.CAKE + 2, "every frame has its name");
  });
});
