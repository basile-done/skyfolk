// The hut with cold feet, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("hut-cold-feet"), { HUT, EGG, F } = SHOW.internals;
const at = (condition, band = "cold", phase = "dusk") => {
  const el = card({ ...only("hut-cold-feet"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "hut-cold-feet";
};

describe("hut-cold-feet: when", () => {
  test("a cool to freezing dusk or night with fog, cloud, snow or sleet; nothing else", () => {
    for (const c of ["fog", "snowy", "cloudy", "snowy-rainy"]) for (const b of ["freezing", "cold", "cool"]) for (const p of ["dusk", "night"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["sunny", "partlycloudy", "rainy", "windy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["mild", "warm", "hot"]) assert.ok(!at("fog", b), b);
    for (const p of ["dawn", "morning", "afternoon"]) assert.ok(!at("fog", "cold", p), p);
  });
});

describe("hut-cold-feet: art", () => {
  test("every frame 20 × 14; sat down it is lower, and the egg hides under it", () => {
    for (const f of HUT) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 20); }
    for (const r of EGG) assert.equal(r.length, EGG[0].length);
    const top = (f) => f.findIndex((r) => /[^.]/.test(r));
    assert.equal(top(HUT[F.SAT]), top(HUT[F.STAND]) + 3);
    assert.ok(14 - EGG.length >= top(HUT[F.SAT]) + 2);
    assert.match(HUT[F.SAT].join(""), /WWWW/);
    for (const [i, f] of HUT.entries()) assert.equal(/[uv]/.test(f.join("")), i < F.SAT || i > F.DARK, `frame ${i}: blue toes until it has sat on them`);
    assert.ok(HUT[F.DARK].join("").includes("x"), "the window dark");
    assert.ok(HUT[F.FRONT].some((r) => r.includes("W")) && HUT[F.REAR].every((r) => !r.includes("W")), "no window behind");
  });
});
