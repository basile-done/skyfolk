// Pancake Day: the dates 2027 to 2031, the facts, the scene for every time of
// day and what the date remembers, the weather, and the sprite rules (the
// pancake thin, the rope under the jumpers' feet as it passes, ten in the row,
// the runners in aprons with a scarf or a hat, the plain cross on the tower).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "pancake-day-gb";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "afternoon", rising: false, noon: false, ...extra });
// the small hours, dawn, morning, afternoon, dusk, the evening
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const cells = (extra = {}) => CELLS.map(([phase, rising]) => ctx({ phase, rising, ...extra }));
const chars = (rows) => rows.join("");
const DATES = { 2027: [2, 9], 2028: [2, 29], 2029: [2, 13], 2030: [3, 5], 2031: [2, 25] };

describe("Pancake Day on the calendar", () => {
  test("2027 to 2031: Shrove Tuesday only, nothing before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d), at = (k) => { const b = T.resolveDate(n + k, [S]); return b && [b.id, b.part, b.dayIndex]; };
      assert.deepEqual(at(0), [ID, "day", 0], `${y}`);
      assert.equal(at(-1), null, `${y}: nothing the day before`);
      assert.equal(at(1), null, `${y}: nothing on Ash Wednesday`);
      assert.equal(new Date(+y, m - 1, d).getDay(), 2, `${y}: a Tuesday`);
    }
  });
  test("the facts: Western Easter - 47, the United Kingdom, nationwide, the research's other names", () => {
    assert.deepEqual(S.date.how, ["westernEaster", -47, 1]);
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.equal(S.parts.day.phases, undefined, "every phase of the day plays");
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["nationwide"]);
    assert.equal(S.since, "0.3.4");
    assert.equal(S.name, "Pancake Day");
    assert.deepEqual(S.aka, ["Shrove Tuesday", "Pancake Tuesday"]);
  });
  test("seasonal_preview picks the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  const now = (c, st) => I.plan(c, st).now;
  test("a scene for every time of day, from a fresh date", () => {
    assert.deepEqual(cells().map((c) => now(c, {})), ["empty", "batter", "bell", "race", "toss", "toss"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["empty", "batter", "batter", "rope", "toss", "empty"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener), [null, null, "bell", "race", null, "toss"]);
  });
  test("what the date has seen moves it on: the bell once, the race twice, the toss once", () => {
    const c = cells();
    assert.equal(now(c[2], { rung: true }), "batter");
    assert.equal(now(c[3], { races: 1 }), "race");
    assert.equal(now(c[3], { races: 2 }), "rope");
    assert.equal(now(c[5], { tossed: true }), "empty");
    assert.equal(now(c[4], { tossed: true }), "toss", "dusk is the toss every time");
  });
  test("the noon hour is the race; asleep in the small hours only", () => {
    assert.equal(now(cells({ noon: true })[3], { races: 5 }), "race");
    assert.equal(now(cells({ noon: true })[2], {}), "race");
    assert.equal(now(cells({ noon: true })[4], {}), "toss");
    assert.equal(!!I.plan(cells()[0]).asleep, true);
    assert.equal(!!I.plan(cells()[5], { tossed: true }).asleep, false);
  });
  test("every weather, band and time of day gives a scene and a window pane", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family, condition, band })) {
      assert.ok(I.SCENES.includes(I.plan(c, {}).now));
      const w = I.weatherOf(c);
      assert.ok(Number.isInteger(w.pane) && w.pane >= 0 && w.pane <= 11, `${family} ${c.phase}`);
      assert.equal(w.snow, family === "snow");
      assert.equal(w.hot, band === "hot");
    }
    assert.equal(I.paneOf(ctx({ phase: "night" })), 11);
    assert.equal(I.paneOf(ctx({ phase: "night", family: "rain" })), 3);
    assert.equal(I.paneOf(ctx({ phase: "dusk" })), 10);
    assert.equal(I.weatherOf(ctx({ condition: "windy", family: "partly" })).bow, 1);
  });
});

describe("the pictures", () => {
  test("the rope: on the road at step 0, overhead at step 4, its ends in the hands, the straight and the bowed set", () => {
    assert.equal(I.ROPES.length, 16);
    const W = I.ROPES[0][0].length, H = I.ROPES[0].length, mid = Math.floor(W / 2);
    assert.equal(Math.round(I.ropeAt(0, mid)), H - 2);
    assert.ok(I.ropeAt(4, mid) <= 3, "over every head");
    for (let k = 0; k < 8; k++) assert.equal(Math.round(I.ropeAt(k, 0)), Math.round(13 + 3 * Math.cos((k * Math.PI) / 4)), `end ${k}`);
  });
  test("the jumpers' feet are clear of the rope as it passes under, and down while it is high", () => {
    const H = I.ROPES[0].length, W = I.ROPES[0][0].length;
    for (let k = 0; k < 8; k++) {
      const rope = I.ropeAt(k, W / 2), pose = I.LIFT[k] > 1 ? 1 : 0;
      for (let i = 0; i < 10; i++) {
        // the lowest row of the figure in that pose, its foot, in the rope's rows
        const f = I.ART[`jumper${i}`].frames[pose], tucked = f.length - 1 - f.findLastIndex((r) => /[^.]/.test(r));
        const foot = H - 1 - I.LIFT[k] - tucked;
        if (rope > H - 6) assert.ok(foot < rope, `step ${k}, jumper ${i}: feet row ${foot}, rope row ${rope}`);
        else assert.ok(I.LIFT[k] <= 1, `step ${k}: landed`);
      }
    }
  });
  test("ten in the row, and their sprites all 8 wide", () => {
    assert.equal(I.ROW.length, 10);
    for (let i = 0; i < 10; i++) assert.ok(I.ART[`jumper${i}`].frames.every((f) => f.every((r) => r.length === 8)), `${i}`);
  });
  test("every runner wears an apron and a scarf or a hat, and holds a pan out in front", () => {
    assert.deepEqual([...new Set(I.RUNNERS.map((r) => r[0]))].sort(), ["hat", "scarf"]);
    I.RUNNERS.forEach((_, i) => {
      for (const f of I.ART[`runner${i}`].frames) {
        assert.ok(chars(f).includes("A"), "apron");
        assert.ok(f.slice(10, 13).some((r) => r.slice(14).includes("I")), "pan in front");
      }
    });
  });
  test("the pancake is thin: flat, it is two rows; no frame fills a square", () => {
    const flat = I.PANCAKE[0].filter((r) => /[Pp]/.test(r));
    assert.equal(flat.length, 2);
    assert.ok(I.PANCAKE.every((f) => f.every((r) => r.length === 10)));
  });
  test("the toss goes up and comes down into the pan; a dropped one ends on the floor side", () => {
    assert.equal(I.flight(0, false)[1], 0);
    assert.ok(I.flight(0.5, false)[1] >= 15);
    assert.ok(Math.abs(I.flight(1, false)[1]) < 1e-9);
    assert.ok(I.flight(1, true)[0] > 10 && I.flight(1, true)[1] < -5);
  });
  test("the tower carries the plain cross; no sprite uses flame colours or letters", () => {
    const tower = I.ART.tower.frames[0];
    assert.ok(tower.slice(0, 5).some((r) => r.includes("a")), "the cross");
    for (const [k, d] of Object.entries(I.ART)) for (const f of d.frames) assert.doesNotMatch(chars(f), /E{4}F/, k);
  });
});
