// The hamster ball, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("hamster-ball"), { HAMSTER, F, ART } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("hamster-ball"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "hamster-ball";
};

describe("hamster-ball: when", () => {
  test("a dry morning or afternoon at any temperature; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "windy-variant"]) for (const p of ["morning", "afternoon"]) for (const b of ["cold", "mild", "hot"]) assert.ok(at(c, p, b), `${c} ${p} ${b}`);
    for (const c of ["rainy", "pouring", "fog", "snowy", "hail", "lightning", "clear-night"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", p), p);
  });
});

describe("hamster-ball: art", () => {
  test("every frame of a sprite has one size; the ball keeps its shape all the way round", () => {
    for (const { frames } of Object.values(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length);
      for (const r of f) assert.equal(r.length, frames[0][0].length);
    }
    const rim = HAMSTER[F.EMPTY].flatMap((r, y) => [...r].map((c, x) => (c === "q" ? [x, y] : null))).filter(Boolean);
    for (const f of HAMSTER.slice(0, F.FOOT)) assert.ok(rim.every(([x, y]) => f[y][x] !== "."));
  });
});
