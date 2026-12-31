// The dewy web, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("dew-web"), { SPIDER, BEETLE, WEB, STALKS, W } = SHOW.internals;
const at = (condition, band = "mild", phase = "dawn") => {
  const el = card({ ...only("dew-web"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "dew-web";
};

describe("dew-web: when", () => {
  test("a cold to mild, dry and still dawn or morning; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "fog"]) for (const b of ["cold", "cool", "mild"]) for (const p of ["dawn", "morning"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["afternoon", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("dew-web: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [frames, w, h] of [[SPIDER, 17, 12], [BEETLE, 23, 14], [WEB, 29, 22], [STALKS, 29, 22]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
  test("a hole where the threads were, then a patch of another colour", () => {
    const count = (f, re) => (f.join("").match(re) || []).length;
    assert.ok(count(WEB[W.HOLE], /\./g) > count(WEB[W.FULL], /\./g));
    assert.equal(count(WEB[W.FULL], /[hi]/g), 0);
    for (let k = 1; k < 4; k++) assert.ok(count(WEB[W.HOLE + k], /[hi]/g) > count(WEB[W.HOLE + k - 1], /[hi]/g));
  });
});
