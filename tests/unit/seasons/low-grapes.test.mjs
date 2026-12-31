// The fox and the low grapes, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("low-grapes"), { FOX, POST, BUNCH, F } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("low-grapes"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "low-grapes";
};

describe("low-grapes: when", () => {
  test("a mild to hot, sunny or partly cloudy morning or afternoon; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["mild", "warm", "hot"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("low-grapes: art", () => {
  test("every frame of a sprite has one size; on its toes the fox reaches clearly higher, leaping it is off the ground", () => {
    for (const [set, w, h] of [[FOX, 22, 14], [[POST], 17, 26], [[BUNCH], 8, 8]]) for (const f of set) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.ok(top(FOX[F.TOES]) + 2 < top(FOX[F.UP]));
    assert.match(FOX[F.LEAP][13], /^\.+$/);
  });
});
