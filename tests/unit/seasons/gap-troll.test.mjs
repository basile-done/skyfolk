// The troll under the gap, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("gap-troll"), { GOATS, G, TROLLS, T_, BRIDGE, LEAF } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("gap-troll"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "gap-troll";
};

describe("gap-troll: when", () => {
  test("a cold to warm morning or afternoon with sun, clouds or fog; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "fog"]) for (const b of ["cold", "cool", "mild", "warm"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["rainy", "windy", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("gap-troll: art", () => {
  const size = (frames, w, h) => { for (const f of frames) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w, r); } };
  test("one size for each sprite's frames; the troll's arms go up, the bridge is open and dark in the middle", () => {
    size(GOATS, 21, 12);
    size(TROLLS, 26, 14);
    size([BRIDGE], 66, 6);
    size([LEAF], 20, 8);
    assert.match(TROLLS[T_.FIERCE][0], /g/, "hands over its head");
    assert.doesNotMatch(TROLLS[T_.DOWN][0], /g/);
    assert.match(BRIDGE[0].slice(26, 40), /^\.+$/, "no planks over the gap");
    assert.match(BRIDGE[5].slice(26, 40), /^k+$/);
    assert.notDeepEqual(GOATS[G.PAW], GOATS[G.STAND]);
  });
});
