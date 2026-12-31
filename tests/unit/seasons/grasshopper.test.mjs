// The grasshopper, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("grasshopper"), { HOPPER, F } = SHOW.internals;
const at = (condition, band = "warm", phase = "afternoon") => {
  const el = card({ ...only("grasshopper"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "grasshopper";
};

describe("grasshopper: when", () => {
  test("a mild to hot, sunny or partly cloudy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["sunny", "partlycloudy"]) for (const b of ["mild", "warm", "hot"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "cloudy", "windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "night"]) assert.ok(!at("sunny", "warm", p), p);
  });
});

describe("grasshopper: art", () => {
  test("every frame 26 × 14; wound up it is lower than standing, stretched and leaping longer behind", () => {
    for (const f of HOPPER) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 26); }
    const top = (f) => f.findIndex((r) => /[hj]/.test(r));
    assert.ok(top(HOPPER[F.CROUCH]) > top(HOPPER[F.STAND]));
    const rear = (f, ch) => Math.min(...f.map((r) => r.search(ch)).filter((i) => i >= 0));
    for (const i of [F.STRETCH, F.LEAP]) assert.ok(rear(HOPPER[i], /j/) <= rear(HOPPER[i], /h/) - 4, "the leg reaches out behind the body");
    assert.match(HOPPER[F.LEAP][13], /^\.+$/, "off the ground");
  });
});
