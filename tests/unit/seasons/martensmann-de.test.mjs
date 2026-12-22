// Martensmann: the three days on the calendar, the scene of every time of
// day, the barrel's way (ground, coach, handed over, never back), the places
// beside the coach and the sprite frames.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "martensmann-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (dayIndex, extra = {}) => ({ part: "day", dayIndex, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (day, st, extra = {}) => CELLS.map(([phase, rising]) => I.plan(ctx(day, { phase, rising, ...extra }), st));

describe("Martensmann on the calendar", () => {
  test("2027 to 2031: 9, 10 and 11 November, nothing on the 8th or the 12th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 11, 8), null, `${y}`);
      [9, 10, 11].forEach((d, i) => assert.deepEqual(beat(y, 11, d), [ID, "day", i], `${y}-${d}`));
      assert.equal(beat(y, 11, 12), null, `${y}`);
    }
  });
  test("the facts: regional, Germany, the two states, no lead-up and no afterglow", () => {
    assert.deepEqual(S.date.how.slice(0, 5), ["fixed", 11, 9, 11, 11]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Schleswig-Holstein", "Mecklenburg-Vorpommern"]);
  });
});

describe("the story", () => {
  test("the scene that opens each time of day, with nothing seen", () => {
    assert.deepEqual(cells(0).map((p) => p.now), ["wait", "hitch", "load", "road", "road", "night"]);
    assert.deepEqual(cells(1).map((p) => p.now), ["night", "setout", "children", "children", "square", "square-night"]);
    assert.deepEqual(cells(2).map((p) => p.now), ["wait", "hitch", "arrive", "handover", "done", "empty"]);
  });
  test("once seen, what follows", () => {
    const st = { hitched: true, loaded: true, gone: true, handed: true };
    assert.deepEqual(cells(0, st).map((p) => p.now), ["wait", "wait", "road", "road", "road", "night"]);
    assert.equal(I.plan(ctx(1, { phase: "dawn" }), st).now, "road");
    assert.equal(I.plan(ctx(2, { phase: "afternoon" }), st).now, "done");
  });
  test("in the afternoon of the 10th the children and the plain road take turns", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx(1), {}, n).now), ["children", "road", "children", "road"]);
  });
  test("the barrel: on the ground, then aboard, then gone, never back within a day", () => {
    assert.deepEqual(cells(0).map((p) => p.barrel), ["ground", "ground", "ground", "aboard", "aboard", "aboard"]);
    assert.deepEqual(cells(1).map((p) => p.barrel), Array(6).fill("aboard"));
    assert.deepEqual(cells(2).map((p) => p.barrel), ["aboard", "aboard", "aboard", "aboard", "gone", "gone"]);
    for (const p of cells(0, { loaded: true })) assert.equal(p.barrel, "aboard");
    for (const p of cells(2, { handed: true })) assert.equal(p.barrel, "gone");
  });
  test("the horses: put to at dawn, taken out from dusk on the 11th", () => {
    assert.deepEqual(cells(0).map((p) => p.horses), [false, false, true, true, true, true]);
    assert.deepEqual(cells(2).map((p) => p.horses), [false, false, true, true, true, false]);
    assert.equal(I.plan(ctx(0, { phase: "night", rising: true }), { hitched: true }).horses, true);
    assert.equal(I.plan(ctx(2, { phase: "dusk" }), { unhitched: true }).horses, false);
  });
  test("children only between the morning and the afternoon of the 10th, one in a storm", () => {
    for (let day = 0; day < 3; day++) cells(day).forEach((p, c) => assert.equal(p.kids > 0, day === 1 && (c === 2 || c === 3), `${day} ${c}`));
    assert.equal(I.plan(ctx(1, { phase: "morning", family: "storm" })).kids, 1);
  });
  test("weather: a cloth in rain, snow on the barrel, a slow coach, the lamp in fog, blankets and the bucket", () => {
    assert.equal(I.standing(I.plan(ctx(1, { family: "rain" })), 1).load, 2);
    assert.equal(I.standing(I.plan(ctx(1, { family: "snow" })), 1).load, 3);
    assert.equal(I.plan(ctx(1, { family: "snow" })).slow, 0.6);
    assert.equal(I.plan(ctx(1)).lamp, false);
    assert.equal(I.plan(ctx(1, { family: "fog" })).lamp, true);
    for (const phase of ["dusk", "night", "dawn"]) assert.equal(I.plan(ctx(1, { phase })).lamp, true, phase);
    assert.equal(I.standing(I.plan(ctx(1, { band: "freezing" })), 1).team, 5);
    assert.equal(I.standing(I.plan(ctx(1, { band: "hot" })), 1).bucket, 1);
    assert.equal(I.standing(I.plan(ctx(1)), 1).bucket, 0);
  });
});

