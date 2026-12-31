// The last duckling, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("last-duckling"), { HEN, DUCKLING, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("last-duckling"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "last-duckling";
};

describe("last-duckling: when", () => {
  test("a cool to warm dawn, morning or afternoon, rain, sun or clouds; nothing else", () => {
    for (const c of ["rainy", "pouring", "sunny", "partlycloudy", "cloudy"]) for (const b of ["cool", "mild", "warm"]) for (const p of ["dawn", "morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

const rows = (f) => f.filter((r) => /[^.]/.test(r)).length;
describe("last-duckling: art", () => {
  test("the frames of each have one size; mother is twice as tall as a duckling", () => {
    for (const f of HEN) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 16); }
    for (const f of DUCKLING) { assert.equal(f.length, 8); for (const r of f) assert.equal(r.length, 10); }
    assert.equal(rows(HEN[F.STAND]), 14);
    assert.equal(rows(DUCKLING[F.STAND]), 7);
  });
});
