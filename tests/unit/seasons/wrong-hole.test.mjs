// The wrong hole, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("wrong-hole"), { ART, MOLE, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("wrong-hole"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "wrong-hole";
};

describe("wrong-hole: when", () => {
  test("a cold to mild, cloudy or foggy day; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "fog"]) for (const b of ["cold", "cool", "mild"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "rainy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    assert.ok(!at("cloudy", "mild", "night"), "night");
  });
});

describe("wrong-hole: art", () => {
  test("the frames of a sprite have one size, the mole at most 14 rows", () => {
    for (const [name, { frames }] of Object.entries(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length, name);
      for (const r of f) assert.equal(r.length, frames[0][0].length, name);
    }
    assert.equal(MOLE[0].length, 14);
  });
  test("a sigh is lower than looking at the map; looking left and right differ", () => {
    const top = (f) => f.findIndex((r) => /[hm]/.test(r));
    assert.ok(top(MOLE[F.SIGH]) >= top(MOLE[F.OPEN]) + 2);
    assert.notDeepEqual(MOLE[F.LEFT], MOLE[F.RIGHT]);
  });
});
