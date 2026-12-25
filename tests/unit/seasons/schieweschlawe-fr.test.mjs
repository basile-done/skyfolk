// schieweschlawe-fr: dates and phases, the scene and the fire for every time
// and weather, the valley side and the disc's flight through open air only.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "schieweschlawe-fr";
const S = T.season(ID);
const I = S.internals;
const { plan, flight, chooseFlight, covered, valleyOf, PLACE, BOX_W, STONE_AT, ART, PEOPLE, EMBERS_AFTER, HALF } = I;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const base = { family: "clear", band: "mild", condition: "clear-night", wet: 0, part: "day" };
const at = (phase, o = {}, st = {}, now = 0) => plan({ ...base, phase, ...o }, st, now);
const MIN = 60000;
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
  test("dusk always has the big fire, whatever the date has seen", () => {
    for (const st of [{}, { eve: 0 }, { eve: 0, rod: true }]) for (const now of [0, 30 * MIN, 5 * 60 * MIN, 1e12]) {
      assert.equal(at("dusk", {}, st, now).fire, "flames");
      assert.equal(at("dusk", { family: "rain" }, st, now).fire, "low");
      assert.equal(at("dusk", { family: "snow", band: "freezing" }, st, now).fire, "flames");
    }
  });
  test("the fire sinks to embers only late in the evening, an hour after it began, and stays so", () => {
    assert.ok(EMBERS_AFTER >= 60, "never within the first minutes of the evening");
    const eve = { eve: 1000 };
    for (const m of [0, 1, 5, 15, 30, EMBERS_AFTER - 1]) assert.equal(at("night", { rising: false }, eve, 1000 + m * MIN).fire, "flames", `${m} min`);
    for (const m of [EMBERS_AFTER, EMBERS_AFTER + 1, 300]) {
      assert.equal(at("night", { rising: false }, eve, 1000 + m * MIN).fire, "embers", `${m} min`);
      assert.equal(at("night", { rising: false, family: "rain" }, eve, 1000 + m * MIN).fire, "embers");
    }
    assert.equal(at("night", { rising: false }, {}, 1e12).fire, "flames", "no evening seen yet");
    assert.equal(at("night", { rising: true }, eve, 1e12).fire, "laid", "the small hours: the wood laid for the day");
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
    assert.ok(PLACE.launch - HALF >= PLACE.strike + half("thrower"), "the disc leaves clear of the thrower");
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
  test("it stays on screen and its halo under the strip; with no room, no launch", () => {
    for (const [x, v] of [[30, 1], [200, 1], [1250, -1], [600, -1]]) {
      const path = chooseFlight({ x, y: 260 }, v, { vw: 1280, line: 120, bend: 80 });
      assert.ok(path, `${x} ${v}`);
      for (const q of path) { assert.ok(q.x >= 14 && q.x <= 1266); assert.ok(q.y - HALF >= 120); }
    }
    assert.equal(chooseFlight({ x: 1250, y: 260 }, 1, { vw: 1280, line: 120 }), null, "no room towards the edge");
    assert.equal(chooseFlight({ x: 600, y: 260 }, 1, { vw: 1280, line: 230 }), null, "no room under the strip");
  });
  test("a wind towards the valley shortens the glide: it never slides along the screen's edge", () => {
    for (const bend of [84, 120, 200]) {
      const path = chooseFlight({ x: 966, y: 300 }, 1, { vw: 1280, line: 60, bend });
      assert.ok(path);
      for (let i = 1; i < path.length; i++) if (path[i].op > 0.02) assert.ok(path[i].x > path[i - 1].x && path[i].x < 1266, `${bend}: ${path[i].x} at ${i}`);
    }
  });
  test("open air where there is any, else the flight that passes over least, never over a figure", () => {
    const free = chooseFlight(p0, 1, { vw: 1280, line: 60, rects: [] });
    const text = [{ l: 520, t: 380, r: 900, b: 450, k: 1 }];
    assert.ok(covered(free, text) > 0, "the widest flight would cross the text");
    const round = chooseFlight(p0, 1, { vw: 1280, line: 60, rects: text });
    assert.ok(round, "a lower or shorter one passes it");
    assert.equal(covered(round, text), 0);
    // a line of text across the sky over the stone: every flight would cross it
    for (const band of [[{ l: 0, t: 430, r: 1280, b: 482 }], [{ l: 470, t: 0, r: 1280, b: 486, k: 0.3 }]]) {
      for (const o of [{}, { bend: 80, reach: 0.7 }]) {
        const opts = { vw: 1280, line: 60, rects: band, ...o };
        assert.equal(chooseFlight(p0, 1, { ...opts, strict: true }), null, "strict: open air or nothing");
        const least = chooseFlight(p0, 1, opts);
        assert.ok(least && least.cost > 0, "the disc still flies");
        assert.equal(least.cost, covered(least, band));
        for (const h of [1, 0.75]) assert.ok(covered(flight(p0, 1, 420 * (o.reach || 1), 78 * h, o.bend || 0), band) >= least.cost, "no tried flight passes over less");
      }
    }
    // a figure in the way of every flight: no launch
    assert.equal(chooseFlight(p0, 1, { vw: 1280, line: 60, rects: [{ l: 480, t: 0, r: 1280, b: 490, hard: true }] }), null);
    // a figure in the way of the high flights only: a low one, over no figure
    const fig = [{ l: 600, t: 400, r: 640, b: 460, hard: true }];
    assert.ok(covered(flight(p0, 1, 420, 78, 0), fig) > 0);
    const low = chooseFlight(p0, 1, { vw: 1280, line: 60, rects: fig });
    assert.ok(low);
    assert.equal(covered(low, fig), 0);
  });
});
