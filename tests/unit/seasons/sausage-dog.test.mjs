// The long sausage dog, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("sausage-dog"), { FRONT_F, BACK_F, SLICE, ART } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("sausage-dog"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "sausage-dog";
};

describe("sausage-dog: when", () => {
  test("a dry dawn, morning, afternoon or dusk at any temperature; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "fog", "windy", "windy-variant"]) for (const b of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "pouring", "snowy", "hail", "lightning", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("sunny", "mild", "night"), "night");
  });
});

describe("sausage-dog: art", () => {
  test("the frames of each sprite have one size, and both halves end in the same body rows", () => {
    for (const [frames, w, h] of [[FRONT_F, 18, 12], [BACK_F, 16, 12], [SLICE, 5, 14]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    for (const y of [5, 6, 7, 8, 9]) {
      for (const f of FRONT_F) assert.match(f[y][0], /[LBD]/, "front joint");
      for (const f of BACK_F) assert.match(f[y][15], /[LBD]/, "back joint");
    }
  });
  test("the jumper covers the whole body, in every part", () => {
    for (const k of ["frontJ", "backJ", "sliceJ"]) for (const f of ART[k].frames) assert.ok(f.every((r) => !/[LBD]/.test(r)) && f.some((r) => /[rn]/.test(r)), k);
  });
});
