// The sunbathing lizard, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("lizard-sunbath"), { LIZ, F, ART } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("lizard-sunbath"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "lizard-sunbath";
};

describe("lizard-sunbath: when", () => {
  test("a warm or hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("lizard-sunbath: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const { frames } of Object.values(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length);
    }
  });
  test("flat it is low; two feet or four in the air stand high; the two changes differ", () => {
    const top = (i) => LIZ[i].findIndex((r) => /[GDLnk]/.test(r));
    assert.ok(top(F.FLAT) > top(F.STAND));
    for (const i of [F.HOT_A, F.HOT_B, F.BACK]) assert.ok(top(i) <= 2, `frame ${i}`);
    assert.notDeepEqual(LIZ[F.HOT_A], LIZ[F.HOT_B]);
  });
});
