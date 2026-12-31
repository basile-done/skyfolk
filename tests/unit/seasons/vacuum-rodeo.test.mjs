// The vacuum rodeo, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("vacuum-rodeo"), { RIDER, VACUUM, KITTEN, SLIPPER, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("vacuum-rodeo"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "vacuum-rodeo";
};

describe("vacuum-rodeo: when", () => {
  test("a cloudy, windy or wet day, at any temperature; nothing else", () => {
    const yes = ["partlycloudy", "cloudy", "windy", "windy-variant", "rainy", "pouring", "snowy-rainy", "hail", "lightning", "lightning-rainy"];
    for (const c of yes) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, "mild", p), `${c} ${p}`);
    for (const b of ["freezing", "cold", "cool", "warm", "hot"]) assert.ok(at("rainy", b), b);
    for (const c of ["sunny", "fog", "snowy", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "mild", "night"));
  });
});

describe("vacuum-rodeo: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const frames of [RIDER, VACUUM, KITTEN, SLIPPER]) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length);
        for (const r of f) assert.equal(r.length, frames[0][0].length);
      }
    }
    assert.equal(RIDER[0].length, 14);
  });
  test("in every view only the tail moves, the face stays", () => {
    for (const v of [F.SIDE, F.FRONT, F.BACK]) {
      assert.notDeepEqual(RIDER[v], RIDER[v + 1]);
      const face = (f) => f.slice(0, 5).map((r) => r.slice(10, 15));
      assert.deepEqual(face(RIDER[v]), face(RIDER[v + 1]));
    }
  });
});
