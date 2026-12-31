// The lazy beanstalk, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("lazy-beanstalk"), { PLANT, P, BEETLE, TOE } = SHOW.internals;
const at = (condition, band = "mild", phase = "afternoon") => {
  const el = card({ ...only("lazy-beanstalk"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "lazy-beanstalk";
};

describe("lazy-beanstalk: when", () => {
  test("a mild or warm morning or afternoon, dry or rainy; nothing else", () => {
    for (const c of ["sunny", "partlycloudy", "cloudy", "rainy"]) for (const b of ["mild", "warm"]) for (const p of ["morning", "afternoon"]) assert.ok(at(c, b, p), `${c} ${b} ${p}`);
    for (const c of ["windy", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const b of ["freezing", "cold", "cool", "hot"]) assert.ok(!at("sunny", b), b);
    for (const p of ["dawn", "dusk", "night"]) assert.ok(!at("sunny", "mild", p), p);
  });
});

describe("lazy-beanstalk: art", () => {
  test("the frames of a sprite have one size; the shoot is tall, and lying it is long and low", () => {
    for (const [list, w, h] of [[PLANT, 66, 14], [BEETLE, 16, 12], [TOE, 16, 14]]) for (const f of list) { assert.equal(f.length, h); for (const r of f) assert.equal(r.length, w); }
    const top = (f) => f.findIndex((r) => /[hje]/.test(r)), end = (f) => Math.max(...f.map((r) => r.replace(/\.+$/, "").length));
    assert.ok(14 - top(PLANT[P.TALL]) >= 12, "about twelve rows high");
    assert.ok(end(PLANT[P.FULL]) > 55 && end(PLANT[P.TALL]) < 20, "long once it lies down");
  });
});
