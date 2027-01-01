// Five more minutes, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("alarm-clock-hunt"), { SLEEPER, CLOCKS, ARMED, HAMMER } = SHOW.internals;
const at = (condition, band = "mild", phase = "dawn") => {
  const el = card({ ...only("alarm-clock-hunt"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "alarm-clock-hunt";
};

describe("alarm-clock-hunt: when", () => {
  test("any weather and temperature, only at dawn", () => {
    for (const c of ["sunny", "cloudy", "rainy", "snowy", "fog", "windy"]) for (const b of ["freezing", "mild", "hot"]) assert.ok(at(c, b), `${c} ${b}`);
    for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("alarm-clock-hunt: art", () => {
  test("the frames of each sprite have one size; the person and the clock are at most 14 rows without its raised hammer", () => {
    for (const [frames, w, h] of [[SLEEPER, 16, 14], [CLOCKS, 18, 14], [ARMED, 18, 21], [[HAMMER], 12, 18]]) {
      for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    }
  });
});
