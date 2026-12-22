// Abbots Bromley Horn Dance: the Monday on or after 6 September (no lead-up,
// no afterglow), the scene of every time of day and what the two marks
// change, the weather flags, the places of the figures, and the sprite rules
// (the horns are carried in front, both hands on the pole, never on a head).
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card } from "../env.mjs";

const ID = "horn-dance-gb";
const S = T.season(ID);
const I = S.internals;
const FAMILIES = { clear: "sunny", partly: "partlycloudy", cloudy: "cloudy", rain: "rainy", storm: "lightning-rainy", snow: "snowy", fog: "fog", exceptional: "exceptional" };
const ctx = (extra = {}) => ({ part: "day", dayIndex: 0, family: "clear", condition: "sunny", band: "mild", phase: "morning", rising: true, dark: false, ...extra });
const CELLS = [["night", true], ["dawn", true], ["morning", true], ["afternoon", false], ["dusk", false], ["night", false]];
const scenes = (st) => CELLS.map(([phase, rising]) => { const p = I.plan(ctx({ phase, rising }), st); return [p.opener, p.scene].filter(Boolean); });

describe("Abbots Bromley Horn Dance on the calendar", () => {
  const DATES = { 2027: [9, 6], 2028: [9, 11], 2029: [9, 10], 2030: [9, 9], 2031: [9, 8] };
  test("2027 to 2031: the Monday, and nothing the day before or after", () => {
    for (const [y, [m, d]] of Object.entries(DATES)) {
      const n = T.DAY.num(+y, m, d);
      const b = (k) => { const r = T.resolveDate(n + k, [S]); return r && [r.id, r.part]; };
      assert.deepEqual(b(0), [ID, "day"], `${y}`);
      assert.equal(b(-1), null, `${y} Sunday`);
      assert.equal(b(1), null, `${y} Tuesday`);
    }
  });
  test("the facts: one day, the United Kingdom's regional half, Staffordshire", () => {
    assert.deepEqual([S.parts.lead.days, S.parts.after.days], [0, 0]);
    assert.deepEqual(S.cultures, ["uk"]);
    assert.deepEqual(S.region, ["Staffordshire"]);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["uk"] } }), true);
    assert.equal(T.seasonOn(S, { shows: { cultures: ["uk/national"] } }), false);
  });
  test("seasonal_preview plays the day", () => {
    const b = T.seasonFor(card({ seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01" } }));
    assert.deepEqual([b.id, b.part], [ID, "day"]);
  });
});

describe("the story", () => {
  test("six times of day, nothing remembered", () => {
    assert.deepEqual(scenes({}), [["wait"], ["gather"], ["fetch", "dance"], ["dance"], ["return", "rest"], ["rest"]]);
  });
  test("what was seen is not undone: fetched once, brought back once", () => {
    assert.deepEqual(scenes({ out: true })[2], ["dance"]);
    assert.deepEqual(scenes({ out: true, in: true })[4], ["rest"]);
  });
  test("no child in the small hours", () => {
    assert.equal(I.plan(ctx({ phase: "night", rising: true })).child, false);
    assert.equal(I.plan(ctx({ phase: "night", rising: false })).child, true);
  });
  test("weather: wet cloth in rain and storm, quicker in wild weather, snow, heat and frost", () => {
    for (const [f, c] of Object.entries(FAMILIES)) {
      const p = I.plan(ctx({ family: f, condition: c }));
      assert.equal(p.wet, f === "rain" || f === "storm", f);
      assert.equal(p.speed > 90, f === "storm" || f === "exceptional", f);
      assert.equal(p.snow, f === "snow", f);
      assert.equal(p.scene, "dance", `${f}: no weather cancels the dance`);
    }
    assert.ok(I.plan(ctx({ band: "hot" })).pause > 0);
    assert.equal(I.plan(ctx({ band: "freezing" })).freezing, true);
    assert.equal(I.plan(ctx({ family: "fog", condition: "fog" })).lamp, true);
    assert.equal(I.plan(ctx()).lamp, false);
  });
});

describe("the places", () => {
  const W = { MAN: 44, mel: 32, boy: 24, horse: 48 };
  test("on a card wide enough nobody overlaps, the lines included when closest", () => {
    for (const w of [432, 600, 1200]) {
      const a = I.arrange(w, false), P = I.places(4, w - 4, a);
      assert.deepEqual(a, { six: "card", band: "here", horse: "here" });
      const boxes = [[P.boy, W.boy], [P.mel, W.mel], ...P.white.map((x) => [x, W.MAN]), ...P.brown.map((x) => [x, W.MAN]), [P.horse, W.horse]].sort((p, q) => p[0] - q[0]);
      for (let i = 1; i < boxes.length; i++) assert.ok(boxes[i][0] - boxes[i][1] / 2 >= boxes[i - 1][0] + boxes[i - 1][1] / 2, `${w}: ${i}`);
      assert.ok(boxes[0][0] - boxes[0][1] / 2 >= 4 && boxes.at(-1)[0] + boxes.at(-1)[1] / 2 <= w - 4, `${w}: inside`);
      assert.ok(P.brown[0] - P.white[0] - W.MAN - 2 * 10 >= 12, "12 px between the front two at the closest");
    }
  });
  test("narrower: the horse or the musicians go to the other card or walk through; too narrow: the bottom edge", () => {
    assert.deepEqual(I.arrange(380, true), { six: "card", band: "here", horse: "other" });
    assert.deepEqual(I.arrange(320, true), { six: "card", band: "other", horse: "other" });
    assert.deepEqual(I.arrange(380, false), { six: "card", band: "here", horse: "pass" });
    assert.equal(I.arrange(320, false).six, "bottom");
    assert.equal(I.arrange(250, true).six, "bottom");
  });
  test("the side of a door with more room", () => {
    assert.equal(I.longer(0, 400, 10, 52), 1);
    assert.equal(I.longer(0, 400, 330, 52), -1);
  });
});

describe("the sprites", () => {
  const cellsOf = (rows, chars) => rows.flatMap((r, y) => [...r].map((c, x) => ({ c, x, y }))).filter((p) => chars.includes(p.c));
  test("every frame: antlers and carved head in front of the dancer's own head, never on or above it", () => {
    for (const frames of [I.HORNS, I.HORNS_LEAN]) {
      assert.ok(frames.length > Math.max(I.STAND, I.ACT, I.JUMP));
      frames.forEach((f, i) => {
        const head = cellsOf(f, "Tts"), top = head.filter((p) => p.y < 14);
        const horns = cellsOf(f, "XYZCcN");
        assert.ok(horns.length > 40, `frame ${i}: horns drawn`);
        assert.ok(Math.min(...horns.map((p) => p.x)) >= Math.max(...top.map((p) => p.x)) + 2, `frame ${i}`);
        // the carved head sits at chest height, below the dancer's face
        assert.ok(Math.min(...cellsOf(f, "N").map((p) => p.y)) > Math.max(...top.map((p) => p.y)), `frame ${i}`);
      });
    }
  });
  test("every frame: two hands on the pole", () => {
    for (const f of I.HORNS) for (const y of [19, 22]) assert.equal(f[y].slice(12, 15), "sss", `row ${y}`);
  });
  test("the open church door shows a plain dark opening: nobody in it", () => {
    assert.equal(cellsOf(I.DOOR[2], "sTt").length, 0);
    assert.ok(cellsOf(I.DOOR[2], "I").length > 200);
  });
  test("every figure has the stand, beat and jump frames", () => {
    for (const s of [I.HORNS, I.PLAIN, I.MELO, I.BOY, I.HORSE]) assert.equal(s.length, 7);
  });
});
