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
  // a sprite's width in px: its art, one ringed pixel each side, at scale 2
  const px = (k) => (I.ART[k].frames[0][0].length + (I.ART[k].ring === false ? 0 : 2)) * 2;
  test("figures stand in the gaps or past the open end, never on the house, a lamp of the path, the pattern or each other", () => {
    const half = Math.max(px("parent"), px("kid"), px("neighbour")) / 2;
    for (const w of [I.WIDE, I.SMALL]) {
      const L = I.layout(w), Q = I.spots(w, I.BOXH), house = [L.hx - 2, L.hx - 2 + px("house")];
      const lamps = [...Q.path, ...Q.row].map((s) => [s.x, s.x + px("lamp")]), pattern = [L.pattern, L.pattern + px("rangoli")];
      const free = (x, [l, r]) => x + half <= l || x - half >= r;
      for (const x of [L.A, L.B, L.C, L.N]) {
        assert.ok(free(x, house) && free(x, pattern), `${w}: ${x} off the house and the pattern`);
        for (const l of lamps) assert.ok(free(x, l), `${w}: ${x} off the lamp at ${l}`);
      }
      assert.ok(L.N - L.C >= 2 * half && L.N - L.C <= 40, `${w}: the visitor beside the one who meets them`);
    }
  });
  test("every lamp stands on the sill, the step or the ground, within 70 px of the stand it is set from; on a narrow box the extra row is on the step", () => {
    for (const w of [I.WIDE, I.SMALL]) {
      const L = I.layout(w), Q = I.spots(w, I.BOXH), h = px("lamp"), sill = I.BOXH - 32, step = I.BOXH;
      for (const s of Q.row) assert.ok([sill, step].includes(s.y + h - 2) || s.y + h === step, `${w}: row lamp at ${s.y}`);
      for (const s of Q.path) {
        assert.ok(s.y + h >= step - 6 && s.y + h <= step, `${w}: the extra lamp at ${s.x},${s.y} stands on the step or the ground`);
        assert.ok(Math.abs(s.x + h / 2 - L.A) <= 70, `${w}: the extra lamp at ${s.x} is near A (${L.A})`);
      }
      const box = [L.hx + 62 + 2, L.hx + 62 + px("box") - 2];
      for (const s of [...Q.path, ...Q.row]) assert.ok(s.x + h - 2 <= box[0] || s.x + 2 >= box[1], `${w}: lamp at ${s.x} clear of the sweets box`);
      assert.ok(Q.basket.x >= L.A + px("parent") / 2 || Q.basket.x + px("basket") <= L.A - px("parent") / 2, `${w}: the basket is not under the figure at A`);
    }
    assert.ok(I.spots(I.SMALL, I.BOXH).path.every((s) => s.y > I.BOXH - 30), "nothing on the roof");
  });
  test("mirrored at the right end of a card, and no place past the open end without room", () => {
    const c = { left: 0, width: 400 };
    const left = I.places({ x: 2, w: I.WIDE, card: c }), right = I.places({ x: 138, w: I.WIDE, card: c });
    assert.deepEqual([left.o, right.o], [1, -1]);
    assert.ok(left.C > left.B && right.C < right.B);
    assert.equal(I.places({ x: 2, w: I.WIDE, card: { left: 0, width: 265 } }).C, null);
    assert.equal(I.places({ x: 2, w: I.WIDE, card: { left: 0, width: 300 } }).N, null, "no visitor without room beside C");
    assert.ok(I.places({ x: 2, w: I.WIDE, card: { left: 0, width: 340 } }).N > left.C);
  });
  test("every frame of a sheet the same size, every colour in its palette", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) { assert.equal(r.length, a.frames[0][0].length, k); for (const ch of r) if (ch !== "." && ch !== "o") assert.ok(a.pal[ch], `${k}: ${ch}`); }
    }
    assert.equal(I.FLAME.length, 2);
    assert.equal(I.PEOPLE.parent.length, 7);
    assert.equal(I.PEOPLE.kid.length, 7);
  });
  test("in the heat every figure wears dark glasses on every frame, the same size as its body", () => {
    for (const k of ["parent", "kid", "neighbour"]) {
      const g = I.ART[k + "Shades"].frames, b = I.ART[k].frames;
      assert.equal(g.length, b.length, k);
      g.forEach((f, i) => {
        assert.deepEqual([f.length, f[0].length], [b[i].length + 2, b[i][0].length + 2], `${k} ${i}`);
        assert.ok(f.some((r) => r.includes("k")), `${k} frame ${i}: no dark pixel`);
      });
    }
  });
});
