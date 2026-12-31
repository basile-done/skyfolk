// Breakfast escapes, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("breakfast"), { TOAST, EGGS, F, E, ART } = SHOW.internals;
const at = (condition, phase, band = "mild") => {
  const el = card({ ...only("breakfast"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "breakfast";
};

describe("breakfast: when", () => {
  test("at dawn, in any weather; at no other time of day", () => {
    for (const c of ["sunny", "rainy", "snowy", "fog", "cloudy"]) assert.ok(at(c, "dawn"), c);
    for (const p of ["morning", "afternoon", "dusk", "night"]) assert.ok(!at("sunny", p), p);
  });
});

describe("breakfast: art", () => {
  test("the frames of each sprite have one size", () => {
    for (const [name, { frames }] of Object.entries(ART)) {
      for (const f of frames) {
        assert.equal(f.length, frames[0].length, name);
        for (const r of f) assert.equal(r.length, frames[0][0].length, name);
      }
    }
  });
  test("the egg gets flatter and wider; the butter shows on the standing slice", () => {
    const top = (f) => f.findIndex((r) => /[^.]/.test(r)), wide = (f) => f[7].replace(/^\.+|\.+$/g, "").length;
    const states = [E.WHOLE, E.SPREAD, E.FLAT, E.PUDDLE].map((i) => EGGS[i]);
    for (let i = 1; i < states.length; i++) {
      assert.ok(top(states[i]) > top(states[i - 1]), `lower ${i}`);
      assert.ok(wide(states[i]) > wide(states[i - 1]), `wider ${i}`);
    }
    assert.ok(ART.buttered.frames[F.STAND].join("").includes("q"));
    assert.ok(!TOAST[F.STAND].join("").includes("q"));
  });
});
