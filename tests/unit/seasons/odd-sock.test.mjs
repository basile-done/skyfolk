// The odd sock, an everyday show: when it plays, and its art.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const SHOW = T.season("odd-sock"), { ART, ODD_F } = SHOW.internals;
const at = (condition, phase = "afternoon", band = "mild") => {
  const el = card({ ...only("odd-sock"), preview: { date: "2026-07-01" } });
  el._sc = { condition, band, phase };
  const b = T.seasonFor(el);
  return !!b && b.id === "odd-sock";
};

describe("odd-sock: when", () => {
  test("a partly cloudy, cloudy or windy morning, afternoon or dusk; nothing else", () => {
    for (const c of ["partlycloudy", "cloudy", "windy", "windy-variant"]) for (const p of ["morning", "afternoon", "dusk"]) assert.ok(at(c, p), `${c} ${p}`);
    for (const c of ["sunny", "rainy", "pouring", "fog", "snowy", "hail", "clear-night"]) assert.ok(!at(c), c);
    for (const p of ["dawn", "night"]) assert.ok(!at("cloudy", p), p);
  });
});

describe("odd-sock: art", () => {
  test("three socks, every frame 22 × 14; only the plain one has a hole", () => {
    for (const s of Object.values(ART)) {
      assert.equal(s.frames.length, Object.keys(ODD_F).length);
      for (const f of s.frames) { assert.equal(f.length, 14); for (const r of f) assert.equal(r.length, 22); }
    }
    assert.ok(ART.plain.frames[ODD_F.FLAT].join("").includes("s"));
    assert.ok(!ART.striped.frames[ODD_F.FLAT].join("").includes("s"));
  });
  test("humped it is shorter than flat and open below, its toe where it was", () => {
    const [flat, hump] = [ODD_F.FLAT, ODD_F.HUMP].map((i) => ART.striped.frames[i]);
    const rear = (f) => Math.min(...f.map((r) => r.search(/[^.]/)).filter((i) => i >= 0)), front = (f) => Math.max(...f.map((r) => r.replace(/\.+$/, "").length));
    assert.match(hump[13], /[^.]\.+[^.]/);
    assert.equal(rear(hump) - rear(flat), 5);
    assert.equal(front(hump), front(flat));
  });
});
