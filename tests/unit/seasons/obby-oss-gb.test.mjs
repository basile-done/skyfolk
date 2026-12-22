// 'Obby 'Oss: 1 May (2 May when the 1st is a Sunday), the scene of each time
// of day with and without the homecoming seen, and the places figures take.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "obby-oss-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (i, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: CELLS[i][0], rising: CELLS[i][1], ...extra });

describe("'Obby 'Oss on the calendar", () => {
  test("1 May, 2027 to 2031, and Monday 2 May 2033; no day before or after", () => {
    for (const [y, d] of [[2027, 1], [2028, 1], [2029, 1], [2030, 1], [2031, 1], [2033, 2]]) {
      assert.deepEqual(beat(y, 5, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 5, d - 1), null, `${y} before`);
      assert.equal(beat(y, 5, d + 1), null, `${y} after`);
    }
  });
  test("the facts: the United Kingdom, Cornwall, one day, no lead-up or afterglow, snow caps, no other name", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Cornwall"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.name, "'Obby 'Oss");
    assert.equal(S.snowCaps, true);
    assert.ok(!S.aka || !S.aka.length);
  });
});

describe("the story", () => {
  test("singing, dressing, red, blue, then the homecoming until it has been seen", () => {
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(ctx(i))), ["singing", "dressing", "red", "blue", "home", "home"]);
    assert.deepEqual(CELLS.map((_, i) => I.sceneOf(ctx(i), { home: true })), ["singing", "dressing", "red", "blue", "quiet", "quiet"]);
  });
  test("one colour a scene: red in the morning, blue from the afternoon", () => {
    assert.equal(I.plan(ctx(2)).accent, "Red");
    for (const i of [3, 4, 5]) assert.equal(I.plan(ctx(i)).accent, "Blue");
  });
  test("the stable door stands open only while the 'Oss is out", () => {
    assert.deepEqual(CELLS.map((_, i) => I.plan(ctx(i)).doorOpen), [false, false, true, true, true, true]);
    assert.equal(I.plan(ctx(4), { home: true }).doorOpen, false);
  });
  test("every weather keeps the scene; storm quickens it", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) {
      const p = I.plan(ctx(2, { family }));
      assert.equal(p.scene, "red", family);
      assert.equal(p.pace > 1, family === "storm" || family === "exceptional", family);
      assert.equal(p.wet, family === "rain" || family === "storm", family);
    }
  });
  test("the small-hours singers stand without a glow", () => {
    assert.equal(I.plan(ctx(0)).lantern, false);
  });
});

describe("places", () => {
  // half widths of what stands there, px (figures are 36 px wide, the 'Oss 68)
  test("the 'Oss keeps 10 px of clear air from everyone, its sway included, in both directions", () => {
    for (const d of [1, -1]) for (let L = 124; L <= 420; L += 4) for (const ahead of [false, true]) {
      const n = I.fitFollowers(L, 3), at = I.placeGroup(100, 100 + L, d, n, 60, ahead);
      const sway = 7;
      for (const [x, half] of [[at.teaser, 18], ...at.followers.map((v) => [v, 18])]) assert.ok(Math.abs(x - at.oss) - half - 34 - sway >= 10, `${L} ${d} ${n}`);
      const all = [at.teaser, at.oss, ...at.followers];
      for (const x of all) for (const moved of [x, x - d * at.travel]) assert.ok(moved >= 100 && moved <= 100 + L, `${L} ${d} off the stretch`);
    }
  });
  test("fewer followers on a short stretch, none for less than the group needs", () => {
    assert.deepEqual([420, 259, 219, 130, 100].map((L) => I.fitFollowers(L, 3)), [3, 2, 1, 0, -1]);
  });
  test("a decoration at the left end, the middle or the right end leaves the wider side free", () => {
    for (const x of [6, 170, 322]) {
      const spans = I.freeSpans(6, 394, [{ x, w: 72 }]);
      for (const s of spans) assert.ok(s.b <= x - 8 || s.a >= x + 80, `${x}`);
    }
    assert.deepEqual(I.freeSpans(0, 400, [{ x: 0, w: 72 }]), [{ a: 80, b: 400 }]);
  });
});
