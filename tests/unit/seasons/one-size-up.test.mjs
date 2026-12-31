// One size up, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("one-size-up"), { BIG, SMALL, CAPPED, TENANT, SHELLS, F, ART } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("one-size-up"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "one-size-up";
};

describe("one-size-up: when", () => {
  test("a warm or hot, sunny or partly cloudy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["warm", "hot"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "mild"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("one-size-up: art", () => {
  test("the frames of a sprite have one size", () => {
    for (const [name, { frames }] of Object.entries(ART)) for (const f of frames) {
      assert.equal(f.length, frames[0].length, name);
      for (const r of f) assert.equal(r.length, frames[0][0].length, name);
    }
    assert.equal(CAPPED[0][0].length, SMALL[0][0].length, "the cap goes on without a jump");
  });
  test("the soft end is seen out of the shell only, and the shells grow", () => {
    for (const crab of [BIG, SMALL]) {
      assert.ok(crab[F.OUT].some((r) => r.includes("P")));
      assert.ok(!crab[F.WALK].some((r) => r.includes("P")));
    }
    for (let i = 1; i < SHELLS.length; i++) assert.ok(SHELLS[i].length > SHELLS[i - 1].length && SHELLS[i][0].length > SHELLS[i - 1][0].length);
    assert.equal(TENANT.length, 3);
  });
});
