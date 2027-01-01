// Mucenicii: 9 March alone; which scene plays in which part of the day and in
// which sequence; the weather's choices; the tray, the stage and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "mucenici-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 10, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Mucenicii on the calendar", () => {
  test("2027 to 2031: 9 March alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 3, 8), null);
      assert.deepEqual(beat(y, 3, 9), [ID, "day", 0]);
      assert.equal(beat(y, 3, 10), null);
    }
  });
  test("the fields of the show", () => {
    assert.equal(S.name, "Mucenicii");
    assert.deepEqual(S.aka, ["Măcinicii", "Sfinții 40 de Mucenici", "Sfințișorii", "Moșii de Mărțișor"]);
    assert.deepEqual([S.since, S.cultures, S.region], ["0.3.7", ["romania"], ["nationwide"]]);
  });
});

describe("the story", () => {
  test("each part of the day's scenes, in order", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["dough"], ["dough"], ["fire", "beat"], ["beat", "plough", "bake"], ["table"], ["table", "embers"]]);
  });
  test("then keeps the last, in turn goes round", () => {
    const seq = (o, n) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), i));
    assert.deepEqual(seq({}, 3), ["fire", "beat", "beat"]);
    assert.deepEqual(seq({ phase: "afternoon", rising: false }, 6), ["beat", "plough", "bake", "beat", "plough", "bake"]);
    assert.deepEqual(seq({ phase: "night", rising: false }, 3), ["table", "embers", "embers"]);
  });
  test("what the sky answers", () => {
    const a = (o) => I.weatherOf(ctx(o)).answer;
    assert.equal(a({ temperature: 8 }), "warm");
    assert.equal(a({ temperature: 5 }), "nod");
    assert.equal(a({ temperature: 1, family: "cloudy" }), "cold");
    assert.equal(a({ temperature: -2 }), "frost");
    assert.equal(a({ family: "rain", temperature: 20 }), "hood");
    assert.equal(a({ family: "snow", temperature: -3 }), "hood");
  });
  test("rain has a roof, a storm only smoke, heat from 25 degrees", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.deepEqual([w({ family: "rain" }).roof, w({ family: "rain" }).fire], [true, "lit"]);
    assert.deepEqual([w({ family: "storm" }).roof, w({ family: "storm" }).fire], [false, "smoke"]);
    assert.deepEqual([w({ temperature: 24 }).hot, w({ temperature: 25 }).hot], [false, true]);
  });
  test("sticks in the morning and the afternoon only", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.walksWithSticks(ctx({ phase, rising }))), [false, false, true, true, false, false]);
  });
  test("the tray: two of the row lie already, up to five rows", () => {
    assert.deepEqual([0, 1, 4, 9].map(I.rowsStart), [2, 6, 18, 18]);
  });
  test("what each width holds", () => {
    assert.equal(I.formOf("beat", 160), "walk");
    assert.equal(I.formOf("beat", 220), "narrow");
    assert.equal(I.formOf("beat", 280), "yard");
    assert.equal(I.formOf("fire", 220), "walk");
    assert.equal(I.formOf("dough", 230), "walk");
    assert.equal(I.formOf("dough", 240), "indoors");
  });
  test("the fire is at the far end, two body widths of empty card from the beaters", () => {
    for (const w of [280, 340, 399, 400, 560, 900]) for (const storm of [false, true]) {
      const y = I.yardOn(w, storm);
      assert.ok(y.fire - y.kid >= 2 * 28 + 28, `${w}`);
      assert.equal(y.own, w >= 400);
    }
  });
});

describe("the sprites", () => {
  test("every pose of every figure has two eyes (or shut lids) and a mouth", () => {
    for (const [name, frames] of Object.entries(I.SHEETS)) frames.forEach((f, i) => {
      const all = f.join("");
      assert.ok((all.match(/d/g) || []).length >= 2, `${name} ${i}: mouth`);
      assert.ok(all.includes("k") && all.includes("s"), `${name} ${i}`);
    });
  });
  test("a tray frame for every count up to twenty, then baked, brushed and speckled", () => {
    assert.equal(I.TRAY.length, 24);
  });
  test("the fire is knee high: twigs and flame in the bottom seven rows", () => {
    for (const k of ["heap", "lit", "low"]) {
      const f = I.FIRE[I.FIRE_STATE[k]];
      assert.ok(!/[EFQq]/.test(f.slice(0, f.length - 7).join("")), k);
    }
  });
  test("two oxen: two colours, and feet a step apart in depth", () => {
    for (const f of I.ART.oxen.frames) {
      const all = f.join("");
      assert.ok(all.includes("y") && all.includes("Z"));
      for (const row of [f[19], f[23]]) assert.equal((row.match(/k+/g) || []).length, 4);
    }
  });
});
