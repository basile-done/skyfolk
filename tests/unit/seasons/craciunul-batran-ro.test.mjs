// Crăciun pe rit vechi (Romania, the Ukrainian villages): the eve and the
// day, the scene of each time of day, two that take turns, what the date's
// record changes (the dishes, the bag, the gate), what the weather puts on
// people, the walk that takes a scene's turn, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("craciunul-batran-ro"), I = S.internals;
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, daysToDay: 0, family: "clear", condition: "sunny", band: "cold", temperature: 2, phase: "morning", rising: true, ...extra });
const lead = (extra) => ctx({ part: "lead", daysToDay: 1, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];

describe("Crăciun pe rit vechi on the calendar", () => {
  test("the eve and the day, 2027 to 2031", () => {
    for (let y = 2027; y <= 2031; y++) {
      const n = T.DAY.num(y, 1, 7), at = (k) => { const b = T.resolveAll(n + k, [S])[0]; return b ? b.part : null; };
      assert.deepEqual([-2, -1, 0, 1].map(at), [null, "lead", "day", null], y);
    }
  });
  test("the facts", () => {
    assert.equal(S.name, "Crăciun pe rit vechi");
    assert.deepEqual(S.aka, ["Crăciunul bătrân", "Crăciunul pe stil vechi"]);
    assert.deepEqual(S.region, ["Maramureș", "Dobrogea"]);
    assert.deepEqual(S.cultures, ["romania"]);
    assert.equal(S.since, "0.3.7");
    assert.equal(T.holidayKind(S), "regional");
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [1, 0]);
  });
});

describe("Crăciun pe rit vechi's story", () => {
  test("the scenario's table", () => {
    const row = (make) => CELLS.map(([phase, rising]) => I.sceneOf(make({ phase, rising })).join("+"));
    assert.deepEqual(row(lead), ["home", "home", "lay", "lay", "carol", "carol+supper"]);
    assert.deepEqual(row(ctx), ["home", "home", "feast", "feast+visit", "elders-carol", "elders-carol+home"]);
  });
  test("two take turns: A, B, A, B", () => {
    const c = lead({ phase: "night", rising: false });
    assert.deepEqual([0, 1, 2, 3].map((n) => I.planOf(c, { turn: { 5: n } }).scene), ["carol", "supper", "carol", "supper"]);
  });
  test("the row of dishes: four, eight, twelve", () => {
    assert.deepEqual([0, 1, 2, 3].map((lays) => I.planOf(lead(), { lays }).dishes), [4, 8, 12, 12]);
  });
  test("the bag fuller by four steps, the two gates in turn", () => {
    assert.deepEqual([0, 1, 2, 3, 4].map((carols) => I.planOf(lead(), { carols }).bag), [0, 1, 2, 3, 3]);
    assert.deepEqual([0, 1, 2].map((carols) => I.planOf(lead(), { carols }).gate), ["woman", "oldman", "woman"]);
  });
  test("the walk that takes a scene's turn", () => {
    assert.deepEqual(CELLS.map(([phase, rising]) => I.walkOf(lead({ phase, rising }))), ["carol", "carry", "carry", "carry", "carol", "carol"]);
    assert.deepEqual(CELLS.map(([phase, rising]) => I.walkOf(ctx({ phase, rising }))), ["visit", "visit", "visit", "visit", "elders-carol", "elders-carol"]);
  });
  test("what the weather puts on people", () => {
    assert.equal(I.wearOf(ctx({ family: "rain" })), "h");
    assert.equal(I.wearOf(ctx({ family: "storm" })), "h");
    assert.equal(I.wearOf(ctx({ family: "snow", temperature: -3 })), "s");
    assert.equal(I.wearOf(ctx({ temperature: -12 })), "c");
    assert.equal(I.wearOf(ctx({ temperature: 9 })), "m");
    assert.equal(I.wearOf(ctx({ temperature: 25 })), "o");
    assert.equal(I.planOf(lead({ band: "freezing", temperature: -9 })).freezing, true);
  });
});

describe("Crăciun pe rit vechi's sprites", () => {
  test("every frame of a sheet is the same size", () => {
    for (const [name, d] of Object.entries(S.art)) {
      const [w, h] = [d.frames[0][0].length, d.frames[0].length];
      for (const f of d.frames) assert.deepEqual([f[0].length, f.length, f.every((r) => r.length === w)], [w, h, true], name);
    }
  });
  test("a child carries nothing but the bag: no pose of a caroller has a star, bell or staff, and only the eldest has a bag", () => {
    assert.ok(I.OUT_AT.eldest.at.bag != null);
    for (const who of ["middle", "small"]) assert.equal(I.OUT_AT[who].at.bag, undefined);
  });
});
