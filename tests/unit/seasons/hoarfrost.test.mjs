// The frost morning, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("hoarfrost"), { ROBIN, FROST, F } = SHOW.internals;
const at = (condition, band = "freezing", phase = "dawn") => {
  const el = card({ ...only("hoarfrost"), preview: { date: "2026-01-20" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "hoarfrost";
};

describe("hoarfrost: when", () => {
  test("a freezing dawn or morning that is dry and still; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"]) for (const p of ["dawn", "morning"]) assert.ok(at(c, "freezing", p), `${c} ${p}`);
    for (const c of ["rainy", "windy", "snowy", "hail", "pouring"]) assert.ok(!at(c), c);
    for (const b of ["cold", "cool", "mild", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["afternoon", "dusk", "night"]) assert.ok(!at("sunny", "freezing", p), p);
  });
});

describe("hoarfrost: art", () => {
  test("the frames of a sprite have one size; the robin grows rounder; the frost grows upward", () => {
    for (const f of ROBIN) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 16); }
    for (const f of FROST) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 17); }
    const area = (f) => f.join("").replace(/\./g, "").length;
    for (const [a, b] of [[F.SLIM, F.PUFF], [F.PUFF, F.PLUMP], [F.PLUMP, F.BALL]]) assert.ok(area(ROBIN[b]) > area(ROBIN[a]));
    for (let i = 1; i < FROST.length; i++) assert.ok(area(FROST[i]) > area(FROST[i - 1]));
  });
});
