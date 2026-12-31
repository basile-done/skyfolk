// The cat in too much boot, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("boot-cat"), { CAT, BOOTS, RUN, F, B } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("boot-cat"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "boot-cat";
};

describe("boot-cat: when", () => {
  test("rain, sleet or hail from dawn to dusk; nothing else", () => {
    for (const c of ["rainy", "pouring", "snowy-rainy", "hail"]) for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "partlycloudy", "cloudy", "windy", "fog", "snowy", "clear-night"]) assert.ok(!at(c), c);
    assert.ok(!at("rainy", "night"));
  });
});

describe("boot-cat: art", () => {
  test("the frames of each sheet have one size", () => {
    for (const sheet of [CAT, BOOTS, RUN]) for (const f of sheet) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 22); }
  });
  test("the boot left behind is the far boot of the pair, in the same place", () => {
    const stand = BOOTS[B.STAND], far = BOOTS[B.FAR];
    far.forEach((row, y) => [...row].forEach((c, x) => { if (c !== ".") assert.equal(stand[y][x], c, `${x},${y}`); }));
  });
  test("on one boot the bare leg is off the ground", () => {
    assert.match(CAT[F.ONE][13].slice(0, 10), /^\.+$/);
  });
});
