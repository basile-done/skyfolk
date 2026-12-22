// Pioneer Day: its one day on the calendar, the scene of each time of day,
// what the date has seen, the weather and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pioneer-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (phase, o = {}) => ({ part: "day", phase, family: "clear", band: "mild", rising: null, ...o });
const small = ctx("night", { rising: true });

describe("Pioneer Day on the calendar", () => {
  test("24 July 2027–2031, one day: nothing on the 23rd or the 25th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 7, 24), [ID, "day"], `${y}`);
      assert.equal(beat(y, 7, 23), null, `${y}`);
      assert.equal(beat(y, 7, 25), null, `${y}`);
    }
  });
  test("calendar facts: usa, Utah, snow caps", () => {
    assert.deepEqual([...S.cultures], ["usa"]);
    assert.deepEqual([...S.region], ["Utah"]);
    assert.equal(S.name, "Pioneer Day");
    assert.equal(S.snowCaps, true);
  });
});

describe("the story", () => {
  test("a scene for each of the six times of day", () => {
    assert.deepEqual([small, ctx("dawn"), ctx("morning"), ctx("afternoon"), ctx("dusk"), ctx("night")].map((c) => I.plan(c).scene), I.SCENES);
  });
  test("no child before dawn, the float bare; dressed with the child at dawn", () => {
    assert.deepEqual([I.plan(small).child, I.plan(small).dressed], [false, false]);
    assert.deepEqual([I.plan(ctx("dawn")).child, I.plan(ctx("dawn")).dressed], [true, true]);
  });
  test("what the date has seen: the arrival is not repeated, and at dawn only the child still comes", () => {
    assert.equal(I.plan(small).arrived, false);
    assert.equal(I.plan(small, { atFloat: true }).arrived, true);
    const d = I.plan(ctx("dawn"), { atFloat: true });
    assert.deepEqual([d.arrived, d.childComes, d.child], [true, true, false]);
    assert.deepEqual([I.plan(ctx("dawn"), { atFloat: true, childAtFloat: true }).childComes, I.plan(ctx("dawn"), { atFloat: true, childAtFloat: true }).child], [false, true]);
    assert.equal(I.plan(ctx("night"), { atSupper: true }).arrived, true);
    assert.equal(I.plan(ctx("dusk"), { atFloat: true }).arrived, false, "the float is not the table");
  });
  test("fireworks: two at dusk, four in the evening, half in rain, none in wild weather, none by day or before dawn", () => {
    assert.equal(I.plan(ctx("dusk")).blooms, 2);
    assert.equal(I.plan(ctx("night")).blooms, 4);
    assert.equal(I.plan(ctx("night", { family: "rain" })).blooms, 2);
    for (const family of ["storm", "exceptional"]) assert.equal(I.plan(ctx("night", { family })).blooms, 0, family);
    for (const c of [small, ctx("dawn"), ctx("morning"), ctx("afternoon")]) assert.equal(I.plan(c).blooms, 0);
  });
  test("a bloom is kept off a figure's rect", () => {
    const q = { l: 100, r: 200, t: 200, b: 260 };
    assert.equal(I.bloomClear(150, 190, q), false);
    assert.equal(I.bloomClear(150, 120, q), true);
    assert.equal(I.bloomClear(300, 230, q), true);
  });
  test("the place a bloom opens is clear of every figure's rect, or there is none", () => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const K = { y: 100, floor: 900 }, left = { l: 0, r: 640, t: 0, b: 400 };
    let found = 0;
    for (let i = 0; i < 200; i++) {
      const at = I.bloomSpot(K, [left], 1280, 900, rnd);
      if (!at) continue;
      found++;
      assert.ok(I.bloomClear(at[0], at[1], left), `${at}`);
    }
    assert.ok(found > 100, `${found} found`);
    assert.equal(I.bloomSpot(K, [{ l: 0, r: 1280, t: 0, b: 900 }], 1280, 900, rnd), null, "the whole sky taken: none");
  });
  test("the handcart's place is on the side of the card with more room", () => {
    const card = { l: 0, r: 600 };
    assert.equal(I.slotSide(card, 20, 200), "R");
    assert.equal(I.slotSide(card, 390, 200), "L");
    assert.equal(I.slotSide(card, 150, 200), "R");
  });
  test("the procession keeps neighbours apart at one speed", () => {
    const ws = [I.CART_PX, 28, 28, 104], l = I.lags(ws, I.PARADE_SPEED);
    assert.equal(l[0], 0);
    for (let i = 1; i < ws.length; i++) assert.ok(((l[i] - l[i - 1]) / 1000) * I.PARADE_SPEED >= (ws[i - 1] + ws[i]) / 2 + 8, `pair ${i}`);
  });
});

