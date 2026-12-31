// Too hot, too cold, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("too-hot-too-cold"), { FRAMES, STEAM, F } = SHOW.internals;
const at = (condition, band = "cold", phase = "dawn") => {
  const el = card({ ...only("too-hot-too-cold"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "too-hot-too-cold";
};

describe("too-hot-too-cold: when", () => {
  test("a freezing to cool, dry or snowy dawn; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "sunny", "fog", "snowy"]) for (const b of ["freezing", "cold", "cool"]) assert.ok(at(c, b), `${c} ${b}`);
    for (const c of ["rainy", "windy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(!at("cloudy", "cold", p), p);
  });
});

describe("too-hot-too-cold: art", () => {
  test("every frame of a sprite has one size; the face is red when hot and blue when cold", () => {
    for (const f of FRAMES) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 24); }
    for (const f of STEAM) { assert.equal(f.length, STEAM[0].length); for (const r of f) assert.equal(r.length, 3); }
    const has = (i, ch) => FRAMES[i].some((r) => r.includes(ch));
    for (const i of [F.HOT, F.HOT2, F.LOOK]) assert.ok(has(i, "h") && !has(i, "c"), `hot ${i}`);
    for (const i of [F.COLD, F.COLD2]) assert.ok(has(i, "c") && has(i, "n") && !has(i, "h"), `cold ${i}`);
    for (const i of [F.SIT, F.TASTE, F.WARM]) assert.ok(!has(i, "h") && !has(i, "c"), `plain ${i}`);
  });
});
