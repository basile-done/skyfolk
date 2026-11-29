// The snowman weather moment: when it plays, its build-up frames and the
// choice of card.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SNOWMAN = T.season("snowman");
const { MAN, STAGES, pickCard } = SNOWMAN.internals;
// Only the snowman and Christmas switched on: independent of other holidays.
const at = (date, condition) => { const el = card({ ...only("snowman", "christmas"), preview: { date } }); el._sc = { condition, band: "cold", phase: "afternoon" }; const b = T.seasonFor(el); return b && b.id; };

describe("snowman: when", () => {
  test("a weather moment: whenever it snows and no dated season is on", () => {
    assert.equal(SNOWMAN.kind, "weather");
    assert.equal(at("2026-11-29", "snowy"), "snowman");
    assert.equal(at("2027-02-10", "snowy"), "snowman");
    assert.equal(at("2026-12-23", "snowy"), "christmas", "Christmas's lead-up wins");
    assert.equal(at("2026-12-29", "snowy"), "snowman", "the day after Christmas's afterglow");
    for (const c of ["snowy-rainy", "rainy", "sunny", "cloudy", "fog", "hail"]) assert.equal(at("2026-11-29", c), null, c);
  });
  test("snow caps on; on by default; seasons: { snowman: false } turns it off", () => {
    assert.equal(SNOWMAN.snowCaps, true);
    assert.equal(T.seasonOn(SNOWMAN, {}), true);
    const el = card({ seasons: { ...only("snowman").seasons, snowman: false }, preview: { date: "2026-11-29" } });
    el._sc = { condition: "snowy" };
    assert.equal(T.seasonFor(el), null);
  });
});

describe("snowman: art", () => {
  const ink = (f) => f.join("").replace(/\./g, "").length;
  test("8 build steps of 17 × 22, each adds pixels, the last is the finished snowman", () => {
    assert.equal(STAGES.length, 8);
    for (const f of STAGES) { assert.equal(f.length, 22); for (const r of f) assert.equal(r.length, 17); }
    for (let i = 1; i < STAGES.length; i++) assert.ok(ink(STAGES[i]) >= ink(STAGES[i - 1]), `step ${i}`);
    assert.deepEqual(STAGES[7], MAN);
    assert.ok(!STAGES[0].slice(0, 15).join("").replace(/\./g, ""), "step 1 is only the base ball");
    assert.ok(STAGES[6].slice(0, 4).every((r) => r === ".".repeat(17)) && MAN[0].includes("k"), "the hat comes last");
    assert.ok(MAN.join("").includes("c") && !STAGES[3].join("").includes("c"), "the carrot comes with step 5");
  });
});

describe("snowman: which card", () => {
  const c = (left, top, width, el = {}) => ({ left, top, width, el, l: left, r: left + width });
  test("wide enough, upper part of the screen, not one already used; one of the top four", () => {
    const a = c(0, 200, 300), b = c(320, 150, 100), d = c(0, 700, 300), e = c(320, 120, 300);
    const rnd = Math.random;
    try {
      Math.random = () => 0;
      assert.equal(pickCard([a, b, d, e], new Set()), e, "the top-most wide card");
      assert.equal(pickCard([a, b, d, e], new Set([e.el])), a);
      assert.equal(pickCard([b, d], new Set()), null, "too narrow or too low");
      Math.random = () => 0.99;
      assert.equal(pickCard([a, e], new Set()), a);
    } finally {
      Math.random = rnd;
    }
  });
});
