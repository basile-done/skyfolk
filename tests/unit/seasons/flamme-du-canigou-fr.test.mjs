// Flama del Canigó: 23 and 24 June with two days of lead-up; which scene plays
// in which time of day; the weather's choices; the figures' and the flame's rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "flamme-du-canigou-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (o = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", temperature: 18, phase: "morning", rising: true, ...o });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const row = (o) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ ...o, phase, rising })).join("+"));

describe("Flama del Canigó on the calendar", () => {
  test("2027 to 2031: 21 and 22 June, then 23 and 24, nothing after", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 6, 20), null);
      assert.deepEqual(beat(y, 6, 21), [ID, "lead", 0]);
      assert.deepEqual(beat(y, 6, 22), [ID, "lead", 1]);
      assert.deepEqual(beat(y, 6, 23), [ID, "day", 0]);
      assert.deepEqual(beat(y, 6, 24), [ID, "day", 1]);
      assert.equal(beat(y, 6, 25), null);
    }
  });
});

describe("the story", () => {
  test("the scenario's table", () => {
    assert.deepEqual(row({ part: "lead", dayIndex: 0 }), ["window", "window", "climb", "climb", "climb", "window"]);
    assert.deepEqual(row({ part: "lead", dayIndex: 1 }), ["window", "leave", "leave", "upward", "upward", "summit"]);
    assert.deepEqual(row({ dayIndex: 0 }), ["summit", "relay", "relay", "relay", "tower", "fire+sardana"]);
    assert.deepEqual(row({ dayIndex: 1 }), ["sardana", "herbs", "herbs", "gifts", "window", "window"]);
  });
  test("the fire is lit once; then every night sequence dances", () => {
    const c = ctx({ phase: "night", rising: false });
    assert.equal(I.sceneNow(c, {}), "fire");
    assert.equal(I.sceneNow(c, { fired: true }), "sardana");
  });
  test("storm: the window in place of every mountain scene", () => {
    const storm = { family: "storm", condition: "lightning-rainy" };
    for (const d of [{ part: "lead", dayIndex: 0 }, { part: "lead", dayIndex: 1 }, { dayIndex: 0 }]) {
      for (const s of row({ ...d, ...storm })) assert.ok(!/climb|upward|summit|relay/.test(s), s);
    }
    assert.equal(row({ ...storm })[2], "window");
    assert.equal(row({ ...storm })[5], "fire+sardana");
  });
  test("weather: capes in rain and storm, wind, snow, caps when freezing, heat, the knee-high fire", () => {
    const w = (o) => I.weatherOf(ctx(o));
    assert.equal(w({ family: "rain", condition: "rainy" }).cape, true);
    assert.equal(w({ family: "storm", condition: "lightning-rainy" }).storm, true);
    assert.equal(w({ condition: "windy" }).wind, true);
    assert.equal(w({ family: "snow", condition: "snowy" }).snow, true);
    assert.equal(w({ band: "freezing", temperature: -3 }).cold, true);
    assert.equal(w({ family: "fog", condition: "fog" }).fog, true);
    assert.equal(w({ band: "hot", temperature: 30 }).hot, true);
    assert.equal(w({ band: "hot", temperature: 30, family: "rain", condition: "rainy" }).hot, false);
    assert.equal(w({ dayIndex: 1, phase: "night", rising: true }).knee, true);
    assert.equal(w({ phase: "night", rising: false }).knee, false);
  });
});

describe("figures and things", () => {
  test("every frame of every figure is one size and has a hand", () => {
    for (const kind of Object.keys(I.PEOPLE)) {
      for (const p of I.FRAMES) {
        const g = I.personFrame(kind, p, {});
        assert.equal(g.length, 26);
        assert.ok(g.every((r) => r.length === 28));
        assert.ok(g.some((r) => r.includes("s")), `${kind} ${p.name}`);
        const [x, y] = I.handAt(kind, p.name);
        assert.ok(x >= 0 && x < 28 && y >= 0 && y < 26, `${kind} ${p.name} hand ${x},${y}`);
      }
    }
  });
  test("a storm's and a rain's capes hood every figure; no figure wears red and yellow", () => {
    const red = new Set(["r", "d"]), yellow = new Set(["y"]);
    for (const kind of Object.keys(I.PEOPLE)) {
      const g = I.personFrame(kind, I.FRAMES[I.FI.stand], { cape: true });
      assert.ok(g.join("").includes(I.PEOPLE[kind].cape));
      const plain = I.personFrame(kind, I.FRAMES[I.FI.stand], {}).join("");
      assert.ok(![...plain].some((c) => red.has(c)) || ![...plain].some((c) => yellow.has(c)), kind);
    }
  });
  test("the ring: nobody stands before or behind the fire, six, seven or a half ring", () => {
    assert.equal(I.SIX.length, 6);
    assert.equal(I.SEVEN.length, 7);
    for (const [x] of [...I.SIX, ...I.SEVEN, ...I.HALF, I.JOINS]) assert.ok(Math.abs(x) >= 40, String(x));
    for (const width of [374, 260]) {
      const R = { cx: 0, y: 0, ry: 6, fit: Math.min(1, (width / 2 - 56) / (I.SEVEN[2][0] - 44)) };
      for (const n of [I.SIX, I.SEVEN]) n.forEach(([x], i) => n.slice(i + 1).forEach(([o]) => assert.ok(Math.abs(x - o) >= 30, `${x} and ${o}`)));
      for (const spot of I.SEVEN) assert.ok(Math.abs(I.ringAt(R, spot).x) <= width / 2 - 12);
    }
  });
  test("the lantern's door: the open one is another picture of the same size", () => {
    const [shut, open] = I.LANTERN;
    assert.notDeepEqual(open, shut);
    assert.ok(I.LANTERN.every((f) => f.length === 8 && f.every((r) => r.length === 13)));
  });
  test("sitting with the lantern: the thighs are level, a lap in front of the body", () => {
    const g = I.personFrame("girl", I.FRAMES[I.FI.lap], {});
    assert.ok(g[20].slice(16, 23).split("").every((c) => c !== "."), g[20]);
    assert.ok(g[25].includes("B"), "the feet are on the ground");
  });
});
