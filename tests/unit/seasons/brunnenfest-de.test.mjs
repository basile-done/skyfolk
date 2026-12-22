// Brunnenfest (Wunsiedel, the Saturday before 24 June and the Sunday): the
// calendar, the scene of each part and time of day, the dressing that only
// grows, the weather's choices, the places beside a fountain and the sprites.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "brunnenfest-de";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part, b.dayIndex]; };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));

describe("Brunnenfest on the calendar", () => {
  test("2027 to 2031: the Saturday before 24 June, the Sunday after it, nothing on the Friday or the Monday", () => {
    for (const [y, d] of [[2027, 19], [2028, 17], [2029, 23], [2030, 22], [2031, 21]]) {
      assert.equal(beat(y, 6, d - 1), null, `${y}`);
      assert.deepEqual(beat(y, 6, d), [ID, "day", 0], `${y}`);
      assert.deepEqual(beat(y, 6, d + 1), [ID, "after", 0], `${y}`);
      assert.equal(beat(y, 6, d + 2), null, `${y}`);
    }
  });
  test("the facts: no lead-up, one day after, Germany, Bavaria, snow caps, its name", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 1]);
    assert.equal(S.parts.day.phases, undefined);
    assert.deepEqual(S.cultures, ["germany"]);
    assert.deepEqual(S.region, ["Bavaria"]);
    assert.equal(S.snowCaps, true);
    assert.equal(S.name, "Brunnenfest");
  });
});

