// The big bad breath, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("big-breath"), { ART, F, PIG } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("big-breath"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "big-breath";
};

describe("big-breath: when", () => {
  test("a windy or thundery dawn, morning, afternoon or dusk; nothing else", () => {
    for (const c of ["windy", "windy-variant", "lightning", "lightning-rainy"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "rainy", "pouring", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("windy", "night"));
  });
});

describe("big-breath: art", () => {
  test("the frames of each sprite have one size; the houses are 14 rows", () => {
    for (const [name, { frames }] of Object.entries(ART)) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length, name);
        for (const r of f) assert.equal(r.length, frames[0][0].length, name);
      }
    }
    for (const k of ["straw", "sticks", "brick"]) assert.deepEqual([ART[k].frames[0].length, ART[k].frames[0][0].length], [14, 20], k);
    assert.equal(ART.straw.frames.length, F.HOLDLEAN + 1);
    assert.equal(PIG.length, 4);
  });
});
