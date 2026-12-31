// The fox in the small hours, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("night-fox"), { FOXES, F, MICE } = SHOW.internals;
const at = (condition, phase = "night", band = "mild") => {
  const el = card({ ...only("night-fox"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "night-fox";
};

describe("night-fox: when", () => {
  test("a dry or foggy night; no rain, no snow, no day", () => {
    for (const c of ["clear-night", "sunny", "partlycloudy", "cloudy", "fog"]) assert.ok(at(c), c);
    for (const c of ["rainy", "pouring", "snowy", "hail", "windy", "lightning"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(!at("clear-night", p), p);
  });
});

describe("night-fox: art", () => {
  test("every fox 26 × 14 and every mouse 24 × 8; the held breath shows, and the sneeze changes the outline", () => {
    for (const f of FOXES) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 26); }
    for (const f of MICE) { assert.equal(f.length, 8); for (const r of f) assert.equal(r.length, 24); }
    const filled = (f) => f.map((r) => r.replace(/[^.]/g, "#")).join();
    for (const i of [F.UPF, F.UPF2, F.UPH, F.UPH2, F.FROZEN, F.BRUSH, F.BOW, F.BACK, F.SNEEZE]) assert.notEqual(filled(FOXES[i]), filled(FOXES[F.STILL]), String(i));
  });
});
