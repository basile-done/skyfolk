// Sit it out, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("burrow-rabbit"), { BUN, MOUND, LIP, ARM } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("burrow-rabbit"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "burrow-rabbit";
};

describe("burrow-rabbit: when", () => {
  test("exceptional weather at any time of day and any temperature; nothing else", () => {
    for (const b of ["freezing", "cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at("exceptional", b, p), `${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("burrow-rabbit: art", () => {
  test("every frame of the rabbit is 12 × 14; the front of the mound leaves the hole open", () => {
    for (const f of BUN) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 12); }
    for (const r of [...MOUND, ...LIP]) assert.equal(r.length, 39);
    for (const f of ARM) { assert.equal(f.length, 19); for (const r of f) assert.equal(r.length, 28); assert.equal(f[18], ARM[0][18], "its foot stays in the hole"); }
    assert.ok(LIP.every((r) => !r.includes("q")));
    assert.ok(LIP.slice(0, 15).every((r) => /^\.+$/.test(r)));
  });
});
