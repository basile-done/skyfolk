// Sainte-Catherine: 25 November with the day before, the scene for every
// phase, the frost rule for the young tree, the weather's effect on the hat,
// and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const S = T.season("sainte-catherine-fr");
const I = S.internals;
// Resolved with this season alone: other holidays must not change this test.
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 11, phase: "morning", rising: true, ...extra });
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = { freezing: -4, cold: 5, cool: 12, mild: 20, warm: 27, hot: 34 };
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Sainte-Catherine on the calendar: 25 November, with the day before", () => {
  test("2027 to 2031: the day before on 24, the day on 25, nothing on 23 or 26", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.deepEqual(beat(y, 11, 24), ["sainte-catherine-fr", "lead", 0], `${y}`);
      assert.deepEqual(beat(y, 11, 25), ["sainte-catherine-fr", "day", 0], `${y}`);
      assert.equal(beat(y, 11, 23), null, `${y}`);
      assert.equal(beat(y, 11, 26), null, `${y}`);
    }
  });
  test("the facts: fixed(11, 25), one day ahead, no afterglow, France, nationwide, the other names", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
    assert.deepEqual(S.date.how, T.DATE.fixed(11, 25).how);
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.name, "Sainte-Catherine");
  });
  test("seasonal_preview picks each part", () => {
    for (const part of ["lead", "day"]) {
      const b = T.seasonFor(card({ seasonal_preview: `sainte-catherine-fr:${part}`, preview: { date: "2026-12-01" } }));
      assert.deepEqual([b.id, b.part], ["sainte-catherine-fr", part]);
    }
  });
});

describe("the story", () => {
  test("a scene for every phase on both days, the small hours included", () => {
    const of = (part) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ part, phase, rising })));
    assert.deepEqual(of("lead"), ["rest", "setout", "make", "make", "finish", "finish"]);
    assert.deepEqual(of("day"), ["wait", "early", "crown", "plant", "evening", "evening"]);
    for (const k of [...of("lead"), ...of("day")]) assert.ok(I.SCENES.includes(k), k);
  });
  test("morning: the hat is set on her head on one pass, she walks in it on the next", () => {
    assert.deepEqual([0, 1, 2, 3].map((n) => I.plan(ctx(), n).crowning), [true, false, true, false]);
  });
  test("the day before: the hat grows on the table, friends round it by day, a cat by it in the small hours", () => {
    const at = (phase, rising, step) => I.plan(ctx({ part: "lead", phase, rising }), step).table;
    assert.deepEqual([0, 1, 2].map((n) => at("morning", true, n).stage), [1, 2, 3]);
    assert.equal(at("dawn", true, 0).stage, 0);
    assert.equal(at("night", false, 1).stage, 4);
    assert.equal(at("night", true, 0).cat, true);
    assert.equal(at("night", true, 0).friends, false);
    assert.equal(at("afternoon", false, 0).friends, true);
    assert.equal(I.plan(ctx()).table, null);
  });
  test("the tree: planted on a mild grey afternoon, standing in the ground at dusk and night", () => {
    const p = I.plan(ctx({ family: "cloudy", condition: "cloudy", phase: "afternoon", rising: false }));
    assert.deepEqual([p.planting, p.bed], [true, 0]);
    for (const phase of ["dusk", "night"]) {
      const q = I.plan(ctx({ phase, rising: false }));
      assert.deepEqual([q.planted, q.bed, q.porch.sapling], [true, 2, false], phase);
    }
  });
  test("frost or snow: no planting in any phase; the tree waits by the door, the spade against the wall", () => {
    const cold = [
      ["snow", { family: "snow", condition: "snowy", band: "cold", temperature: 1 }],
      ["sleet", { family: "rain", condition: "snowy-rainy", band: "cold", temperature: 2 }],
      ["a freeze without snow", { family: "clear", condition: "sunny", band: "freezing", temperature: -4 }],
      ["the freezing band by feel only", { band: "freezing", temperature: 2 }],
      ["0 degrees", { band: "cold", temperature: 0 }],
    ];
    for (const [name, wx] of cold) {
      assert.equal(I.frostOf(ctx(wx)), true, name);
      for (const [phase, rising] of CELLS) {
        const p = I.plan(ctx({ ...wx, phase, rising }));
        assert.deepEqual([p.planting, p.planted, p.bed, p.porch.sapling, p.porch.spade], [false, false, null, true, true], `${name} ${phase}`);
      }
    }
    assert.equal(I.frostOf(ctx({ temperature: null })), false);
    assert.equal(I.frostOf(ctx({ band: "cold", temperature: 1 })), false);
  });
  test("rain: the planting goes ahead and the hat has its umbrella; wind and storms: both hands on the hat", () => {
    const rain = I.plan(ctx({ family: "rain", condition: "rainy", phase: "afternoon", rising: false }));
    assert.deepEqual([rain.planting, rain.brolly, rain.hands], [true, true, false]);
    for (const wx of [{ family: "partly", condition: "windy" }, { family: "storm", condition: "lightning-rainy" }]) {
      const p = I.plan(ctx(wx));
      assert.deepEqual([p.hands, p.brolly], [true, false], wx.condition);
    }
    const calm = I.plan(ctx());
    assert.deepEqual([calm.hands, calm.brolly], [false, false]);
  });
  test("every family, band, phase and pass gives a known scene", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const [band, temperature] of Object.entries(BANDS))
      for (const [phase, rising] of CELLS) for (const part of ["lead", "day"]) for (const n of [0, 1]) {
        const p = I.plan(ctx({ family, condition, band, temperature, phase, rising, part }), n);
        assert.ok(I.SCENES.includes(p.scene), p.scene);
        assert.equal(p.planting && p.frost, false);
      }
  });
});

