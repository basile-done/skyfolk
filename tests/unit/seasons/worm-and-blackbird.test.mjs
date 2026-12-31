// The worm that got away, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const ID = "worm-and-blackbird", SHOW = T.season(ID), { WORM, BIRD, F } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only(ID), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === ID;
};

describe("worm and blackbird: when", () => {
  test("a cold to warm, rainy, foggy or cloudy dawn, morning or afternoon; nothing else", () => {
    for (const c of ["rainy", "fog", "cloudy"]) for (const b of ["cold", "cool", "mild", "warm"]) for (const p of ["dawn", "morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "windy", "snowy", "hail", "clear-night", "pouring"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "hot"]) assert.ok(!at("rainy", b), b);
    for (const p of ["dusk", "night"]) assert.ok(!at("rainy", "mild", p), p);
  });
});

describe("worm and blackbird: art", () => {
  test("one size per sprite; the pulling bird's beak reaches its front edge", () => {
    for (const [frames, w, h] of [[WORM, 10, 11], [BIRD, 18, 12]]) for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); }
    for (const i of [F.PULL, F.PULL + 1, F.PEER, F.PEER + 1]) assert.match(BIRD[i][7], /y$/, `frame ${i} holds the tip`);
  });
});
