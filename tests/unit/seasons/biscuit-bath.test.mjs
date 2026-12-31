// The biscuit bath, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("biscuit-bath"), { BIS_FRAMES, F, MUG } = SHOW.internals;
const at = (condition, band = "cold", phase = "afternoon") => {
  const el = card({ ...only("biscuit-bath"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "biscuit-bath";
};

describe("biscuit-bath: when", () => {
  test("a chilly, grey, wet or snowy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["cloudy", "fog", "rainy", "pouring", "snowy-rainy", "snowy"]) for (const b of ["freezing", "cold", "cool"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "windy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("rainy", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("rainy", "cold", p), p);
  });
});

describe("biscuit-bath: art", () => {
  test("every biscuit frame 30 × 14, the mug rows one width; the soft top sinks and hangs over", () => {
    for (const f of BIS_FRAMES) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 30); }
    for (const r of MUG) assert.equal(r.length, MUG[0].length);
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(BIS_FRAMES[F.SAG1]) > top(BIS_FRAMES[F.OPEN]));
    assert.ok(top(BIS_FRAMES[F.SAG3]) > top(BIS_FRAMES[F.SAG2]));
    assert.match(BIS_FRAMES[F.SAG3][12], /W/, "over the rim");
    assert.deepEqual(BIS_FRAMES[F.HELD].slice(0, 5), BIS_FRAMES[F.SAG1].slice(0, 5), "still soft at the top while it is held up");
  });
});
