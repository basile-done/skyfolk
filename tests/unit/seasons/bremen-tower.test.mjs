// The tower of Bremen, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("bremen-tower"), { ART, F } = SHOW.internals;
const at = (condition, phase = "dusk", band = "mild") => {
  const el = card({ ...only("bremen-tower"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "bremen-tower";
};

describe("bremen-tower: when", () => {
  test("a dry evening or night, any warmth; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "clear-night", "windy", "windy-variant"]) for (const p of ["dusk", "night"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, p, b), `${c} ${p} ${b}`);
    for (const c of ["rainy", "pouring", "lightning", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("sunny", p), p);
  });
});

describe("bremen-tower: art", () => {
  test("every frame of an animal has one size, at most 14 rows", () => {
    for (const [name, { frames }] of Object.entries(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length, name);
      assert.ok(f.length <= 14, name);
      for (const r of f) assert.equal(r.length, frames[0][0].length, `${name}: ${r}`);
    }
  });
  test("two high is no higher than 14 rows", () => {
    const rows = (f) => f.length - f.findIndex((r) => /[^.]/.test(r));
    const back = ART.donkey.frames[F.donkey.LIE], low = back.length - back.findIndex((r) => r[5] !== ".");
    for (const i of [0, F.dog.CHOO, F.dog.SNIFF]) assert.ok(low + rows(ART.dog.frames[i]) <= 14 + 1, `${low} + ${rows(ART.dog.frames[i])}`);
  });
});
