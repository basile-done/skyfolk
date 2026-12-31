// The kettle with a tail, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("tail-kettle"), { FRAMES, F } = SHOW.internals;
const at = (condition, band = "cold", phase = "afternoon") => {
  const el = card({ ...only("tail-kettle"), preview: { date: "2026-02-10" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "tail-kettle";
};

describe("tail-kettle: when", () => {
  test("a freezing to cool, grey or snowy day; nothing else", () => {
    const yes = ["cloudy", "fog", "snowy-rainy", "hail", "snowy"];
    for (const c of yes) for (const b of ["freezing", "cold", "cool"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "windy", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("cloudy", b), b);
    assert.ok(!at("cloudy", "cold", "night"));
  });
});

describe("tail-kettle: art", () => {
  const has = (f, chars) => f.some((r) => chars.test(r));
  test("every frame 42 × 14 and on the edge; the kettle gives nothing away", () => {
    for (const f of FRAMES) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 42); assert.match(f[13], /[^.]/); }
    assert.ok(!has(FRAMES[F.KETTLE], /[facmptl]/), "iron only");
    assert.ok(has(FRAMES[F.TAIL], /f/) && !has(FRAMES[F.TAIL], /[cm]/), "a tail, no face");
    assert.ok(has(FRAMES[F.FEET], /p/) && !has(FRAMES[F.FEET], /m/), "paws before the face");
    assert.ok(has(FRAMES[F.STAND], /m/) && has(FRAMES[F.STAND], /t/), "face and parasol");
  });
});
