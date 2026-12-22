// schieweschlawe-fr: dates and phases, the scene and the fire for every time
// and weather, the valley side and the disc's flight.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "schieweschlawe-fr";
const S = T.season(ID);
const I = S.internals;
const { plan, flight, chooseFlight, covered, valleyOf, PLACE, BOX_W, STONE_AT, ART, PEOPLE, EMBERS_AFTER } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const base = { family: "clear", band: "mild", condition: "clear-night", wet: 0, part: "day" };
const at = (phase, o = {}, st = {}) => plan({ ...base, phase, ...o }, st);
const DATES = [[2027, 2, 14], [2028, 3, 5], [2029, 2, 18], [2030, 3, 10], [2031, 3, 2]];

describe("schieweschlawe-fr on the calendar", () => {
  test("2027 to 2031: the first Sunday of Lent, one day, nothing before or after", () => {
    for (const [y, m, d] of DATES) {
      assert.deepEqual(beat(y, m, d), [ID, "day"]);
      assert.equal(beat(y, m, d - 1), null);
      assert.equal(beat(y, m, d + 1), null);
    }
  });
  test("dusk and night only, in Alsace, with the local names", () => {
    assert.deepEqual(S.parts.day.phases, ["dusk", "night"]);
    assert.equal(S.region.join ? S.region.join() : S.region, "Alsace");
    assert.deepEqual(S.cultures, ["france"]);
    assert.deepEqual(S.aka, ["Schiewackefier", "Schieweschlauje", "Schiebeschlàga"]);
  });
});

describe("the scene and the fire", () => {
  test("small hours wait by unlit wood, dusk heats, the evening throws", () => {
    assert.deepEqual([at("night", { rising: true }).scene, at("night", { rising: true }).fire], ["waiting", "laid"]);
    assert.deepEqual([at("dusk").scene, at("dusk").fire], ["heating", "flames"]);
    assert.deepEqual([at("night", { rising: false }).scene, at("night", { rising: false }).fire], ["throwing", "flames"]);
    assert.equal(at("night", { rising: true, family: "snow" }).fire, "snowy");
  });
  test("after six discs the fire is embers, and never goes back up", () => {
    for (let n = 0; n <= 12; n++) {
      const fire = at("night", { rising: false }, { thrown: n }).fire;
      assert.equal(fire, n >= EMBERS_AFTER ? "embers" : "flames", `${n}`);
    }
    assert.equal(at("dusk", { family: "rain" }, { thrown: 7 }).fire, "embers");
    assert.equal(at("night", { rising: true }, { thrown: 7 }).fire, "laid");
  });
  test("rain lowers the fire and thins the discs; wind bends the glide", () => {
    const rain = at("night", { family: "rain" });
    assert.deepEqual([rain.fire, rain.every], ["low", 2]);
    assert.equal(at("night").every, 1);
    assert.equal(at("night").bend, 0);
    assert.ok(at("night", { condition: "windy" }).bend > 0);
  });
});

describe("places", () => {
  const fire = ART.fire.frames[0][0].length * 2 + 4;
  const half = (who) => PEOPLE[who].rows[0][0].length + 2;
  test("every figure keeps 24 px of bare card from the fire, inland of the child, clear of the stone", () => {
    for (const [who, x] of [["heater", PLACE.heater], ["thrower", PLACE.take], ["thrower", PLACE.strike], ["child", PLACE.child]]) {
      assert.ok(Math.abs(x) - half(who) - fire / 2 >= 24, `${who} at ${x}`);
    }
    assert.ok(PLACE.child < PLACE.heater && PLACE.heater < 0, "the child stands inland, beyond the heater");
    assert.ok(Math.abs(PLACE.child - PLACE.heater) >= half("child") + half("heater"), "child and heater apart");
    assert.ok(PLACE.strike + half("thrower") <= STONE_AT, "the thrower stands clear of the stone");
    assert.ok(STONE_AT + ART.stone.frames[0][0].length * 2 + 4 <= BOX_W / 2, "the stone stays in the box");
  });
  test("the valley is the side of the box with more screen", () => {
    assert.equal(valleyOf(10, BOX_W, 1280), 1);
    assert.equal(valleyOf(1000, BOX_W, 1280), -1);
    assert.equal(valleyOf(510, BOX_W, 1280), 1);
  });
});

describe("the disc's flight", () => {
  const p0 = { x: 500, y: 500 };
  test("never brighter as it goes, and gone before it is down to the stone again", () => {
    for (const v of [1, -1]) for (const bend of [0, 80]) {
      const path = flight(p0, v, 300, 70, bend);
      for (let i = 1; i < path.length; i++) assert.ok(path[i].op <= path[i - 1].op, `opacity rose at ${i}`);
      assert.equal(path[path.length - 1].op, 0);
      for (const q of path) assert.ok(q.y <= p0.y, "never below the stone");
    }
  });
  test("a wind against it hooks the disc without bringing it back over the clearing", () => {
    for (const q of flight(p0, -1, 90, 50, 120)) assert.ok(q.x <= p0.x, `${q.x}`);
  });
  test("it stays on screen and under the strip", () => {
    for (const v of [1, -1]) for (const x of [30, 200, 1250]) {
      const path = chooseFlight({ x, y: 260 }, v, { vw: 1280, line: 120, bend: 80 });
      for (const q of path) { assert.ok(q.x >= 14 && q.x <= 1266); assert.ok(q.y >= 136); }
    }
  });
  test("it takes the flight that passes over less of what is drawn there", () => {
    const free = chooseFlight(p0, 1, { vw: 1280, line: 60, rects: [] });
    const text = [{ l: 520, t: 380, r: 900, b: 450, k: 1 }];
    const low = chooseFlight(p0, 1, { vw: 1280, line: 60, rects: text });
    assert.ok(covered(free, text) > 0);
    assert.ok(covered(low, text) < covered(free, text));
  });
});
