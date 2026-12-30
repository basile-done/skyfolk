// La Toussaint: the two days, which scene plays when, what stands at the wall,
// the stage on a card and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "toussaint-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 9, phase: "afternoon", rising: false, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("La Toussaint on the calendar", () => {
  test("2027 to 2031: 1 and 2 November, nothing before or after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 10, 31), null);
      assert.deepEqual(beat(y, 11, 1), [ID, "day", 0]);
      assert.deepEqual(beat(y, 11, 2), [ID, "day", 1]);
      assert.equal(beat(y, 11, 3), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.version, S.region[0] || S.region], ["La Toussaint", "0.3.4", 2, "nationwide"]);
  });
});

describe("the story", () => {
  test("the scenario's table", () => {
    const row = (dayIndex) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ dayIndex, phase, rising })));
    assert.deepEqual(row(0), ["still", "still", "bring", "set", "light", "stand"]);
    assert.deepEqual(row(1), ["still", "still", "water", "water", "light", "stand"]);
  });
  test("flowers: none until set on the 1st, four from dusk; the second set adds the white one", () => {
    const p = (o, st) => I.plan(ctx(o), st);
    assert.deepEqual(p({ phase: "morning" }).pots, []);
    assert.deepEqual(p({}).pots, []);
    assert.deepEqual(p({}, { gold: true, pink: true }).pots, ["gold", "pink"]);
    assert.deepEqual(p({ phase: "dusk" }).pots, ["gold", "pink", "white", "rust"]);
    assert.deepEqual(p({ dayIndex: 1, phase: "night", rising: true }).pots.length, 4);
  });
  test("the candle: none until lit, burns from the night, burned down by day on the 2nd", () => {
    const c = (o, st) => I.plan(ctx(o), st).candle;
    assert.equal(c({}), "none");
    assert.equal(c({ phase: "dusk" }), "none");
    assert.equal(c({ phase: "dusk" }, { lit: true }), "lit");
    assert.equal(c({ phase: "night" }), "lit");
    assert.equal(c({ phase: "night", rising: true }), "none");
    assert.equal(c({ dayIndex: 1, phase: "night", rising: true }), "lit");
    assert.equal(c({ dayIndex: 1, phase: "morning" }), "stub");
    assert.equal(c({ dayIndex: 1, phase: "dusk" }), "stub");
  });
  test("night: the wall dims round the light", () => {
    assert.equal(I.plan(ctx({ phase: "night" })).night, true);
    assert.equal(I.plan(ctx({ phase: "dusk" })).night, false);
  });
  test("weather: the variant of the clothes", () => {
    const v = (o) => I.plan(ctx(o)).variant;
    assert.equal(v({}), "");
    assert.equal(v({ family: "rain" }), "Rain");
    assert.equal(v({ family: "storm" }), "Rain");
    assert.equal(v({ family: "snow", band: "freezing" }), "SnowCold");
    assert.equal(v({ band: "freezing" }), "Cold");
    assert.equal(v({ band: "hot" }), "Hot");
    assert.equal(I.plan(ctx({ family: "fog" })).fog, true);
    assert.equal(I.plan(ctx({ condition: "windy" })).wind, true);
  });
  test("the stage: the pots and the candle left of the gate; narrower without the tree; none under 200 px", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 259, 260, 370, 600]) {
      const at = I.stageOn(w), xs = I.COLOURS.map((c) => at.pots[c]);
      assert.equal(at.narrow, w < 260);
      assert.equal(at.tree == null, w < 260);
      assert.ok(at.c < xs[0] && xs.every((x, i) => !i || x > xs[i - 1]), `${w}`);
      assert.ok(xs[3] + 14 <= at.gate + 6 && at.gate + at.gateW <= w, `${w}: ${xs[3]} ${at.gate}`);
    }
  });
});

describe("the pictures", () => {
  test("every frame is 35 x 31 and every pose is there in every dress", () => {
    for (const who of Object.keys(I.NAMES)) for (const v of I.VARIANTS) {
      const f = I.FRAMES[`${who}${v}`];
      assert.equal(f.length, I.NAMES[who].length);
      for (const r of f) assert.deepEqual([r.length, r[0].length], [31, 35]);
    }
  });
  test("no coat in the heat, dark coats and no umbrella in rain; a lid on the candle", () => {
    const has = (name, ch) => I.FRAMES[name].some((f) => f.some((r) => r.includes(ch)));
    assert.ok(has("gf", "1") && !has("gfHot", "1"));
    assert.ok(has("gfRain", "P") && !has("gfRain", "Y"), "a hood, no hat");
    assert.ok(I.glassRows("lit", true)[1].includes("x") && !I.glassRows("lit", false)[1].includes("x"));
    assert.ok(!I.glassRows("stub", false).join("").includes("y"), "no flame on a burned-down candle");
    // no higher than a knee: 8 art px at most, the lid counted
    for (const s of ["lit", "unlit", "stub"]) for (const lid of [false, true]) assert.ok(I.glassRows(s, lid).length <= 7 + (lid ? 1 : 0), `${s} ${lid}`);
  });
});
