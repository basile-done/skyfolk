// Lăsata Secului: the date, which scene plays when, the weather's choices, where the fires go, the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "lasata-secului-ro";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "clear-night", band: "cool", temperature: 6, phase: "night", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const names = (o) => CELLS.map(([phase, rising]) => I.sceneOf(ctx({ phase, rising, ...o })));
const card = (l, top, width, room = 100) => ({ el: {}, l, r: l + width, width, top, room });

describe("Lăsata Secului on the calendar", () => {
  test("the Sunday seven weeks before Orthodox Easter, that day only", () => {
    for (const [y, m, d] of [[2027, 3, 14], [2028, 2, 27], [2029, 2, 18], [2030, 3, 10], [2031, 2, 23]]) assert.deepEqual(beat(y, m, d), [ID, "day"]);
    assert.equal(beat(2027, 3, 13), null);
    assert.equal(beat(2027, 3, 15), null);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.region, ["nationwide"]);
  });
});

describe("the story", () => {
  test("the scenes of each time of day", () => {
    assert.deepEqual(names(), [["hills"], ["gather"], ["gather", "forgive"], ["table", "gather"], ["light", "shout"], ["shout", "dance", "pie", "shout", "dance", "pie", "embers"]]);
  });
  test("in turn by day; then the last at dusk and night; nothing burns again after the embers", () => {
    const run = (o, n, st) => Array.from({ length: n }, (_, i) => I.planOf(ctx(o), i, st).scene);
    assert.deepEqual(run({ phase: "morning", rising: true }, 4), ["gather", "forgive", "gather", "forgive"]);
    assert.deepEqual(run({ phase: "dusk" }, 3), ["light", "shout", "shout"]);
    assert.deepEqual(run({}, 9), ["shout", "dance", "pie", "shout", "dance", "pie", "embers", "embers", "embers"]);
    assert.deepEqual(run({}, 2, { embers: true }), ["embers", "embers"]);
    assert.deepEqual(run({ phase: "dusk" }, 1, { embers: true }), ["embers"]);
  });
  test("the piles grow over the day; the fires are a step lower in the second round", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.planOf(ctx({ phase, rising })).level), [0, 1, 3, 5, 6, 6]);
    assert.equal(I.PILE_H[6] > I.PILE_H[3] && I.PILE_H[3] > I.PILE_H[1], true);
    assert.deepEqual([I.planOf(ctx(), 0).fire, I.planOf(ctx(), 3).fire], ["burn", "low"]);
  });
  test("weather and warmth", () => {
    const p = (o) => I.planOf(ctx(o));
    assert.deepEqual([p({ family: "rain" }).fire, p({ family: "rain" }).outfit], ["low", "h"]);
    assert.deepEqual([p({ family: "storm" }).fire, p({ family: "exceptional" }).fire], ["storm", "storm"]);
    assert.equal(p({ condition: "windy" }).wind, true);
    assert.equal(p({ family: "snow" }).snow, true);
    assert.equal(p({ family: "fog" }).fog, true);
    assert.equal(p({ band: "freezing", temperature: -9 }).frost, true);
    assert.deepEqual([p({ temperature: 6 }).outfit, p({ temperature: 10 }).outfit, p({ temperature: 25 }).outfit], ["c", "o", "i"]);
  });
});

describe("the stage", () => {
  test("two fires on two wide cards, far apart; the dance between them", () => {
    const a = card(10, 600, 370), b = card(10, 200, 370), c = card(10, 400, 370), st = I.stageOn([a, b, c]);
    assert.equal(st.mode, "two");
    assert.deepEqual([st.near, st.far], [a, b]);
    assert.equal(st.dance, c);
  });
  test("one card, a narrow card, no card", () => {
    assert.equal(I.stageOn([card(10, 200, 400)]).mode, "one");
    assert.equal(I.stageOn([card(10, 200, 220)]).mode, "narrow");
    assert.equal(I.stageOn([card(10, 200, 160)]).mode, "walk");
    assert.equal(I.stageOn([card(10, 20, 400, 10)]).mode, "walk");
    assert.equal(I.stageOn([]).mode, "walk");
  });
  test("what a narrow card and the bare screen can play", () => {
    const narrow = { mode: "narrow", inside: { width: 220 } }, walk = { mode: "walk" };
    assert.deepEqual(["light", "shout", "dance", "pie", "embers"].map((s) => I.formOf(s, narrow)), Array(5).fill("shouter"));
    assert.deepEqual(["forgive", "table", "gather", "hills"].map((s) => I.formOf(s, narrow)), ["forgive", "table", "walk", "walk"]);
    assert.equal(I.formOf("table", { mode: "narrow", inside: { width: 180 } }), "walk");
    assert.equal(I.formOf("shout", walk), "walk");
  });
});

describe("the pictures", () => {
  test("every front face has two eyes, and every person the same frames", () => {
    for (const who of Object.keys(I.WHO)) for (const o of ["c", "o", "h", "i"]) {
      const frames = I.ART[`${who}_${o}`].frames;
      assert.equal(frames.length, 39);
      for (const [f, rows] of frames.entries()) assert.ok(rows.some((r) => r.includes("sksks")), `${who}_${o} frame ${f}: two eyes`);
    }
  });
  test("the snow lies on the cap and the shoulders only, never along an outstretched arm", () => {
    for (const who of Object.keys(I.WHO)) for (const [f, rows] of I.ART[`${who}Snow`].frames.entries()) {
      // the overlay is one pixel larger all round than the 20 x 24 grid
      rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === "W") assert.ok(x >= 7 && x <= 21, `${who} frame ${f}: snow at ${x},${y}`); }));
    }
  });
  test("an unlit pile shows no ember colour; burning, catching and embers do", () => {
    const lit = (name) => { const v = I.FIRE_STATES[name]; return /[EF]/.test(I.ART.fire.frames[Array.isArray(v) ? v[0] : v].join("")); };
    for (let i = 0; i < 7; i++) assert.equal(lit(`p${i}`), false, `p${i}`);
    assert.equal(lit("hill"), false);
    for (const n of ["catch", "grow", "burn", "low", "storm", "embers"]) assert.equal(lit(n), true, n);
  });
});
