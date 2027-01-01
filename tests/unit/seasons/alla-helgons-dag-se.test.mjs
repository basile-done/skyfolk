// Alla helgons dag: the Saturday, which scene plays when, how the lights
// gather, the weather's clothes, the churchyard on a card and the pictures.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "alla-helgons-dag-se";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "cool", temperature: 6, phase: "afternoon", rising: false, ...o });

describe("on the calendar", () => {
  test("the Saturday from 31 October to 6 November, one day", () => {
    for (const [y, m, d] of [[2027, 11, 6], [2028, 11, 4], [2029, 11, 3], [2030, 11, 2], [2031, 11, 1], [2026, 10, 31]]) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      const n = T.DAY.num(y, m, d);
      assert.equal(T.resolveDate(n - 1, [S]), null);
      assert.equal(T.resolveDate(n + 1, [S]), null);
    }
  });
  test("its fields", () => {
    assert.deepEqual([S.name, S.since, S.version, [...S.aka], [...S.cultures], [].concat(S.region)], ["Alla helgons dag", "0.3.7", S.version, ["Allhelgona"], ["sweden"], ["nationwide"]]);
    assert.ok(!S.version || S.version === 1);
  });
});

describe("the story", () => {
  test("empty in the small hours, visits by day, glow and visit in turn at night", () => {
    const of = (phase, rising) => [...I.sceneOf(ctx({ phase, rising }))];
    assert.deepEqual(of("night", true), ["empty"]);
    for (const p of ["dawn", "morning", "afternoon", "dusk"]) assert.deepEqual(of(p, p < "e"), ["visit"]);
    assert.deepEqual(of("night", false), ["glow", "visit"]);
    const night = ctx({ phase: "night" });
    assert.deepEqual([0, 1, 2, 3].map((turn) => I.planOf(night, { turn }).scene), ["glow", "visit", "glow", "visit"]);
  });
  test("the visitors in order, one to a sequence", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((n) => I.planOf(ctx(), { n }).visitor), ["oldman", "couple", "father", "oldwoman", "oldman"]);
  });
  test("the lights gather by the part of the day and none goes out", () => {
    const count = (phase, rising, st, narrow) => I.planOf(ctx({ phase, rising }), st, narrow).lights.length;
    const parts = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
    assert.deepEqual(parts.map(([p, r]) => count(p, r)), [0, 0, 1, 3, 5, 7]);
    assert.deepEqual(parts.map(([p, r]) => count(p, r, {}, true)), [0, 0, 1, 2, 3, 4]);
    assert.equal(count("morning", true, { lights: ["0", "1", "2", "3"] }), 4);
    assert.equal(count("night", false, { lights: ["0", "1", "1t", "2", "3", "4", "5", "6", "7"] }), 9);
    assert.equal(I.freePlace(["0", "1", "1t"], 9), 2);
    assert.equal(I.freePlace([..."012345678"], 9), -1);
  });
  test("flowers lie at a stone from the afternoon on", () => {
    const f = (phase, rising) => I.planOf(ctx({ phase, rising })).flowers.length;
    assert.deepEqual([f("night", true), f("dawn", true), f("morning", true), f("afternoon"), f("dusk"), f("night", false)], [0, 0, 0, 1, 1, 1]);
  });
  test("weather and heat", () => {
    const v = (o) => I.planOf(ctx(o)).variant;
    assert.equal(v({}), "");
    assert.equal(v({ family: "rain", condition: "rainy" }), "Rain");
    assert.equal(v({ family: "storm", condition: "lightning-rainy" }), "Rain");
    assert.equal(v({ condition: "windy" }), "Wind");
    assert.equal(v({ family: "snow", band: "freezing", temperature: -3 }), "SnowCold");
    assert.equal(v({ temperature: 25 }), "Hot");
    assert.equal(v({ temperature: 24 }), "");
  });
  test("the churchyard: none under 200 px, two stones to 260, four from there; every light has a place on the card", () => {
    assert.equal(I.stageOn(199), null);
    for (const w of [200, 259, 260, 374, 700]) {
      const at = I.stageOn(w), cap = I.CAP[at.narrow ? 1 : 0];
      assert.equal(at.stones.length, w < 260 ? 2 : 4);
      assert.equal(at.places.length, cap);
      for (let i = 0; i < cap; i++) for (const key of [`${i}`, `${i}t`]) {
        const x = I.lightX(at, key);
        assert.ok(x > at.wall && x < w - 4, `${w} ${key} ${x}`);
      }
    }
  });
});

describe("the pictures", () => {
  test("every figure has every pose, on one grid", () => {
    for (const [name, frames] of Object.entries(I.FRAMES)) {
      assert.equal(frames.length, I.NAMES.length, name);
      assert.ok(frames.every((f) => f.length === 31 && f.every((r) => r.length === 31)), name);
    }
  });
  test("every pose of every figure has two eyes or one, and a mouth, or shows them turned", () => {
    for (const who of Object.keys(I.WHO)) for (const v of I.VARIANTS) I.FRAMES[`${who}${v}`].forEach((f, i) => {
      const all = f.join("");
      assert.ok(all.includes("K") && all.includes("q"), `${who}${v} ${I.NAMES[i]}`);
    });
  });
  test("the stones are plain: stone colours only", () => {
    for (let i = 0; i < 4; i++) assert.match(I.ART[`stone${i}`].frames[0].join(""), /^[.hij]+$/);
  });
  test("no figure is given an umbrella", () => {
    assert.ok(!Object.keys(I.ART).some((k) => /umbrella/i.test(k)));
  });
});
