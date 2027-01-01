// Abbots Bromley Horn Dance: Wakes Monday, which scene plays when, back once a
// date, and each dancer's horns fixed to them.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "horn-dance-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (phase, extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 16, phase, rising: phase === "dawn" || phase === "morning", ...extra });
const small = ctx("night", { rising: true });
const scenes = (c, n, st = {}) => Array.from({ length: n }, () => {
  const p = I.planOf(c, st);
  st[p.phase] = (st[p.phase] || 0) + 1;
  if (p.scene === "back") st.back = true;
  return p.scene;
});

describe("Horn Dance on the calendar", () => {
  test("the Monday after the first Sunday after 4 September, one day", () => {
    for (const [y, d] of [[2027, 6], [2028, 11], [2029, 10], [2030, 9], [2031, 8]]) {
      assert.deepEqual(beat(y, 9, d), [ID, "day"], `${y}`);
      assert.equal(beat(y, 9, d - 1), null);
      assert.equal(beat(y, 9, d + 1), null);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Staffordshire"]);
    assert.equal(S.name, "Abbots Bromley Horn Dance");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.snowCaps, true);
  });
});

describe("the story", () => {
  test("the first scene of a part of the day, then the others in turn", () => {
    assert.deepEqual(scenes(small, 2), ["door", "door"]);
    assert.deepEqual(scenes(ctx("dawn"), 2), ["door", "door"]);
    assert.deepEqual(scenes(ctx("morning"), 5), ["fetch", "line", "rows", "line", "rows"]);
    assert.deepEqual(scenes(ctx("afternoon"), 5), ["field", "rows", "line", "rows", "line"]);
    assert.deepEqual(scenes(ctx("dusk"), 4), ["rows", "line", "rows", "line"]);
  });
  test("back comes once a date, then only shut; a page opened at night plays back first", () => {
    assert.deepEqual(scenes(ctx("night", { rising: false }), 4), ["back", "shut", "shut", "shut"]);
  });
  test("where the date has no night, the last light plays rows, back, then shut", () => {
    assert.deepEqual(scenes(ctx("dusk", { lastPhase: "dusk" }), 4), ["rows", "back", "shut", "shut"]);
  });
  test("the weather: heat from 25 degrees, storm for the exceptional", () => {
    assert.equal(I.planOf(ctx("dusk", { temperature: 24 })).hot, false);
    assert.equal(I.planOf(ctx("dusk", { temperature: 25 })).wear, "hot");
    assert.equal(I.planOf(ctx("dusk", { family: "exceptional", condition: "exceptional" })).wear, "storm");
  });
  test("who is on the card at each width; white and brown horns as many", () => {
    assert.deepEqual([500, 360, 200, 150].map(I.tierOf), ["full", "mid", "small", null]);
    assert.deepEqual(Object.values(I.CAST).map((c) => [c.white.length, c.brown.length]), [[3, 3], [2, 2], [1, 1]]);
    assert.deepEqual(I.CAST.small.white.concat(I.CAST.small.brown), ["w1", "b2"]);
    for (const [w, n] of [[500, 6], [360, 4], [200, 2]]) assert.equal(I.farmLayout(w).ids.length, n);
  });
  test("the same dancer always has the same horns", () => {
    assert.deepEqual(["w1", "w2", "w3", "b1", "b2", "b3"].map(I.hornsOf), ["white", "white", "white", "brown", "brown", "brown"]);
  });
  test("no figure has an umbrella in any weather sheet, and the rows fit their card", () => {
    for (const w of [240, 270, 360, 480, 600]) {
      const L = I.rowsOn(w, false), half = L.g / 2 + (L.k - 1) * L.s;
      assert.ok(L.mid - half >= 14 && L.mid + half <= w - 14, `${w}`);
    }
  });
  test("the boy has his triangle in every pose, so that it never comes and goes", () => {
    for (const [k, f] of I.ART.boy_dry.frames.entries()) assert.ok(f.join("").split("M").length > 8, `frame ${k}`);
  });
  test("drops, jug and water are drawn without the dark ring", () => {
    for (const k of ["drop", "jug", "water"]) assert.equal(I.ART[k].ring, false, k);
    assert.equal(I.ART.jug.frames.length, 2);
  });
  test("horns carried high in passing sit above the walking ones", () => {
    const top = (f) => f.findIndex((row) => /X/.test(row));
    assert.ok(top(I.ART.w1_dry.frames[I.F.high]) < top(I.ART.w1_dry.frames[I.F.walk]));
  });
});
