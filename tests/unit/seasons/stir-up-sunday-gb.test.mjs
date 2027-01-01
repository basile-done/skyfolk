// Stir-up Sunday: the last Sunday before Advent; which sequence plays when;
// the spoon goes one way; hands stay within an arm's length; sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "stir-up-sunday-gb";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (o = {}) => ({ part: "day", family: "clear", condition: "sunny", band: "cool", temperature: 7, phase: "afternoon", rising: false, lastPhase: "night", ...o });
const WX = [{}, { snow: true }, { hot: true }, { cold: true }, { coat: true, rain: true }];
const SCENES = ["mouse", "mixture", "stir", "coin", "basin", "steam", "shelf", "wait"];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

describe("Stir-up Sunday on the calendar", () => {
  test("the Sunday from 20 to 26 November, 2027 to 2031, and nothing around it", () => {
    for (const [y, d] of [[2027, 21], [2028, 26], [2029, 25], [2030, 24], [2031, 23]]) {
      assert.deepEqual(beat(y, 11, d), [ID, "day"]);
      assert.equal(beat(y, 11, d - 1), null);
      assert.equal(beat(y, 11, d + 1), null);
    }
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
  });
});

describe("which sequence plays", () => {
  const run = (o, mode, n = 5) => Array.from({ length: n }, (_, k) => I.planOf(ctx(o), k, mode));
  test("each part of the day", () => {
    assert.deepEqual(run({ phase: "night", rising: true }, "wide", 2), ["mouse", "mouse"]);
    assert.deepEqual(run({ phase: "dawn", rising: true }, "wide", 2), ["mouse", "mouse"]);
    assert.deepEqual(run({ phase: "morning", rising: true }, "wide", 2), ["mixture", "mixture"]);
    assert.deepEqual(run({}, "wide"), ["stir", "coin", "basin", "coin", "basin"]);
    assert.deepEqual(run({ phase: "dusk" }, "wide", 3), ["steam", "steam", "steam"]);
    assert.deepEqual(run({ phase: "night" }, "wide", 3), ["shelf", "wait", "wait"]);
  });
  test("where no night comes, the last light plays steam, shelf, then wait", () => {
    assert.deepEqual(run({ phase: "dusk", lastPhase: "dusk" }, "wide", 4), ["steam", "shelf", "wait", "wait"]);
    assert.deepEqual(run({ phase: "dusk", lastPhase: "night" }, "wide", 2), ["steam", "steam"]);
  });
  test("narrower cards: from dusk on the wait in every sequence; no card: the walk", () => {
    assert.deepEqual(run({ phase: "dusk" }, "mid", 2), ["wait", "wait"]);
    assert.deepEqual(run({ phase: "night" }, "mid", 2), ["wait", "wait"]);
    assert.deepEqual(run({}, "mid", 3), ["stir", "coin", "basin"]);
    assert.equal(I.planOf(ctx(), 0, "walk"), "walk");
  });
  test("weather: hot from 25 degrees, not only the hot band", () => {
    assert.equal(I.suWeather(ctx({ temperature: 25, band: "warm" })).hot, true);
    assert.equal(I.suWeather(ctx({ temperature: 24 })).hot, false);
    assert.equal(I.suWeather(ctx({ family: "fog" })).lamp, true);
    assert.equal(I.suWeather(ctx()).lamp, false);
  });
});

