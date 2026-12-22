// Schwörmontag (Ulm): one day, the second-to-last Monday of July, every
// phase; the story's choices by time and weather, the things on the river,
// the walker's room beside a scene and the places inside a scene.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "schwoermontag-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const ctx = (c, x = {}) => ({ part: "day", dayIndex: 0, family: "clear", band: "mild", phase: CELLS[c][0], rising: CELLS[c][1], ...x });
// The sizes the sprites are painted at, without a canvas.
const sizes = () => Object.fromEntries(Object.entries(I.ART).map(([k, d]) => [k, { w: (d.frames[0][0].length + (d.ring === false ? 0 : 2)) * 2, h: (d.frames[0].length + (d.ring === false ? 0 : 2)) * 2 }]));
const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];

describe("Schwörmontag on the calendar", () => {
  test("2027 to 2031: the second-to-last Monday of July, nothing the day before or after", () => {
    for (const [y, d] of [[2027, 19], [2028, 24], [2029, 23], [2030, 22], [2031, 21]]) {
      assert.deepEqual(beat(y, 7, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 7, d - 1), null);
      assert.equal(beat(y, 7, d + 1), null);
    }
  });
  test("the facts: Baden-Württemberg, Germany, since 0.3.3, one day, every phase", () => {
    assert.deepEqual(S.region, ["Baden-Württemberg"]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.equal(S.since, "0.3.3");
    assert.equal(S.parts.lead.days, 0);
    assert.equal(S.parts.after.days, 0);
    assert.equal(S.parts.day.phases, undefined);
  });
});

describe("the story", () => {
  const scenes = (x) => [0, 1, 2, 3, 4, 5].map((c) => I.plan(ctx(c, x)).scene);
  test("by the time of day: build, ready, square, nabada, ashore, dry", () => {
    assert.deepEqual(scenes({}), ["build", "ready", "square", "nabada", "ashore", "dry"]);
    for (const family of ["partly", "cloudy", "rain", "snow", "fog"]) assert.deepEqual(scenes({ family }), scenes({}), family);
  });
  test("a storm or wild weather: the rafts lie on the bank in the afternoon; in rain they go", () => {
    for (const family of FAMILIES) {
      const P = I.plan(ctx(3, { family })), wild = family === "storm" || family === "exceptional";
      assert.equal(P.moored, wild, family);
      assert.equal(P.scene, wild ? "wait" : "nabada", family);
    }
    assert.equal(I.plan(ctx(3, { family: "rain" })).drip, true);
    assert.equal(I.plan(ctx(3)).drip, false);
  });
  test("heat puts more swimmers between the same craft", () => {
    for (const w of [390, 1280]) {
      const mild = I.fleet(w, false), hot = I.fleet(w, true);
      const n = (l) => l.filter((k) => k === "swimmer").length;
      assert.ok(n(hot) > n(mild), `${w}`);
      assert.deepEqual(hot.filter((k) => k !== "swimmer"), mild.filter((k) => k !== "swimmer"));
      for (const k of I.KINDS) if (w > 1000) assert.ok(mild.includes(k), k);
    }
    assert.equal(I.plan(ctx(3, { band: "hot" })).swim, true);
    assert.equal(I.plan(ctx(3)).swim, false);
  });
  test("a walker beside a scene stops short of it, with the scene left, middle or right, from either side", () => {
    const card = { l: 0, r: 400 };
    for (const x of [6, 140, 270]) for (const side of [1, -1]) {
      const box = { x, w: 124 }, s = I.beside(box, card, side);
      assert.ok(s, `${x} ${side}`);
      const lo = Math.min(s.from, s.to), hi = Math.max(s.from, s.to);
      assert.ok(hi <= box.x - 20 || lo >= box.x + box.w + 20, `${x} ${side}: ${lo}-${hi}`);
      assert.ok(lo >= card.l && hi <= card.r);
    }
    assert.equal(I.beside({ x: 40, w: 124 }, { l: 0, r: 200 }, 1), null);
  });
  test("inside a scene no figure stands in another or in a thing it does not hold", () => {
    const A = sizes();
    for (const scene of ["build", "ready", "square", "nabada", "ashore", "dry"]) {
      for (const o of [{}, { low: true, narrow: true }]) {
        const L = I.layout(A, scene, o), men = L.men.map((m) => [m.x, m.x + A[m.who].w]);
        assert.ok(men.length >= 2, scene);
        men.forEach(([a, b], i) => {
          if (i) assert.ok(a >= men[i - 1][1], `${scene}: figure ${i}`);
          const big = L.things.filter((t) => t.sp === "hull" || t.sp.startsWith("front"));
          for (const t of big) assert.ok(a >= t.x + A[t.sp].w || b <= t.x, `${scene}: figure ${i} in the ${t.sp}`);
          assert.ok(b <= L.w, `${scene}: figure ${i} outside`);
        });
      }
    }
  });
  test("the morning crowd looks up", () => {
    for (const m of I.layout(sizes(), "square").men) assert.equal(m.f, I.AF.up);
  });
  test("the river runs only with room for the highest thing it draws", () => {
    const A = sizes(), r = I.riverReach(A), top = A.barrel.h + 8;
    assert.ok(r >= top + A.note.h + 10, "the horn's notes: from 8 px under the box's top, rising 18");
    assert.ok(r >= top + 7, "the drips: from 10 px under the box's top, rising 17");
    assert.ok(r >= A.manA.h + 14 + 22, "the moored crews' umbrellas: 22 px over the bank's box");
  });
  test("the water card declares the splash over its top", () => {
    const A = sizes(), L = I.layout(A, "water");
    assert.ok(I.boxReach(A, L, "water", {}) >= 4);
  });
  test("the balcony is empty: the front holds only the house's own colours", () => {
    for (const tall of [true, false]) for (const row of I.front(tall)) assert.match(row, /^[VFKDIXy.]+$/, row);
  });
  test("every posed frame exists in the adult sheet", () => {
    for (const [k, f] of Object.entries(I.AF)) assert.ok(f + (k === "carry" ? 1 : 0) < I.ADULT.length, k);
  });
});
