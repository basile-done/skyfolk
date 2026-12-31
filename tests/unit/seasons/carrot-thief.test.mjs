// The carrot thief, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("carrot-thief"), { MOUSE, F, LOOSE, ARM } = SHOW.internals;
const at = (condition, band = "freezing", phase = "afternoon") => {
  const el = card({ ...only("carrot-thief"), preview: { date: "2026-02-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "carrot-thief";
};

describe("carrot-thief: when", () => {
  test("snow, at any hour and temperature; nothing else", () => {
    for (const b of ["freezing", "cold", "cool"]) for (const p of ["dawn", "morning", "afternoon", "dusk", "night"]) assert.ok(at("snowy", b, p), `${b} ${p}`);
    for (const c of ["sunny", "rainy", "cloudy", "partlycloudy", "windy", "fog", "hail", "clear-night"]) assert.ok(!at(c), c);
  });
});

describe("carrot-thief: art", () => {
  test("every frame of a sprite has one size; the mouse holds the carrot until it is taken", () => {
    for (const sheet of [MOUSE, LOOSE, ARM]) for (const f of sheet) { assert.equal(f.length, sheet[0].length); for (const r of f) assert.equal(r.length, sheet[0][0].length); }
    for (let i = 0; i < F.SLINK; i++) { const s = MOUSE[i].join(""); assert.ok(s.includes("q") && s.includes("i"), `frame ${i}`); }
    for (let i = F.SLINK; i < MOUSE.length; i++) assert.ok(!MOUSE[i].join("").includes("q"), `frame ${i}`);
  });
});
