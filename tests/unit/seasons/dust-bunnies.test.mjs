// The dust bunnies, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("dust-bunnies"), { BUNNY, RIDER, F } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("dust-bunnies"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "dust-bunnies";
};

describe("dust-bunnies: when", () => {
  test("a grey or wet morning, afternoon or dusk; nothing else", () => {
    for (const c of ["cloudy", "partlycloudy", "fog", "hail", "snowy-rainy", "rainy", "pouring"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "windy", "snowy", "clear-night", "lightning"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "night"]) assert.ok(!at("rainy", p), p);
  });
});

describe("dust-bunnies: art", () => {
  test("every frame of a sprite has one size; plain fluff has no eye and no ears", () => {
    for (const f of BUNNY) { assert.equal(f.length, 16); for (const r of f) assert.equal(r.length, 18); }
    for (const f of RIDER) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 24); }
    const fluff = BUNNY[F.FLUFF].join("");
    assert.ok(!/[kpo]/.test(fluff), "and no dark outline");
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(BUNNY[F.FLUFF]) - top(BUNNY[F.SIT]) >= 4, "the ears make all the difference");
  });
});
