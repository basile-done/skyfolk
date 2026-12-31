// The hare's nap, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("hares-nap"), { HARE, TORTOISE, H, TOR, ART } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("hares-nap"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "hares-nap";
};

describe("hares-nap: when", () => {
  test("a cool to hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["cool", "mild", "warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("hares-nap: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [name, { frames }] of Object.entries(ART)) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length, name);
        for (const r of f) assert.equal(r.length, frames[0][0].length, name);
      }
    }
  });
  test("asleep the hare is lower than sitting; the blanket is on the back only while loaded", () => {
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(HARE[H.LIE]) > top(HARE[H.SIT]) + 2);
    const red = (f) => f.some((r) => r.includes("r"));
    for (let i = 0; i < 4; i++) { assert.ok(red(TORTOISE[TOR.LOADED + i])); assert.ok(!red(TORTOISE[TOR.BARE + i])); }
    assert.ok(!red(TORTOISE[TOR.SLEEP]));
  });
});
