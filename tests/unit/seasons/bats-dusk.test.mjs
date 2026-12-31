// Bats at dusk, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("bats-dusk"), { BAT, F, MOTH, KIDS, PERCH, LONG } = SHOW.internals;
const at = (condition, band = "mild", phase = "dusk") => {
  const el = card({ ...only("bats-dusk"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "bats-dusk";
};

describe("bats-dusk: when", () => {
  test("a cool to warm dusk, clear or cloudy; nothing else", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy"]) for (const b of ["cool", "mild", "warm"]) assert.ok(at(c, b), `${c} ${b}`);
    for (const c of ["rainy", "windy", "fog", "snowy", "hail"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "hot"]) assert.ok(!at("cloudy", b), b);
    for (const p of ["dawn", "morning", "afternoon", "night"]) assert.ok(!at("cloudy", "mild", p), p);
  });
});

describe("bats-dusk: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const set of [BAT, MOTH, PERCH, LONG, ...KIDS.map((k) => k.frames)]) {
      for (const f of set) {
        assert.equal(f.length, set[0].length);
        for (const r of f) assert.equal(r.length, set[0][0].length);
      }
    }
  });
  test("hanging, the ears are at the bottom; flying, at the top; the tea is in the pouring frames", () => {
    const rows = (f, ch) => f.map((r, i) => (r.includes(ch) ? i : -1)).filter((i) => i >= 0);
    assert.ok(Math.min(...rows(BAT[F.SLEEP], "q")) > 3);
    assert.ok(Math.min(...rows(BAT[F.FLY], "q")) < 6);
    for (const i of [F.POUR1, F.POUR2, F.POUR3]) assert.ok(rows(BAT[i], "t").length, `frame ${i}`);
    assert.ok(!rows(BAT[F.HOLD], "t").length);
  });
  test("the small ones are three sizes", () => {
    const h = KIDS.map((k) => k.frames[0].length);
    assert.ok(h[0] > h[1] && h[1] > h[2]);
  });
});
