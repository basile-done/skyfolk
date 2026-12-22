// saint-nicolas-fr: the window on the calendar (the eve 5 Dec, the day 6 Dec,
// nothing after), the plan per part and phase, what the weather changes, the
// layout by the door and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, only } from "../env.mjs";

const S = T.season("saint-nicolas-fr");
const { ART, SCENES, BOX, SPOT, ITEMS, plan, houseFrame, shopFrame } = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const PHASES = ["small", "dawn", "morning", "afternoon", "dusk", "night"];
const ph = (phase) => (phase === "small" ? { phase: "night", rising: true } : phase === "night" ? { phase: "night", rising: false } : { phase });
const c = (part, phase, o = {}) => plan({ part, ...ph(phase), family: "clear", condition: "sunny", band: "mild", ...o });

describe("Saint-Nicolas on the calendar", () => {
  test("5 and 6 December 2027 to 2031, nothing on the 4th or the 7th", () => {
    for (let y = 2027; y <= 2031; y++) {
      assert.equal(beat(y, 12, 4), null, `${y}-12-04`);
      assert.deepEqual(beat(y, 12, 5), ["saint-nicolas-fr", "lead", 0], `${y}-12-05`);
      assert.deepEqual(beat(y, 12, 6), ["saint-nicolas-fr", "day", 0], `${y}-12-06`);
      assert.equal(beat(y, 12, 7), null, `${y}-12-07`);
    }
  });
  test("through the card with the others switched off", () => {
    const at = (date) => { const b = T.seasonFor(card({ ...only("saint-nicolas-fr"), preview: { date } })); return b && [b.id, b.part]; };
    assert.deepEqual(at("2027-12-05"), ["saint-nicolas-fr", "lead"]);
    assert.deepEqual(at("2028-12-06"), ["saint-nicolas-fr", "day"]);
  });
  test("regional, French, under its other names; snow caps in snow", () => {
    assert.deepEqual(S.region, ["Grand Est", "Hauts-de-France"]);
    assert.deepEqual(S.cultures, ["france"]);
    assert.equal(S.caps({ family: "snow" }), true);
  });
});

describe("Saint-Nicolas: the plan", () => {
  test("the 5th: the window by day, the shoes set out at dusk, the donkey at night", () => {
    assert.deepEqual(PHASES.map((p) => c("lead", p).scene), ["bakery", "bakery", "bakery", "bakery", "set", "donkey"]);
  });
  test("the 6th: the donkey before dawn, the find, the brioche, the visit, home", () => {
    assert.deepEqual(PHASES.map((p) => c("day", p).scene), ["donkey", "found", "brioche", "visit", "home", "home"]);
    assert.equal(c("day", "morning").opener, "found", "the find plays before the baker");
  });
  test("every scene named is played by some part and phase", () => {
    const names = new Set();
    for (const part of ["lead", "day"]) for (const p of PHASES) { const q = c(part, p); names.add(q.scene); if (q.opener) names.add(q.opener); }
    assert.deepEqual([...names].sort(), [...SCENES].sort());
  });
  test("what the weather changes", () => {
    const w = (family, o = {}) => c("day", "night", { family, ...o });
    assert.equal(w("rain").rain, true);
    assert.equal(w("storm").rain, true);
    assert.equal(w("snow").snow, true);
    assert.equal(w("clear", { band: "freezing" }).ice, true);
    assert.equal(w("clear", { condition: "windy" }).wind, true);
    assert.equal(w("clear").wind, false);
    assert.equal(w("fog").lit, true);
  });
});

describe("Saint-Nicolas: by the door", () => {
  test("every item is inside the box; side by side they do not overlap", () => {
    for (const [name, [x, w]] of Object.entries(SPOT)) assert.ok(x >= 0 && x + w <= BOX.w, name);
    for (const [scene, names] of Object.entries(ITEMS)) {
      // the orange lies in front of the gingerbread on purpose
      const at = names.filter((n) => !(n === "orange" && names.includes("ginger"))).map((n) => SPOT[n]).sort((a, b) => a[0] - b[0]);
      for (let i = 1; i < at.length; i++) assert.ok(at[i - 1][0] + at[i - 1][1] <= at[i][0] + 2, `${scene}: ${names}`);
    }
  });
  test("the things' sprites are as wide as their spots", () => {
    for (const [name, art] of [["shoes", "shoes"], ["milk", "milk"], ["oats", "bowl"], ["carrot", "carrot"], ["ginger", "ginger"], ["orange", "orange"], ["rack", "rack"], ["peel", "peel"]]) {
      assert.equal(ART[art].frames[0][0].length, SPOT[name][1], name);
    }
  });
  test("a carrot and shoes by the door at night; a gingerbread and an orange where the carrot was in the morning", () => {
    for (const n of ["shoes", "carrot", "oats", "milk"]) assert.ok(ITEMS.donkey.includes(n), n);
    assert.ok(ITEMS.found.includes("ginger") && ITEMS.found.includes("orange") && !ITEMS.found.includes("carrot"));
    for (const n of ["ginger", "orange"]) assert.ok(SPOT[n][0] >= SPOT.carrot[0] && SPOT[n][0] + SPOT[n][1] <= SPOT.carrot[0] + SPOT.carrot[1], `${n} where the carrot was`);
  });
});

describe("Saint-Nicolas: the sprites", () => {
  test("every frame index is a frame", () => {
    for (const open of [false, true]) for (const lit of [0, 1]) for (const snow of [false, true]) assert.ok(ART.house.frames[houseFrame(open, lit, snow)]);
    for (let n = 0; n <= 3; n++) for (const b of [false, true]) for (const up of [false, true]) for (const snow of [false, true]) assert.ok(ART.shop.frames[shopFrame(n, b, up, snow)]);
  });
  test("no sprite wider than 120 px on screen", () => {
    for (const [name, a] of Object.entries(ART)) assert.ok(a.frames[0][0].length * (a.scale || 2) <= 120, name);
  });
});
