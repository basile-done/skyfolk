// The pebble thieves, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("pebble-thieves"), { PENGUIN, F, PEBBLE } = SHOW.internals;
const at = (condition, band = "freezing", phase = "afternoon") => {
  const el = card({ ...only("pebble-thieves"), preview: { date: "2026-01-10" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "pebble-thieves";
};

describe("pebble-thieves: when", () => {
  test("a freezing day, dry or snowing, not at night; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "fog", "snowy"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, "freezing", p), `${c} ${p}`);
    for (const c of ["rainy", "windy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["cold", "cool", "mild", "warm", "hot"]) assert.ok(!at("sunny", b), b);
    assert.ok(!at("sunny", "freezing", "night"));
  });
});

describe("pebble-thieves: art", () => {
  test("every frame 16 × 14, the carried ones with a pebble, the pebble 4 × 3", () => {
    for (const f of PENGUIN) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 16); }
    for (const i of [F.CARRY, F.CARRY + 1, F.HELD, F.PICK]) assert.ok(PENGUIN[i].some((r) => /q/.test(r)), `frame ${i}`);
    assert.ok(!PENGUIN[F.STAND].some((r) => /q/.test(r)));
    assert.equal(PEBBLE.length, 3);
    for (const r of PEBBLE) assert.equal(r.length, 4);
  });
});
