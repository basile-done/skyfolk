// Diwali (United States): the main night only by the New Delhi date; one
// scene per time of day; what each time shows, never running backwards; the
// pattern's symmetry; the places of the figures; every weather.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "diwali-us";
const S = T.season(ID);
const I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, st, extra) => I.plan(ctx({ phase: CELLS[i][0], rising: CELLS[i][1], ...extra }), st);
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const SAMPLES = [[2027, 10, 29], [2028, 10, 17], [2029, 11, 5], [2030, 10, 26], [2031, 11, 14]];

describe("Diwali on the calendar", () => {
  test("2027 to 2031: the research's dates, one day each, nothing the day before or after", () => {
    for (const [y, m, d] of SAMPLES) {
      const n = T.DAY.num(y, m, d), on = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part]; };
      assert.deepEqual([on(-1), on(0), on(1)], [null, [ID, "day"], null], `${y}`);
    }
  });
  test("the facts", () => {
    assert.deepEqual(S.date.how, ["diwali", 0, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["usa"]);
    assert.equal(S.since, "0.3.4");
    assert.deepEqual(S.aka, ["Festival of Lights"]);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story by time of day", () => {
  test("one scene each, and every written scene is used", () => {
    assert.deepEqual(CELLS.map((_, i) => at(i).scene), ["quiet", "sweep", "box", "rangoli", "light", "sweets"]);
    assert.deepEqual(Object.keys(I.SCENES).sort(), [...I.SCENE_AT].sort());
  });
  test("a first visit: no pattern before the afternoon, no lamps before dusk, house lamps lit in the evening, the path dark", () => {
    assert.deepEqual(CELLS.map((_, i) => at(i).rings), [0, 0, 0, 0, 4, 4]);
    assert.deepEqual(CELLS.map((_, i) => at(i).set), [0, 0, 0, 0, 0, I.SILL]);
    assert.deepEqual(CELLS.map((_, i) => at(i).lit), [0, 0, 0, 0, 0, I.SILL]);
    assert.deepEqual(CELLS.map((_, i) => at(i).pathLit), [0, 0, 0, 0, 0, 0]);
    assert.deepEqual(CELLS.map((_, i) => at(i).basket), [true, true, true, true, true, false]);
  });
  test("what the date has seen is read at its own time and nothing goes back later", () => {
    assert.equal(at(3, { rings: 2 }).rings, 2);
    assert.deepEqual([at(4, { set: 3, lit: 1 }).set, at(4, { set: 3, lit: 1 }).lit], [3, 1]);
    assert.deepEqual([at(5, { path: 4, pathLit: 2 }).path, at(5, { path: 4, pathLit: 2 }).pathLit], [4, 2]);
    assert.equal(at(2, { box: true }).box, "closed");
    assert.equal(at(2).box, "open");
    assert.equal(at(5, { away: true }).box, "none");
  });
  test("no weather or band stops the day", () => {
    for (const [f, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (let i = 0; i < 6; i++) {
      const p = at(i, {}, { family: f, condition, band });
      assert.equal(p.scene, I.SCENE_AT[i]);
      assert.equal(p.awning, f === "rain" || f === "storm");
    }
    assert.equal(at(5, {}, { condition: "windy", family: "partly" }).lean, true);
  });
});

describe("the art and the places", () => {
  test("the floor pattern is the same turned left to right and top to bottom, at every step", () => {
    for (let k = 1; k <= I.RINGS; k++) {
      const rows = I.rangoli(k);
      assert.deepEqual(rows, [...rows].reverse(), `top to bottom, step ${k}`);
      for (const r of rows) assert.equal(r, [...r].reverse().join(""), `left to right, step ${k}`);
    }
  });
  test("each step of the pattern adds to the one before", () => {
    const n = [1, 2, 3, 4].map((k) => I.rangoli(k).join("").replace(/\./g, "").length);
    assert.ok(n[0] < n[1] && n[1] < n[2] && n[2] <= n[3], `${n}`);
  });
  test("figures stand in the gaps or past the open end, never on the house, a lamp of the path or the pattern", () => {
    for (const w of [I.WIDE, I.SMALL]) {
      const L = I.layout(w), house = [L.hx - 2, L.hx + 90], path = L.full ? [0, L.path[3] + 14] : null;
      for (const x of [L.A, L.B]) {
        assert.ok(x + 14 <= house[0] || x - 14 >= house[1], `${w}: ${x} off the house`);
        if (path) assert.ok(x - 14 >= path[1], `${w}: ${x} off the path lamps`);
      }
      assert.ok(L.B + 14 <= L.pattern && L.C - 14 >= L.pattern + 48, `${w}: off the pattern`);
    }
  });
  test("mirrored at the right end of a card, and no place past the open end without room", () => {
    const c = { left: 0, width: 400 };
    const left = I.places({ x: 2, w: I.WIDE, card: c }), right = I.places({ x: 138, w: I.WIDE, card: c });
    assert.deepEqual([left.o, right.o], [1, -1]);
    assert.ok(left.C > left.B && right.C < right.B);
    assert.equal(I.places({ x: 2, w: I.WIDE, card: { left: 0, width: 265 } }).C, null);
  });
  test("every frame of a sheet the same size, every colour in its palette", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) { assert.equal(r.length, a.frames[0][0].length, k); for (const ch of r) if (ch !== "." && ch !== "o") assert.ok(a.pal[ch], `${k}: ${ch}`); }
    }
    assert.equal(I.PEOPLE.parent.length, 7);
    assert.equal(I.PEOPLE.kid.length, 7);
  });
});
