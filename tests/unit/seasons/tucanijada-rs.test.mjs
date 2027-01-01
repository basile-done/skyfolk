// Tucanijada: the window on the calendar (Orthodox Easter Sunday and the day
// before), which scene plays when and in which order, the looks of the
// weather, and the sprite rules (every face has eyes and a mouth, one arm
// length, no umbrella).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "tucanijada-rs";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.part]; };
const ctx = (part, phase, o = {}) => ({ part, phase, rising: false, lastPhase: "night", family: "clear", band: "mild", temperature: 16, ...o });
const EASTER = { 2027: [5, 2], 2028: [4, 16], 2029: [4, 8], 2030: [4, 28], 2031: [4, 13] };

describe("tucanijada-rs", () => {
  test("the Saturday before and Orthodox Easter Sunday, 2027 to 2031; nothing around them", () => {
    for (const [y, [m, d]] of Object.entries(EASTER)) {
      assert.equal(beat(+y, m, d - 2), null, `${y} Friday`);
      assert.deepEqual(beat(+y, m, d - 1), ["lead"], `${y} Saturday`);
      assert.deepEqual(beat(+y, m, d), ["day"], `${y} Sunday`);
      assert.equal(beat(+y, m, d + 1), null, `${y} Monday`);
    }
    assert.equal(S.name, "Tucanijada");
    assert.equal(S.version, 2);
    assert.deepEqual(S.region, ["Banat"]);
    assert.deepEqual(S.cultures, ["serbia"]);
  });
  test("each part and time of day has its scenes, in turn or first and then", () => {
    const small = { rising: true };
    const got = (part, phase, o, n = 4) => Array.from({ length: n }, (_, i) => I.planOf(ctx(part, phase, o), i)).join(" ");
    assert.equal(got("lead", "night", small, 2), "nest nest");
    assert.equal(got("lead", "dawn", {}, 1), "find");
    assert.equal(got("lead", "morning", {}, 1), "dye");
    assert.equal(got("lead", "afternoon"), "choose forehead choose forehead");
    assert.equal(got("lead", "dusk", {}, 2), "bed bed");
    assert.equal(got("lead", "night"), "guard asleep asleep asleep");
    assert.equal(got("day", "night", small, 1), "cap");
    assert.equal(got("day", "dawn", {}, 1), "road");
    assert.equal(got("day", "morning"), "check children check children");
    assert.equal(got("day", "afternoon"), "tap final half tap");
    assert.equal(got("day", "dusk", {}, 2), "home home");
    assert.equal(got("day", "night"), "cup cup cup cup");
    const last = { lastPhase: "dusk" };
    assert.equal(got("lead", "dusk", last), "bed guard asleep asleep");
    assert.equal(got("day", "dusk", last), "home cup cup cup");
  });
  test("the weather's looks: hoods in the wet, heat from 25 degrees", () => {
    assert.equal(I.lookOf(ctx("day", "afternoon", { family: "rain" })).wet, true);
    assert.equal(I.lookOf(ctx("day", "afternoon", { family: "snow" })).snow, true);
    assert.equal(I.lookOf(ctx("day", "afternoon", { temperature: 25 })).hot, true);
    assert.equal(I.lookOf(ctx("day", "afternoon", { temperature: 24 })).hot, false);
    assert.equal(I.lookOf(ctx("day", "afternoon", { band: "freezing", temperature: -3 })).frost, true);
  });
  test("every figure in every weather has two eyes and a mouth; the sprites are the same size", () => {
    for (const k of Object.keys(I.CAST)) {
      for (const look of [{}, { wet: true, snow: true }, { frost: true }, { hot: true }]) {
        const rows = I.figure(k, {}, look), all = rows.join("");
        assert.ok([...all].filter((c) => c === "K").length >= 2, `${k}: eyes`);
        assert.ok(all.includes("m"), `${k}: a mouth`);
        assert.equal(rows.length, 42);
        assert.equal(rows[0].length, 40);
      }
    }
    assert.equal(I.henRows({ flat: true }).length, 22);
  });
  test("the faces: two blue rims, hands over both eyes, a hood on a bare head in the wet", () => {
    const count = (rows, ch) => [...rows.join("")].filter((c) => c === ch).length;
    assert.ok(count(I.figure("judge"), "U") >= 16, "two rims and a bridge");
    assert.ok(count(I.figure("boy", { cover: true }), "K") < count(I.figure("boy"), "K"), "the eyes are behind the hands");
    assert.notDeepEqual(I.figure("boy", { bare: true }, { wet: true }), I.figure("boy", { bare: true }), "a hood");
  });
  test("the hen draws a foot high on the way home and in snow, and stretches her neck upwards", () => {
    const step = { walk: 1, step: 1 };
    assert.notDeepEqual(I.henRows({ ...step, high: true }), I.henRows(step));
    assert.deepEqual(I.henRows(step, { snow: true }), I.henRows({ ...step, high: true }, { snow: true }));
    const top = (rows) => rows.findIndex((r) => r.includes("1"));
    assert.ok(top(I.henRows({ sit: true, stretch: true })) < top(I.henRows({ sit: true })));
  });
  test("a bowed head lies over his own arm; hands over the egg leave the face free", () => {
    const deep = { bare: true, lean: 6, hd: 9, crouch: 2 };
    const bowed = I.figure("farmer", { ...deep, bow: true, far: [1, 14], frontFar: true });
    assert.notDeepEqual(bowed, I.figure("farmer", { ...deep, far: [1, 14], frontFar: true }));
    const eyes = (rows) => [...rows.join("")].filter((c) => c === "K").length;
    assert.equal(eyes(I.figure("boy", { roof: 15 })), eyes(I.figure("boy")));
  });
});
