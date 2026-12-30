// Schieweschlawe: the dates, which scene plays when, and the sprite rules.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const ID = "schieweschlawe-fr";
const S = T.season(ID);
const I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && b.part; };
const base = { family: "clear", band: "cool", condition: "sunny", temperature: 4, wet: 0, part: "day" };
// small hours, dawn, morning, afternoon, dusk, night
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const at = (i, o = {}) => ({ ...base, phase: CELLS[i][0], rising: CELLS[i][1], ...o });

describe(`${ID}: the calendar`, () => {
  test("the Sunday 42 days before Easter, with no lead-up and no afterglow", () => {
    for (const [y, m, d] of [[2027, 2, 14], [2028, 3, 5], [2029, 2, 18], [2030, 3, 10], [2031, 3, 2]]) {
      assert.deepEqual([d - 1, d, d + 1].map((x) => beat(y, m, x)), [null, "day", null], String(y));
    }
  });
});

describe(`${ID}: what plays`, () => {
  test("ready before dawn, light once at dusk, then heat and strike in turn, strike at night", () => {
    assert.equal(I.sceneOf(at(0), {}), "ready");
    assert.equal(I.sceneOf(at(4), {}), "light");
    assert.equal(I.sceneOf(at(4), { lit: true }), "heat");
    assert.equal(I.sceneOf(at(4), { lit: true, turn: 1 }), "strike");
    assert.equal(I.sceneOf(at(4), { lit: true, turn: 2 }), "heat");
    assert.equal(I.sceneOf(at(5), {}), "strike");
  });
  test("a storm: heat in place of strike, at dusk and at night", () => {
    const o = { family: "storm" };
    assert.equal(I.sceneOf(at(5, o), {}), "heat");
    assert.equal(I.sceneOf(at(4, o), { lit: true, turn: 1 }), "heat");
  });
  test("the fire by the part of the day: unlit, full at dusk, low at night, lower in rain", () => {
    assert.equal(I.fireState(at(0), {}), "unlit");
    assert.equal(I.fireState(at(4), {}), "unlit");
    assert.equal(I.fireState(at(4), { lit: true }), "full");
    assert.equal(I.fireState(at(5), {}), "low");
    assert.equal(I.fireState(at(4, { family: "rain" }), { lit: true }), "wet");
    assert.equal(I.fireState(at(5, { family: "rain" }), {}), "wetlow");
  });
  test("the places: the plank beyond everybody; under 260 px one thrower and no onlookers", () => {
    for (const w of [260, 330, 370, 600, 1200]) {
      const L = I.layoutOf(w, false);
      assert.equal(L.onlookers.length, 2);
      assert.ok(L.queue[2] < L.onlookers[0] && L.onlookers[1] < L.thrower, String(w));
    }
    const n = I.layoutOf(230, false);
    assert.equal(n.onlookers.length, 0);
    assert.ok(n.narrow && n.thrower > n.queue[0]);
    assert.ok(I.layoutOf(370, true).queue[2] < I.layoutOf(370, false).queue[2]);
  });
  test("the whirl has its own room: nobody within reach behind the thrower", () => {
    for (const w of [260, 300, 370, 390, 600, 1200]) for (const storm of [false, true]) {
      const L = I.layoutOf(w, storm);
      assert.ok(L.thrower - L.onlookers[1] >= I.WHIRL, String(w));
      assert.ok(L.onlookers[0] - L.queue[2] >= 18 && L.queue[1] - L.queue[0] >= 20, String(w));
    }
  });
  test("in turn: the old man begins at night, the bearded man at dusk", () => {
    assert.deepEqual(I.orderOf(true, 0), ["old", "beard", "woman"]);
    assert.deepEqual(I.orderOf(true, 1), ["beard", "woman", "old"]);
    assert.deepEqual(I.orderOf(false, 0), ["beard", "woman", "old"]);
  });
  test("the old man's disc flies farthest, farther in a wind, out sooner in fog", () => {
    const f = (who, o) => I.flightOf(who, 400, I.weatherOf({ ...base, ...o }));
    assert.ok(f("old").dx > f("woman").dx && f("woman").dx > f("beard").dx);
    assert.ok(f("old", { condition: "windy" }).dx > f("old").dx);
    assert.ok(f("old", { family: "fog" }).gone < 1);
  });
});

describe(`${ID}: sprites`, () => {
  test("the disc has a hole in the middle, pale when cold, orange rim when hot", () => {
    for (const d of I.DISC) assert.equal(d[2][2], ".");
    assert.ok(!/[EF]/.test(I.DISC[0].join("")));
    assert.ok(/F/.test(I.DISC[2][0]));
  });
  test("five discs on a cord", () => {
    assert.equal(I.cordHtml(I.HIP, 5, "hip").split("data-bead").length - 1, 5);
  });
  test("the disc is small beside the rod, which is as long as a person", () => {
    assert.ok(I.DISC[0].length * 2 <= 10);
    assert.ok(I.ROD_LEN >= 34);
  });
  test("the fire is unlit in the first frame and lower at night than at dusk", () => {
    const frames = I.ART.fire.frames, top = (f) => frames[f].findIndex((r) => /[REF]/.test(r));
    assert.ok(!/[EF]/.test(frames[0].join("")));
    assert.ok(top(I.firstFrame("low")) > top(I.firstFrame("full")));
    // at night knee height: no more than six rows with the ring round it
    for (const i of [0, 1]) assert.ok(frames[0].length - top(I.firstFrame("low") + i) <= 6);
  });
  test("the plank: a thin board a little above the knee, open air between its two legs", () => {
    const g = I.ART.plank.frames[0];
    assert.equal(g.length, 6);
    assert.equal(g[5].slice(5, 14), ".........");
    for (let x = 0; x < 18; x++) if (![3, 4, 14, 15].includes(x)) assert.equal(g.filter((r) => r[x] !== ".").length, 2);
  });
});
