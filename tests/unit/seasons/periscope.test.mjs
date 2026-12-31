// The periscope, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("periscope"), { TUBE, P, DUCK, D } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("periscope"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "periscope";
};

describe("periscope: when", () => {
  test("a rainy, pouring, cloudy or foggy day from dawn to dusk, unless it is freezing", () => {
    for (const c of ["rainy", "pouring", "cloudy", "fog"]) for (const b of ["cold", "cool", "mild", "warm", "hot"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "freezing"));
    assert.ok(!at("rainy", "mild", "night"));
  });
});

describe("periscope: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const f of TUBE) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 13); }
    for (const f of DUCK) { assert.equal(f.length, 11); for (const r of f) assert.equal(r.length, 13); }
  });
  test("only the front view has an eye; the duck blushes only when it looks away", () => {
    assert.ok(TUBE[P.FRONT].join("").includes("k"));
    for (const f of [P.SIDE, P.QUARTER]) assert.ok(!TUBE[f].join("").includes("k"));
    assert.ok(DUCK[D.BLUSH].join("").includes("p"));
    for (const f of [D.FACE, D.LOOK]) assert.ok(!DUCK[f].join("").includes("p"));
  });
});
