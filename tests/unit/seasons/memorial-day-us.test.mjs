// Memorial Day: the last Monday in May; which scene plays in which time of
// day, the flags and the record, the weather, the place on a card and the
// sprite rules (no umbrella, a face in every pose).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "memorial-day-us";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, noon: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Memorial Day on the calendar", () => {
  test("the research's dates, the last Monday in May, and nothing around them", () => {
    for (const [y, d] of [[2027, 31], [2028, 29], [2029, 28], [2030, 27], [2031, 26]]) {
      assert.deepEqual(beat(y, 5, d), [ID, "day", 0]);
      assert.equal(beat(y, 5, d - 1), null);
      assert.equal(beat(y, 5, d + 1) ?? null, null);
    }
  });
  test("one day, nationwide, also Decoration Day", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.aka, ["Decoration Day"]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
});

describe("the story", () => {
  test("the scene of each time of day", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising }))), ["bench", "half", "stones", ["top", "pause", "visit"], "lower", "bench"]);
    assert.equal(I.sceneOf(ctx({ phase: "afternoon", noon: true })), "top");
    assert.deepEqual([0, 1, 2].map((turn) => I.pickScene(ctx({ phase: "afternoon" }), { turn })), ["pause", "visit", "pause"]);
  });
  test("the flag goes by the part of the day", () => {
    assert.equal(I.flagAt(ctx({ phase: "night" }), "bench", {}), null);
    assert.equal(I.flagAt(ctx({ phase: "dawn" }), "half", {}), null);
    assert.equal(I.flagAt(ctx(), "stones", {}), "half");
    assert.equal(I.flagAt(ctx(), "top", {}), "half");
    assert.equal(I.flagAt(ctx(), "top", { raised: true }), "top");
    for (const k of ["pause", "visit", "lower"]) assert.equal(I.flagAt(ctx(), k, {}), "top");
  });
  test("the small flags: none before the morning, two then one more each time, all five after noon", () => {
    const p = (o, st = {}) => I.planted(ctx(o), st, 5);
    assert.equal(p({ phase: "night", rising: true }), 0);
    assert.equal(p({ phase: "dawn" }), 0);
    assert.deepEqual([p({}), p({}, { n: 3 }), p({}, { n: 4 }), p({}, { n: 5 })], [2, 3, 4, 5]);
    for (const phase of ["afternoon", "dusk"]) assert.equal(p({ phase, rising: false }), 5);
    assert.equal(p({ phase: "night", rising: false }), 5);
  });
  test("each visit's flower goes to a stone still without one, the second stone first", () => {
    assert.deepEqual([0, 1, 2, 3, 4, 5].map((v) => I.visitStone(5, v)), [1, 2, 3, 0, 4, 1]);
    assert.deepEqual([0, 1, 2].map((v) => I.visitStone(2, v)), [0, 1, 0]);
    assert.deepEqual([0, 1, 2].map((v) => I.visitStone(3, v)), [0, 1, 2]);
  });
  test("weather: rain coats and a limp flag, storm blows, wind straight, snow, cold, heat takes only the old man's jacket", () => {
    const w = (o) => I.weatherMd(ctx(o));
    assert.deepEqual([w({}).wear, w({}).flag, w({}).small], ["day", "wave", 0]);
    assert.deepEqual([w({ family: "rain", condition: "rainy" }).wear, w({ family: "rain", condition: "rainy" }).flag], ["rain", "limp"]);
    assert.deepEqual([w({ family: "storm", condition: "lightning-rainy" }).wear, w({ family: "storm", condition: "lightning-rainy" }).flag, w({ family: "storm", condition: "lightning-rainy" }).blow], ["rain", "storm", true]);
    assert.deepEqual([w({ condition: "windy" }).flag, w({ condition: "windy" }).small], ["straight", 1]);
    assert.equal(w({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(w({ band: "freezing" }).wear, "cold");
    const hot = w({ band: "hot", temperature: 29 });
    assert.deepEqual([hot.flag, I.wearOf("man", hot), I.wearOf("woman", hot), I.wearOf("boy", hot)], ["limp", "hot", "day", "day"]);
  });
  test("the place: five stones and a bench from 260 px, two stones below, three at the bottom of the screen; the pole at one end", () => {
    for (const [w, n, bench] of [[200, 2, false], [259, 2, false], [260, 5, true], [358, 5, true], [600, 5, true]]) {
      const L = I.stageMd(w);
      assert.deepEqual([L.stones.length, L.bench != null], [n, bench], `${w}`);
      assert.ok(L.stones.every((x, i) => (!i || x - L.stones[i - 1] >= 20) && x < L.pole - 10), `${w}: ${L.stones}`);
      assert.ok(L.pole + 62 <= w, `${w}: room for the boy under the flag`);
    }
    assert.equal(I.stageMd(150).stones.length, 3);
    assert.deepEqual([I.poleFor(600, 1280), I.poleFor(600, 390), I.poleFor(150, 390)], [250, 175, 140]);
    const Y = I.flagY(175);
    assert.ok(Y.top > Y.half && Y.half - 28 >= 50, "at half-staff the flag is clear of a person's head");
    assert.ok(Y.held - 28 > 0, "the flag never touches the ground");
  });
});

describe("the sprites", () => {
  test("no umbrella anywhere; eyes and a mouth on every head in every pose and coat", () => {
    for (const [name, sheet] of Object.entries(I.ART)) {
      assert.ok(!/umbrella/i.test(name), name);
      const who = name.split("_")[0];
      if (!I.POSES[who]) continue;
      sheet.frames.forEach((f, i) => {
        const all = f.join("");
        assert.ok(all.includes("k"), `${name} ${I.POSES[who][i][0]}: an eye`);
        assert.ok(/[mM]/.test(all), `${name} ${I.POSES[who][i][0]}: a mouth`);
      });
    }
  });
});

describe("the hands and the small things", () => {
  const near = (who, pose) => I.POSES[who][I.F[who][pose]][1].hands[1][1];
  const far = (who, pose) => I.POSES[who][I.F[who][pose]][1].hands[0][1];
  test("hand over hand: one hand high and the other low, level, and the other way round", () => {
    assert.ok(far("man", "ropeA") - near("man", "ropeA") >= 10);
    assert.ok(Math.abs(far("man", "ropeB") - near("man", "ropeB")) <= 4);
    assert.ok(far("man", "ropeC") - near("man", "ropeC") <= -10);
  });
  test("the lantern's light is one upright flame, no crossed lines", () => {
    const rows = I.ART.lantern.frames[0].slice(3, 7).map((r) => r.slice(1, 6));
    for (const r of rows) assert.ok(!/[^L]{2}/.test(r), r);
  });
});