describe("places beside the coach", () => {
  const widths = [28, 38, 28];
  test("never on the coach, on each other or past the card, at both ends and the middle, both ways", () => {
    let placed = 0;
    for (const w of [260, 360, 500, 900]) for (const x of [3, (w - 176) / 2, w - 179]) for (const d of [1, -1]) for (const side of ["rear", "front"]) {
      const c = { l: 0, r: w }, bx = { x, w: 176 };
      const at = I.places(c, bx, d, side, widths);
      placed += at.length;
      const spans = at.map((p, i) => [p - widths[i] / 2, p + widths[i] / 2]);
      spans.forEach(([a, b], i) => {
        assert.ok(a >= 0 && b <= w, `on the card ${w} ${x} ${d} ${side}`);
        assert.ok(b <= bx.x || a >= bx.x + bx.w, `clear of the coach ${w} ${x} ${d} ${side}`);
        for (const [p, q] of spans.slice(i + 1)) assert.ok(b <= p || a >= q, `apart ${w} ${x} ${d} ${side}`);
      });
    }
    assert.ok(placed > 30, `${placed}`);
  });
  test("the driver and the Martensmann get places that never meet, or he stays on the box", () => {
    let both = 0, same = 0, one = 0;
    for (const w of [260, 300, 384, 500]) for (const x of [3, (w - 176) / 2, w - 179]) for (const d of [1, -1]) {
      const X = { road: { l: 0, r: w }, bx: { x, w: 176 }, d };
      const at = I.pair(X, "front");
      const spans = [at.dr && [at.dr[2] - 14, at.dr[2] + 14], at.mm && [at.mm[2] - 19, at.mm[2] + 19]].filter(Boolean);
      for (const [a, b] of spans) assert.ok(a >= 0 && b <= w && (b <= x || a >= x + 176), `${w} ${x} ${d}`);
      if (spans.length === 2) { both++; if (at.dr[1] === at.mm[1]) same++; assert.ok(spans[0][1] <= spans[1][0] || spans[1][1] <= spans[0][0], `apart ${w} ${x} ${d}`); }
      else if (at.dr) one++;
      // who stays up there
      assert.equal(I.crewOf(!!at.dr, !!at.mm), at.dr ? (at.mm ? 0 : 5) : at.mm ? 1 : 2);
    }
    assert.ok(both > 0 && same > 0 && one > 0, `${both} ${same} ${one}`);
  });
  test("on the demo card (384 px) and a phone's (374 px) the driver has room at the horses' heads and three people behind", () => {
    for (const cw of [374, 384, 480]) for (const w of [132, 176]) for (const d of [1, -1]) {
      const x = Math.min(cw - 3 - w, Math.max(3, cw * I.atFor(cw, w, d) - w / 2)), front = d > 0 ? cw - x - w : x, rear = cw - w - front;
      assert.ok(front >= 4 + 28 + 2 + 20, `front ${cw} ${w} ${d}: ${front}`);
      assert.ok(rear >= 4 + 28 + 4 + 38 + 4 + 28 + 2, `rear ${cw} ${w} ${d}: ${rear}`);
      const X = { road: { l: 0, r: cw }, bx: { x, w }, d };
      assert.equal(I.pair(X, "front").dr[1], "front", `${cw} ${w} ${d}`);
    }
  });
  test("the coach faces the way that leaves room behind it", () => {
    const c = { l: 0, r: 500 };
    assert.equal(I.faceOf(c, { x: 3, w: 176 }, 1, 68), -1);
    assert.equal(I.faceOf(c, { x: 321, w: 176 }, -1, 68), 1);
    assert.equal(I.faceOf(c, { x: 162, w: 176 }, 1, 68), 1);
    assert.equal(I.faceOf(c, { x: 162, w: 176 }, -1, 68), -1);
  });
});

describe("the sprites", () => {
  test("every frame the coach and the people are set to exists", () => {
    const n = (k) => I.ART[k].frames.length;
    assert.deepEqual(["cart", "load", "crew", "team", "bucket", "tail"].map(n), [2, 5, 11, 6, 2, 3]);
    for (const k of ["mm", "mmLit", "driver", "man", "woman", "kid", "kid2"]) assert.equal(n(k), 10, k);
  });
});
