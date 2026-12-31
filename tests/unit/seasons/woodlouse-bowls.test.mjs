// Woodlouse bowls, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("woodlouse-bowls"), { LOUSE, SHROOM, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("woodlouse-bowls"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "woodlouse-bowls";
};

describe("woodlouse-bowls: when", () => {
  test("a cool or mild, cloudy or foggy dawn, dusk or night; nothing else", () => {
    for (const c of ["cloudy", "fog", "partlycloudy"]) for (const b of ["cool", "mild"]) for (const p of ["dawn", "dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "rainy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["morning", "afternoon"]) assert.ok(!at("cloudy", "mild", p), p);
  });
});

describe("woodlouse-bowls: art", () => {
  test("the frames of a sprite have one size; curled up it is narrower than walking", () => {
    for (const f of LOUSE) { assert.equal(f.length, 11); for (const r of f) assert.equal(r.length, 21); }
    for (const f of SHROOM) { assert.equal(f.length, 10); for (const r of f) assert.equal(r.length, 11); }
    const wide = (f) => Array.from({ length: f[0].length }, (_, x) => f.some((r) => r[x] !== ".")).filter(Boolean).length;
    assert.ok(wide(LOUSE[F.BALL]) <= 9);
    assert.ok(wide(LOUSE[F.WALK]) >= 17);
  });
});
