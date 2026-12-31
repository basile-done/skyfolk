// The tumbleweed lift, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("tumbleweed"), { BUG, F, WEED, FEET } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("tumbleweed"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "tumbleweed";
};

describe("tumbleweed: when", () => {
  test("a windy day or dusk that is not freezing; nothing else", () => {
    for (const c of ["windy", "windy-variant"]) for (const b of ["cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "cloudy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("windy", "freezing"), "freezing");
    assert.ok(!at("windy", "mild", "night"), "night");
  });
});

describe("tumbleweed: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [frames, w, h] of [[BUG, 22, 13], [[WEED], 14, 14], [FEET, 14, 5]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
  });
  test("the arm with the thumb sinks, and then is out again further", () => {
    const reach = (f) => Math.max(...f.map((r) => r.lastIndexOf("w"))), top = (f) => f.findIndex((r) => r.slice(17).includes("w"));
    assert.ok(reach(BUG[F.OUT]) > reach(BUG[F.STAND]) + 5);
    for (const r of BUG[F.OUT].slice(0, 7)) assert.match(r.slice(15, 19), /^\.+$/, "clear of the face");
    assert.ok(top(BUG[F.SAG]) >= top(BUG[F.OUT]) + 2);
  });
});