describe("Brunnenfest's day", () => {
  test("each part and time of day has its own scene", () => {
    assert.deepEqual(cells().map((c) => I.sceneOf(c)), ["bring", "greens", "flowers", "lamps", "lighting", "serenade"]);
    assert.deepEqual(cells({ part: "after" }).map((c) => I.plan(c).scene), ["homeward", "snuff", "fresh", "visit", "evening-walk", "quiet"]);
  });
  test("opened with nothing remembered: the dressing by the hour, stage 3 at dusk with the lamps still dark, lit in the evening", () => {
    assert.deepEqual(cells().map((c) => I.plan(c).stage), [0, 0, 1, 2, 3, 3]);
    assert.deepEqual(cells().map((c) => I.plan(c).lit), [0, 0, 0, 0, 0, 6]);
    assert.deepEqual(cells().map((c) => I.plan(c).set), [0, 0, 0, 0, 6, 6]);
    assert.equal(I.plan(cells()[4], { lit: 6 }).lit, 6);
  });
  test("the dressing only grows through Saturday, whatever is remembered", () => {
    let seen = {}, last = 0;
    for (const c of cells()) {
      const p = I.plan(c, seen);
      assert.ok(p.stage >= last && p.goal >= p.stage, p.scene);
      seen = { stage: p.goal, set: p.goal >= 3 ? 6 : 0, lit: p.scene === "lighting" ? 6 : p.lit };
      last = p.goal;
    }
    assert.equal(I.plan(cells()[1], { stage: 2 }).stage, 2, "a change of hour keeps what was seen");
  });
  test("Sunday: dressed all day, the lamps lit only in the night left from Saturday, out once seen put out", () => {
    const P = cells({ part: "after" }).map((c) => I.plan(c));
    assert.deepEqual(P.map((p) => p.stage), [3, 3, 3, 3, 3, 3]);
    assert.deepEqual(P.map((p) => p.lit), [6, 6, 0, 0, 0, 0]);
    assert.equal(I.plan(cells({ part: "after" })[1], { out: 6 }).lit, 0);
  });
  test("a scene halted half-way: the next goes on from what was seen, nothing goes back", () => {
    const [, , , afternoon, dusk] = cells(), dawn = cells({ part: "after" })[1];
    // the wreath on and two lamps set, then the window ends
    const set = I.plan(afternoon, { stage: 3, set: 2 });
    assert.deepEqual([set.stage, set.set, set.lit], [3, 2, 0]);
    // three lamps lit at dusk, then a scroll
    const lit = I.plan(dusk, { stage: 3, set: 6, lit: 3 });
    assert.deepEqual([lit.stage, lit.set, lit.lit], [3, 6, 3]);
    // two lamps put out at dawn on Sunday, then a halt: the four still lit stay lit
    assert.equal(I.plan(dawn, { out: 2 }).lit, 4);
  });
  test("weather: the water always runs, fuller in heat; hoods and a gateway in the wet; a shorter serenade and haste in a storm", () => {
    for (const family of ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"]) assert.equal(I.plan(ctx({ family })).water, "soft", family);
    const hot = I.plan(ctx({ band: "hot" }));
    assert.deepEqual([hot.water, hot.cool], ["full", true]);
    const rain = I.plan(ctx({ family: "rain" }));
    assert.deepEqual([rain.hoods, rain.arch], [true, true]);
    assert.equal(I.plan(ctx()).hoods, false);
    const storm = I.plan(ctx({ family: "storm" }));
    assert.ok(storm.haste > 1 && storm.first < I.plan(ctx()).first);
    assert.equal(I.plan(ctx({ family: "snow" })).snow, true);
    assert.equal(I.plan(ctx({ band: "freezing" })).ice, true);
  });
});

describe("Brunnenfest's places", () => {
  const card = { l: 100, r: 500 };
  const places = { left: 104, middle: 258, right: 412 };
  const clear = (box, r, where) => {
    const all = [...r.group, ...(r.nb ? [r.nb] : [])];
    for (const s of all) {
      assert.ok(s.x + I.HW <= box.x || s.x - I.HW >= box.x + box.w, `${where}: on the fountain`);
      assert.ok(s.x - I.HW >= card.l && s.x + I.HW <= card.r, `${where}: off the card`);
      assert.equal(s.face, s.x < box.x ? 1 : -1, `${where}: faces the fountain`);
    }
    for (const a of all) for (const b of all) if (a !== b) assert.ok(Math.abs(a.x - b.x) >= I.SW, `${where}: two on one spot`);
  };
  test("three musicians and the neighbour fit beside a fountain at either end or in the middle, from both sides", () => {
    for (const [name, x] of Object.entries(places)) for (const from of ["left", "right"]) {
      const box = { x, w: I.BOX_W }, r = I.arrange(box, card, from, 3);
      assert.equal(r.group.length, 3, name);
      assert.ok(r.nb, name);
      clear(box, r, `${name} from ${from}`);
    }
  });
  test("a narrow card takes fewer, never squeezed", () => {
    const narrow = { l: 0, r: 200 }, box = { x: 58, w: I.BOX_W };
    const r = I.arrange(box, narrow, "left", 3, { nb: false });
    assert.equal(r.group.length, 2);
    assert.deepEqual(r.group.map((s) => s.side).sort(), ["left", "right"]);
  });
  test("a narrow card, as the scenes ask (with the neighbour): the musicians take the places first", () => {
    const narrow = { l: 0, r: 200 };
    // one place: a musician stands in it and no neighbour
    const one = I.arrange({ x: 70, w: I.BOX_W }, narrow, "left", 3);
    assert.equal(one.group.length, 1);
    assert.equal(one.nb, null);
    // two places: two musicians, no squeeze
    const two = I.arrange({ x: 58, w: I.BOX_W }, narrow, "left", 3);
    assert.equal(two.group.length, 2);
    assert.equal(two.nb, null);
    // none: nobody, without an error
    assert.deepEqual(I.arrange({ x: 0, w: 200 }, narrow, "left", 3), { nb: null, group: [] });
  });
  test("three places on one side and two on the other: the trio keeps together, the neighbour across", () => {
    const r = I.arrange({ x: 150, w: I.BOX_W }, { l: 0, r: 360 }, "right", 3);
    assert.deepEqual(r.group.map((s) => s.side), ["left", "left", "left"]);
    assert.equal(r.nb.side, "right");
  });
  test("the rain gateway stands clear of the fountain with the players under it, the neighbour on the other side", () => {
    const box = { x: places.middle + 50, w: I.BOX_W }, wide = { l: 0, r: 700 };
    const a = I.archFor(box, wide, "left"), r = I.arrange(box, wide, a.side, 3, { arch: a });
    assert.ok(a.x + I.ARCH_W <= box.x);
    for (const s of r.group) assert.ok(s.x > a.x && s.x < a.x + I.ARCH_W);
    assert.equal(r.nb.side, "right");
    assert.equal(I.archFor({ x: 100, w: I.BOX_W }, { l: 90, r: 250 }, "left"), null);
  });
  test("figures come in from inside the card", () => {
    assert.equal(I.entryX(card, "left", 300), 240);
    assert.equal(I.entryX(card, "right", 470), 480);
  });
});

describe("Brunnenfest's sprites", () => {
  test("every figure has nine frames of one size; the child is smaller", () => {
    for (const [k, frames] of Object.entries(I.FIGS)) {
      assert.equal(frames.length, 9, k);
      const [w, h] = k === "child" ? [14, 15] : [18, 20];
      for (const f of frames) assert.deepEqual([f.length, f[0].length], [h, w], k);
    }
  });
  test("the fountains: four stages each, a different second fountain, running water in three steps, soft and full", () => {
    assert.equal(I.FOUNT.length, 4);
    assert.notDeepEqual(I.FOUNT[3], I.FOUNT_B[3]);
    assert.equal(new Set(I.FOUNT.map((f) => f.join(""))).size, 4);
    assert.equal(new Set(I.WATER.map((f) => f.join(""))).size, 6);
  });
});
