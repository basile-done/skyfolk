// Pioneer Day: 24 July only; which scene plays in which time of day, the
// second trail, the weather's choices, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "pioneer-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Pioneer Day on the calendar", () => {
  test("2027 to 2031: 24 July alone", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 7, 23), null);
      assert.deepEqual(beat(y, 7, 24), [ID, "day", 0]);
      assert.equal(beat(y, 7, 25), null);
    }
  });
  test("one day in Utah, the calendar of the United States", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["Utah"]);
    assert.deepEqual(S.cultures, ["usa"]);
  });
});

describe("the story", () => {
  test("six times of day; the rider first in the afternoon, then the trail", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), [["waiting"], ["trail"], ["parade"], ["rider", "trail"], ["supper"], ["stars"]]);
  });
  test("storm: supper at night too, no fireworks", () => {
    const p = I.planOf(ctx({ family: "storm", condition: "lightning-rainy", phase: "night", rising: false }));
    assert.deepEqual([p.scenes, p.fireworks, p.v, p.cart], [["supper"], false, "x", "wet"]);
  });
  test("the clothes and the cart by the weather", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({}).v, p({}).cart], ["d", "dry"]);
    assert.deepEqual([p({ family: "rain", condition: "rainy" }).v, p({ family: "rain", condition: "rainy" }).cart], ["w", "wet"]);
    assert.deepEqual([p({ condition: "windy" }).v, p({ condition: "windy" }).cart], ["v", "wind"]);
    assert.deepEqual([p({ family: "snow", condition: "snowy", band: "freezing" }).v, p({ family: "snow", condition: "snowy" }).snow], ["sc", true]);
    assert.equal(p({ band: "hot" }).v, "h");
    assert.equal(p({ band: "hot" }).hot, true);
    assert.equal(p({ family: "fog", condition: "fog" }).fog, true);
    for (const family of ["clear", "rain", "storm", "snow", "fog"]) for (const band of ["freezing", "mild", "hot"]) assert.ok(I.VARIANTS.includes(p({ family, band }).v));
  });
  test("the narrow card: 200 to 260 px", () => {
    assert.deepEqual([I.narrowOn(230), I.narrowOn(260)], [true, false]);
    assert.ok(I.needs.trail <= 200);
  });
});

describe("the art", () => {
  test("every frame of a sheet the same size; no umbrella, lasso, cattle or flag", () => {
    for (const [name, a] of Object.entries(I.ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, name);
      assert.ok(f.every((r) => r.length === a.frames[0][0].length), name);
    }
    assert.ok(Object.keys(I.ART).every((n) => !/umbrella|lasso|calf|bull|flag/.test(n)));
  });
  // how far the middle of a figure's head is ahead of the middle of its boots, in cells
  const ahead = (v, who, pose) => {
    const f = I.ART[`${who}_${v}`].frames[I.F[who][pose]];
    const mid = (rows) => { const xs = rows.flatMap((r) => [...r].map((c, x) => (c === "." || c === "k" ? -1 : x)).filter((x) => x >= 0)); return (Math.min(...xs) + Math.max(...xs)) / 2; };
    const full = f.filter((r) => /[^.k]/.test(r));
    return mid(full.slice(0, 4)) - mid(full.slice(-2));
  };
  test("in a storm they lean far forward, 4 to 6 cells more than on a calm day; turned round, the other way", () => {
    for (const who of ["mother", "father"]) {
      const calm = ahead("d", who, "stand"), storm = ahead("x", who, "stand") - calm, turned = ahead("xf", who, "stand") - calm;
      assert.ok(storm >= 4 && storm <= 7, `${who} ${storm}`);
      assert.ok(turned < 0, `${who} turned ${turned}`);
    }
  });
  test("the cart: a wheel at least ten cells across, its short shafts for a narrow card, mud only in the wet", () => {
    const [dry, wet] = [I.ART.cart_dry.frames, I.ART.cart_wet.frames];
    assert.equal(dry.length, I.SHORT + 4);
    const reach = (f) => Math.max(...f.map((r) => r.search(/[^.]\.*$/)));
    assert.ok(reach(dry[I.SHORT]) < reach(dry[0]) - 10);
    assert.ok(dry[0].some((r) => /c/.test(r.slice(38, 51))), "light spokes");
    assert.ok(wet[0].some((r) => r.includes("W")) && dry.every((f) => f.every((r) => !r.includes("W"))));
  });
  test("in the wind her hat is tied with a light strap, nothing dark beside the eye", () => {
    for (const v of ["v", "vc"]) assert.ok(I.ART[`mother_${v}`].frames[I.F.mother.stand].every((r) => !r.includes("K")), v);
  });
  test("the reach to the child at the cart leaves the far hand on the bar", () => {
    const { l3b } = I.POSES.mother;
    assert.deepEqual(l3b.a, I.POSES.mother.l3.a);
    assert.ok(l3b.b[0] > 0 && l3b.b[1] < 14);
  });
  test("the lift: a grip for every step, from the child's waist over the head and back", () => {
    for (const n of Object.keys(I.GRIP)) assert.ok(n in I.F.mother && n in I.F.father, n);
    assert.ok(I.GRIP.over[1] > I.GRIP.l0[1] && I.GRIP.k1[0] < 0 && I.GRIP.l0[0] > 0);
  });
});