describe("sprites", () => {
  test("every frame of a sprite has one size; walkers have the frames they pose", () => {
    for (const [k, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, k);
      for (const r of f) assert.equal(r.length, a.frames[0][0].length, k);
    }
    assert.equal(I.CART.length, 9);
    assert.equal(I.CART_EARLY.length, 9);
    for (const k of ["child", "drummer", "horn", "rider", "floatRig", "wagon"]) assert.equal(I.ART[k].frames.length, 7, k);
  });
  test("the early cart has a lantern and no child; the day's cart a child and no lantern", () => {
    const behind = (f) => f.some((r) => r.slice(0, 8).replace(/\./g, "") !== "");
    for (const f of I.CART_EARLY) { assert.equal(behind(f), false); assert.ok(f.some((r) => r.includes("YY"))); }
    for (const f of I.CART) { assert.equal(behind(f), true); assert.ok(!f.some((r) => r.includes("YY"))); }
  });
  test("overlays on the outlined grid, one glasses line per pair of eyes, a mouth for each head", () => {
    for (const k of ["cart", "cartEarly", "child", "drummer", "horn", "rider"]) {
      for (const o of ["Snow", "Shades"]) {
        const a = I.ART[k + o], b = I.ART[k];
        assert.equal(a.ring, false, k + o);
        assert.equal(a.frames.length, b.frames.length, k + o);
        assert.equal(a.frames[0].length, b.frames[0].length + 2, k + o);
        assert.equal(a.frames[0][0].length, b.frames[0][0].length + 2, k + o);
        assert.ok(a.frames.every((f) => f.join("").includes(o === "Snow" ? "n" : "k")), k + o);
      }
    }
    assert.equal(I.mouthsOf("cart").length, 3);
    assert.equal(I.mouthsOf("cartEarly").length, 2);
  });
  test("snow on every hat (the child's too), the bundle, the drum, the cover: the top of each such column", () => {
    for (const k of ["cart", "cartEarly", "child", "drummer", "horn", "rider", "lope", "floatRig", "floatSet", "wagon", "table"]) {
      const a = I.ART[k].frames, o = I.ART[k + "Snow"].frames;
      a.forEach((f, i) => {
        for (let x = 0; x < f[0].length; x++) {
          const y = f.findIndex((r) => r[x] !== ".");
          if (y >= 0 && "hW".includes(f[y][x])) assert.equal(o[i][y + 1][x + 1], "n", `${k} frame ${i}, column ${x}`);
        }
      });
    }
    // the bundle's top and the child's hat in the handcart group
    const f = I.CART[0], o = I.ART.cartSnow.frames[0], top = (x) => f.findIndex((r) => r[x] !== ".");
    assert.equal(f[top(20)][20], "W");
    assert.equal(o[top(20) + 1][21], "n", "the bundle");
    assert.equal(f[top(I.CART_AT.child + 3)][I.CART_AT.child + 3], "h");
    assert.equal(o[top(I.CART_AT.child + 3) + 1][I.CART_AT.child + 4], "n", "the child's hat");
  });
  test("a horse wears no glasses and does not sweat: only the rider's eyes", () => {
    for (const k of ["rider", "lope"]) for (const f of I.ART[k + "Shades"].frames) assert.equal(f.join("").split("k").length - 1, 3, k);
    assert.equal(I.mouthsOf("rider").length, 1);
    for (const k of ["wagon"]) assert.equal(I.ART[k + "Shades"], undefined, k);
  });
  test("in rain the child in the handcart group has an umbrella too", () => {
    assert.equal(I.HEADS.cart.length, 3);
    assert.ok(I.HEADS.cart.some(([x]) => x >= I.CART_AT.child && x < I.CART_AT.child + 8), "over the child");
    assert.equal(I.HEADS.cartEarly.length, 2);
  });
});
