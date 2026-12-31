// The washing line, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("washing-line"), { SHIRT, PANTS, SOCKS, S_, P } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("washing-line"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "washing-line";
};

describe("washing-line: when", () => {
  test("a cool to hot, sunny, partly cloudy or windy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "windy"]) for (const b of ["cool", "mild", "warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("washing-line: art", () => {
  test("the frames of each piece have one size, at most 14 rows", () => {
    for (const [frames, w, h] of [[SHIRT, 20, 12], [PANTS, 26, 14], [SOCKS, 18, 10]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
  test("a sleeve reaches to the side it takes hold on; the leg reaches further to take the sleeve", () => {
    const left = (f) => Math.min(...f.slice(2).map((r) => r.search(/[^.]/)).filter((i) => i >= 0));
    const right = (f) => Math.max(...f.slice(2).map((r) => r.replace(/\.+$/, "").length));
    assert.ok(right(SHIRT[S_.RIGHT]) === 20 && left(SHIRT[S_.LEFT]) === 0);
    assert.ok(left(SHIRT[S_.BOTH]) === 0 && right(SHIRT[S_.BOTH]) === 20);
    assert.ok(left(PANTS[P.LEG]) < left(PANTS[P.HANG]) - 3 && left(PANTS[P.TAKE]) < left(PANTS[P.LEG]) - 4, "held out, but well short of the sleeve");
  });
});