describe("the pictures", () => {
  const each = (mode, fn, wx = {}, mem = {}) => {
    for (const scene of SCENES) {
      if (mode === "mid" && (scene === "steam" || scene === "shelf")) continue;
      for (let t = 0; t < I.secondsOf(scene, mode, wx); t += 0.125) fn(I.frameOf(scene, t, mode, wx, mem), scene, t);
    }
  };
  test("no hand is further from its shoulder than the arm is long", () => {
    const far = new Set();
    for (const mode of ["wide", "mid"]) for (const wx of WX) for (const mem of [{}, { coins: 1 }]) each(mode, (s, scene, t) => {
      for (const [n, p] of Object.entries(s.people)) {
        const a = I.shoulders(n, p);
        for (const [sh, h] of [[a.sl, p.l], [a.sr, p.r]]) if (dist(sh, h) > a.len + 1.5 && !(s.fade && s.fade[n] === 0)) far.add(`${mode} ${scene} ${t} ${n} ${dist(sh, h).toFixed(1)}`);
      }
    }, wx, mem);
    assert.deepEqual([...far].slice(0, 12), []);
  });
  test("the spoon goes round the same way for everyone (in the code: its angle only grows)", () => {
    const seen = {};
    for (let t = 0; t < 38; t += 0.125) {
      const s = I.frameOf("stir", t, "wide");
      if (!s.turner || s.wish) continue;
      const had = seen[s.turner];
      if (had != null) assert.ok(s.angle >= had - 1e-9, `${s.turner} at ${t}`);
      seen[s.turner] = s.angle;
    }
    assert.deepEqual(Object.keys(seen), ["father", "mother", "daughter", "son"]);
    for (const n of Object.keys(seen)) assert.ok(seen[n] >= -Math.PI / 2 + Math.PI * 2 - 0.01, `${n} went all the way round`);
  });
  test("the boy's turn: on the stool, the spoon still while he leans, round under her hands, then the wish", () => {
    const f = (t) => I.frameOf("stir", t, "wide");
    assert.ok(f(27).people.son.feet < I.FLOOR && f(27).people.son.lean <= -3);
    assert.deepEqual(f(24).spoon, f(27).spoon);
    const g = f(30), son = g.people.son, gm = g.people.grandmother;
    assert.ok(dist(son.l, gm.r) <= 2, "her hand over his");
    assert.deepEqual([f(35).people.son.eyes, f(35).cat.pose], ["t", "yawn"]);
  });
  test("the bowl stands still in the middle while they stir and drop the coin; the coin goes down into it", () => {
    for (const mode of ["wide", "mid"]) for (const scene of ["mixture", "stir", "coin"]) {
      const at = new Set();
      for (let t = 0; t < I.secondsOf(scene, mode, {}); t += 0.125) at.add(I.frameOf(scene, t, mode).bowl.x);
      assert.deepEqual([...at], [I.PLACE[mode].bowl], `${mode} ${scene}`);
    }
    const coin = (t) => I.frameOf("coin", t, "wide").coin;
    assert.ok(coin(14)[1] >= I.TOP - 8 && coin(19.2)[1] > coin(14)[1] - 1);
    assert.equal(coin(19.5), null);
  });
  test("on a narrower card she leaves past its edge, and comes in over it at night", () => {
    const mem = { pad: 14 };
    assert.ok(I.frameOf("basin", 21.3, "mid", {}, mem).basin.x < -mem.pad - 6);
    assert.ok(I.frameOf("basin", 22, "mid", {}, mem).people.grandmother.x < -mem.pad - 8);
    assert.ok(I.frameOf("wait", 5.4, "mid", {}, mem).people.grandmother.x < -mem.pad - 8);
    assert.equal(I.frameOf("wait", 9, "mid", {}, mem).people.grandmother.x, 14);
  });
  test("a later coin: the daughter's finger", () => {
    assert.equal(I.frameOf("coin", 22, "wide", {}, {}).finger, "son");
    assert.equal(I.frameOf("coin", 22, "wide", {}, { coins: 1 }).finger, "daughter");
  });
  test("nobody drinks and no scene carries an umbrella; sprites of one size", () => {
    for (const [n, a] of Object.entries(I.SU_ART)) for (const f of a.frames) {
      assert.equal(f.length, a.frames[0].length, n);
      assert.ok(f.every((r) => r.length === a.frames[0][0].length), n);
      for (const ch of f.join("")) assert.ok(ch === "." || ch === "o" || I.SU_PAL[ch], `${n}: ${ch}`);
    }
  });
});
