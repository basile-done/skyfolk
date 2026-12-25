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
    assert.deepEqual(cells().map((c) => now(c, {})), ["eve", "batter", "bell", "race", "toss", "toss"]);
    assert.deepEqual(cells().map((c) => I.plan(c).scene), ["eve", "batter", "batter", "rope", "toss", "empty"]);
    assert.deepEqual(cells().map((c) => I.plan(c).opener), [null, null, "bell", "race", null, "toss"]);
  });
  test("what the date has seen moves it on: the bell and the batter by turns, the race once, the toss once", () => {
    const c = cells();
    assert.equal(now(c[2], { rung: true }), "batter");
    assert.equal(now(c[2], { rung: false }), "bell", "the bell again after the batter");
    assert.equal(now(c[3], { races: 0 }), "race");
    assert.equal(now(c[3], { races: 1 }), "rope", "the afternoon is the rope's once a race was run");
    assert.equal(now(c[5], { tossed: true }), "empty");
    assert.equal(now(c[4], { tossed: true }), "toss", "dusk is the toss every time");
  });
  test("the noon hour is the race; the small hours are the night before the pancakes, whatever the date has seen", () => {
    assert.equal(now(cells({ noon: true })[3], { races: 5 }), "race");
    assert.equal(now(cells({ noon: true })[2], {}), "race");
    assert.equal(now(cells({ noon: true })[4], {}), "toss");
    assert.equal(now(cells()[0], { rung: true, whisked: true, races: 2, tossed: true }), "eve");
  });
  test("one pancake a date is dropped, at dusk, and another is tossed after it; one toss before the evening's empty pan", () => {
    assert.deepEqual(I.tossBeats({}, false), ["flip", "drop", "flip", "flip", "eat"]);
    assert.deepEqual(I.tossBeats({ dropped: true }, false), ["flip", "flip", "flip", "eat"]);
    assert.deepEqual(I.tossBeats({}, true), ["flip", "eat"]);
  });
  test("every weather, band and time of day gives a scene and a window pane", () => {
    for (const [family, condition] of Object.entries(FAMILIES)) for (const band of BANDS) for (const c of cells({ family, condition, band })) {
      assert.ok(I.SCENES.includes(I.plan(c, {}).now));
      const w = I.weatherOf(c);
      assert.ok(Number.isInteger(w.pane) && w.pane >= 0 && w.pane <= 11, `${family} ${c.phase}`);
      assert.equal(w.snow, family === "snow");
      assert.equal(w.hot, band === "hot");
      assert.equal(w.sweat, w.shades, `out of doors a brow drips in dry heat only: ${family} ${band}`);
      assert.ok(I.ropeMs(w) > 125 === ["storm", "exceptional"].includes(family), `the rope turns slower in a storm: ${family}`);
      assert.equal(w.shades, band === "hot" && !["rain", "storm", "snow"].includes(family), `dark glasses: ${family} ${band}`);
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
  test("a runner's scarf or hat is no hair colour: it reads as one", () => {
    const rgb = (k) => [1, 3, 5].map((i) => parseInt(I.ART.runner0.pal[k].slice(i, i + 2), 16));
    for (const [head, , o] of I.RUNNERS) {
      const far = Math.hypot(...rgb(o).map((v, i) => v - rgb("H")[i]));
      assert.ok(far > 90, `${head} ${o}: ${Math.round(far)} from the hair`);
    }
  });
  test("the swinging bell has smooth sides: neither goes in and out from row to row", () => {
    assert.equal(I.BELL.length, 5);
    I.BELL.forEach((g, k) => {
      assert.ok(g.length === 9 && g.every((r) => r.length === 14), `frame ${k}`);
      for (const side of [(r) => r.search(/[^.]/), (r) => r.search(/\.*$/)]) {
        const at = g.slice(1, 8).map(side), turns = at.map((x, i) => Math.sign(x - at[i - 1])).filter((d) => d).filter((d, i, a) => i && d !== a[i - 1]).length;
        assert.ok(turns <= 1, `frame ${k}: ${at}`);
      }
    });
  });
  test("the pancake is thin: no more than two rows of it over each other in any frame", () => {
    I.PANCAKE.forEach((f, k) => {
      assert.ok(f.every((r) => r.length === 10));
      for (let x = 0; x < 10; x++) assert.ok(f.filter((r) => r[x] !== ".").length <= 2, `frame ${k}, column ${x}`);
    });
  });
  test("the toss goes up and comes down into the pan; a dropped one ends on the floor side", () => {
    assert.equal(I.flight(0, false)[1], 0);
    assert.ok(I.flight(0.5, false)[1] >= 15);
    assert.ok(Math.abs(I.flight(1, false)[1]) < 1e-9);
    assert.ok(I.flight(1, true)[0] > 10 && I.flight(1, true)[1] < -5);
  });
  test("the tower carries the plain cross", () => {
    const tower = I.ART.tower.frames[0];
    assert.ok(tower.slice(0, 5).some((r) => r.includes("a")), "the cross");
  });
});

describe("where a scene stands", () => {
  const c = (l, r, top = 300, more = {}) => ({ el: `${l}`, l, r, left: l, width: r - l, height: 60, top, room: 200, free: 8, ink: [], ...more });
  test("the widest clear stretch between the words, in its middle", () => {
    assert.deepEqual(I.pancakeSpot(c(0, 400), [[10, 60], [300, 380]], 100), { x: 130, bad: 0 });
    assert.deepEqual(I.pancakeSpot(c(0, 400), [], 100), { x: 150, bad: 0 });
  });
  test("with nothing clear, the place that covers least", () => {
    const p = I.pancakeSpot(c(0, 200), [[10, 60], [90, 190]], 100);
    assert.ok(p.bad > 0 && p.x >= 4 && p.x <= 96);
    for (let x = 4; x <= 96; x++) {
      const bad = Math.max(0, Math.min(60, x + 100) - Math.max(10, x)) + Math.max(0, Math.min(190, x + 100) - Math.max(90, x));
      assert.ok(p.bad <= bad, `${x}: ${bad} < ${p.bad}`);
    }
  });
  test("cards side by side with level tops are one wide place; others are not", () => {
    const rows = I.cardRows([c(208, 400), c(0, 200), c(0, 400, 400), c(500, 700), c(408, 480, 310)]);
    assert.equal(rows.length, 1);
    assert.deepEqual([rows[0].l, rows[0].r, rows[0].width, rows[0].row.length], [0, 400, 400, 2]);
  });
  test("a drawing over two cards: its box is on one of them, the rest is its reach", () => {
    const row = I.cardRows([c(0, 200), c(208, 400)])[0], b = I.placeBox(row, 60, 272);
    assert.equal(b.w + b.l + b.r, 272);
    const x = b.card.left + b.at * b.card.width - b.w / 2;
    assert.equal(Math.round(x - b.l), 60, "the drawing starts where it was asked for");
    assert.ok(x >= b.card.left + 4 && x + b.w <= b.card.left + b.card.width - 4);
    const one = I.placeBox(c(0, 400), 60, 272);
    assert.deepEqual([one.w, one.l, one.r], [272, 0, 0]);
  });
  test("the short rope: narrow enough for a phone, ten in the row, nobody past the turners, the tall ones not in front of the children", () => {
    const R = I.ROPE_SHORT;
    assert.ok(R.w * 2 <= 180);
    assert.deepEqual([...R.order].sort((a, b) => a - b), I.ROW.map((_, i) => i));
    const at = R.order.map((i, n) => ({ kid: I.ROW[i][1], ...I.ropeSpot(R, n) }));
    assert.ok(at[0].x >= R.left + 10 && at[9].x + 8 <= R.right);
    at.forEach((a, n) => { if (n) assert.ok(a.x - at[n - 1].x >= 6, "every face free"); if (a.kid) assert.equal(a.back, 0); });
  });
  test("the runners keep a runner, a pan and a pancake apart", () => {
    // 20 art px at 2 px each with the outline, the pancake 24 px wide from 26 px in
    assert.ok(I.RACE_GAP > Math.max(20 * 2 + 4, 26 + 24));
  });
});