describe("sprite data", () => {
  const size = (frames) => [frames[0][0].length, frames[0].length];
  test("every frame of a sprite the same size, in palette colours only", () => {
    for (const [name, d] of Object.entries(I.ART)) {
      const [w, h] = size(d.frames);
      for (const f of d.frames) {
        assert.equal(f.length, h, name);
        for (const r of f) { assert.equal(r.length, w, name); for (const ch of r) assert.ok(ch === "." || ch in I.SC_PAL, `${name}: ${ch}`); }
      }
    }
  });
  test("the hat is yellow and green and as tall as the rest of her", () => {
    const art = I.HAT.join("");
    assert.ok((art.match(/Y/g) || []).length > 60 && (art.match(/G/g) || []).length > 30);
    assert.deepEqual(size([I.HAT]), [22, 23]);
    assert.equal(I.HAT_STAGES.length, 5);
    assert.deepEqual(I.HAT_STAGES[4], I.HAT);
  });
  test("her sheets: a frame per pose, the same poses with and without the hat and the umbrella", () => {
    for (const k of ["wearerBare", "wearerHat", "wearerWind", "rainBare", "rainHat"]) assert.equal(I.ART[k].frames.length, I.WEARER_POSES.length, k);
    assert.deepEqual(size(I.ART.wearerHat.frames), [22, 33]);
    assert.deepEqual(size(I.ART.rainHat.frames), [22, 40]);
  });
  test("the friends' sheets and where their front hand is", () => {
    for (const k of ["friendA", "gardener", "friendC"]) {
      assert.equal(I.ART[k].frames.length, I.FRIEND_POSES.length, k);
      assert.deepEqual(size(I.ART[k].frames), [14, 19], k);
    }
    assert.equal(I.FRIEND_HAND.length, I.FRIEND_POSES.length);
  });
  test("the roots are wrapped before planting, bare stem after", () => {
    assert.ok(I.SAPLING[0].join("").includes("T") && I.SAPLING[0].join("").includes("n"));
    assert.ok(!I.TREE[0].join("").includes("T"));
  });
});
