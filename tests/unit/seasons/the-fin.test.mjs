// The fin, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("the-fin"), { FISH, FIN_ROWS, BIG_FIN, DUCKS, RIPPLE } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("the-fin"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "the-fin";
};
const sized = (frames) => {
  for (const f of frames) {
    assert.equal(f.length, frames[0].length);
    for (const r of f) assert.equal(r.length, frames[0][0].length);
  }
};

describe("the-fin: when", () => {
  test("rain, pouring rain or sleet, cold to hot, at any time; nothing else", () => {
    for (const c of ["rainy", "pouring", "snowy-rainy"]) for (const b of ["cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "freezing"));
  });
});

describe("the-fin: art", () => {
  test("frames of a sprite have one size; the fin tops the fish, and the second one is clearly bigger", () => {
    sized(FISH);
    sized(RIPPLE);
    sized([BIG_FIN]);
    sized(DUCKS);
    for (const f of FISH) {
      assert.ok(f.slice(0, FIN_ROWS).every((r) => /^[.fh]+$/.test(r)), "the fin alone");
      assert.ok(!/[fh]/.test(f.slice(FIN_ROWS).join("")), "the fish under it");
    }
    assert.ok(BIG_FIN.length >= FIN_ROWS + 3);
  });
});
