// Lambertusfest: 17 September, dusk and night only; the scene of each phase
// and weather, the three sizes of the group (nobody's box on another's at any
// step), the lanterns and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("lambertusfest-de");
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "dusk", rising: false, dark: false, ...extra });

describe("Lambertusfest on the calendar", () => {
  test("2027 to 2031: 17 September and no day beside it", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 9, 16), null, `${y}`);
      assert.deepEqual(beat(y, 9, 17), ["lambertusfest-de", "day", 0], `${y}`);
      assert.equal(beat(y, 9, 18), null, `${y}`);
    }
  });
  test("the facts: dusk and night only, no lead-up or afterglow, a regional German show", () => {
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["North Rhine-Westphalia"]);
    assert.deepEqual(S.aka, ["Lambertussingen", "Käskenspiel"]);
  });
});

describe("the scenes", () => {
  test("dusk, the evening, and the small hours without children", () => {
    assert.equal(I.sceneOf(ctx()), "dusk");
    assert.equal(I.sceneOf(ctx({ phase: "night" })), "evening");
    assert.equal(I.sceneOf(ctx({ phase: "night", rising: true })), "small");
    for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.sceneOf(ctx({ phase })), null, phase);
    const s = I.plan(ctx({ phase: "night", rising: true }));
    // the small hours come before the date's dusk: no lanterns are up yet
    assert.deepEqual([s.kids, s.farmer, s.lit], [false, true, 0]);
  });
  test("four lanterns at dusk until the date has seen the last two hung; six in the evening", () => {
    assert.equal(I.plan(ctx()).lit, 4);
    assert.equal(I.plan(ctx(), { hung: true }).lit, 6);
    assert.equal(I.plan(ctx({ phase: "night" })).lit, 6);
    assert.equal(I.plan(ctx()).farmer, false);
    assert.equal(I.plan(ctx({ phase: "night" })).farmer, true);
  });
  test("the weather changes the scene and never cancels it", () => {
    const at = (family, extra) => I.plan(ctx({ family, ...extra }));
    assert.equal(at("rain").hoods, true);
    assert.equal(at("storm").hoods, true);
    assert.ok(at("storm").stepMs < at("clear").stepMs && at("storm").stepPx < at("clear").stepPx);
    assert.ok(at("fog").halo > at("clear").halo);
    assert.equal(at("snow").snow, true);
    assert.equal(at("clear", { band: "freezing" }).scarves, true);
    assert.ok(at("clear", { band: "hot" }).stepMs > at("clear").stepMs);
    // in wind the ring holds tighter: smaller and lower steps
    const windy = at("partly", { condition: "windy" });
    assert.ok(windy.stepPx < at("clear").stepPx && windy.hop < at("clear").hop, "windy");
    assert.ok(at("storm").hop < at("clear").hop, "storm");
    // drawn: the ring leans in, harder in a storm; the lanterns sway at the wind's own level
    assert.equal(at("clear").lean, 0);
    assert.ok(windy.lean > 0 && at("storm").lean > windy.lean, "lean");
    assert.deepEqual([at("clear").sway, windy.sway, at("storm").sway], [0, 2, 3]);
    assert.equal(at("storm").caps, true);
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(at(family).kids, true, family);
  });
});

describe("the group's places", () => {
  test("three sizes; at every step no child's box overlaps a neighbour's, the farmer's lane or the pyramid", () => {
    assert.deepEqual(I.TIERS, [3, 2, 1]);
    for (const n of I.TIERS) {
      const L = I.layout(n);
      assert.equal(L.kids.length, 2 * n);
      for (const step of [-4, 0, 4]) {
        const boxes = L.kids.map((k) => [k.x + step, k.x + step + I.KW]).sort((a, b) => a[0] - b[0]);
        for (let i = 1; i < boxes.length; i++) assert.ok(boxes[i][0] >= boxes[i - 1][1], `${n}: ${step}`);
        assert.ok(boxes[0][0] >= 0 && boxes[boxes.length - 1][1] <= L.W, `${n}: inside the box`);
        for (const lane of [-1, 1]) {
          const f = [L.farmerX(lane), L.farmerX(lane) + I.FW];
          for (const [a, b] of [...boxes, [L.C - I.PW / 2, L.C + I.PW / 2]]) assert.ok(b <= f[0] || a >= f[1], `${n}: farmer in lane ${lane}, step ${step}`);
        }
        for (const [a, b] of boxes) assert.ok(b <= L.C - I.PW / 2 || a >= L.C + I.PW / 2, `${n}: beside the pyramid`);
      }
    }
  });
});

describe("which card", () => {
  const c = (width) => ({ el: {}, width, top: 300, left: 0, room: 200 });
  test("three a side on a wide card, two on a middle one, one on a narrow one, none under that", () => {
    for (const [width, n] of [[320, 3], [260, 2], [205, 1]]) assert.equal(I.cardFor([c(width)], 800).n, n, `${width}`);
    assert.equal(I.cardFor([c(180)], 800), null);
    assert.equal(I.cardFor([{ ...c(320), room: 66 }], 800).h, I.LOW, "little room: the low pyramid");
  });
});

describe("the sprites", () => {
  const size = (f) => [f[0].length, f.length];
  test("every frame of a sprite has one size, and the figures' frames exist", () => {
    for (const [name, a] of Object.entries(S.art)) for (const f of a.frames) assert.deepEqual(size(f), size(a.frames[0]), name);
    assert.ok(Math.max(...Object.values(I.CHILD_FR)) < I.CHILD.length);
    assert.ok(Math.max(...Object.values(I.F_FR)) < I.FARMER.length);
    assert.ok(I.RUNNER.length >= 7);
  });
  test("one basket: the farmer's frames for while it stands on the ground have none on his back", () => {
    const wicker = (f) => f.some((r) => r.includes("l"));
    assert.ok(wicker(I.FARMER[I.F_FR.reach]) && wicker(I.FARMER[I.F_FR.stand]), "on his back");
    for (const k of ["bare", "reachBare"]) assert.ok(!wicker(I.FARMER[I.F_FR[k]]), k);
  });
  test("a child is shorter than either pyramid", () => {
    assert.ok(I.CHILD[0].length < I.PYRAMID_S.length && I.PYRAMID_S.length < I.PYRAMID.length);
  });
});
